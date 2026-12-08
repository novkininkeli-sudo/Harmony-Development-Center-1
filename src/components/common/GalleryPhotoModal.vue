<template>
  <BaseModal
    :is-open="isOpen"
    :title="title"
    :subtitle="subtitle"
    :badge="badgeText"
    max-width="2xl"
    :scrollable="true"
    :close-title="closeTitle || (lang === 'km' ? 'បិទ' : 'Close')"
    @close="handleClose"
  >
    <div class="gallery-modal-content">
      <!-- Main Photo Stage with Vertical TikTok-Style Snapping Feed -->
      <div 
        class="gallery-photo-stage tiktok-stage"
        @wheel="handleWheel"
        @touchstart.passive="handleTouchStart"
        @touchend.passive="handleTouchEnd"
      >
        <!-- TikTok Scroll Feed (Vertical Snap Scroll) -->
        <div 
          ref="tiktokFeedRef"
          class="tiktok-scroll-feed"
          @scroll.passive="onFeedScroll"
          tabindex="0"
          @keydown="handleFeedKeyDown"
        >
          <div 
            v-for="(photo, pIdx) in normalizedPhotos" 
            :key="pIdx"
            :ref="el => setSlideRef(el, pIdx)"
            class="tiktok-photo-slide"
            :class="{ 'is-active': pIdx === activeIndex }"
          >
            <div class="tiktok-slide-inner">
              <img 
                :src="photo.src" 
                :alt="photo.alt || `Photo ${pIdx + 1}`"
                class="tiktok-photo-img"
                loading="lazy"
                @error="onImageError"
              />
            </div>

            <!-- Floating Photo Badge (TikTok Style) -->
            <div class="tiktok-slide-badge">
              <span class="tiktok-index-pill">{{ pIdx + 1 }} / {{ normalizedPhotos.length }}</span>
            </div>
          </div>
        </div>

        <!-- TikTok Floating Vertical Controls (Right Side) -->
        <div v-if="normalizedPhotos.length > 1" class="tiktok-floating-controls">
          <button
            type="button"
            class="tiktok-chevron-btn"
            :disabled="activeIndex === 0"
            @click="scrollToIndex(activeIndex - 1)"
            :title="lang === 'km' ? 'រូបភាពមុន (អូសចុះក្រោម)' : 'Previous photo'"
            aria-label="Previous Photo"
          >
            <ChevronUp :size="20" />
          </button>

          <span class="tiktok-floating-count">
            {{ activeIndex + 1 }}<small>/{{ normalizedPhotos.length }}</small>
          </span>

          <button
            type="button"
            class="tiktok-chevron-btn"
            :disabled="activeIndex === normalizedPhotos.length - 1"
            @click="scrollToIndex(activeIndex + 1)"
            :title="lang === 'km' ? 'រូបភាពបន្ទាប់ (អូសឡើងលើ)' : 'Next photo'"
            aria-label="Next Photo"
          >
            <ChevronDown :size="20" />
          </button>
        </div>

        <!-- TikTok Hint (Animated Pill showing swipe hint) -->
        <Transition name="fade-hint">
          <div v-if="showSwipeHint && normalizedPhotos.length > 1" class="tiktok-swipe-hint">
            <span class="hint-arrows-anim">↕</span>
            <span>{{ lang === 'km' ? 'អូសឡើងលើ/ចុះក្រោម ដូច TikTok' : 'Scroll vertically like TikTok' }}</span>
          </div>
        </Transition>
      </div>

      <!-- Bottom Thumbnail Carousel Strip -->
      <div v-if="normalizedPhotos.length > 1" class="gallery-thumbs-strip">
        <div ref="thumbsStripRef" class="strip-thumbnails-scroll">
          <button 
            v-for="(photo, pIdx) in normalizedPhotos" 
            :key="pIdx"
            :ref="el => setThumbRef(el, pIdx)"
            type="button"
            class="gallery-thumb-btn"
            :class="{ active: pIdx === activeIndex }"
            @click="scrollToIndex(pIdx)"
            :title="photo.alt || (lang === 'km' ? `រូបភាពទី ${pIdx + 1}` : `Photo ${pIdx + 1}`)"
          >
            <img :src="photo.thumb || photo.src" :alt="`Thumb ${pIdx + 1}`" loading="lazy" />
          </button>
        </div>
      </div>
      <!-- Related Event Big Title & Full Story Content -->
      <div v-if="props.title || props.description" class="modal-story-card">
        <h2 v-if="props.title" class="modal-story-title">{{ props.title }}</h2>
        <p v-if="props.description" class="modal-story-desc">{{ props.description }}</p>
      </div>
    </div>

    <!-- Modal Footer Controls -->
    <template #footer>
      <div class="modal-footer-share-wrap">
        <div v-if="isPhotoShareOpen || photoCopiedState" class="photo-share-drawer">
          <div class="photo-share-context">
            <span class="photo-share-context-badge">
              {{ lang === 'km' ? `រូបភាពទី ${activeIndex + 1}` : `Photo #${activeIndex + 1}` }}
            </span>
            <p class="photo-share-context-title">{{ props.title || 'KouPrenGPret HDC' }}</p>
            <p v-if="photoContextExcerpt" class="photo-share-context-desc">{{ photoContextExcerpt }}</p>
          </div>

          <div class="photo-share-platforms">
            <a :href="facebookPhotoShareHref" target="_blank" rel="noopener noreferrer" class="photo-share-pill fb">Facebook</a>
            <a :href="telegramPhotoShareHref" target="_blank" rel="noopener noreferrer" class="photo-share-pill tg">
              <Send :size="12" />
              <span>Telegram</span>
            </a>
            <button type="button" class="photo-share-pill ig" @click="sharePhotoInstagramOrMore">Instagram</button>
            <button type="button" class="photo-share-pill cp-full" @click="copyPhotoCaptionAndLink">
              <Check v-if="photoCopiedState === 'caption'" :size="12" />
              <Copy v-else :size="12" />
              <span>{{ photoCopiedState === 'caption' ? (lang === 'km' ? 'បានចម្លងអត្ថបទ!' : 'Caption Copied!') : (lang === 'km' ? 'ចម្លងអត្ថបទ & Link' : 'Copy Caption + Link') }}</span>
            </button>
            <button type="button" class="photo-share-pill cp" @click="copyPhotoShareLink()">
              <Check v-if="photoCopiedState === 'copied'" :size="12" />
              <Copy v-else :size="12" />
              <span>{{ photoCopiedState === 'copied' ? (lang === 'km' ? 'បានចម្លង!' : 'Copied!') : (lang === 'km' ? 'ចម្លង Link' : 'Copy Link') }}</span>
            </button>
          </div>
          <p v-if="photoCopiedState === 'instagram'" class="photo-share-hint">
            {{ lang === 'km'
              ? 'បានចម្លងរូបភាព ខ្លឹមសារពាក់ព័ន្ធ និង Link រួចរាល់! សូមបើក Instagram ហើយបិទភ្ជាប់ (Paste)។'
              : 'Caption & photo link copied! Open Instagram and paste to share.' }}
          </p>
        </div>

        <div class="modal-footer-nav">
          <div class="nav-controls-left">
            <button 
              v-if="normalizedPhotos.length > 1"
              type="button"
              class="footer-nav-btn"
              :disabled="activeIndex === 0"
              @click="scrollToIndex(activeIndex - 1)"
            >
              <ChevronUp :size="16" />
              <span>{{ prevText || (lang === 'km' ? 'ថយក្រោយ' : 'Previous') }}</span>
            </button>
            <button 
              v-if="normalizedPhotos.length > 1"
              type="button"
              class="footer-nav-btn"
              :disabled="activeIndex === normalizedPhotos.length - 1"
              @click="scrollToIndex(activeIndex + 1)"
            >
              <span>{{ nextText || (lang === 'km' ? 'បន្ទាប់' : 'Next') }}</span>
              <ChevronDown :size="16" />
            </button>
          </div>

          <div class="nav-controls-right">
            <button
              type="button"
              class="footer-share-btn"
              @click="isPhotoShareOpen = !isPhotoShareOpen"
              :title="lang === 'km' ? 'ចែករំលែករូបភាពមួយសន្លឹកនេះ' : 'Share this photo'"
            >
              <Share2 :size="15" />
              <span>{{ lang === 'km' ? 'ចែករំលែករូបនេះ' : 'Share Photo' }}</span>
            </button>

            <button 
              type="button" 
              class="footer-close-btn"
              @click="handleClose"
            >
              {{ closeTitle || (lang === 'km' ? 'បិទ' : 'Close') }}
            </button>
          </div>
        </div>
      </div>
    </template>
  </BaseModal>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue';
import { ChevronUp, ChevronDown, Share2, Copy, Send, Check } from 'lucide-vue-next';
import { useLanguage } from '../../composables/useLanguage.js';
import BaseModal from './BaseModal.vue';

const { lang } = useLanguage();

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  photos: {
    type: Array,
    default: () => []
  },
  currentIndex: {
    type: Number,
    default: 0
  },
  title: {
    type: String,
    default: ''
  },
  subtitle: {
    type: String,
    default: ''
  },
  badge: {
    type: String,
    default: ''
  },
  closeTitle: {
    type: String,
    default: ''
  },
  prevText: {
    type: String,
    default: ''
  },
  nextText: {
    type: String,
    default: ''
  },
  eventId: {
    type: String,
    default: ''
  },
  description: {
    type: String,
    default: ''
  },
  initialShareOpen: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['close', 'update:currentIndex', 'change']);

const activeIndex = ref(props.currentIndex || 0);
const tiktokFeedRef = ref(null);
const thumbsStripRef = ref(null);
const slideRefs = ref([]);
const thumbRefs = ref([]);
const showSwipeHint = ref(false);
const isPhotoShareOpen = ref(false);
const photoCopiedState = ref('');
let photoCopyTimer = null;

watch(() => props.isOpen, (open) => {
  if (open) {
    isPhotoShareOpen.value = !!props.initialShareOpen;
  } else {
    isPhotoShareOpen.value = false;
    photoCopiedState.value = '';
  }
});

const singlePhotoShareUrl = computed(() => {
  const base = typeof window !== 'undefined' ? window.location.origin : 'https://www.kouprengpret.com';
  const photo = normalizedPhotos.value[activeIndex.value];
  const rawSrc = photo?.src || '';
  let imgPath = '';
  if (rawSrc.startsWith('http')) {
    try { imgPath = new URL(rawSrc).pathname; } catch { imgPath = ''; }
  } else if (rawSrc.startsWith('/')) {
    imgPath = rawSrc;
  }
  const num = activeIndex.value + 1;
  if (props.eventId) {
    const params = new URLSearchParams({
      event: props.eventId,
      photo: String(num),
      lang: lang.value === 'en' ? 'en' : 'km'
    });
    if (photo?.raw?.category) params.set('cat', String(photo.raw.category));
    if (photo?.raw?.isDrone) params.set('drone', '1');
    if (imgPath) params.set('img', imgPath);
    return `${base}/p?${params.toString()}`;
  }
  const currentPath = typeof window !== 'undefined' ? window.location.pathname + window.location.search : '/';
  const fallbackParams = new URLSearchParams({
    path: currentPath,
    lang: lang.value === 'en' ? 'en' : 'km',
    title: props.title ? `${props.title} (#${num})` : `Photo #${num}`
  });
  const descText = props.description || props.subtitle || '';
  if (descText) fallbackParams.set('desc', descText.slice(0, 220));
  if (imgPath) fallbackParams.set('img', imgPath);
  return `${base}/p?${fallbackParams.toString()}`;
});

const photoContextExcerpt = computed(() => {
  const rawDesc = String(props.description || '').replace(/\s+/g, ' ').trim();
  if (!rawDesc) return '';
  if (rawDesc.length <= 180) return rawDesc;
  const slice = rawDesc.slice(0, 177);
  const lastSpace = slice.lastIndexOf(' ');
  return (lastSpace > 110 ? slice.slice(0, lastSpace) : slice) + '...';
});

const singlePhotoShareText = computed(() => {
  const num = activeIndex.value + 1;
  const label = lang.value === 'km' ? `រូបភាពទី ${num}` : `Photo #${num}`;
  const prefix = props.title ? `${props.title} (${label})` : label;
  return photoContextExcerpt.value ? `${prefix}\n\n${photoContextExcerpt.value}` : prefix;
});

const facebookPhotoShareHref = computed(() =>
  `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(singlePhotoShareUrl.value)}`
);

const telegramPhotoShareHref = computed(() =>
  `https://t.me/share/url?url=${encodeURIComponent(singlePhotoShareUrl.value)}&text=${encodeURIComponent(singlePhotoShareText.value)}`
);

const setPhotoCopied = (mode) => {
  photoCopiedState.value = mode;
  if (photoCopyTimer) clearTimeout(photoCopyTimer);
  photoCopyTimer = setTimeout(() => { photoCopiedState.value = ''; }, 3000);
};

const copyPhotoShareLink = async (mode = 'copied') => {
  try {
    await navigator.clipboard?.writeText(singlePhotoShareUrl.value);
  } catch { /* ignore */ }
  setPhotoCopied(mode);
};

const copyPhotoCaptionAndLink = async (mode = 'caption') => {
  const fullText = `${singlePhotoShareText.value}\n\n${singlePhotoShareUrl.value}`;
  try {
    await navigator.clipboard?.writeText(fullText);
  } catch { /* ignore */ }
  setPhotoCopied(mode);
};

const sharePhotoInstagramOrMore = async () => {
  if (typeof navigator !== 'undefined' && navigator.share) {
    try {
      await navigator.share({
        title: props.title || 'KouPrenGPret HDC',
        text: singlePhotoShareText.value,
        url: singlePhotoShareUrl.value
      });
      return;
    } catch { /* fallback */ }
  }
  await copyPhotoCaptionAndLink('instagram');
};

// Normalize input photos to { src, thumb, alt }
const normalizedPhotos = computed(() => {
  if (!Array.isArray(props.photos)) return [];
  return props.photos.map((item, index) => {
    if (typeof item === 'string') {
      return { src: item, thumb: item, alt: `Photo ${index + 1}` };
    }
    if (item && typeof item === 'object') {
      const src = item.src || item.url || item.image || item.photo || '';
      const thumb = item.thumb || item.thumbnail || src;
      const alt = item.alt || item.title || item.caption || `Photo ${index + 1}`;
      return { src, thumb, alt, raw: item };
    }
    return { src: '', thumb: '', alt: `Photo ${index + 1}` };
  }).filter(p => !!p.src);
});

const badgeText = computed(() => {
  if (props.badge) return props.badge;
  if (normalizedPhotos.value.length > 0) {
    return `${activeIndex.value + 1} / ${normalizedPhotos.value.length}`;
  }
  return '';
});

function setSlideRef(el, idx) {
  if (el) slideRefs.value[idx] = el;
}

function setThumbRef(el, idx) {
  if (el) thumbRefs.value[idx] = el;
}

let isProgrammaticScroll = false;
let scrollDebounceTimer = null;

function onFeedScroll() {
  if (isProgrammaticScroll || !tiktokFeedRef.value) return;
  if (showSwipeHint.value) {
    showSwipeHint.value = false;
  }

  const container = tiktokFeedRef.value;
  const slideHeight = container.clientHeight;
  if (!slideHeight) return;

  const newIndex = Math.round(container.scrollTop / slideHeight);
  if (newIndex >= 0 && newIndex < normalizedPhotos.value.length && newIndex !== activeIndex.value) {
    activeIndex.value = newIndex;
    emit('update:currentIndex', newIndex);
    emit('change', newIndex);
    scrollActiveThumbIntoView(newIndex);
  }
}

function scrollToIndex(idx, smooth = true) {
  if (idx < 0 || idx >= normalizedPhotos.value.length) return;
  activeIndex.value = idx;
  emit('update:currentIndex', idx);
  emit('change', idx);
  showSwipeHint.value = false;

  if (tiktokFeedRef.value) {
    isProgrammaticScroll = true;
    const slideHeight = tiktokFeedRef.value.clientHeight;
    tiktokFeedRef.value.scrollTo({
      top: idx * slideHeight,
      behavior: smooth ? 'smooth' : 'auto'
    });
    clearTimeout(scrollDebounceTimer);
    scrollDebounceTimer = setTimeout(() => {
      isProgrammaticScroll = false;
    }, 450);
  }
  scrollActiveThumbIntoView(idx);
}

function scrollActiveThumbIntoView(idx) {
  nextTick(() => {
    const thumbEl = thumbRefs.value[idx];
    if (thumbEl && typeof thumbEl.scrollIntoView === 'function') {
      thumbEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  });
}

function handleClose() {
  emit('close');
}

function onImageError(e) {
  e.target.style.opacity = '0.3';
}

let wheelDebounceTimer = null;

function handleWheel(e) {
  if (Math.abs(e.deltaY) > 12) {
    if (typeof e.preventDefault === 'function') {
      e.preventDefault();
    }
    if (wheelDebounceTimer) return;
    wheelDebounceTimer = setTimeout(() => {
      wheelDebounceTimer = null;
    }, 240);

    if (e.deltaY > 0) {
      scrollToIndex(activeIndex.value + 1);
    } else {
      scrollToIndex(activeIndex.value - 1);
    }
  }
}

let touchStartY = 0;
let touchStartX = 0;
let touchStartTime = 0;

function handleTouchStart(e) {
  if (!e.touches || e.touches.length === 0) return;
  touchStartY = e.touches[0].clientY;
  touchStartX = e.touches[0].clientX;
  touchStartTime = Date.now();
}

function handleTouchEnd(e) {
  if (!e.changedTouches || e.changedTouches.length === 0) return;
  const touchEndY = e.changedTouches[0].clientY;
  const touchEndX = e.changedTouches[0].clientX;
  const diffY = touchEndY - touchStartY;
  const diffX = touchEndX - touchStartX;
  const elapsed = Date.now() - touchStartTime;

  if (elapsed < 800 && Math.abs(diffY) > 30 && Math.abs(diffY) > Math.abs(diffX) * 0.75) {
    if (diffY < 0) {
      scrollToIndex(activeIndex.value + 1);
    } else {
      scrollToIndex(activeIndex.value - 1);
    }
  }
}

function handleFeedKeyDown(e) {
  if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
    e.preventDefault();
    scrollToIndex(activeIndex.value - 1);
  } else if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === ' ') {
    e.preventDefault();
    scrollToIndex(activeIndex.value + 1);
  }
}

function handleWindowKeyDown(e) {
  if (!props.isOpen) return;
  if (e.key === 'Escape') {
    handleClose();
  } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
    e.preventDefault();
    scrollToIndex(activeIndex.value - 1);
  } else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
    e.preventDefault();
    scrollToIndex(activeIndex.value + 1);
  }
}

watch(() => props.isOpen, (newVal) => {
  if (newVal) {
    activeIndex.value = props.currentIndex || 0;
    showSwipeHint.value = true;
    setTimeout(() => {
      showSwipeHint.value = false;
    }, 3500);

    nextTick(() => {
      scrollToIndex(activeIndex.value, false);
      if (tiktokFeedRef.value && typeof tiktokFeedRef.value.focus === 'function') {
        tiktokFeedRef.value.focus();
      }
    });
  } else {
    showSwipeHint.value = false;
    slideRefs.value = [];
    thumbRefs.value = [];
  }
}, { immediate: true });

watch(() => props.currentIndex, (newIdx) => {
  if (newIdx !== undefined && newIdx !== activeIndex.value && props.isOpen) {
    scrollToIndex(newIdx, true);
  }
});

onMounted(() => {
  window.addEventListener('keydown', handleWindowKeyDown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleWindowKeyDown);
});
</script>

<style scoped>
/* Modal Content Layout */
.gallery-modal-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* Stage & Photo (TikTok-Style Vertical Snap Reel) */
.gallery-photo-stage.tiktok-stage {
  position: relative;
  display: flex;
  flex-direction: column;
  background: #125535;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 12px 36px rgba(18, 85, 53, 0.3), inset 0 1px 2px rgba(255, 255, 255, 0.15);
  flex: 0 0 auto;
  height: 54vh;
  min-height: 300px;
  max-height: 540px;
}

.modal-story-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 18px 20px;
  text-align: left;
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);
}

.modal-story-title {
  margin: 0 0 12px;
  font-family: var(--font-khmer-title, sans-serif);
  font-size: 1.15rem;
  font-weight: 800;
  line-height: 1.55;
  color: #0b1c3c;
}

.modal-story-desc {
  margin: 0;
  font-family: var(--font-khmer-body, sans-serif);
  font-size: 0.94rem;
  line-height: 1.85;
  color: #334155;
  white-space: pre-line;
}

/* TikTok Scroll Feed Container (Vertical Snap Scroll) */
.tiktok-scroll-feed {
  width: 100%;
  height: 100%;
  overflow-y: scroll;
  overflow-x: hidden;
  scroll-snap-type: y mandatory;
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
  display: flex;
  flex-direction: column;
  scrollbar-width: none;
  outline: none;
  background: #125535;
}

.tiktok-scroll-feed::-webkit-scrollbar {
  display: none;
}

/* Individual Fullscreen Snap Slide */
.tiktok-photo-slide {
  width: 100%;
  height: 100%;
  min-height: 100%;
  max-height: 100%;
  flex: 0 0 100%;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  background: linear-gradient(180deg, #196f46 0%, #125535 35%, #125535 65%, #196f46 100%);
}

.tiktok-slide-inner {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
}

.tiktok-photo-img {
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  display: block;
  border-radius: 8px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.45);
  user-select: none;
  -webkit-user-drag: none;
}

/* Slide Badge (TikTok Style) */
.tiktok-slide-badge {
  position: absolute;
  top: 14px;
  left: 14px;
  z-index: 4;
  pointer-events: none;
}

.tiktok-index-pill {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  background: rgba(10, 45, 27, 0.78);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #f7d57f;
  font-size: 0.78rem;
  font-weight: 700;
  border-radius: 20px;
  letter-spacing: 0.5px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

/* TikTok Floating Controls (Right Side) */
.tiktok-floating-controls {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  z-index: 10;
  background: rgba(10, 45, 27, 0.75);
  backdrop-filter: blur(14px) saturate(180%);
  -webkit-backdrop-filter: blur(14px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 8px 6px;
  border-radius: 30px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
}

.tiktok-chevron-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.tiktok-chevron-btn:hover:not(:disabled) {
  background: var(--accent-gold, #d4af37);
  color: #04142a;
  border-color: var(--accent-gold, #d4af37);
  transform: scale(1.1);
  box-shadow: 0 4px 14px rgba(212, 175, 55, 0.45);
}

.tiktok-chevron-btn:disabled {
  opacity: 0.25;
  cursor: not-allowed;
}

.tiktok-floating-count {
  font-size: 0.78rem;
  font-weight: 700;
  color: #ffffff;
  padding: 2px 4px;
  text-align: center;
}

.tiktok-floating-count small {
  font-size: 0.68rem;
  color: #cbd5e1;
  font-weight: 400;
}

/* TikTok Swipe Hint */
.tiktok-swipe-hint {
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 16px;
  background: rgba(15, 23, 42, 0.82);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(212, 175, 55, 0.45);
  color: #f7d57f;
  font-size: 0.8rem;
  font-weight: 600;
  border-radius: 20px;
  z-index: 12;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
  pointer-events: none;
  animation: bounceVertical 2s infinite ease-in-out;
}

.hint-arrows-anim {
  font-size: 1rem;
  font-weight: 900;
  color: #ffffff;
}

@keyframes bounceVertical {
  0%, 100% {
    transform: translateX(-50%) translateY(0);
  }
  50% {
    transform: translateX(-50%) translateY(-6px);
  }
}

.fade-hint-enter-active,
.fade-hint-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-hint-enter-from,
.fade-hint-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(10px);
}

/* Thumbnails Strip */
.gallery-thumbs-strip {
  padding: 6px 4px 2px;
  border-top: 1px solid rgba(226, 232, 240, 0.8);
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-radius: 8px;
}

.strip-thumbnails-scroll {
  display: flex;
  align-items: center;
  gap: 8px;
  overflow-x: auto;
  padding: 4px 2px;
  scrollbar-width: thin;
}

.gallery-thumb-btn {
  width: 58px;
  height: 44px;
  border-radius: 6px;
  overflow: hidden;
  border: 2px solid #e2e8f0;
  cursor: pointer;
  flex-shrink: 0;
  opacity: 0.65;
  transition: all 0.2s;
  padding: 0;
  background: none;
}

.gallery-thumb-btn:hover {
  opacity: 0.95;
  border-color: #94a3b8;
}

.gallery-thumb-btn.active {
  border-color: var(--accent-gold, #d4af37);
  opacity: 1;
  transform: scale(1.06);
  box-shadow: 0 2px 8px rgba(212, 175, 55, 0.35);
}

.gallery-thumb-btn img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* Footer Navigation */
.modal-footer-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  gap: 12px;
}

.nav-controls-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.footer-nav-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 8px;
  border: 1px solid rgba(203, 213, 225, 0.7);
  background: rgba(255, 255, 255, 0.75);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: var(--primary-blue, #083b66);
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.footer-nav-btn:hover:not(:disabled) {
  background: rgba(241, 245, 249, 0.9);
  border-color: var(--primary-blue, #083b66);
  transform: translateY(-1px);
}

.footer-nav-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.footer-close-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 22px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: linear-gradient(135deg, rgba(220, 38, 38, 0.94) 0%, rgba(185, 28, 28, 0.98) 100%);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: #ffffff;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 4px 16px rgba(220, 38, 38, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.4);
}

.footer-close-btn:hover {
  background: linear-gradient(135deg, #b91c1c 0%, #991b1b 100%);
  color: #ffffff;
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(220, 38, 38, 0.45);
}

/* Responsive adjustments */
@media (max-width: 640px) {
  .gallery-modal-content {
    gap: 0;
  }
  .gallery-photo-stage.tiktok-stage {
    height: 48dvh;
    min-height: 260px;
    border-radius: 8px;
  }
  .modal-story-card {
    padding: 14px 15px;
    border-radius: 12px;
  }
  .modal-story-title {
    font-size: 1.02rem;
  }
  .modal-story-desc {
    font-size: 0.88rem;
  }
  .tiktok-photo-slide {
    padding: 0;
  }
  .tiktok-slide-inner {
    width: 100%;
    height: 100%;
  }
  .tiktok-photo-img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    border-radius: 0;
  }
  .gallery-thumbs-strip {
    display: none;
  }
  .tiktok-floating-controls {
    right: 8px;
    padding: 6px 4px;
    gap: 6px;
  }
  .tiktok-chevron-btn {
    width: 32px;
    height: 32px;
  }
  .footer-nav-btn {
    padding: 6px 10px;
    font-size: 0.78rem;
  }
  .footer-close-btn {
    padding: 6px 16px;
    font-size: 0.82rem;
  }
}

.modal-footer-share-wrap {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
}

.nav-controls-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.footer-share-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid rgba(59, 130, 246, 0.45);
  background: linear-gradient(135deg, #1d4ed8 0%, #0b1c3c 100%);
  color: #ffffff;
  font-size: 0.84rem;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.footer-share-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(29, 78, 216, 0.35);
}

.photo-share-drawer {
  padding: 10px 12px;
  border-radius: 12px;
  background: rgba(15, 23, 42, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.14);
}

.photo-share-platforms {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.photo-share-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 32px;
  padding: 0 12px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
  color: #ffffff;
  text-decoration: none;
  border: 1px solid rgba(255, 255, 255, 0.18);
  cursor: pointer;
}

.photo-share-pill.fb { background: #1877f2; }
.photo-share-pill.tg { background: #0088cc; }
.photo-share-pill.ig { background: linear-gradient(135deg, #f58529 0%, #dd2a7b 55%, #8134af 100%); }
.photo-share-pill.cp-full { background: #0f766e; }
.photo-share-pill.cp { background: #334155; }

.photo-share-context {
  margin-bottom: 10px;
  padding-bottom: 8px;
  border-bottom: 1px dashed rgba(255, 255, 255, 0.16);
  text-align: left;
}

.photo-share-context-badge {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 700;
  color: #fde68a;
  background: rgba(245, 158, 11, 0.18);
  padding: 2px 8px;
  border-radius: 999px;
  margin-bottom: 4px;
}

.photo-share-context-title {
  margin: 0 0 3px;
  font-size: 0.8rem;
  font-weight: 700;
  color: #ffffff;
  line-height: 1.35;
}

.photo-share-context-desc {
  margin: 0;
  font-size: 0.74rem;
  color: #cbd5e1;
  line-height: 1.4;
}

.photo-share-hint {
  margin: 8px 0 0;
  text-align: center;
  font-size: 0.76rem;
  color: #fde68a;
}
</style>

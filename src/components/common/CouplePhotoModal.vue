<template>
  <BaseModal
    :is-open="isOpen"
    max-width="2xl"
    :scrollable="false"
    :close-title="lang === 'km' ? 'បិទ' : 'Close'"
    @close="handleClose"
  >
    <!-- Romantic Couple Modal Header -->
    <template #header>
      <header class="base-modal-header">
        <div class="base-modal-title-wrap">
          <div class="base-modal-title-row">
            <h3 class="modal-romantic-title">
              <span class="modal-h-name">{{ currentCouple.husband }}</span>
              <span class="modal-heart-wrap">
                <Heart :size="15" class="modal-heart-ico" fill="currentColor" />
              </span>
              <span class="modal-w-name">{{ currentCouple.wife }}</span>
            </h3>
            <span class="base-modal-badge">{{ coupleBadge }}</span>

            <!-- Modal Header Audio Toggle -->
            <button 
              v-if="!currentCouple.noAudio && hasAudio(currentCouple.number)" 
              type="button" 
              class="modal-audio-btn" 
              :class="{ 'is-playing': isCouplePlaying(currentCouple.number) }"
              @click.stop="toggle(currentCouple)"
              :title="isCouplePlaying(currentCouple.number) ? (lang === 'km' ? 'ផ្អាកសំឡេង' : 'Pause Audio') : (lang === 'km' ? 'ស្តាប់សំឡេង' : 'Play Audio')"
            >
              <Volume2 v-if="!isCouplePlaying(currentCouple.number)" :size="13" />
              <span v-else class="modal-audio-bars">
                <span class="bar bar1"></span>
                <span class="bar bar2"></span>
                <span class="bar bar3"></span>
              </span>
              <span>{{ isCouplePlaying(currentCouple.number) ? (lang === 'km' ? 'ផ្អាក' : 'Pause') : (lang === 'km' ? 'ស្តាប់សំឡេង' : 'Audio') }}</span>
            </button>
          </div>
          <p class="base-modal-subtitle">{{ coupleSubtitle }}</p>
          <div v-if="currentCouple.husbandRole || currentCouple.wifeRole" class="modal-couple-roles">
            <span v-if="currentCouple.husbandRole" class="modal-role-chip">• {{ currentCouple.husbandRole }}</span>
            <span v-if="currentCouple.wifeRole" class="modal-role-chip wife-chip">• {{ currentCouple.wifeRole }}</span>
          </div>
        </div>

        <button 
          type="button" 
          class="base-modal-close-btn"
          @click="handleClose"
          :title="lang === 'km' ? 'បិទ' : 'Close'"
          aria-label="Close"
        >
          <X :size="18" />
        </button>
      </header>
    </template>

    <div class="leader-modal-content">
      <!-- Main Photo Stage with Vertical TikTok-Style Snapping Feed -->
      <div class="leader-photo-stage tiktok-stage">
        <!-- TikTok Scroll Feed (Vertical Snap Scroll) -->
        <div 
          ref="tiktokFeedRef"
          class="tiktok-scroll-feed"
          @scroll.passive="onFeedScroll"
          tabindex="0"
          @keydown="handleFeedKeyDown"
        >
          <div 
            v-for="(imgSrc, pIdx) in currentGallery" 
            :key="`${currentIndex}-${pIdx}`"
            :ref="el => setSlideRef(el, pIdx)"
            class="tiktok-photo-slide"
            :class="{ 'is-active': pIdx === photoIndex }"
          >
            <div class="tiktok-slide-inner">
              <img 
                :src="imgSrc" 
                :alt="coupleTitle" 
                class="leader-large-photo tiktok-photo-img"
                loading="lazy"
                @error="onImageError"
              />
            </div>

            <!-- Quote Indicator Banner when viewing a dictionary quote -->
            <div v-if="isQuoteImage(imgSrc)" class="modal-quote-pill">
              <BookOpen :size="13" />
              <span>{{ lang === 'km' ? 'ពាក្យស្លោកគូព្រេងព្រឹទ្ធផ្លូវការ' : 'Official KouPrenGPret Motto' }}</span>
            </div>

            <!-- Slide Badge (TikTok Style) -->
            <div class="tiktok-slide-badge">
              <span class="tiktok-index-pill">{{ pIdx + 1 }} / {{ currentGallery.length }}</span>
            </div>
          </div>
        </div>

        <!-- TikTok Floating Vertical Controls (Right Side) -->
        <div v-if="currentGallery.length > 1 || totalCouples > 1" class="tiktok-floating-controls">
          <button
            type="button"
            class="tiktok-chevron-btn"
            @click="goPrevSlide"
            :title="photoIndex > 0 ? (lang === 'km' ? 'រូបមុន (អូសចុះក្រោម)' : 'Previous photo') : (lang === 'km' ? 'គូមុន' : 'Previous couple')"
            aria-label="Previous"
          >
            <ChevronUp :size="20" />
          </button>

          <span class="tiktok-floating-count">
            {{ photoIndex + 1 }}<small>/{{ currentGallery.length }}</small>
          </span>

          <button
            type="button"
            class="tiktok-chevron-btn"
            @click="goNextSlide"
            :title="photoIndex < currentGallery.length - 1 ? (lang === 'km' ? 'រូបបន្ទាប់ (អូសឡើងលើ)' : 'Next photo') : (lang === 'km' ? 'គូបន្ទាប់' : 'Next couple')"
            aria-label="Next"
          >
            <ChevronDown :size="20" />
          </button>
        </div>

        <!-- TikTok Hint (Animated Pill showing swipe hint) -->
        <Transition name="fade-hint">
          <div v-if="showSwipeHint" class="tiktok-swipe-hint">
            <span class="hint-arrows-anim">↕</span>
            <span>{{ lang === 'km' ? 'អូសឡើងលើ/ចុះក្រោម ដូច TikTok' : 'Scroll vertically like TikTok' }}</span>
          </div>
        </Transition>
      </div>

      <!-- Multiple Photos Thumbnails (if this couple has more than 1 photo) -->
      <div v-if="currentGallery.length > 1" ref="thumbsStripRef" class="couple-thumbs-strip">
        <button
          v-for="(imgSrc, idx) in currentGallery"
          :key="idx"
          :ref="el => setThumbRef(el, idx)"
          type="button"
          class="couple-thumb-btn"
          :class="{ active: idx === photoIndex, 'is-quote-thumb': isQuoteImage(imgSrc) }"
          @click="scrollToPhoto(idx)"
          :title="isQuoteImage(imgSrc) ? (lang === 'km' ? 'ពាក្យស្លោក' : 'Motto Quote') : (lang === 'km' ? 'រូបភាពទី ' + (idx + 1) : 'Photo ' + (idx + 1))"
        >
          <img :src="imgSrc" alt="Thumbnail" />
          <span v-if="isQuoteImage(imgSrc)" class="thumb-quote-tag">
            {{ lang === 'km' ? 'ស្លោក' : 'Quote' }}
          </span>
        </button>
      </div>

      <!-- Modal Voice Audio Player if this couple has audio -->
      <div v-if="!currentCouple.noAudio && hasAudio(currentCouple.number)" class="modal-couple-audio-bar">
        <button 
          type="button" 
          class="modal-audio-circle-play"
          @click="toggle(currentCouple)"
          :title="isCouplePlaying(currentCouple.number) ? (lang === 'km' ? 'ផ្អាកសំឡេង' : 'Pause') : (lang === 'km' ? 'ស្តាប់សំឡេង' : 'Play')"
        >
          <Pause v-if="isCouplePlaying(currentCouple.number)" :size="15" fill="currentColor" />
          <Play v-else :size="15" fill="currentColor" />
        </button>
        
        <div class="modal-audio-timeline">
          <div class="modal-audio-top-label">
            <span class="modal-audio-title">
              <Volume2 :size="13" class="modal-audio-ico" />
              <span>{{ lang === 'km' ? 'សំឡេងបទពិសោធន៍ជីវិតគូ' : 'Couple Story Audio' }}</span>
            </span>
            <span class="modal-audio-time">
              {{ isCoupleActive(currentCouple.number) ? formattedCurrentTime : '00:00' }} / 
              {{ isCoupleActive(currentCouple.number) ? formattedDuration : '--:--' }}
            </span>
          </div>
          <div class="modal-scrubber-track" @click="handleModalScrubber">
            <div 
              class="modal-scrubber-fill" 
              :style="{ width: isCoupleActive(currentCouple.number) ? progress + '%' : '0%' }"
            ></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Footer Controls -->
    <template #footer>
      <div class="couple-modal-footer-wrap">
        <div v-if="isCoupleShareOpen || coupleCopiedState" class="couple-share-drawer">
          <div class="couple-share-context">
            <span class="couple-share-badge">{{ coupleBadge }}</span>
            <p class="couple-share-title">{{ coupleShareTitle }}</p>
            <p class="couple-share-desc">{{ coupleSubtitle }}</p>
          </div>
          <div class="couple-share-platforms">
            <a :href="facebookCoupleShareHref" target="_blank" rel="noopener noreferrer" class="couple-share-pill fb" @click="onFacebookCoupleShare">Facebook</a>
            <a :href="telegramCoupleShareHref" target="_blank" rel="noopener noreferrer" class="couple-share-pill tg">
              <Send :size="12" />
              <span>Telegram</span>
            </a>
            <button type="button" class="couple-share-pill ig" @click="shareCoupleInstagramOrMore">Instagram</button>
            <button type="button" class="couple-share-pill cp-full" @click="copyCoupleCaptionAndLink()">
              <Check v-if="coupleCopiedState === 'caption'" :size="12" />
              <Copy v-else :size="12" />
              <span>{{ coupleCopiedState === 'caption' ? (lang === 'km' ? 'បានចម្លងអត្ថបទ!' : 'Copied!') : (lang === 'km' ? 'អត្ថបទ & Link' : 'Caption + Link') }}</span>
            </button>
            <button type="button" class="couple-share-pill cp" @click="copyCoupleShareLink()">
              <Check v-if="coupleCopiedState === 'copied'" :size="12" />
              <Copy v-else :size="12" />
              <span>{{ coupleCopiedState === 'copied' ? (lang === 'km' ? 'បានចម្លង!' : 'Copied!') : (lang === 'km' ? 'ចម្លង Link' : 'Copy Link') }}</span>
            </button>
          </div>
          <p v-if="coupleCopiedState === 'instagram'" class="couple-share-hint">
            {{ lang === 'km' ? 'បានចម្លងអត្ថបទ & Link គូនេះរួចរាល់! សូមបិទភ្ជាប់ក្នុង Instagram។' : 'Couple caption & link copied! Paste in Instagram to share.' }}
          </p>
        </div>

        <div class="modal-footer-nav">
          <div class="nav-controls-left">
            <button 
              v-if="totalCouples > 1"
              type="button"
              class="footer-nav-btn"
              @click="goPrevCouple"
              :title="lang === 'km' ? 'គូមុន' : 'Previous Couple'"
            >
              <ChevronUp :size="16" />
              <span>{{ lang === 'km' ? 'គូមុន' : 'Previous' }}</span>
            </button>
            <button 
              v-if="totalCouples > 1"
              type="button"
              class="footer-nav-btn"
              @click="goNextCouple"
              :title="lang === 'km' ? 'គូបន្ទាប់' : 'Next Couple'"
            >
              <span>{{ lang === 'km' ? 'គូបន្ទាប់' : 'Next' }}</span>
              <ChevronDown :size="16" />
            </button>
          </div>

          <div class="nav-controls-right">
            <button
              type="button"
              class="footer-share-btn"
              @click="isCoupleShareOpen = !isCoupleShareOpen"
              :title="lang === 'km' ? 'ចែករំលែកគូនេះ' : 'Share this couple'"
            >
              <Share2 :size="15" />
              <span>{{ lang === 'km' ? 'ចែករំលែក' : 'Share' }}</span>
            </button>

            <button 
              type="button" 
              class="footer-close-btn"
              @click="handleClose"
            >
              {{ lang === 'km' ? 'បិទ' : 'Close' }}
            </button>
          </div>
        </div>
      </div>
    </template>
  </BaseModal>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue';
import { useLanguage } from '../../composables/useLanguage.js';
import { getPublicShareOrigin, appendShareImgParam, buildFacebookShareUrl, buildReadMoreCaption, copyCaptionForFacebook } from '../../utils/shareUrl.js';
import { useCoupleAudio } from '../../composables/useCoupleAudio.js';
import BaseModal from './BaseModal.vue';
import { ChevronUp, ChevronDown, Heart, X, Volume2, Play, Pause, BookOpen, Share2, Send, Copy, Check } from 'lucide-vue-next';
import { getCouplePrimaryImage, getCoupleGalleryImages } from '../../assets/images/kou-prengpret/index.js';

function isQuoteImage(src) {
  if (!src || typeof src !== 'string') return false;
  return src.includes('quote-') || src.includes('quotes');
}

const {
  hasAudio,
  isPlaying,
  userPaused,
  isCouplePlaying,
  isCoupleActive,
  formattedCurrentTime,
  formattedDuration,
  progress,
  updateActiveCouple,
  play,
  pause,
  toggle,
  seek
} = useCoupleAudio();

function handleModalScrubber(event) {
  const rect = event.currentTarget.getBoundingClientRect();
  const clickX = event.clientX - rect.left;
  const percent = Math.max(0, Math.min(100, (clickX / rect.width) * 100));
  seek(percent);
}

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  initialIndex: {
    type: Number,
    default: 0
  },
  couples: {
    type: Array,
    default: () => []
  },
  galleryResolver: {
    type: Function,
    default: null
  },
  primaryResolver: {
    type: Function,
    default: null
  },
  shareBasePath: {
    type: String,
    default: '/kou-prengpret/activities'
  },
  initialShareOpen: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['close', 'change']);
const { lang } = useLanguage();

const currentIndex = ref(props.initialIndex);
const photoIndex = ref(0);
const tiktokFeedRef = ref(null);
const thumbsStripRef = ref(null);
const slideRefs = ref([]);
const thumbRefs = ref([]);
const showSwipeHint = ref(true);
const isCoupleShareOpen = ref(false);
const coupleCopiedState = ref('');
let coupleCopyTimer = null;

watch(() => props.isOpen, (open) => {
  if (open) {
    isCoupleShareOpen.value = !!props.initialShareOpen;
  } else {
    isCoupleShareOpen.value = false;
    coupleCopiedState.value = '';
  }
});

const coupleShareTitle = computed(() => {
  const c = currentCouple.value;
  if (!c) return 'គូព្រេងព្រឹទ្ធ | KouPrenGPret';
  return `${c.husband || ''} ♥ ${c.wife || ''}`.trim();
});

const coupleShareUrl = computed(() => {
  const base = getPublicShareOrigin();
  const c = currentCouple.value;
  const num = c?.number ?? currentIndex.value;
  const baseLink = `${base}${props.shareBasePath}?couple=${encodeURIComponent(String(num))}`;
  const url = photoIndex.value > 0 ? `${baseLink}&photo=${photoIndex.value + 1}` : baseLink;
  const rawSrc = currentGallery.value[photoIndex.value] || '';
  return appendShareImgParam(url, rawSrc, props.shareBasePath);
});

const coupleShareText = computed(() =>
  `${coupleShareTitle.value} (${coupleBadge.value})\n${coupleSubtitle.value}`
);

const facebookCoupleShareHref = computed(() =>
  buildFacebookShareUrl(coupleShareUrl.value, buildReadMoreCaption(coupleShareTitle.value, coupleSubtitle.value))
);

const onFacebookCoupleShare = () => {
  copyCaptionForFacebook(buildReadMoreCaption(coupleShareTitle.value, coupleSubtitle.value, coupleShareUrl.value));
};

const telegramCoupleShareHref = computed(() =>
  `https://t.me/share/url?url=${encodeURIComponent(coupleShareUrl.value)}&text=${encodeURIComponent(coupleShareText.value)}`
);

const flashCoupleCopied = (mode) => {
  coupleCopiedState.value = mode;
  if (coupleCopyTimer) clearTimeout(coupleCopyTimer);
  coupleCopyTimer = setTimeout(() => { coupleCopiedState.value = ''; }, 2800);
};

const copyCoupleShareLink = async (mode = 'copied') => {
  try { await navigator.clipboard?.writeText(coupleShareUrl.value); } catch { /* ignore */ }
  flashCoupleCopied(mode);
};

const copyCoupleCaptionAndLink = async (mode = 'caption') => {
  try { await navigator.clipboard?.writeText(`${coupleShareText.value}\n\n${coupleShareUrl.value}`); } catch { /* ignore */ }
  flashCoupleCopied(mode);
};

const shareCoupleInstagramOrMore = async () => {
  if (typeof navigator !== 'undefined' && navigator.share) {
    try {
      await navigator.share({
        title: coupleShareTitle.value,
        text: coupleShareText.value,
        url: coupleShareUrl.value
      });
      return;
    } catch { /* fallback */ }
  }
  await copyCoupleCaptionAndLink('instagram');
};

let isProgrammaticScroll = false;
let scrollDebounceTimer = null;

function setSlideRef(el, idx) {
  if (el) {
    slideRefs.value[idx] = el;
  }
}

function setThumbRef(el, idx) {
  if (el) {
    thumbRefs.value[idx] = el;
  }
}

function onImageError(e) {
  e.target.style.display = 'none';
}

const totalCouples = computed(() => props.couples.length);
const currentCouple = computed(() => props.couples[currentIndex.value] || {});

// Current couple gallery photos
const currentGallery = computed(() => {
  if (!currentCouple.value) return [];
  if (Array.isArray(currentCouple.value.gallery) && currentCouple.value.gallery.length > 0) {
    return currentCouple.value.gallery;
  }
  if (typeof props.galleryResolver === 'function' && currentCouple.value.number !== undefined) {
    const res = props.galleryResolver(currentCouple.value.number);
    if (res && res.length > 0) return res;
  }
  if (currentCouple.value.number !== undefined && currentCouple.value.number !== null) {
    const gallery = getCoupleGalleryImages(currentCouple.value.number);
    if (gallery && gallery.length > 0) return gallery;
    const primary = getCouplePrimaryImage(currentCouple.value.number);
    return primary ? [primary] : [];
  }
  return currentCouple.value.image ? [currentCouple.value.image] : [];
});

// Title with Husband & Wife names
const coupleTitle = computed(() => {
  const c = currentCouple.value;
  if (!c || !c.husband) return '';
  return `${c.husband} & ${c.wife}`;
});

const coupleSubtitle = computed(() => {
  const c = currentCouple.value;
  if (!c) return '';
  if (c.isFounder) {
    return c.orderLabel || (lang.value === 'km'
      ? 'ស្ថាបនិក និងប្រធានក្រុមប្រឹក្សាភិបាល'
      : 'Founder & Chairman');
  }
  if (!c.orderLabel) return '';
  return c.date ? `${c.orderLabel} • ${c.date}` : c.orderLabel;
});

const coupleBadge = computed(() => {
  const c = currentCouple.value;
  if (!c) return '';
  if (c.isFounder) {
    return c.orderLabel || (lang.value === 'km'
      ? 'ស្ថាបនិក និងប្រធានក្រុមប្រឹក្សាភិបាល'
      : 'Founder & Chairman');
  }
  const hasFounder = props.couples.some(cp => cp.isFounder);
  const actualIndex = hasFounder ? currentIndex.value : currentIndex.value + 1;
  const actualTotal = hasFounder ? totalCouples.value - 1 : totalCouples.value;
  return `${actualIndex} / ${actualTotal}`;
});

function scrollToPhoto(idx, smooth = true) {
  if (idx < 0 || idx >= currentGallery.value.length) return;
  photoIndex.value = idx;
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

function onFeedScroll() {
  if (isProgrammaticScroll || !tiktokFeedRef.value) return;
  if (showSwipeHint.value) {
    showSwipeHint.value = false;
  }

  const container = tiktokFeedRef.value;
  const slideHeight = container.clientHeight;
  if (!slideHeight) return;

  const newIndex = Math.round(container.scrollTop / slideHeight);
  if (newIndex >= 0 && newIndex < currentGallery.value.length && newIndex !== photoIndex.value) {
    photoIndex.value = newIndex;
    scrollActiveThumbIntoView(newIndex);
  }
}

const goPrevCouple = () => {
  if (totalCouples.value <= 1) return;
  currentIndex.value = (currentIndex.value - 1 + totalCouples.value) % totalCouples.value;
  photoIndex.value = 0;
  emit('change', currentIndex.value);
  nextTick(() => {
    scrollToPhoto(0, false);
  });
  if (currentCouple.value && !currentCouple.value.noAudio) {
    if (isPlaying.value && !userPaused.value) {
      play(currentCouple.value);
    } else {
      updateActiveCouple(currentCouple.value);
    }
  }
};

const goNextCouple = () => {
  if (totalCouples.value <= 1) return;
  currentIndex.value = (currentIndex.value + 1) % totalCouples.value;
  photoIndex.value = 0;
  emit('change', currentIndex.value);
  nextTick(() => {
    scrollToPhoto(0, false);
  });
  if (currentCouple.value && !currentCouple.value.noAudio) {
    if (isPlaying.value && !userPaused.value) {
      play(currentCouple.value);
    } else {
      updateActiveCouple(currentCouple.value);
    }
  }
};

const goPrevSlide = () => {
  if (photoIndex.value > 0) {
    scrollToPhoto(photoIndex.value - 1);
  } else {
    goPrevCouple();
  }
};

const goNextSlide = () => {
  if (photoIndex.value < currentGallery.value.length - 1) {
    scrollToPhoto(photoIndex.value + 1);
  } else {
    goNextCouple();
  }
};

function handleFeedKeyDown(e) {
  if (e.key === 'ArrowDown' || e.key === 'PageDown') {
    e.preventDefault();
    goNextSlide();
  } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
    e.preventDefault();
    goPrevSlide();
  }
}

const handleKeyDown = (e) => {
  if (!props.isOpen) return;
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    goNextSlide();
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    goPrevSlide();
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    goNextCouple();
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    goPrevCouple();
  }
};

const handleClose = () => {
  emit('close');
};

watch(() => props.initialIndex, (newIdx) => {
  currentIndex.value = newIdx;
  photoIndex.value = 0;
  if (currentCouple.value && !currentCouple.value.noAudio) {
    updateActiveCouple(currentCouple.value);
  }
  if (props.isOpen) {
    nextTick(() => scrollToPhoto(0, false));
  }
});

watch(() => props.isOpen, (open) => {
  if (open) {
    currentIndex.value = props.initialIndex;
    photoIndex.value = 0;
    showSwipeHint.value = true;
    setTimeout(() => {
      showSwipeHint.value = false;
    }, 4000);
    if (currentCouple.value && !currentCouple.value.noAudio) {
      play(currentCouple.value);
    }
    nextTick(() => {
      scrollToPhoto(0, false);
    });
    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', handleKeyDown);
    }
  } else {
    if (typeof window !== 'undefined') {
      window.removeEventListener('keydown', handleKeyDown);
    }
  }
});

onMounted(() => {
  if (props.isOpen) {
    nextTick(() => scrollToPhoto(0, false));
    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', handleKeyDown);
    }
  }
});

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeyDown);
  }
});
</script>

<style scoped>
/* Romantic Header Styling */
.base-modal-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 24px 14px;
  border-bottom: 1px solid rgba(226, 232, 240, 0.7);
  background: #ffffff;
}
.base-modal-title-wrap {
  flex: 1;
  min-width: 0;
}
.base-modal-title-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}
.modal-romantic-title {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 1.16rem;
  font-weight: 800;
  margin: 0;
  line-height: 1.35;
}
.modal-h-name {
  color: #1e3a8a;
}
.modal-heart-wrap {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #e11d48;
}
.modal-heart-ico {
  animation: subtleHeartbeat 2.8s ease-in-out infinite;
}
.modal-w-name {
  color: #9f1239;
}
.base-modal-badge {
  font-size: 0.76rem;
  padding: 3px 9px;
  background: #fef3c7;
  color: #b45309;
  border-radius: 12px;
  font-weight: 700;
}
.base-modal-subtitle {
  font-size: 0.82rem;
  color: #64748b;
  margin: 4px 0 0 0;
}
.base-modal-close-btn {
  background: none;
  border: none;
  color: #64748b;
  cursor: pointer;
  padding: 6px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-fast);
}
.base-modal-close-btn:hover {
  background: #fee2e2;
  color: #dc2626;
}

/* Modal Audio Button in Header */
.modal-audio-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  background: #f1f5f9;
  border: 1px solid #cbd5e1;
  color: var(--primary-blue);
  border-radius: 14px;
  font-size: 0.74rem;
  font-weight: 700;
  cursor: pointer;
  transition: all var(--transition-fast);
}
.modal-audio-btn:hover {
  background: #e2e8f0;
  color: #0f172a;
}
.modal-audio-btn.is-playing {
  background: linear-gradient(135deg, #e0e7ff 0%, #ede9fe 100%);
  border-color: #a5b4fc;
  color: #4338ca;
  box-shadow: 0 2px 6px rgba(99, 102, 241, 0.2);
}
.modal-audio-bars {
  display: inline-flex;
  align-items: flex-end;
  gap: 2px;
  height: 11px;
}
.modal-audio-bars .bar {
  width: 2px;
  background: currentColor;
  border-radius: 1px;
  animation: eqBounceModal 0.9s ease-in-out infinite alternate;
}
.modal-audio-bars .bar1 {
  height: 35%;
  animation-delay: 0.1s;
}
.modal-audio-bars .bar2 {
  height: 100%;
  animation-delay: 0.35s;
}
.modal-audio-bars .bar3 {
  height: 60%;
  animation-delay: 0.2s;
}
@keyframes eqBounceModal {
  0% { height: 25%; }
  100% { height: 100%; }
}

/* Modal Voice Audio Player Bar */
.modal-couple-audio-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 4px 4px 2px 4px;
  padding: 8px 14px;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  flex-shrink: 0;
}
.modal-audio-circle-play {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--primary-blue);
  color: #ffffff;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all var(--transition-fast);
  box-shadow: 0 2px 6px rgba(0, 45, 92, 0.2);
}
.modal-audio-circle-play:hover {
  background: #001f3f;
  transform: scale(1.06);
}
.modal-audio-timeline {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}
.modal-audio-top-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.74rem;
}
.modal-audio-title {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-weight: 700;
  color: var(--primary-blue);
}
.modal-audio-ico {
  color: #d4af37;
}
.modal-audio-time {
  font-weight: 600;
  color: #64748b;
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
}
.modal-scrubber-track {
  width: 100%;
  height: 6px;
  background: #cbd5e1;
  border-radius: 6px;
  overflow: hidden;
  cursor: pointer;
  position: relative;
  transition: height 0.15s ease;
}
.modal-scrubber-track:hover {
  height: 8px;
}
.modal-scrubber-fill {
  height: 100%;
  background: linear-gradient(90deg, #d4af37 0%, #e11d48 100%);
  border-radius: 6px;
  transition: width 0.1s linear;
}

@keyframes subtleHeartbeat {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.15); }
}

.leader-modal-content {
  display: flex;
  flex-direction: column;
  gap: 8px;
  height: 100%;
  overflow: hidden;
}

/* Stage & Photo (TikTok-Style Vertical Reel Stage) */
.leader-photo-stage.tiktok-stage {
  position: relative;
  display: flex;
  flex-direction: column;
  background: #125535;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 12px 36px rgba(18, 85, 53, 0.3), inset 0 1px 2px rgba(255, 255, 255, 0.15);
  flex: 1 1 auto;
  min-height: 0;
  height: calc(84vh - 170px);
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

.modal-quote-pill {
  position: absolute;
  top: 14px;
  right: 14px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  background: rgba(184, 134, 11, 0.92);
  color: #ffffff;
  border-radius: 20px;
  font-size: 0.74rem;
  font-weight: 700;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  z-index: 4;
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
  background: rgba(15, 23, 42, 0.75);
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
  background: rgba(15, 23, 42, 0.65);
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

.tiktok-chevron-btn:hover {
  background: var(--accent-gold);
  color: var(--primary-dark);
  border-color: var(--accent-gold);
  transform: scale(1.1);
  box-shadow: 0 4px 14px rgba(212, 175, 55, 0.45);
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
  transition: opacity 0.3s ease;
}
.fade-hint-enter-from,
.fade-hint-leave-to {
  opacity: 0;
}

/* Thumbs strip for couples with multiple photos */
.couple-thumbs-strip {
  display: flex;
  gap: 8px;
  justify-content: center;
  overflow-x: auto;
  padding: 4px 0 2px 0;
  flex-shrink: 0;
}

.couple-thumb-btn {
  width: 46px;
  height: 46px;
  border-radius: 8px;
  overflow: hidden;
  border: 2px solid #e2e8f0;
  background: none;
  cursor: pointer;
  padding: 0;
  opacity: 0.65;
  transition: all var(--transition-fast);
  flex-shrink: 0;
}

.couple-thumb-btn.active {
  border-color: var(--accent-gold);
  opacity: 1;
  transform: scale(1.06);
  box-shadow: 0 2px 8px rgba(212, 175, 55, 0.3);
}

.couple-thumb-btn img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.couple-thumb-btn.is-quote-thumb {
  position: relative;
  border-color: rgba(212, 160, 23, 0.5);
}

.thumb-quote-tag {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(184, 134, 11, 0.95);
  color: #ffffff;
  font-size: 0.6rem;
  font-weight: 700;
  text-align: center;
  padding: 1px 0;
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
  color: var(--primary-blue);
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.footer-nav-btn:hover {
  background: rgba(241, 245, 249, 0.9);
  border-color: var(--primary-blue);
  transform: translateY(-1px);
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
  transition: all var(--transition-fast);
  box-shadow: 0 4px 16px rgba(220, 38, 38, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.4);
}

.footer-close-btn:hover {
  background: linear-gradient(135deg, #b91c1c 0%, #991b1b 100%);
  color: #ffffff;
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(220, 38, 38, 0.45);
}

@media (max-width: 640px) {
  .leader-modal-content {
    gap: 6px;
  }
  .leader-photo-stage.tiktok-stage {
    border-radius: 10px;
    height: 100%;
    flex: 1 1 auto;
    min-height: 260px;
  }
  .tiktok-slide-inner {
    padding: 6px;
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
  .tiktok-floating-count {
    font-size: 0.72rem;
  }
  .tiktok-swipe-hint {
    bottom: 12px;
    font-size: 0.72rem;
    padding: 5px 12px;
  }
  .couple-thumb-btn {
    width: 38px;
    height: 38px;
  }
}

.couple-modal-footer-wrap {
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
  padding: 8px 15px;
  border-radius: 999px;
  border: 1px solid rgba(59, 130, 246, 0.45);
  background: linear-gradient(135deg, #1d4ed8 0%, #0b1c3c 100%);
  color: #ffffff;
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
}

.couple-share-drawer {
  padding: 10px 12px;
  border-radius: 12px;
  background: rgba(15, 23, 42, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.14);
}

.couple-share-context {
  margin-bottom: 8px;
  padding-bottom: 8px;
  border-bottom: 1px dashed rgba(255, 255, 255, 0.16);
  text-align: left;
}

.couple-share-badge {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 700;
  color: #fde68a;
  margin-bottom: 3px;
}

.couple-share-title {
  margin: 0 0 2px;
  font-size: 0.82rem;
  font-weight: 700;
  color: #ffffff;
}

.couple-share-desc {
  margin: 0;
  font-size: 0.74rem;
  color: #cbd5e1;
}

.couple-share-platforms {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 7px;
}

.couple-share-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 31px;
  padding: 0 11px;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 700;
  color: #ffffff;
  text-decoration: none;
  border: 1px solid rgba(255, 255, 255, 0.18);
  cursor: pointer;
}

.couple-share-pill.fb { background: #1877f2; }
.couple-share-pill.tg { background: #0088cc; }
.couple-share-pill.ig { background: linear-gradient(135deg, #f58529 0%, #dd2a7b 55%, #8134af 100%); }
.couple-share-pill.cp-full { background: #0f766e; }
.couple-share-pill.cp { background: #334155; }

.couple-share-hint {
  margin: 7px 0 0;
  text-align: center;
  font-size: 0.75rem;
  color: #fde68a;
}

.modal-couple-roles {
  display: flex;
  flex-direction: column;
  gap: 3px;
  margin-top: 5px;
}

.modal-role-chip {
  font-size: 0.76rem;
  line-height: 1.45;
  color: #334155;
  font-weight: 500;
}

.modal-role-chip.wife-chip {
  color: #7c2d12;
}
</style>

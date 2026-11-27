<template>
  <BaseModal
    :is-open="isOpen"
    :title="currentMember?.name"
    :subtitle="currentMember?.position"
    :badge="totalMembers > 0 ? `${currentIndex + 1} / ${totalMembers}` : ''"
    max-width="2xl"
    :scrollable="false"
    :close-title="lang === 'km' ? 'បិទ' : 'Close'"
    @close="handleClose"
  >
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
            v-for="(member, mIdx) in members" 
            :key="mIdx"
            :ref="el => setSlideRef(el, mIdx)"
            class="tiktok-photo-slide"
            :class="{ 'is-active': mIdx === currentIndex }"
          >
            <div class="tiktok-slide-inner">
              <img 
                :src="getMemberImage(mIdx, member)" 
                :alt="member?.name || 'Leader'" 
                class="leader-large-photo tiktok-photo-img"
                loading="lazy"
                @error="onImageError"
              />
            </div>

            <!-- Floating Member Info & Index Badge (TikTok Style) -->
            <div class="tiktok-slide-badge">
              <span class="tiktok-index-pill">{{ mIdx + 1 }} / {{ totalMembers }}</span>
            </div>
          </div>
        </div>

        <!-- TikTok Floating Vertical Controls (Right Side) -->
        <div v-if="totalMembers > 1" class="tiktok-floating-controls">
          <button
            type="button"
            class="tiktok-chevron-btn"
            :disabled="currentIndex === 0"
            @click="scrollToIndex(currentIndex - 1)"
            :title="lang === 'km' ? 'រូបភាពមុន (អូសចុះក្រោម)' : 'Previous leader (Scroll Down)'"
            aria-label="Previous Leader"
          >
            <ChevronUp :size="20" />
          </button>

          <span class="tiktok-floating-count">
            {{ currentIndex + 1 }}<small>/{{ totalMembers }}</small>
          </span>

          <button
            type="button"
            class="tiktok-chevron-btn"
            :disabled="currentIndex === totalMembers - 1"
            @click="scrollToIndex(currentIndex + 1)"
            :title="lang === 'km' ? 'រូបភាពបន្ទាប់ (អូសឡើងលើ)' : 'Next leader (Scroll Up)'"
            aria-label="Next Leader"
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

      <!-- Multiple Leaders Thumbnails Strip -->
      <div v-if="totalMembers > 1" ref="thumbsStripRef" class="strip-thumbnails-scroll">
        <button
          v-for="(member, mIdx) in members"
          :key="mIdx"
          :ref="el => setThumbRef(el, mIdx)"
          type="button"
          class="workshop-thumb-btn"
          :class="{ active: mIdx === currentIndex }"
          @click="scrollToIndex(mIdx)"
          :title="member?.name || `Leader ${mIdx + 1}`"
        >
          <img :src="getMemberImage(mIdx, member)" :alt="member?.name || 'Leader'" />
        </button>
      </div>
    </div>

    <!-- Modal Footer Controls -->
    <template #footer>
      <div class="modal-footer-nav">
        <div class="nav-controls-left">
          <button 
            v-if="totalMembers > 1"
            type="button"
            class="footer-nav-btn"
            :disabled="currentIndex === 0"
            @click="scrollToIndex(currentIndex - 1)"
            :title="lang === 'km' ? 'ថយក្រោយ' : 'Previous'"
          >
            <ChevronUp :size="16" />
            <span>{{ lang === 'km' ? 'ថយក្រោយ' : 'Previous' }}</span>
          </button>
          <button 
            v-if="totalMembers > 1"
            type="button"
            class="footer-nav-btn"
            :disabled="currentIndex === totalMembers - 1"
            @click="scrollToIndex(currentIndex + 1)"
            :title="lang === 'km' ? 'បន្ទាប់' : 'Next'"
          >
            <span>{{ lang === 'km' ? 'បន្ទាប់' : 'Next' }}</span>
            <ChevronDown :size="16" />
          </button>
        </div>

        <button 
          type="button" 
          class="footer-close-btn"
          @click="handleClose"
        >
          {{ lang === 'km' ? 'បិទ' : 'Close' }}
        </button>
      </div>
    </template>
  </BaseModal>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue';
import { useLanguage } from '../../composables/useLanguage.js';
import BaseModal from './BaseModal.vue';
import { ChevronUp, ChevronDown } from 'lucide-vue-next';

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  initialIndex: {
    type: Number,
    default: 0
  },
  members: {
    type: Array,
    default: () => []
  },
  memberImages: {
    type: Array,
    default: () => []
  }
});

const emit = defineEmits(['close', 'change']);
const { lang } = useLanguage();

const currentIndex = ref(props.initialIndex);
const tiktokFeedRef = ref(null);
const thumbsStripRef = ref(null);
const slideRefs = ref([]);
const thumbRefs = ref([]);
const showSwipeHint = ref(true);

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

const totalMembers = computed(() => props.members.length);
const currentMember = computed(() => props.members[currentIndex.value] || {});

function getMemberImage(idx, member) {
  if (props.memberImages && props.memberImages[idx]) {
    return props.memberImages[idx];
  }
  return member?.image || '';
}

function onImageError(e) {
  e.target.style.display = 'none';
}

function scrollToIndex(idx, smooth = true) {
  if (idx < 0 || idx >= totalMembers.value) return;
  currentIndex.value = idx;
  showSwipeHint.value = false;
  emit('change', idx);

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
  if (newIndex >= 0 && newIndex < totalMembers.value && newIndex !== currentIndex.value) {
    currentIndex.value = newIndex;
    emit('change', newIndex);
    scrollActiveThumbIntoView(newIndex);
  }
}

function handleFeedKeyDown(e) {
  if (e.key === 'ArrowDown' || e.key === 'PageDown') {
    e.preventDefault();
    scrollToIndex(currentIndex.value + 1);
  } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
    e.preventDefault();
    scrollToIndex(currentIndex.value - 1);
  }
}

const handleKeyDown = (e) => {
  if (!props.isOpen) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
    e.preventDefault();
    scrollToIndex(currentIndex.value + 1);
  } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
    e.preventDefault();
    scrollToIndex(currentIndex.value - 1);
  }
};

const handleClose = () => {
  emit('close');
};

watch(() => props.initialIndex, (newIdx) => {
  currentIndex.value = newIdx;
  if (props.isOpen) {
    nextTick(() => scrollToIndex(newIdx, false));
  }
});

watch(() => props.isOpen, (open) => {
  if (open) {
    currentIndex.value = props.initialIndex;
    showSwipeHint.value = true;
    setTimeout(() => {
      showSwipeHint.value = false;
    }, 4000);
    nextTick(() => {
      scrollToIndex(props.initialIndex, false);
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
    nextTick(() => scrollToIndex(props.initialIndex, false));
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
.leader-modal-content {
  display: flex;
  flex-direction: column;
  gap: 10px;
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
  height: calc(84vh - 140px);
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

.tiktok-chevron-btn:hover:not(:disabled) {
  background: var(--accent-gold);
  color: var(--primary-dark);
  border-color: var(--accent-gold);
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
  transition: opacity 0.3s ease;
}
.fade-hint-enter-from,
.fade-hint-leave-to {
  opacity: 0;
}

/* Thumbnails Strip */
.strip-thumbnails-scroll {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding: 4px 2px 6px 2px;
  scroll-behavior: smooth;
  scrollbar-width: thin;
  justify-content: center;
  flex-shrink: 0;
}

.strip-thumbnails-scroll::-webkit-scrollbar {
  height: 4px;
}
.strip-thumbnails-scroll::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 4px;
}

.workshop-thumb-btn {
  width: 58px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 6px;
  overflow: hidden;
  border: 2px solid transparent;
  background: #0f172a;
  cursor: pointer;
  padding: 0;
  opacity: 0.6;
  transition: all 0.2s ease;
}

.workshop-thumb-btn:hover {
  opacity: 0.9;
  transform: translateY(-2px);
}

.workshop-thumb-btn.active {
  opacity: 1;
  border-color: var(--accent-gold);
  transform: scale(1.06);
  box-shadow: 0 2px 8px rgba(212, 175, 55, 0.35);
}

.workshop-thumb-btn img {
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
  color: var(--primary-blue);
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.footer-nav-btn:hover:not(:disabled) {
  background: rgba(241, 245, 249, 0.9);
  border-color: var(--primary-blue);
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
    min-height: 280px;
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
  .workshop-thumb-btn {
    width: 48px;
    height: 36px;
  }
}
</style>

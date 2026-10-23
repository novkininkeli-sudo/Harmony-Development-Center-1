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
          </div>
          <p class="base-modal-subtitle">{{ coupleSubtitle }}</p>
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
    <div 
      class="leader-modal-content"
      @touchstart.passive="handleTouchStart"
      @touchend.passive="handleTouchEnd"
    >
      <!-- Main Photo Frame with Chevrons (Identical to Structure LeaderPhotoModal) -->
      <div class="leader-photo-stage">
        <!-- Prev Button -->
        <button
          v-if="totalCouples > 1 || currentGallery.length > 1"
          type="button"
          class="stage-chevron-btn stage-chevron-prev"
          @click="goPrev"
          :title="lang === 'km' ? 'រូបភាពមុន' : 'Previous'"
          aria-label="Previous"
        >
          <ChevronLeft :size="22" />
        </button>

        <!-- Main Photo -->
        <div class="photo-viewport">
          <Transition name="photo-fade" mode="out-in">
            <img 
              :key="currentImageSrc"
              :src="currentImageSrc" 
              :alt="coupleTitle" 
              class="leader-large-photo"
            />
          </Transition>
        </div>

        <!-- Next Button -->
        <button
          v-if="totalCouples > 1 || currentGallery.length > 1"
          type="button"
          class="stage-chevron-btn stage-chevron-next"
          @click="goNext"
          :title="lang === 'km' ? 'រូបភាពបន្ទាប់' : 'Next'"
          aria-label="Next"
        >
          <ChevronRight :size="22" />
        </button>
      </div>

      <!-- Multiple Photos Thumbnails (if this couple has more than 1 photo) -->
      <div v-if="currentGallery.length > 1" class="couple-thumbs-strip">
        <button
          v-for="(imgSrc, idx) in currentGallery"
          :key="idx"
          type="button"
          class="couple-thumb-btn"
          :class="{ active: idx === photoIndex }"
          @click="photoIndex = idx"
          :title="lang === 'km' ? 'រូបភាពទី ' + (idx + 1) : 'Photo ' + (idx + 1)"
        >
          <img :src="imgSrc" alt="Thumbnail" />
        </button>
      </div>
    </div>

    <!-- Modal Footer Controls (Identical to Structure LeaderPhotoModal) -->
    <template #footer>
      <div class="modal-footer-nav">
        <div class="nav-controls-left">
          <button 
            v-if="totalCouples > 1"
            type="button"
            class="footer-nav-btn"
            @click="goPrevCouple"
            :title="lang === 'km' ? 'គូមុន' : 'Previous Couple'"
          >
            <ChevronLeft :size="16" />
            <span>{{ lang === 'km' ? 'ថយក្រោយ' : 'Previous' }}</span>
          </button>
          <button 
            v-if="totalCouples > 1"
            type="button"
            class="footer-nav-btn"
            @click="goNextCouple"
            :title="lang === 'km' ? 'គូបន្ទាប់' : 'Next Couple'"
          >
            <span>{{ lang === 'km' ? 'បន្ទាប់' : 'Next' }}</span>
            <ChevronRight :size="16" />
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
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import BaseModal from './BaseModal.vue';
import { ChevronLeft, ChevronRight, Heart, X } from 'lucide-vue-next';
import { getCouplePrimaryImage, getCoupleGalleryImages } from '../../assets/images/kou-prengpret/index.js';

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
  }
});

const emit = defineEmits(['close', 'change']);
const { lang } = useLanguage();

const currentIndex = ref(props.initialIndex);
const photoIndex = ref(0);

watch(() => props.initialIndex, (newIdx) => {
  currentIndex.value = newIdx;
  photoIndex.value = 0;
});

watch(() => props.isOpen, (open) => {
  if (open) {
    currentIndex.value = props.initialIndex;
    photoIndex.value = 0;
    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', handleKeyDown);
    }
  } else {
    if (typeof window !== 'undefined') {
      window.removeEventListener('keydown', handleKeyDown);
    }
  }
});

const totalCouples = computed(() => props.couples.length);
const currentCouple = computed(() => props.couples[currentIndex.value] || {});

// Current couple gallery photos
const currentGallery = computed(() => {
  if (!currentCouple.value || currentCouple.value.number === undefined || currentCouple.value.number === null) return [];
  const gallery = getCoupleGalleryImages(currentCouple.value.number);
  if (gallery && gallery.length > 0) return gallery;
  const primary = getCouplePrimaryImage(currentCouple.value.number);
  return primary ? [primary] : [];
});

const currentImageSrc = computed(() => {
  if (currentGallery.value.length > 0 && currentGallery.value[photoIndex.value]) {
    return currentGallery.value[photoIndex.value];
  }
  if (currentCouple.value && currentCouple.value.number !== undefined && currentCouple.value.number !== null) {
    return getCouplePrimaryImage(currentCouple.value.number);
  }
  return '';
});

// Title with ONLY Husband & Wife names
const coupleTitle = computed(() => {
  const c = currentCouple.value;
  if (!c || !c.husband) return '';
  return `${c.husband} & ${c.wife}`;
});

const coupleSubtitle = computed(() => {
  const c = currentCouple.value;
  if (!c) return '';
  if (c.isFounder) {
    return lang.value === 'km' 
      ? 'ស្ថាបនិក និងប្រធាន (President and Founder)' 
      : 'President & Founder';
  }
  if (!c.orderLabel) return '';
  return c.date ? `${c.orderLabel} • ${c.date}` : c.orderLabel;
});

const coupleBadge = computed(() => {
  const c = currentCouple.value;
  if (!c) return '';
  if (c.isFounder) {
    return lang.value === 'km' 
      ? 'ស្ថាបនិក និងប្រធាន • ✔ ផ្លាកសញ្ញាផ្លូវការ' 
      : 'President & Founder • ✔ Official Pin';
  }
  const hasFounder = props.couples.some(cp => cp.isFounder);
  const actualIndex = hasFounder ? currentIndex.value : currentIndex.value + 1;
  const actualTotal = hasFounder ? totalCouples.value - 1 : totalCouples.value;
  const counter = `${actualIndex} / ${actualTotal}`;
  if (c.hasPin) {
    return `${counter} • ${lang.value === 'km' ? '✔ ផ្លាកសញ្ញាផ្លូវការ' : '✔ Official Pin'}`;
  }
  return counter;
});

const handleClose = () => {
  emit('close');
};

const goPrevCouple = () => {
  if (totalCouples.value <= 1) return;
  currentIndex.value = (currentIndex.value - 1 + totalCouples.value) % totalCouples.value;
  photoIndex.value = 0;
  emit('change', currentIndex.value);
};

const goNextCouple = () => {
  if (totalCouples.value <= 1) return;
  currentIndex.value = (currentIndex.value + 1) % totalCouples.value;
  photoIndex.value = 0;
  emit('change', currentIndex.value);
};

// Stage chevron navigation (cycles photos first if multiple photos exist, otherwise cycles couple)
const goPrev = () => {
  if (currentGallery.value.length > 1) {
    if (photoIndex.value > 0) {
      photoIndex.value--;
      return;
    }
  }
  goPrevCouple();
};

const goNext = () => {
  if (currentGallery.value.length > 1) {
    if (photoIndex.value < currentGallery.value.length - 1) {
      photoIndex.value++;
      return;
    }
  }
  goNextCouple();
};

const handleKeyDown = (e) => {
  if (!props.isOpen) return;
  if (e.key === 'ArrowLeft') {
    goPrev();
  } else if (e.key === 'ArrowRight') {
    goNext();
  }
};

// Touch gestures
let touchStartX = 0;
let touchStartY = 0;

const handleTouchStart = (e) => {
  if (e.touches && e.touches.length > 0) {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }
};

const handleTouchEnd = (e) => {
  if (!e.changedTouches || e.changedTouches.length === 0) return;
  const touchEndX = e.changedTouches[0].clientX;
  const touchEndY = e.changedTouches[0].clientY;
  const diffX = touchEndX - touchStartX;
  const diffY = touchEndY - touchStartY;

  if (Math.abs(diffX) > 50 && Math.abs(diffX) > Math.abs(diffY)) {
    if (diffX > 0) {
      goPrev();
    } else {
      goNext();
    }
  }
};

onMounted(() => {
  if (props.isOpen && typeof window !== 'undefined') {
    window.addEventListener('keydown', handleKeyDown);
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

@keyframes subtleHeartbeat {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.15); }
}

.leader-modal-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
  height: 100%;
  overflow: hidden;
  padding: 0 20px;
}

/* Stage & Photo (Exact match to Structure LeaderPhotoModal) */
.leader-photo-stage {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.45);
  backdrop-filter: blur(18px) saturate(180%);
  -webkit-backdrop-filter: blur(18px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.75);
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(4, 28, 51, 0.06), inset 0 1px 2px rgba(255, 255, 255, 0.85);
  flex: 1 1 auto;
  min-height: 0;
}

.photo-viewport {
  width: 100%;
  max-height: calc(88vh - 130px);
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
}

.leader-large-photo {
  max-width: 100%;
  max-height: calc(88vh - 130px);
  width: auto;
  height: auto;
  object-fit: contain;
  display: block;
  border-radius: 8px;
}

/* Chevron Navigation Buttons */
.stage-chevron-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: rgba(15, 23, 42, 0.55);
  backdrop-filter: blur(12px) saturate(170%);
  -webkit-backdrop-filter: blur(12px) saturate(170%);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all var(--transition-fast);
  z-index: 5;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
}

.stage-chevron-btn:hover {
  background: var(--accent-gold);
  color: var(--primary-dark);
  border-color: var(--accent-gold);
  transform: translateY(-50%) scale(1.08);
  box-shadow: 0 8px 25px rgba(212, 175, 55, 0.45);
}

.stage-chevron-prev {
  left: 14px;
}

.stage-chevron-next {
  right: 14px;
}

/* Thumbs strip for couples with multiple photos */
.couple-thumbs-strip {
  display: flex;
  gap: 8px;
  justify-content: center;
  overflow-x: auto;
  padding: 4px 0 2px 0;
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

/* Footer Navigation (Exact match to Structure LeaderPhotoModal) */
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

/* Transition for Photo Change */
.photo-fade-enter-active,
.photo-fade-leave-active {
  transition: opacity 0.2s ease;
}

.photo-fade-enter-from,
.photo-fade-leave-to {
  opacity: 0;
}

@media (max-width: 640px) {
  .stage-chevron-btn {
    width: 36px;
    height: 36px;
  }
}
</style>

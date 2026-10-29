<template>
  <BaseModal
    :is-open="isOpen"
    :title="currentMember?.name"
    :subtitle="currentMember?.position"
    :badge="`${currentIndex + 1} / ${totalMembers}`"
    max-width="2xl"
    :scrollable="false"
    :close-title="lang === 'km' ? 'បិទ' : 'Close'"
    @close="handleClose"
  >
    <div 
      class="leader-modal-content"
      @touchstart.passive="handleTouchStart"
      @touchend.passive="handleTouchEnd"
    >
      <!-- Main Photo Frame with Navigation Chevrons -->
      <div class="leader-photo-stage">
        <!-- Prev Button -->
        <button
          v-if="totalMembers > 1"
          type="button"
          class="stage-chevron-btn stage-chevron-prev"
          @click="goPrev"
          :title="lang === 'km' ? 'រូបភាពមុន' : 'Previous'"
          aria-label="Previous Leader"
        >
          <ChevronLeft :size="22" />
        </button>

        <!-- Main Photo -->
        <div class="photo-viewport">
          <Transition name="photo-fade" mode="out-in">
            <img 
              :key="currentIndex"
              :src="currentImageSrc" 
              :alt="currentMember?.name" 
              class="leader-large-photo"
            />
          </Transition>
        </div>

        <!-- Next Button -->
        <button
          v-if="totalMembers > 1"
          type="button"
          class="stage-chevron-btn stage-chevron-next"
          @click="goNext"
          :title="lang === 'km' ? 'រូបភាពបន្ទាប់' : 'Next'"
          aria-label="Next Leader"
        >
          <ChevronRight :size="22" />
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
            @click="goPrev"
          >
            <ChevronLeft :size="16" />
            <span>{{ lang === 'km' ? 'ថយក្រោយ' : 'Previous' }}</span>
          </button>
          <button 
            v-if="totalMembers > 1"
            type="button"
            class="footer-nav-btn"
            @click="goNext"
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
import { ChevronLeft, ChevronRight } from 'lucide-vue-next';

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

watch(() => props.initialIndex, (newIdx) => {
  currentIndex.value = newIdx;
});

watch(() => props.isOpen, (open) => {
  if (open) {
    currentIndex.value = props.initialIndex;
    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', handleKeyDown);
    }
  } else {
    if (typeof window !== 'undefined') {
      window.removeEventListener('keydown', handleKeyDown);
    }
  }
});

const totalMembers = computed(() => props.members.length);
const currentMember = computed(() => props.members[currentIndex.value] || {});

const currentImageSrc = computed(() => {
  if (props.memberImages && props.memberImages[currentIndex.value]) {
    return props.memberImages[currentIndex.value];
  }
  return currentMember.value?.image || '';
});

const getThumbImage = (idx, fallback) => {
  if (props.memberImages && props.memberImages[idx]) {
    return props.memberImages[idx];
  }
  return fallback || '';
};

const handleClose = () => {
  emit('close');
};

const goPrev = () => {
  if (totalMembers.value <= 1) return;
  currentIndex.value = (currentIndex.value - 1 + totalMembers.value) % totalMembers.value;
  emit('change', currentIndex.value);
};

const goNext = () => {
  if (totalMembers.value <= 1) return;
  currentIndex.value = (currentIndex.value + 1) % totalMembers.value;
  emit('change', currentIndex.value);
};

const selectMember = (idx) => {
  currentIndex.value = idx;
  emit('change', idx);
};

const handleKeyDown = (e) => {
  if (!props.isOpen) return;
  if (e.key === 'ArrowLeft') {
    goPrev();
  } else if (e.key === 'ArrowRight') {
    goNext();
  }
};

// Touch gestures (swipe left / right)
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
.leader-modal-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
  height: 100%;
  overflow: hidden;
}

/* Stage & Photo */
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
  max-height: calc(88vh - 110px);
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
}

.leader-large-photo {
  max-width: 100%;
  max-height: calc(88vh - 110px);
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
  .leader-modal-content {
    gap: 8px;
  }
  .leader-photo-stage {
    border-radius: 10px;
  }
  .photo-viewport {
    max-height: 100%;
    height: 100%;
  }
  .leader-large-photo {
    max-height: 100%;
    width: 100%;
    object-fit: contain;
  }
  .stage-chevron-btn {
    width: 38px;
    height: 38px;
  }
}
</style>

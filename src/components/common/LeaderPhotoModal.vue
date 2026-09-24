<template>
  <Teleport to="body">
    <Transition name="leader-modal-fade">
      <div 
        v-if="isOpen" 
        class="leader-modal-backdrop"
        @click.self="handleClose"
        ref="modalBackdropRef"
      >
        <!-- Top Control Bar -->
        <header class="leader-modal-header">
          <div class="header-left-info">
            <span class="member-index-badge">{{ currentIndex + 1 }} / {{ totalMembers }}</span>
            <div class="member-mini-meta">
              <span class="meta-name">{{ currentMember?.name }}</span>
              <span class="meta-role-pill">{{ currentMember?.position }}</span>
            </div>
          </div>

          <div class="header-right-actions">
            <!-- Native Browser Fullscreen Toggle -->
            <button 
              type="button"
              class="modal-action-btn"
              :class="{ 'btn-active': isNativeFullscreen }"
              @click="toggleNativeFullscreen" 
              :title="isNativeFullscreen ? (lang === 'km' ? 'ចាកចេញពីអេក្រង់ពេញ (F11)' : 'Exit Fullscreen') : (lang === 'km' ? 'ពង្រីកពេញអេក្រង់កុំព្យូទ័រ' : 'Native Fullscreen')"
            >
              <component :is="isNativeFullscreen ? Minimize2 : Maximize2" :size="19" />
              <span class="btn-text-label">{{ isNativeFullscreen ? (lang === 'km' ? 'បង្រួម' : 'Exit') : (lang === 'km' ? 'ពេញអេក្រង់' : 'Fullscreen') }}</span>
            </button>

            <!-- Zoom Toggle -->
            <button 
              type="button"
              class="modal-action-btn" 
              :class="{ 'btn-active': isZoomed }"
              @click="toggleZoom" 
              :title="isZoomed ? (lang === 'km' ? 'ទំហំដើម' : 'Actual Size') : (lang === 'km' ? 'ពង្រីក' : 'Zoom In')"
            >
              <component :is="isZoomed ? ZoomOut : ZoomIn" :size="19" />
            </button>

            <!-- Close Button -->
            <button 
              type="button"
              class="modal-action-btn modal-close-btn" 
              @click="handleClose" 
              :title="lang === 'km' ? 'បិទ (Esc)' : 'Close (Esc)'"
            >
              <X :size="22" />
            </button>
          </div>
        </header>

        <!-- Main Image Stage -->
        <main 
          class="leader-modal-stage"
          @touchstart.passive="handleTouchStart"
          @touchend.passive="handleTouchEnd"
        >
          <!-- Navigation Arrow Left -->
          <button 
            type="button"
            class="stage-nav-btn stage-nav-prev" 
            @click.stop="goPrev" 
            :disabled="totalMembers <= 1"
            :title="lang === 'km' ? 'រូបភាពមុន (ព្រួញឆ្វេង)' : 'Previous (Left Arrow)'"
          >
            <ChevronLeft :size="32" />
          </button>

          <!-- Center Stage Image -->
          <div 
            class="stage-image-container" 
            :class="{ 'is-zoomed': isZoomed }"
            @click="toggleZoom"
          >
            <img 
              :src="currentImageSrc" 
              :alt="currentMember?.name" 
              class="stage-main-photo" 
              :class="{ 'zoom-active': isZoomed }"
            />
          </div>

          <!-- Navigation Arrow Right -->
          <button 
            type="button"
            class="stage-nav-btn stage-nav-next" 
            @click.stop="goNext" 
            :disabled="totalMembers <= 1"
            :title="lang === 'km' ? 'រូបភាពបន្ទាប់ (ព្រួញស្តាំ)' : 'Next (Right Arrow)'"
          >
            <ChevronRight :size="32" />
          </button>
        </main>

        <!-- Bottom Info & Dots Strip -->
        <footer class="leader-modal-footer">
          <!-- Member Info Text -->
          <div class="footer-member-details">
            <div class="footer-pos-wrapper">
              <span class="footer-pos-pill">{{ currentMember?.position }}</span>
            </div>
            <h2 class="footer-member-name">
              {{ currentMember?.name }} <span class="footer-sep">–</span> <span class="footer-role">{{ currentMember?.role }}</span>
            </h2>
            <p v-if="currentMember?.desc" class="footer-member-desc">{{ currentMember.desc }}</p>
          </div>

          <!-- Dot Thumbnails Navigation -->
          <nav class="footer-dots-nav" aria-label="Member Selector">
            <button 
              v-for="(item, idx) in members" 
              :key="idx" 
              type="button"
              class="footer-dot-item"
              :class="{ active: idx === currentIndex }"
              @click="currentIndex = idx"
              :title="item.name"
            >
              <span class="dot-num">{{ idx + 1 }}</span>
              <span class="dot-caption">{{ item.name }}</span>
            </button>
          </nav>
        </footer>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import { 
  Maximize2, 
  Minimize2, 
  ZoomIn, 
  ZoomOut, 
  ChevronLeft, 
  ChevronRight, 
  X 
} from 'lucide-vue-next';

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
const isZoomed = ref(false);
const isNativeFullscreen = ref(false);
const modalBackdropRef = ref(null);

watch(() => props.initialIndex, (newIdx) => {
  currentIndex.value = newIdx;
  isZoomed.value = false;
});

watch(() => props.isOpen, (open) => {
  if (open) {
    currentIndex.value = props.initialIndex;
    isZoomed.value = false;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
  } else {
    document.body.style.overflow = '';
    window.removeEventListener('keydown', handleKeyDown);
    document.removeEventListener('fullscreenchange', handleFullscreenChange);
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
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

const handleClose = () => {
  if (document.fullscreenElement) {
    document.exitFullscreen?.().catch(() => {});
  }
  emit('close');
};

const goPrev = () => {
  if (totalMembers.value <= 1) return;
  isZoomed.value = false;
  currentIndex.value = (currentIndex.value - 1 + totalMembers.value) % totalMembers.value;
  emit('change', currentIndex.value);
};

const goNext = () => {
  if (totalMembers.value <= 1) return;
  isZoomed.value = false;
  currentIndex.value = (currentIndex.value + 1) % totalMembers.value;
  emit('change', currentIndex.value);
};

const toggleZoom = () => {
  isZoomed.value = !isZoomed.value;
};

const toggleNativeFullscreen = () => {
  if (!document.fullscreenElement) {
    const el = modalBackdropRef.value || document.documentElement;
    if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {
        document.documentElement.requestFullscreen?.().catch(() => {});
      });
    }
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }
};

const handleFullscreenChange = () => {
  isNativeFullscreen.value = !!document.fullscreenElement;
};

const handleKeyDown = (e) => {
  if (!props.isOpen) return;
  if (e.key === 'Escape') {
    handleClose();
  } else if (e.key === 'ArrowLeft') {
    goPrev();
  } else if (e.key === 'ArrowRight') {
    goNext();
  } else if (e.key === 'f' || e.key === 'F') {
    toggleNativeFullscreen();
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

  // Swipe threshold 50px horizontally, with less vertical movement
  if (Math.abs(diffX) > 50 && Math.abs(diffX) > Math.abs(diffY)) {
    if (diffX > 0) {
      goPrev();
    } else {
      goNext();
    }
  }
};

onBeforeUnmount(() => {
  document.body.style.overflow = '';
  window.removeEventListener('keydown', handleKeyDown);
  document.removeEventListener('fullscreenchange', handleFullscreenChange);
});
</script>

<style scoped>
.leader-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 999999;
  background: rgba(8, 14, 26, 0.96);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  user-select: none;
}

/* Header */
.leader-modal-header {
  height: 64px;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(15, 23, 42, 0.85);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  flex-shrink: 0;
}

.header-left-info {
  display: flex;
  align-items: center;
  gap: 14px;
}

.member-index-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 12px;
  background: rgba(212, 175, 55, 0.18);
  color: #fbbf24;
  border: 1px solid rgba(251, 191, 36, 0.35);
  border-radius: 20px;
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.member-mini-meta {
  display: flex;
  align-items: center;
  gap: 10px;
}

.meta-name {
  color: #f8fafc;
  font-weight: 700;
  font-size: 1.05rem;
  font-family: var(--font-khmer-title, inherit);
}

.meta-role-pill {
  color: #94a3b8;
  font-size: 0.82rem;
  font-weight: 500;
}

.header-right-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.modal-action-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(255, 255, 255, 0.08);
  color: #e2e8f0;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 8px;
  padding: 8px 14px;
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.modal-action-btn:hover {
  background: rgba(255, 255, 255, 0.18);
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.3);
}

.modal-action-btn.btn-active {
  background: #2563eb;
  color: #ffffff;
  border-color: #3b82f6;
}

.modal-close-btn {
  background: rgba(239, 68, 68, 0.18);
  color: #fca5a5;
  border-color: rgba(239, 68, 68, 0.35);
  padding: 8px 10px;
}

.modal-close-btn:hover {
  background: #ef4444;
  color: #ffffff;
  border-color: #dc2626;
}

/* Stage Area */
.leader-modal-stage {
  flex: 1;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px 80px;
  overflow: hidden;
}

.stage-nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 54px;
  height: 54px;
  border-radius: 50%;
  background: rgba(15, 23, 42, 0.85);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.18);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.25s ease;
  z-index: 10;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
}

.stage-nav-btn:hover:not(:disabled) {
  background: #2563eb;
  border-color: #60a5fa;
  transform: translateY(-50%) scale(1.1);
}

.stage-nav-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.stage-nav-prev {
  left: 20px;
}

.stage-nav-next {
  right: 20px;
}

.stage-image-container {
  max-width: 100%;
  max-height: calc(100vh - 210px);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: zoom-in;
  transition: all 0.3s ease;
}

.stage-image-container.is-zoomed {
  cursor: zoom-out;
  overflow: auto;
}

.stage-main-photo {
  max-width: 90vw;
  max-height: calc(100vh - 220px);
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: 12px;
  box-shadow: 0 25px 60px -12px rgba(0, 0, 0, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.12);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  display: block;
}

.stage-main-photo.zoom-active {
  transform: scale(1.35);
  cursor: zoom-out;
}

/* Footer Area */
.leader-modal-footer {
  background: rgba(15, 23, 42, 0.92);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding: 16px 24px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
  text-align: center;
}

.footer-member-details {
  max-width: 760px;
}

.footer-pos-wrapper {
  margin-bottom: 6px;
}

.footer-pos-pill {
  display: inline-block;
  padding: 3px 14px;
  background: rgba(212, 175, 55, 0.2);
  color: #fde68a;
  border: 1px solid rgba(253, 230, 138, 0.35);
  border-radius: 6px;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.03em;
}

.footer-member-name {
  color: #ffffff;
  font-size: 1.25rem;
  font-weight: 700;
  margin: 0 0 6px 0;
  font-family: var(--font-khmer-title, inherit);
  line-height: 1.3;
}

.footer-sep {
  color: rgba(255, 255, 255, 0.3);
  margin: 0 6px;
}

.footer-role {
  color: #93c5fd;
  font-weight: 600;
}

.footer-member-desc {
  color: #cbd5e1;
  font-size: 0.88rem;
  line-height: 1.55;
  margin: 0;
}

/* Dots Navigation */
.footer-dots-nav {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 4px;
}

.footer-dot-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(255, 255, 255, 0.08);
  color: #94a3b8;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 20px;
  padding: 4px 12px;
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.footer-dot-item:hover {
  background: rgba(255, 255, 255, 0.18);
  color: #f8fafc;
  border-color: rgba(255, 255, 255, 0.25);
}

.footer-dot-item.active {
  background: #2563eb;
  color: #ffffff;
  border-color: #60a5fa;
  box-shadow: 0 0 12px rgba(37, 99, 235, 0.5);
}

.dot-num {
  font-weight: 800;
}

/* Transitions */
.leader-modal-fade-enter-active,
.leader-modal-fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.leader-modal-fade-enter-from,
.leader-modal-fade-leave-to {
  opacity: 0;
  transform: scale(0.98);
}

/* Responsive */
@media (max-width: 768px) {
  .leader-modal-header {
    height: 56px;
    padding: 0 16px;
  }

  .meta-role-pill {
    display: none;
  }

  .meta-name {
    font-size: 0.95rem;
  }

  .btn-text-label {
    display: none;
  }

  .leader-modal-stage {
    padding: 12px 16px;
  }

  .stage-nav-btn {
    width: 44px;
    height: 44px;
  }

  .stage-nav-prev {
    left: 8px;
  }

  .stage-nav-next {
    right: 8px;
  }

  .stage-main-photo {
    max-height: calc(100vh - 240px);
    max-width: 94vw;
  }

  .footer-member-name {
    font-size: 1.05rem;
  }

  .footer-member-desc {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    font-size: 0.8rem;
  }

  .dot-caption {
    display: none;
  }

  .footer-dot-item {
    padding: 4px 8px;
  }
}
</style>

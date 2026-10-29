<template>
  <Teleport to="body">
    <Transition name="base-modal-fade">
      <div 
        v-if="isOpen" 
        class="base-modal-backdrop"
        @click="handleBackdropClick"
        role="dialog"
        :aria-modal="true"
        :aria-labelledby="title ? 'base-modal-title' : undefined"
      >
        <div 
          class="base-modal-container"
          :class="containerClass"
          :style="containerStyle"
          @click.stop
        >
          <!-- Accent Gold Top Bar -->
          <div class="base-modal-gold-bar"></div>

          <!-- Modal Header -->
          <slot name="header">
            <header v-if="title || badge || showClose" class="base-modal-header">
              <div class="base-modal-title-wrap">
                <div class="base-modal-title-row">
                  <h3 v-if="title" id="base-modal-title" class="base-modal-title">{{ title }}</h3>
                  <span v-if="badge" class="base-modal-badge">{{ badge }}</span>
                </div>
                <p v-if="subtitle" class="base-modal-subtitle">{{ subtitle }}</p>
              </div>

              <button 
                v-if="showClose"
                type="button" 
                class="base-modal-close-btn"
                @click="emitClose"
                :title="closeTitle"
                aria-label="Close"
              >
                <X :size="18" />
              </button>
            </header>
          </slot>

          <!-- Modal Body -->
          <div 
            class="base-modal-body" 
            :class="[{ 'is-no-scroll': !scrollable }, bodyClass]"
          >
            <slot />
          </div>

          <!-- Modal Footer (Optional) -->
          <footer v-if="$slots.footer" class="base-modal-footer">
            <slot name="footer" />
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed, watch, onMounted, onBeforeUnmount } from 'vue';
import { X } from 'lucide-vue-next';

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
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
  glass: {
    type: Boolean,
    default: true
  },
  scrollable: {
    type: Boolean,
    default: true
  },
  maxWidth: {
    type: String,
    default: 'xl' // 'sm', 'md', 'lg', 'xl', '2xl', or custom px/rem
  },
  showClose: {
    type: Boolean,
    default: true
  },
  closeOnClickOutside: {
    type: Boolean,
    default: true
  },
  closeOnEsc: {
    type: Boolean,
    default: true
  },
  bodyClass: {
    type: String,
    default: ''
  },
  closeTitle: {
    type: String,
    default: 'Close'
  }
});

const emit = defineEmits(['close']);

const emitClose = () => {
  emit('close');
};

const handleBackdropClick = () => {
  if (props.closeOnClickOutside) {
    emitClose();
  }
};

const handleKeyDown = (e) => {
  if (props.isOpen && props.closeOnEsc && e.key === 'Escape') {
    emitClose();
  }
};

// Compute width style
const maxWidthMap = {
  sm: '420px',
  md: '540px',
  lg: '680px',
  xl: '820px',
  '2xl': '980px',
  full: '96vw'
};

const containerStyle = computed(() => {
  const widthVal = maxWidthMap[props.maxWidth] || props.maxWidth;
  return {
    maxWidth: widthVal
  };
});

const containerClass = computed(() => {
  return [
    `size-${props.maxWidth}`,
    { 'is-glass': props.glass }
  ];
});

// Manage scroll lock on body
watch(() => props.isOpen, (newVal) => {
  if (typeof document !== 'undefined') {
    if (newVal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }
}, { immediate: true });

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', handleKeyDown);
  }
});

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = '';
  }
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeyDown);
  }
});
</script>

<style scoped>
/* Backdrop */
.base-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 99999;
  background: rgba(4, 20, 42, 0.65);
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  overflow-y: auto;
}

/* Modal Window Container */
.base-modal-container {
  position: relative;
  width: 100%;
  background: #ffffff;
  border-radius: 20px;
  box-shadow: 0 24px 60px rgba(4, 36, 66, 0.35), 0 4px 16px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  max-height: 95vh;
  transform: translateZ(0);
  transition: transform var(--transition-normal), box-shadow var(--transition-normal);
}

/* Glassmorphism Variant */
.base-modal-container.is-glass {
  background: rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(28px) saturate(190%);
  -webkit-backdrop-filter: blur(28px) saturate(190%);
  border: 1px solid rgba(255, 255, 255, 0.75);
  box-shadow: 
    0 28px 70px rgba(4, 28, 51, 0.28),
    0 8px 24px rgba(0, 0, 0, 0.06),
    inset 0 1px 2px 0 rgba(255, 255, 255, 0.95);
}

/* Accent Gold Top Border */
.base-modal-gold-bar {
  height: 3px;
  background: linear-gradient(90deg, #d4af37 0%, #f6d365 50%, #d4af37 100%);
  width: 100%;
  flex-shrink: 0;
  box-shadow: 0 1px 6px rgba(212, 175, 55, 0.3);
}

/* Header */
.base-modal-header {
  padding: 10px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border-bottom: 1px solid #edf2f7;
  background: #ffffff;
  flex-shrink: 0;
}

.is-glass .base-modal-header {
  background: rgba(255, 255, 255, 0.65);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(226, 232, 240, 0.6);
}

.base-modal-title-wrap {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.base-modal-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.base-modal-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 7px;
  background: #fef3c7;
  color: #92400e;
  font-size: 0.7rem;
  font-weight: 700;
  border-radius: 10px;
  letter-spacing: 0.02em;
  line-height: 1.3;
}

.is-glass .base-modal-badge {
  background: rgba(254, 243, 199, 0.75);
  border: 1px solid rgba(245, 158, 11, 0.3);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

.base-modal-title {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
  line-height: 1.3;
}

.base-modal-subtitle {
  font-size: 0.78rem;
  color: var(--text-muted);
  margin: 0;
  line-height: 1.25;
}

/* Close Button */
.base-modal-close-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: none;
  background: #f1f5f9;
  color: #475569;
  cursor: pointer;
  transition: all var(--transition-fast);
  flex-shrink: 0;
}

.is-glass .base-modal-close-btn {
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.base-modal-close-btn:hover {
  background: #fee2e2;
  color: #dc2626;
  transform: rotate(90deg);
}

.is-glass .base-modal-close-btn:hover {
  background: rgba(254, 226, 226, 0.9);
  color: #dc2626;
  border-color: rgba(239, 68, 68, 0.3);
}

/* Body */
.base-modal-body {
  padding: 18px 24px;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  flex: 1 1 auto;
  min-height: 0;
  color: var(--text-main);
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: #cbd5e1 #f1f5f9;
}

.base-modal-body.is-no-scroll {
  /* Retain vertical scrolling capability while allowing full-bleed custom layouts */
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: 10px 14px;
}

/* Custom Scrollbar for Modal Body */
.base-modal-body::-webkit-scrollbar {
  width: 6px;
}
.base-modal-body::-webkit-scrollbar-track {
  background: #f1f5f9;
}
.base-modal-body::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 3px;
}
.base-modal-body::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

/* Footer */
.base-modal-footer {
  padding: 12px 22px;
  background: #f8fafc;
  border-top: 1px solid #edf2f7;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  flex-shrink: 0;
}

.is-glass .base-modal-footer {
  background: rgba(255, 255, 255, 0.65);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-top: 1px solid rgba(226, 232, 240, 0.6);
}

/* Animations */
.base-modal-fade-enter-active,
.base-modal-fade-leave-active {
  transition: opacity 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.base-modal-fade-enter-from,
.base-modal-fade-leave-to {
  opacity: 0;
}

.base-modal-fade-enter-active .base-modal-container {
  transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease;
}

.base-modal-fade-leave-active .base-modal-container {
  transition: transform 0.2s cubic-bezier(0.7, 0, 0.84, 0), opacity 0.2s ease;
}

.base-modal-fade-enter-from .base-modal-container {
  opacity: 0;
  transform: scale(0.95) translateY(8px);
}

.base-modal-fade-leave-to .base-modal-container {
  opacity: 0;
  transform: scale(0.97) translateY(4px);
}

/* Mobile Responsiveness - Full screen on mobile devices */
@media (max-width: 640px) {
  .base-modal-backdrop {
    padding: 0;
  }
  .base-modal-container {
    border-radius: 0;
    max-height: 100dvh;
    height: 100dvh;
    width: 100%;
    border: none;
    box-shadow: none;
  }
  .base-modal-header {
    padding: 10px 14px;
  }
  .base-modal-title {
    font-size: 0.96rem;
  }
  .base-modal-subtitle {
    font-size: 0.72rem;
  }
  .base-modal-body {
    padding: 8px 10px;
    flex: 1 1 auto;
    min-height: 0;
  }
  .base-modal-footer {
    padding: 8px 14px;
  }
}
</style>

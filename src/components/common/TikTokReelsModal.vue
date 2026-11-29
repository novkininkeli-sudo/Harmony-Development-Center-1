<template>
  <div v-if="isOpen" class="tiktok-reels-overlay" @keydown.esc="closeModal" tabindex="-1" ref="overlayRef">
    <!-- Backdrop Blur with click to close on desktop margins -->
    <div class="tiktok-backdrop" @click="closeModal"></div>

    <div class="tiktok-feed-modal-container">
      <!-- Top Floating Navigation Bar -->
      <div class="tiktok-top-bar">
        <div class="top-bar-left">
          <div class="tiktok-brand-badge">
            <span class="pulse-live-indicator"></span>
            <span class="brand-text">Facebook Reels</span>
          </div>
          <span class="top-event-name">{{ eventTitle }}</span>
        </div>

        <button 
          type="button" 
          class="tiktok-close-btn" 
          @click="closeModal" 
          :aria-label="lang === 'km' ? 'បិទ' : 'Close'"
          :title="lang === 'km' ? 'បិទ (Esc)' : 'Close (Esc)'"
        >
          <X :size="22" />
        </button>
      </div>

      <!-- Main TikTok Vertical Snap Scroll Viewport -->
      <div 
        ref="feedContainerRef" 
        class="tiktok-snap-viewport" 
        @scroll.passive="handleScroll"
        @wheel.passive="handleWheel"
      >
        <div 
          v-for="(reel, idx) in reels" 
          :key="idx" 
          :id="`tiktok-card-${idx}`"
          class="tiktok-reel-card"
          :class="{ 'is-active-reel': activeIndex === idx }"
        >
          <!-- Phone Frame Container -->
          <div class="reel-phone-frame">
            <!-- Facebook Player Embed / Iframe -->
            <div class="reel-embed-wrapper">
              <iframe 
                v-if="Math.abs(activeIndex - idx) <= 1"
                :src="getEmbedUrl(reel.url)"
                class="reel-facebook-iframe"
                frameborder="0"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowfullscreen
                loading="lazy"
                :title="reel.title"
              ></iframe>
              <div v-else class="reel-placeholder">
                <div class="placeholder-loader">
                  <Play :size="40" class="placeholder-ico" />
                  <span>{{ reel.title }}</span>
                </div>
              </div>
            </div>

            <!-- TikTok Right Sidebar Overlay Actions -->
            <div class="tiktok-side-actions">
              <div class="side-action-item">
                <div class="action-avatar-badge">
                  <span>HDC</span>
                </div>
              </div>

              <a 
                :href="reel.url" 
                target="_blank" 
                rel="noopener noreferrer" 
                class="side-action-btn"
                :title="lang === 'km' ? 'បើកមើលក្នុង Facebook' : 'Open in Facebook'"
              >
                <div class="action-icon-circle fb-circle">
                  <ExternalLink :size="18" />
                </div>
                <span class="action-label">{{ lang === 'km' ? 'បើក' : 'Open' }}</span>
              </a>

              <div class="side-action-btn" @click="shareReel(reel)">
                <div class="action-icon-circle">
                  <Share2 :size="18" />
                </div>
                <span class="action-label">{{ lang === 'km' ? 'ចែករំលែក' : 'Share' }}</span>
              </div>

              <!-- Counter pill -->
              <div class="reel-counter-badge">
                <span class="current-num">{{ idx + 1 }}</span>
                <span class="divider">/</span>
                <span class="total-num">{{ reels.length }}</span>
              </div>
            </div>

            <!-- Bottom Video Metadata Info & Caption -->
            <div class="tiktok-bottom-meta">
              <div class="meta-tag">
                <Sparkles :size="12" />
                <span>28 NOV 2026</span>
              </div>
              <h3 class="meta-title">{{ reel.title }}</h3>
              <div class="meta-author-row">
                <span class="author-tag">@KouPrenGPret</span>
                <span class="bullet">•</span>
                <span class="venue-tag">Koh Slaket Studio</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Floating TikTok Next / Prev Navigators (Desktop & Tablet) -->
      <div class="tiktok-nav-pills">
        <button 
          type="button" 
          class="nav-pill-btn" 
          :disabled="activeIndex === 0" 
          @click="goToReel(activeIndex - 1)"
          :title="lang === 'km' ? 'វីដេអូមុន' : 'Previous Reel'"
        >
          <ChevronUp :size="24" />
        </button>
        <span class="nav-current-indicator">{{ activeIndex + 1 }} / {{ reels.length }}</span>
        <button 
          type="button" 
          class="nav-pill-btn" 
          :disabled="activeIndex === reels.length - 1" 
          @click="goToReel(activeIndex + 1)"
          :title="lang === 'km' ? 'វីដេអូបន្ទាប់' : 'Next Reel'"
        >
          <ChevronDown :size="24" />
        </button>
      </div>

      <!-- Quick Swipe / Scroll Hint -->
      <Transition name="fade-hint">
        <div v-if="showHint" class="tiktok-guide-hint">
          <span class="swipe-arrow-icon">↕</span>
          <span>{{ lang === 'km' ? 'អូសឡើងលើ/ចុះក្រោម ដើម្បីមើល Reels បន្ទាប់' : 'Swipe up or scroll for next Reel' }}</span>
        </div>
      </Transition>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, nextTick, onMounted, onUnmounted } from 'vue';
import { 
  X, 
  ChevronUp, 
  ChevronDown, 
  ExternalLink, 
  Play, 
  Share2, 
  Sparkles 
} from 'lucide-vue-next';

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  reels: {
    type: Array,
    default: () => []
  },
  initialIndex: {
    type: Number,
    default: 0
  },
  eventTitle: {
    type: String,
    default: 'Wedding Highlights 28 NOV 2026'
  },
  lang: {
    type: String,
    default: 'km'
  }
});

const emit = defineEmits(['close', 'change']);

const activeIndex = ref(0);
const feedContainerRef = ref(null);
const overlayRef = ref(null);
const showHint = ref(true);
let scrollTimeout = null;

// Convert Facebook URL into proper embed URL
const getEmbedUrl = (rawUrl) => {
  if (!rawUrl) return '';
  const encoded = encodeURIComponent(rawUrl);
  // Facebook official video/reel embed plugin endpoint
  return `https://www.facebook.com/plugins/video.php?href=${encoded}&show_text=0&autoplay=1&mute=0&width=360`;
};

const closeModal = () => {
  emit('close');
};

const goToReel = (index) => {
  if (index < 0 || index >= props.reels.length) return;
  activeIndex.value = index;
  const targetCard = document.getElementById(`tiktok-card-${index}`);
  if (targetCard) {
    targetCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  emit('change', index);
};

const handleScroll = (e) => {
  if (scrollTimeout) clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(() => {
    if (!feedContainerRef.value) return;
    const scrollTop = feedContainerRef.value.scrollTop;
    const cardHeight = feedContainerRef.value.clientHeight || window.innerHeight;
    const newIdx = Math.round(scrollTop / cardHeight);
    if (newIdx !== activeIndex.value && newIdx >= 0 && newIdx < props.reels.length) {
      activeIndex.value = newIdx;
      emit('change', newIdx);
    }
  }, 120);
};

const handleWheel = (e) => {
  // Let default CSS snap scroll handle mouse wheel smoothly
};

const shareReel = (reel) => {
  if (navigator.share) {
    navigator.share({
      title: reel.title,
      url: reel.url
    }).catch(() => {});
  } else {
    navigator.clipboard?.writeText(reel.url);
    alert(props.lang === 'km' ? 'បានចម្លងតំណភ្ជាប់ Reel រួចរាល់!' : 'Reel link copied to clipboard!');
  }
};

watch(() => props.isOpen, (newVal) => {
  if (newVal) {
    document.body.style.overflow = 'hidden';
    activeIndex.value = props.initialIndex || 0;
    showHint.value = true;
    setTimeout(() => { showHint.value = false; }, 3000);
    nextTick(() => {
      overlayRef.value?.focus();
      goToReel(activeIndex.value);
    });
  } else {
    document.body.style.overflow = '';
  }
});

onUnmounted(() => {
  document.body.style.overflow = '';
});
</script>

<style scoped>
.tiktok-reels-overlay {
  position: fixed;
  inset: 0;
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  outline: none;
}

.tiktok-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(10, 15, 29, 0.94);
  backdrop-filter: blur(12px);
}

.tiktok-feed-modal-container {
  position: relative;
  z-index: 10;
  width: 100vw;
  height: 100vh;
  max-width: 520px;
  background: #000000;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 0 50px rgba(0, 0, 0, 0.8);
}

@media (min-width: 600px) {
  .tiktok-feed-modal-container {
    height: 94vh;
    border-radius: 20px;
    border: 1px solid rgba(255, 255, 255, 0.15);
  }
}

/* Top Bar */
.tiktok-top-bar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 60px;
  z-index: 30;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0) 100%);
}

.top-bar-left {
  display: flex;
  align-items: center;
  gap: 10px;
  overflow: hidden;
}

.tiktok-brand-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #1877f2;
  color: #ffffff;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.3px;
  flex-shrink: 0;
}

.pulse-live-indicator {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 0 6px #ffffff;
  animation: pulseLive 1.5s infinite;
}

@keyframes pulseLive {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.4); opacity: 0.7; }
}

.top-event-name {
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.85rem;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 280px;
}

.tiktok-close-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.15);
  border: none;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  backdrop-filter: blur(8px);
}

.tiktok-close-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: rotate(90deg);
}

/* Snap Viewport */
.tiktok-snap-viewport {
  width: 100%;
  height: 100%;
  overflow-y: scroll;
  scroll-snap-type: y mandatory;
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}

.tiktok-snap-viewport::-webkit-scrollbar {
  display: none;
}

/* Card */
.tiktok-reel-card {
  width: 100%;
  height: 100%;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #000000;
}

.reel-phone-frame {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #050505;
}

.reel-embed-wrapper {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.reel-facebook-iframe {
  width: 100%;
  height: 100%;
  max-height: 100%;
  border: none;
  background: #000000;
}

.reel-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #111827;
  color: #94a3b8;
}

.placeholder-loader {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  text-align: center;
  padding: 20px;
}

.placeholder-ico {
  color: #3b82f6;
  animation: pulseLive 1.8s infinite;
}

/* Right Side Actions */
.tiktok-side-actions {
  position: absolute;
  right: 12px;
  bottom: 110px;
  z-index: 25;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.action-avatar-badge {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
  border: 2px solid #ffffff;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 0.78rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
}

.side-action-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  color: #ffffff;
  text-decoration: none;
  cursor: pointer;
  background: none;
  border: none;
  transition: transform 0.2s;
}

.side-action-btn:hover {
  transform: scale(1.1);
}

.action-icon-circle {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.action-icon-circle.fb-circle {
  background: #1877f2;
}

.action-label {
  font-size: 0.7rem;
  font-weight: 600;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.8);
}

.reel-counter-badge {
  background: rgba(0, 0, 0, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(8px);
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 700;
  color: #ffffff;
  display: flex;
  align-items: center;
  gap: 2px;
}

.current-num {
  color: #60a5fa;
}

.total-num {
  color: #cbd5e1;
}

/* Bottom Meta */
.tiktok-bottom-meta {
  position: absolute;
  left: 14px;
  right: 76px;
  bottom: 24px;
  z-index: 25;
  color: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 6px;
  pointer-events: none;
}

.meta-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: rgba(24, 119, 242, 0.8);
  backdrop-filter: blur(6px);
  color: #ffffff;
  padding: 3px 8px;
  border-radius: 6px;
  font-size: 0.7rem;
  font-weight: 700;
  width: fit-content;
}

.meta-title {
  margin: 0;
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.35;
  color: #ffffff;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.9);
  font-family: var(--font-khmer-title);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.meta-author-row {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.78rem;
  color: #e2e8f0;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.9);
}

.author-tag {
  font-weight: 700;
  color: #93c5fd;
}

.bullet {
  opacity: 0.6;
}

/* Floating Navigation Controls for Desktop */
.tiktok-nav-pills {
  position: absolute;
  right: -68px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  z-index: 40;
}

@media (max-width: 700px) {
  .tiktok-nav-pills {
    display: none;
  }
}

.nav-pill-btn {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(10px);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}

.nav-pill-btn:hover:not(:disabled) {
  background: #1877f2;
  border-color: #1877f2;
  transform: scale(1.1);
}

.nav-pill-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.nav-current-indicator {
  font-size: 0.78rem;
  color: #ffffff;
  font-weight: 700;
  background: rgba(0, 0, 0, 0.6);
  padding: 4px 8px;
  border-radius: 8px;
  white-space: nowrap;
}

/* Swipe Hint */
.tiktok-guide-hint {
  position: absolute;
  bottom: 80px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(8px);
  color: #ffffff;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
  z-index: 50;
  pointer-events: none;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.5);
  animation: bounceHint 2s infinite;
}

.swipe-arrow-icon {
  color: #60a5fa;
  font-size: 1rem;
}

@keyframes bounceHint {
  0%, 100% { transform: translate(-50%, 0); }
  50% { transform: translate(-50%, -8px); }
}

.fade-hint-enter-active,
.fade-hint-leave-active {
  transition: opacity 0.5s;
}

.fade-hint-enter-from,
.fade-hint-leave-to {
  opacity: 0;
}
</style>

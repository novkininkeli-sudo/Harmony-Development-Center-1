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
      >
        <div 
          v-for="(reel, idx) in reels" 
          :key="reel.id || idx" 
          :id="`tiktok-card-${idx}`"
          class="tiktok-reel-card"
          :class="{ 'is-active-reel': activeIndex === idx }"
        >
          <!-- Phone Frame Container -->
          <div class="reel-phone-frame">
            <!-- Video Player Embed Area -->
            <div class="reel-embed-wrapper">
              <!-- Active/Loaded Reel Iframe -->
              <iframe 
                v-if="playedReels.has(idx) || activeIndex === idx"
                :src="getEmbedUrl(reel)"
                class="reel-facebook-iframe"
                frameborder="0"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowfullscreen="true"
                loading="eager"
                :title="reel.title"
              ></iframe>

              <!-- High-Res Cover Poster & One-Click Instant Play Overlay -->
              <div 
                v-if="!playedReels.has(idx)" 
                class="reel-cover-poster-wrap"
                @click="playReelNow(idx)"
              >
                <img 
                  :src="reel.poster" 
                  :alt="reel.title" 
                  class="reel-cover-poster-img"
                  loading="lazy" 
                />
                <div class="poster-overlay-gradient"></div>

                <!-- Big Center Play Button -->
                <div class="poster-play-glow-btn">
                  <Play :size="38" class="play-glow-ico" />
                </div>

                <div class="poster-bottom-badge">
                  <span class="tap-hint-text">
                    {{ lang === 'km' ? 'ចុចទីនេះដើម្បីទស្សនាវីដេអូ' : 'Tap to Play Reel' }}
                  </span>
                </div>
              </div>
            </div>

            <!-- TikTok Right Sidebar Overlay Actions -->
            <div class="tiktok-side-actions">
              <div class="side-action-item">
                <div class="action-avatar-badge" title="KouPrenGPret Harmony Development Center">
                  <span>HDC</span>
                </div>
              </div>

              <a 
                :href="reel.facebookUrl || reel.url" 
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

              <button type="button" class="side-action-btn" @click="shareReel(reel)">
                <div class="action-icon-circle">
                  <Share2 :size="18" />
                </div>
                <span class="action-label">{{ lang === 'km' ? 'ចែករំលែក' : 'Share' }}</span>
              </button>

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
                <span>{{ reel.tag || '២៨ វិច្ឆិកា ២០២៦' }}</span>
              </div>
              <h3 class="meta-title">{{ reel.title }}</h3>
              <p v-if="reel.subtitle" class="meta-subtitle">{{ reel.subtitle }}</p>
              <div class="meta-author-row">
                <span class="author-tag">@KouPrenGPret</span>
                <span class="bullet">•</span>
                <span class="venue-tag">Koh Slaket Studio</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Floating Up/Down Navigation Controls (Desktop & Mobile) -->
      <div class="tiktok-nav-floating-panel">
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
const playedReels = ref(new Set());
const feedContainerRef = ref(null);
const overlayRef = ref(null);
const showHint = ref(true);
let scrollTimeout = null;

// Convert Reel object into direct Facebook Embed Plugin URL
const getEmbedUrl = (reel) => {
  if (!reel) return '';
  if (reel.embedUrl) {
    return `${reel.embedUrl}&autoplay=1`;
  }
  const targetUrl = reel.facebookUrl || reel.url;
  const encoded = encodeURIComponent(targetUrl);
  return `https://www.facebook.com/plugins/video.php?href=${encoded}&show_text=0&autoplay=1&mute=0&width=360`;
};

const playReelNow = (idx) => {
  playedReels.value.add(idx);
};

const closeModal = () => {
  emit('close');
};

const goToReel = (index) => {
  if (index < 0 || index >= props.reels.length) return;
  activeIndex.value = index;
  playedReels.value.add(index);
  const targetCard = document.getElementById(`tiktok-card-${index}`);
  if (targetCard) {
    targetCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  emit('change', index);
};

const handleScroll = () => {
  if (scrollTimeout) clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(() => {
    if (!feedContainerRef.value) return;
    const scrollTop = feedContainerRef.value.scrollTop;
    const viewportHeight = feedContainerRef.value.clientHeight;
    const newIdx = Math.round(scrollTop / viewportHeight);
    if (newIdx >= 0 && newIdx < props.reels.length && newIdx !== activeIndex.value) {
      activeIndex.value = newIdx;
      playedReels.value.add(newIdx);
      emit('change', newIdx);
    }
  }, 100);
};

const shareReel = async (reel) => {
  const shareData = {
    title: reel.title,
    text: `${reel.title} - KouPrenGPret Harmony Development Center`,
    url: reel.facebookUrl || reel.url
  };
  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      await navigator.clipboard.writeText(shareData.url);
      alert(props.lang === 'km' ? 'បានចម្លងតំណភ្ជាប់ (Link) រួចរាល់!' : 'Link copied to clipboard!');
    }
  } catch (err) {
    console.error('Error sharing:', err);
  }
};

const handleGlobalKeydown = (e) => {
  if (!props.isOpen) return;
  if (e.key === 'Escape') {
    closeModal();
  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    goToReel(activeIndex.value + 1);
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    goToReel(activeIndex.value - 1);
  }
};

watch(() => props.isOpen, (newVal) => {
  if (newVal) {
    activeIndex.value = props.initialIndex || 0;
    playedReels.value.add(activeIndex.value);
    document.body.style.overflow = 'hidden';
    nextTick(() => {
      if (overlayRef.value) {
        overlayRef.value.focus();
      }
      const targetCard = document.getElementById(`tiktok-card-${activeIndex.value}`);
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    });

    showHint.value = true;
    setTimeout(() => {
      showHint.value = false;
    }, 3800);
  } else {
    document.body.style.overflow = '';
  }
});

watch(() => props.initialIndex, (newIdx) => {
  if (props.isOpen) {
    activeIndex.value = newIdx;
    playedReels.value.add(newIdx);
    nextTick(() => {
      const targetCard = document.getElementById(`tiktok-card-${newIdx}`);
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }
});

onMounted(() => {
  window.addEventListener('keydown', handleGlobalKeydown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleGlobalKeydown);
  document.body.style.overflow = '';
});
</script>

<style scoped>
.tiktok-reels-overlay {
  position: fixed;
  inset: 0;
  z-index: 999999;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.94);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  outline: none;
  overflow: hidden;
}

.tiktok-backdrop {
  position: absolute;
  inset: 0;
  cursor: pointer;
}

.tiktok-feed-modal-container {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 480px;
  height: 100vh;
  height: 100dvh;
  display: flex;
  flex-direction: column;
  background: #000000;
  box-shadow: 0 0 60px rgba(0, 0, 0, 0.9);
}

/* Top Bar */
.tiktok-top-bar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 30;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  background: linear-gradient(180deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 70%, transparent 100%);
  pointer-events: auto;
}

.top-bar-left {
  display: flex;
  align-items: center;
  gap: 10px;
  overflow: hidden;
  max-width: calc(100% - 50px);
}

.tiktok-brand-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  background: rgba(24, 119, 242, 0.25);
  border: 1px solid rgba(24, 119, 242, 0.5);
  border-radius: 999px;
  backdrop-filter: blur(8px);
}

.pulse-live-indicator {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #1877f2;
  box-shadow: 0 0 10px #1877f2;
  animation: pulseDot 1.6s infinite ease-in-out;
}

@keyframes pulseDot {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.35); opacity: 0.6; }
}

.brand-text {
  font-size: 0.75rem;
  font-weight: 700;
  color: #60a5fa;
  letter-spacing: 0.5px;
}

.top-event-name {
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.85);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-family: var(--font-khmer-title);
}

.tiktok-close-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  backdrop-filter: blur(8px);
}

.tiktok-close-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: rotate(90deg) scale(1.08);
}

/* Snap Viewport */
.tiktok-snap-viewport {
  width: 100%;
  height: 100%;
  overflow-y: scroll;
  scroll-snap-type: y mandatory;
  scrollbar-width: none;
  -ms-overflow-style: none;
  scroll-behavior: smooth;
}

.tiktok-snap-viewport::-webkit-scrollbar {
  display: none;
}

.tiktok-reel-card {
  width: 100%;
  height: 100vh;
  height: 100dvh;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #000000;
}

.reel-phone-frame {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #000000;
  overflow: hidden;
}

/* Video Player Wrapper */
.reel-embed-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #000000;
}

.reel-facebook-iframe {
  width: 100%;
  height: 100%;
  border: none;
  background: #000000;
}

/* Cover Poster & Instant Play Overlay */
.reel-cover-poster-wrap {
  position: absolute;
  inset: 0;
  z-index: 10;
  cursor: pointer;
  overflow: hidden;
  background: #000000;
}

.reel-cover-poster-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1);
}

.reel-cover-poster-wrap:hover .reel-cover-poster-img {
  transform: scale(1.03);
}

.poster-overlay-gradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg, 
    rgba(0, 0, 0, 0.4) 0%, 
    rgba(0, 0, 0, 0.1) 40%, 
    rgba(0, 0, 0, 0.75) 85%, 
    rgba(0, 0, 0, 0.95) 100%
  );
}

.poster-play-glow-btn {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 74px;
  height: 74px;
  border-radius: 50%;
  background: linear-gradient(135deg, #1877f2 0%, #0d65d9 100%);
  border: 3px solid rgba(255, 255, 255, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  box-shadow: 0 0 35px rgba(24, 119, 242, 0.8), 0 8px 25px rgba(0, 0, 0, 0.5);
  transition: all 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);
  animation: glowPulse 2s infinite;
}

.reel-cover-poster-wrap:hover .poster-play-glow-btn {
  transform: translate(-50%, -50%) scale(1.15);
  box-shadow: 0 0 50px rgba(24, 119, 242, 1), 0 12px 30px rgba(0, 0, 0, 0.7);
}

.play-glow-ico {
  fill: #ffffff;
  stroke: none;
  margin-left: 4px;
}

@keyframes glowPulse {
  0%, 100% {
    box-shadow: 0 0 25px rgba(24, 119, 242, 0.6);
  }
  50% {
    box-shadow: 0 0 45px rgba(24, 119, 242, 0.95);
  }
}

.poster-bottom-badge {
  position: absolute;
  bottom: 125px;
  left: 50%;
  transform: translateX(-50%);
  padding: 6px 14px;
  background: rgba(0, 0, 0, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 999px;
  backdrop-filter: blur(6px);
  pointer-events: none;
}

.tap-hint-text {
  font-size: 0.78rem;
  font-weight: 600;
  color: #ffffff;
  font-family: var(--font-khmer-title);
  letter-spacing: 0.3px;
}

/* Right Sidebar Overlay */
.tiktok-side-actions {
  position: absolute;
  right: 12px;
  bottom: 110px;
  z-index: 25;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  pointer-events: auto;
}

.action-avatar-badge {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  border: 2px solid #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: 800;
  color: #ffffff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
}

.side-action-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  background: transparent;
  border: none;
  color: #ffffff;
  text-decoration: none;
  cursor: pointer;
  padding: 0;
  transition: transform 0.2s ease;
}

.side-action-btn:hover {
  transform: scale(1.1);
}

.action-icon-circle {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.18);
  border: 1px solid rgba(255, 255, 255, 0.28);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  transition: all 0.2s;
}

.fb-circle {
  background: rgba(24, 119, 242, 0.65);
  border-color: rgba(24, 119, 242, 0.9);
}

.action-label {
  font-size: 0.68rem;
  font-weight: 600;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.8);
}

.reel-counter-badge {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 6px 8px;
  background: rgba(0, 0, 0, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  font-size: 0.72rem;
  font-weight: 700;
  color: #ffffff;
  backdrop-filter: blur(8px);
}

.current-num {
  color: #60a5fa;
}

.divider {
  opacity: 0.4;
  line-height: 1;
}

/* Bottom Metadata Caption */
.tiktok-bottom-meta {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 65px;
  z-index: 20;
  padding: 20px 16px 24px;
  background: linear-gradient(0deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.6) 60%, transparent 100%);
  pointer-events: none;
}

.meta-tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 600;
  color: #fef08a;
  margin-bottom: 6px;
}

.meta-title {
  margin: 0 0 4px;
  font-size: 0.98rem;
  font-weight: 700;
  color: #ffffff;
  font-family: var(--font-khmer-title);
  line-height: 1.4;
  text-shadow: 0 2px 4px rgba(0,0,0,0.8);
}

.meta-subtitle {
  margin: 0 0 6px;
  font-size: 0.78rem;
  color: rgba(255, 255, 255, 0.8);
  font-family: var(--font-khmer-title);
}

.meta-author-row {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.75);
}

.author-tag {
  font-weight: 700;
  color: #93c5fd;
}

.bullet {
  opacity: 0.4;
}

.venue-tag {
  color: #cbd5e1;
}

/* Floating Navigation Panel (Desktop side) */
.tiktok-nav-floating-panel {
  position: absolute;
  right: -65px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  z-index: 40;
}

@media (max-width: 640px) {
  .tiktok-nav-floating-panel {
    display: none;
  }
}

.nav-pill-btn {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  backdrop-filter: blur(10px);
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
  font-size: 0.75rem;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.85);
  background: rgba(0, 0, 0, 0.6);
  padding: 4px 8px;
  border-radius: 12px;
}

/* Swipe Guide Hint */
.tiktok-guide-hint {
  position: absolute;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 50;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: rgba(0, 0, 0, 0.75);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 999px;
  color: #ffffff;
  font-size: 0.78rem;
  font-family: var(--font-khmer-title);
  backdrop-filter: blur(8px);
  pointer-events: none;
}

.swipe-arrow-icon {
  font-size: 1.1rem;
  animation: bounceArrow 1.4s infinite;
}

@keyframes bounceArrow {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}

.fade-hint-enter-active,
.fade-hint-leave-active {
  transition: opacity 0.5s ease;
}

.fade-hint-enter-from,
.fade-hint-leave-to {
  opacity: 0;
}
</style>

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
              <!-- Active Reel Player -->
              <template v-if="activeIndex === idx">
                <!-- Best: Direct MP4 / HTML5 Native Video (100% TikTok-style Autoplay on Mobile & Desktop) -->
                <div
                  v-if="reel.videoSrc"
                  :key="`native-video-wrap-${reel.id || idx}`"
                  class="reel-native-video-wrap"
                  @click="handleNativeVideoTap(idx)"
                >
                  <video
                    :id="`reel-native-video-${idx}`"
                    :src="reel.videoSrc"
                    :poster="reel.poster"
                    class="reel-native-video"
                    autoplay
                    playsinline
                    webkit-playsinline="true"
                    loop
                    preload="metadata"
                    :muted="isMuted"
                    @play="isNativePaused = false"
                    @pause="isNativePaused = true"
                  ></video>

                  <!-- Center Pause Indicator -->
                  <div v-if="isNativePaused" class="native-pause-indicator">
                    <Play :size="36" class="lazy-play-ico" />
                  </div>

                  <!-- Tap to Unmute Pill (only if browser forced muted autoplay) -->
                  <button
                    v-if="isMuted"
                    type="button"
                    class="native-unmute-pill"
                    @click.stop="unmuteNativeVideo(idx)"
                  >
                    <VolumeX :size="15" />
                    <span>{{ lang === 'km' ? 'ចុចដើម្បីបើកសំឡេង' : 'Tap for sound' }}</span>
                  </button>
                </div>

                <!-- Fallback 1: Facebook JS SDK Embedded Video Player (when no videoSrc is set) -->
                <div
                  v-else-if="sdkStatus === 'ready'"
                  :key="`fb-sdk-${reel.id || idx}`"
                  :id="`fb-video-host-${idx}`"
                  class="reel-fb-sdk-host"
                >
                  <div
                    class="fb-video"
                    :data-href="reel.facebookUrl || reel.url"
                    data-width="480"
                    data-autoplay="true"
                    data-allowfullscreen="true"
                    data-show-text="false"
                    data-lazy="false"
                  ></div>
                </div>

                <!-- Fallback 2: Raw Iframe if Facebook JS SDK is blocked -->
                <iframe
                  v-else-if="sdkStatus === 'failed'"
                  :key="`reel-iframe-${reel.id || idx}`"
                  :src="getEmbedUrl(reel, true)"
                  class="reel-facebook-iframe"
                  frameborder="0"
                  allow="autoplay; fullscreen; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowfullscreen="true"
                  loading="eager"
                  :title="reel.title"
                ></iframe>

                <!-- Brief poster placeholder while SDK initializes -->
                <div v-else class="reel-lazy-placeholder">
                  <img
                    v-if="reel.poster"
                    :src="reel.poster"
                    :alt="reel.title"
                    class="reel-lazy-poster-img"
                  />
                  <div class="reel-lazy-loader">
                    <Play :size="36" class="lazy-play-ico" />
                  </div>
                </div>
              </template>

              <!-- Fallback Loading/Placeholder when not active in feed -->
              <div v-else class="reel-lazy-placeholder">
                <img 
                  v-if="reel.poster"
                  :src="reel.poster" 
                  :alt="reel.title" 
                  class="reel-lazy-poster-img"
                  loading="lazy" 
                />
                <div class="reel-lazy-loader">
                  <Play :size="36" class="lazy-play-ico" />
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

              <!-- Mute / Unmute toggle for native MP4 reels -->
              <button
                v-if="reel.videoSrc"
                type="button"
                class="side-action-btn"
                @click="toggleMute(idx)"
                :title="isMuted ? (lang === 'km' ? 'បើកសំឡេង' : 'Unmute') : (lang === 'km' ? 'បិទសំឡេង' : 'Mute')"
              >
                <div class="action-icon-circle">
                  <VolumeX v-if="isMuted" :size="18" />
                  <Volume2 v-else :size="18" />
                </div>
                <span class="action-label">{{ isMuted ? (lang === 'km' ? 'បិទសំឡេង' : 'Muted') : (lang === 'km' ? 'សំឡេង' : 'Sound') }}</span>
              </button>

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
                <span class="venue-tag">Koh Slaket Studios</span>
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
  Sparkles,
  Volume2,
  VolumeX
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
const sdkStatus = ref('idle'); // 'idle' | 'loading' | 'ready' | 'failed'
const isMuted = ref(false);
const isNativePaused = ref(false);
let scrollTimeout = null;
let activeFbPlayer = null;
let fbReadySubscribed = false;

const getActiveNativeVideo = (idx = activeIndex.value) => {
  return document.getElementById(`reel-native-video-${idx}`);
};

const playActiveNativeVideo = () => {
  if (!props.isOpen) return;
  const activeReel = props.reels[activeIndex.value];
  if (!activeReel?.videoSrc) return;

  isNativePaused.value = false;
  nextTick(async () => {
    const videoEl = getActiveNativeVideo(activeIndex.value);
    if (!videoEl) return;
    try {
      videoEl.muted = isMuted.value;
      await videoEl.play();
    } catch (_) {
      // Mobile browsers (iOS Safari / Android Chrome) block unmuted autoplay until first tap:
      // fall back to muted autoplay so playback always starts immediately.
      try {
        isMuted.value = true;
        videoEl.muted = true;
        await videoEl.play();
      } catch (__) {
        isNativePaused.value = true;
      }
    }
  });
};

const unmuteNativeVideo = (idx) => {
  isMuted.value = false;
  const videoEl = getActiveNativeVideo(idx);
  if (videoEl) {
    videoEl.muted = false;
    if (videoEl.paused) {
      videoEl.play().catch(() => {});
    }
  }
};

const toggleMute = (idx) => {
  const videoEl = getActiveNativeVideo(idx);
  isMuted.value = !isMuted.value;
  if (videoEl) {
    videoEl.muted = isMuted.value;
    if (!isMuted.value && videoEl.paused) {
      videoEl.play().catch(() => {});
    }
  }
};

const handleNativeVideoTap = (idx) => {
  const videoEl = getActiveNativeVideo(idx);
  if (!videoEl) return;
  if (isMuted.value) {
    unmuteNativeVideo(idx);
    return;
  }
  if (videoEl.paused) {
    videoEl.play().catch(() => {});
  } else {
    videoEl.pause();
  }
};

const pauseActiveFbPlayer = () => {
  if (activeFbPlayer) {
    try {
      activeFbPlayer.pause();
    } catch (_) {}
    activeFbPlayer = null;
  }
};

const subscribeFbReady = () => {
  if (fbReadySubscribed || !window.FB?.Event) return;
  fbReadySubscribed = true;
  window.FB.Event.subscribe('xfbml.ready', (msg) => {
    if (msg.type === 'video' && msg.instance && props.isOpen) {
      activeFbPlayer = msg.instance;
      try {
        activeFbPlayer.unmute();
        activeFbPlayer.setVolume(1);
        activeFbPlayer.play();
      } catch (_) {
        try {
          activeFbPlayer.play();
        } catch (__) {}
      }
    }
  });
};

const parseActiveFbVideo = () => {
  if (!props.isOpen || sdkStatus.value !== 'ready' || !window.FB?.XFBML) return;
  pauseActiveFbPlayer();
  nextTick(() => {
    const hostEl = document.getElementById(`fb-video-host-${activeIndex.value}`);
    if (!hostEl || !window.FB?.XFBML) return;
    const fbVideoEl = hostEl.querySelector('.fb-video');
    const state = fbVideoEl?.getAttribute('fb-xfbml-state');
    if (state === 'rendered' || state === 'rendering') return;
    window.FB.XFBML.parse(hostEl);
  });
};

const ensureFacebookSdk = () => {
  if (typeof window === 'undefined') return;
  if (window.FB) {
    subscribeFbReady();
    sdkStatus.value = 'ready';
    return;
  }
  if (sdkStatus.value === 'loading' || sdkStatus.value === 'failed') return;

  sdkStatus.value = 'loading';

  if (!document.getElementById('fb-root')) {
    const fbRoot = document.createElement('div');
    fbRoot.id = 'fb-root';
    document.body.prepend(fbRoot);
  }

  let settled = false;
  const fallbackTimer = setTimeout(() => {
    if (!settled && !window.FB) {
      settled = true;
      sdkStatus.value = 'failed';
    }
  }, 3000);

  const prevInit = window.fbAsyncInit;
  window.fbAsyncInit = function () {
    if (typeof prevInit === 'function') {
      try { prevInit(); } catch (_) {}
    }
    if (window.FB) {
      window.FB.init({
        xfbml: false,
        version: 'v19.0'
      });
      subscribeFbReady();
      settled = true;
      clearTimeout(fallbackTimer);
      sdkStatus.value = 'ready';
    }
  };

  if (!document.getElementById('facebook-jssdk')) {
    const script = document.createElement('script');
    script.id = 'facebook-jssdk';
    script.async = true;
    script.defer = true;
    script.crossOrigin = 'anonymous';
    script.src = 'https://connect.facebook.net/en_US/sdk.js';
    script.onerror = () => {
      if (!settled) {
        settled = true;
        clearTimeout(fallbackTimer);
        sdkStatus.value = 'failed';
      }
    };
    document.head.appendChild(script);
  }
};

// Fallback: Convert Reel object into direct Facebook Embed Plugin URL with autoplay (unmuted)
const getEmbedUrl = (reel, shouldAutoplay = true) => {
  if (!reel) return '';
  const autoplayParam = shouldAutoplay ? 'autoplay=true&mute=0' : 'autoplay=false';
  if (reel.embedUrl) {
    return `${reel.embedUrl}&${autoplayParam}`;
  }
  const targetUrl = reel.facebookUrl || reel.url;
  const encoded = encodeURIComponent(targetUrl);
  return `https://www.facebook.com/plugins/video.php?href=${encoded}&show_text=0&${autoplayParam}&width=360`;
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

const handleScroll = () => {
  if (scrollTimeout) clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(() => {
    if (!feedContainerRef.value) return;
    const scrollTop = feedContainerRef.value.scrollTop;
    const viewportHeight = feedContainerRef.value.clientHeight;
    const newIdx = Math.round(scrollTop / viewportHeight);
    if (newIdx >= 0 && newIdx < props.reels.length && newIdx !== activeIndex.value) {
      activeIndex.value = newIdx;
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
    document.body.style.overflow = 'hidden';
    ensureFacebookSdk();
    nextTick(() => {
      if (overlayRef.value) {
        overlayRef.value.focus();
      }
      const targetCard = document.getElementById(`tiktok-card-${activeIndex.value}`);
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
      parseActiveFbVideo();
      playActiveNativeVideo();
    });

    showHint.value = true;
    setTimeout(() => {
      showHint.value = false;
    }, 3800);
  } else {
    pauseActiveFbPlayer();
    document.body.style.overflow = '';
  }
});

watch(activeIndex, () => {
  if (props.isOpen) {
    parseActiveFbVideo();
    playActiveNativeVideo();
  }
});

watch(sdkStatus, (status) => {
  if (status === 'ready' && props.isOpen) {
    parseActiveFbVideo();
  }
});

watch(() => props.initialIndex, (newIdx) => {
  if (props.isOpen) {
    activeIndex.value = newIdx;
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
  ensureFacebookSdk();
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleGlobalKeydown);
  pauseActiveFbPlayer();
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

.reel-native-video-wrap {
  position: relative;
  width: 100%;
  height: 100%;
  background: #000000;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.reel-native-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  background: #000000;
  display: block;
}

.native-pause-indicator {
  position: absolute;
  width: 68px;
  height: 68px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.55);
  border: 2px solid rgba(255, 255, 255, 0.75);
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  backdrop-filter: blur(6px);
}

.native-unmute-pill {
  position: absolute;
  top: 68px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 26;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.35);
  color: #ffffff;
  font-family: var(--font-khmer-title);
  font-size: 0.76rem;
  font-weight: 700;
  cursor: pointer;
  backdrop-filter: blur(8px);
  transition: transform 0.2s ease, background 0.2s ease;
}

.native-unmute-pill:hover {
  background: rgba(24, 119, 242, 0.85);
  transform: translateX(-50%) scale(1.04);
}

.reel-fb-sdk-host {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #000000;
}

.reel-fb-sdk-host :deep(.fb-video),
.reel-fb-sdk-host :deep(.fb-video > span),
.reel-fb-sdk-host :deep(.fb-video iframe) {
  width: 100% !important;
  height: 100% !important;
  max-height: 100% !important;
}

.reel-facebook-iframe {
  width: 100%;
  height: 100%;
  border: none;
  background: #000000;
}

/* Fallback Lazy Placeholder */
.reel-lazy-placeholder {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #000000;
}

.reel-lazy-poster-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.6;
}

.reel-lazy-loader {
  position: absolute;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: rgba(24, 119, 242, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
}

.lazy-play-ico {
  fill: #ffffff;
  stroke: none;
  margin-left: 2px;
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

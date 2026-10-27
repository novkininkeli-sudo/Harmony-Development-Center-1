import { ref, computed } from 'vue';
import { getCoupleAudio, hasCoupleAudio } from '../assets/audio/index.js';

// Global singleton audio element attached to window to prevent duplicate instances during HMR / route navigation
function getGlobalAudio() {
  if (typeof window === 'undefined') return null;
  if (!window.__HDC_GLOBAL_AUDIO__) {
    const audio = new Audio();
    audio.preload = 'metadata';
    window.__HDC_GLOBAL_AUDIO__ = audio;
  }
  return window.__HDC_GLOBAL_AUDIO__;
}

const currentCouple = ref(null);
const isPlaying = ref(false);
const isLoading = ref(false);
const userPaused = ref(false);
const currentTime = ref(0);
const duration = ref(0);

// Initialize event listeners once on the global audio instance
if (typeof window !== 'undefined' && !window.__HDC_AUDIO_LISTENERS_ATTACHED__) {
  window.__HDC_AUDIO_LISTENERS_ATTACHED__ = true;
  const audio = getGlobalAudio();
  if (audio) {
    audio.addEventListener('timeupdate', () => {
      currentTime.value = audio.currentTime || 0;
    });

    audio.addEventListener('loadedmetadata', () => {
      duration.value = audio.duration || 0;
      isLoading.value = false;
    });

    audio.addEventListener('durationchange', () => {
      duration.value = audio.duration || 0;
    });

    audio.addEventListener('waiting', () => {
      isLoading.value = true;
    });

    audio.addEventListener('playing', () => {
      isLoading.value = false;
      isPlaying.value = true;
    });

    audio.addEventListener('pause', () => {
      isPlaying.value = false;
    });

    audio.addEventListener('ended', () => {
      isPlaying.value = false;
      currentTime.value = 0;
    });

    audio.addEventListener('error', (err) => {
      console.error('Audio playback error:', err);
      isLoading.value = false;
      isPlaying.value = false;
    });
  }
}

// Vite HMR cleanup: pause any background audio when module reloads
if (import.meta && import.meta.hot) {
  import.meta.hot.dispose(() => {
    if (typeof window !== 'undefined' && window.__HDC_GLOBAL_AUDIO__) {
      window.__HDC_GLOBAL_AUDIO__.pause();
    }
  });
}

export function useCoupleAudio() {
  const audio = getGlobalAudio();

  const progress = computed(() => {
    if (!duration.value || duration.value <= 0) return 0;
    return Math.min(100, Math.max(0, (currentTime.value / duration.value) * 100));
  });

  function formatTime(seconds) {
    if (!seconds || isNaN(seconds) || seconds < 0) return '00:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  const formattedCurrentTime = computed(() => formatTime(currentTime.value));
  const formattedDuration = computed(() => formatTime(duration.value));

  function isCoupleActive(coupleNumber) {
    if (!currentCouple.value) return false;
    if (String(currentCouple.value.number) === String(coupleNumber)) return true;
    // If both share the exact same audio track, consider active
    const curUrl = getCoupleAudio(currentCouple.value.number);
    const tgtUrl = getCoupleAudio(coupleNumber);
    return Boolean(curUrl && curUrl === tgtUrl);
  }

  function isCouplePlaying(coupleNumber) {
    if (!isPlaying.value) return false;
    return isCoupleActive(coupleNumber);
  }

  function updateActiveCouple(couple) {
    if (!couple) return;
    currentCouple.value = couple;
  }

  function play(couple) {
    if (!couple) return;
    const audioUrl = couple.audioUrl || getCoupleAudio(couple.number);
    if (!audioUrl) return;

    userPaused.value = false;

    if (!audio) return;

    // Normalize audioUrl path to check if current audio.src already matches
    const currentSrc = audio.src ? decodeURIComponent(audio.src) : '';
    const cleanUrl = decodeURIComponent(audioUrl).replace(/^\.\//, '');
    const isSameSrc = currentSrc && (currentSrc.endsWith(cleanUrl) || currentSrc.includes(cleanUrl));

    // If the exact same audio file is already loaded, update currentCouple and ensure playing without resetting
    if (isSameSrc) {
      currentCouple.value = couple;
      if (audio.paused) {
        audio.play().catch(console.error);
      }
      return;
    }

    // Switch to new audio track
    currentCouple.value = couple;
    isLoading.value = true;
    audio.src = audioUrl;
    audio.currentTime = 0;
    audio.play().catch(console.error);
  }

  function pause() {
    userPaused.value = true;
    if (audio) {
      audio.pause();
    }
    isPlaying.value = false;
  }

  function toggle(couple) {
    if (!couple) return;
    if (isPlaying.value) {
      pause();
    } else {
      play(couple);
    }
  }

  function seek(percent) {
    if (!audio || !duration.value) return;
    const target = (percent / 100) * duration.value;
    audio.currentTime = Math.max(0, Math.min(target, duration.value));
  }

  function seekSeconds(sec) {
    if (!audio) return;
    audio.currentTime = Math.max(0, Math.min(sec, duration.value || 0));
  }

  function stop() {
    userPaused.value = true;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    currentCouple.value = null;
    isPlaying.value = false;
  }

  return {
    currentCouple,
    isPlaying,
    isLoading,
    userPaused,
    currentTime,
    duration,
    progress,
    formattedCurrentTime,
    formattedDuration,
    hasAudio: (num) => hasCoupleAudio(num),
    getAudioUrl: (num) => getCoupleAudio(num),
    isCouplePlaying,
    isCoupleActive,
    updateActiveCouple,
    play,
    pause,
    toggle,
    seek,
    seekSeconds,
    stop
  };
}

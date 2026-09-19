<template>
  <transition name="fade-scale">
    <button 
      v-show="isVisible" 
      @click="scrollToTop" 
      class="back-to-top-btn"
      :aria-label="lang === 'km' ? 'ត្រឡប់ទៅលើវិញ' : 'Back to top'"
    >
      <ChevronUp size="18" />
    </button>
  </transition>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import { ChevronUp } from 'lucide-vue-next';

const { lang } = useLanguage();
const isVisible = ref(false);

const handleScroll = () => {
  if (typeof window !== 'undefined') {
    isVisible.value = window.scrollY > 300;
  }
};

const scrollToTop = () => {
  if (typeof window !== 'undefined') {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
};

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', handleScroll, { passive: true });
  }
});

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', handleScroll);
  }
});
</script>

<style scoped>
.back-to-top-btn {
  position: fixed;
  bottom: 24px;
  right: 16px;
  z-index: 1030;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: rgba(8, 59, 102, 0.9);
  color: #ffffff;
  border: 1.5px solid var(--accent-gold);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(0, 45, 92, 0.3);
  transition: all 0.2s ease;
  backdrop-filter: blur(4px);
}

.back-to-top-btn:hover {
  background: var(--accent-gold);
  color: var(--primary-dark);
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(229, 169, 27, 0.4);
}

.back-to-top-btn:active {
  transform: translateY(0);
}

@media (max-width: 768px) {
  .back-to-top-btn {
    bottom: 20px;
    right: 14px;
    width: 34px;
    height: 34px;
    opacity: 0.85;
    border-width: 1px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  }
}

.fade-scale-enter-active,
.fade-scale-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.fade-scale-enter-from,
.fade-scale-leave-to {
  opacity: 0;
  transform: scale(0.8);
}
</style>

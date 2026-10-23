<template>
  <div class="mobile-sticky-top-bar">
    <!-- Hamburger Menu Button -->
    <button 
      @click="toggleDrawer" 
      class="mobile-menu-btn"
      :aria-label="lang === 'km' ? 'បើកម៉ឺនុយ' : 'Open Navigation Menu'"
      :class="{ active: isDrawerOpen }"
    >
      <Menu v-if="!isDrawerOpen" :size="18" class="menu-icon" />
      <X v-else :size="18" class="menu-icon" />
      <span class="btn-text-label">{{ lang === 'km' ? 'ម៉ឺនុយ' : 'Menu' }}</span>
    </button>

    <!-- Center Brand Title -->
    <router-link to="/" class="mobile-bar-brand">
      <img src="/images/logo.webp" alt="HDC Logo" class="mobile-logo-img" />
      <span class="mobile-brand-title">HDC CENTER</span>
    </router-link>

    <!-- Quick Language Toggle -->
    <button 
      @click="toggleLanguage" 
      class="mobile-lang-pill" 
      :title="lang === 'km' ? 'Switch to English' : 'ប្តូរជាភាសាខ្មែរ'"
    >
      <span>{{ lang === 'km' ? 'EN' : 'ខ្មែរ' }}</span>
    </button>
  </div>
</template>

<script setup>
import { useLanguage } from '../../composables/useLanguage';
import { useMobileNav } from '../../composables/useMobileNav';
import { Menu, X } from 'lucide-vue-next';

const { lang, toggleLanguage } = useLanguage();
const { isDrawerOpen, toggleDrawer } = useMobileNav();
</script>

<style scoped>
.mobile-sticky-top-bar {
  display: none;
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
  height: 48px;
  background: linear-gradient(90deg, #002244 0%, #002d5c 50%, #002244 100%);
  border-bottom: 2px solid var(--accent-gold);
  z-index: 1050;
  align-items: center;
  justify-content: space-between;
  padding: 0 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.25);
  box-sizing: border-box;
}

.mobile-menu-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(212, 175, 55, 0.6);
  border-radius: 6px;
  color: #ffffff;
  padding: 5px 10px;
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  user-select: none;
}

.mobile-menu-btn:active,
.mobile-menu-btn.active {
  background: var(--accent-gold);
  color: var(--primary-dark);
  border-color: var(--accent-gold);
}

.menu-icon {
  flex-shrink: 0;
}

.btn-text-label {
  font-family: var(--font-khmer-title);
  font-size: 0.82rem;
  line-height: 1.35;
  font-weight: 700;
}

.mobile-bar-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
}

.mobile-logo-img {
  width: 24px;
  height: 24px;
  object-fit: contain;
}

.mobile-brand-title {
  color: #ffffff;
  font-family: var(--font-eng-title, sans-serif);
  font-weight: 800;
  font-size: 0.88rem;
  letter-spacing: 0.5px;
}

.mobile-lang-pill {
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(212, 175, 55, 0.2);
  border: 1px solid var(--accent-gold);
  border-radius: 6px;
  color: var(--accent-gold);
  font-weight: 700;
  font-size: 0.78rem;
  padding: 4px 10px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.mobile-lang-pill:active {
  background: var(--accent-gold);
  color: #002244;
}

@media (max-width: 991px) {
  .mobile-sticky-top-bar {
    display: flex;
  }
}
</style>

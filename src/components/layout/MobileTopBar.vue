<template>
  <div class="mobile-floating-menu-wrapper">
    <!-- Mobile Menu Button on Left Side of Header Image -->
    <button 
      @click="toggleDrawer" 
      class="mobile-floating-menu-btn"
      :aria-label="lang === 'km' ? 'បើកម៉ឺនុយ' : 'Open Navigation Menu'"
      :class="{ active: isDrawerOpen }"
    >
      <Menu v-if="!isDrawerOpen" :size="18" class="menu-icon" />
      <X v-else :size="18" class="menu-icon" />
      <span class="btn-text-label">{{ lang === 'km' ? 'ម៉ឺនុយ' : 'Menu' }}</span>
    </button>
  </div>
</template>

<script setup>
import { useLanguage } from '../../composables/useLanguage';
import { useMobileNav } from '../../composables/useMobileNav';
import { Menu, X } from 'lucide-vue-next';

const { lang } = useLanguage();
const { isDrawerOpen, toggleDrawer } = useMobileNav();
</script>

<style scoped>
.mobile-floating-menu-wrapper {
  display: none;
  position: absolute;
  top: 10px;
  left: 12px;
  right: auto;
  z-index: 100;
  pointer-events: auto;
}

/* Floating Menu Button On Top Left of Header */
.mobile-floating-menu-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  background: rgba(3, 34, 66, 0.92);
  border: 1.5px solid var(--accent-gold);
  border-radius: 8px;
  color: #ffffff;
  padding: 6px 12px;
  font-size: 0.84rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  transition: all 0.2s ease;
  user-select: none;
}

.mobile-floating-menu-btn:hover {
  background: #063158;
  border-color: #ffd700;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45);
}

.mobile-floating-menu-btn:active,
.mobile-floating-menu-btn.active {
  background: var(--accent-gold);
  color: var(--primary-dark);
  border-color: var(--accent-gold);
  transform: scale(0.96);
}

.menu-icon {
  flex-shrink: 0;
}

.btn-text-label {
  font-family: var(--font-khmer-title);
  font-size: 0.84rem;
  line-height: 1.35;
  letter-spacing: normal !important;
  font-weight: 700;
}

@media (max-width: 991px) {
  .mobile-floating-menu-wrapper {
    display: block;
  }
}
</style>

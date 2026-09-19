<template>
  <nav class="mobile-bottom-bar" role="navigation" aria-label="Mobile Navigation">
    <div class="bottom-bar-grid">
      <!-- 1. Home Tab -->
      <router-link to="/" class="bottom-tab-btn" :class="{ active: $route.path === '/' }">
        <div class="tab-icon-wrap">
          <Home size="16" />
        </div>
        <span class="tab-label">{{ lang === 'km' ? 'ទំព័រដើម' : 'Home' }}</span>
      </router-link>

      <!-- 2. Menu Drawer Tab -->
      <button 
        @click="toggleDrawer" 
        class="bottom-tab-btn" 
        :class="{ active: isDrawerOpen }"
      >
        <div class="tab-icon-wrap">
          <LayoutGrid size="16" />
        </div>
        <span class="tab-label">{{ lang === 'km' ? 'មាតិកា' : 'Menu' }}</span>
      </button>

      <!-- 3. Instant Language Toggle Tab -->
      <button 
        @click="toggleLanguage" 
        class="bottom-tab-btn lang-tab-btn"
      >
        <div class="tab-icon-wrap lang-badge-wrap">
          <span class="tab-lang-flag">{{ lang === 'km' ? '🇰🇭' : '🇬🇧' }}</span>
        </div>
        <span class="tab-label">{{ lang === 'km' ? 'ភាសា' : 'Lang' }}</span>
      </button>

      <!-- 4. Contact Tab -->
      <router-link to="/contact" class="bottom-tab-btn" :class="{ active: $route.path === '/contact' }">
        <div class="tab-icon-wrap">
          <PhoneCall size="16" />
        </div>
        <span class="tab-label">{{ lang === 'km' ? 'ទាក់ទង' : 'Contact' }}</span>
      </router-link>

      <!-- 5. Apply / Inquiry Tab -->
      <button 
        @click="openInquiryModal({ title: t.nav.applyNow, type: 'general' })" 
        class="bottom-tab-btn apply-tab-cta"
      >
        <div class="tab-icon-wrap apply-bubble">
          <Send size="13" />
        </div>
        <span class="tab-label">{{ lang === 'km' ? 'កក់សេវា' : 'Apply' }}</span>
      </button>
    </div>
  </nav>
</template>

<script setup>
import { useLanguage } from '../../composables/useLanguage';
import { useMobileNav } from '../../composables/useMobileNav';
import { Home, LayoutGrid, PhoneCall, Send } from 'lucide-vue-next';

const { t, lang, toggleLanguage, openInquiryModal } = useLanguage();
const { isDrawerOpen, toggleDrawer } = useMobileNav();
</script>

<style scoped>
.mobile-bottom-bar {
  display: none;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 1040;
  background: #ffffff;
  border-top: 1px solid rgba(0, 45, 92, 0.1);
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.08);
  padding: 2px 4px calc(2px + env(safe-area-inset-bottom, 0px));
  backdrop-filter: blur(8px);
}

.bottom-bar-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  max-width: 500px;
  margin: 0 auto;
  gap: 2px;
}

.bottom-tab-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3px 2px;
  background: transparent;
  border: none;
  text-decoration: none;
  color: #64748b;
  cursor: pointer;
  transition: all 0.15s ease;
  border-radius: 6px;
  min-height: 40px;
}

.bottom-tab-btn:active {
  background: rgba(8, 59, 102, 0.05);
}

.tab-icon-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 18px;
  margin-bottom: 1px;
  color: #64748b;
  transition: all 0.15s ease;
}

.tab-label {
  font-size: 0.65rem;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  transition: color 0.15s ease;
}

/* Active State */
.bottom-tab-btn.active {
  color: var(--primary-blue);
}

.bottom-tab-btn.active .tab-icon-wrap {
  color: var(--primary-blue);
}

.bottom-tab-btn.active .tab-label {
  color: var(--primary-blue);
  font-weight: 700;
}

/* Language Tab Badge */
.lang-badge-wrap {
  font-size: 0.95rem;
  line-height: 1;
}

/* Apply CTA Bubble */
.apply-tab-cta {
  color: var(--accent-red);
}

.apply-bubble {
  background: var(--accent-red);
  color: #ffffff !important;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  margin-top: -2px;
  box-shadow: 0 1px 5px rgba(163, 29, 29, 0.35);
}

.apply-tab-cta .tab-label {
  color: var(--accent-red);
  font-weight: 700;
}

@media (max-width: 768px) {
  .mobile-bottom-bar {
    display: block;
  }
}
</style>

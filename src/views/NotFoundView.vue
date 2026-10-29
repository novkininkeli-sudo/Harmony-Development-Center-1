<template>
  <div class="luxury-404-canvas">
    <!-- Ambient Atmospheric Glows -->
    <div class="mesh-glow mesh-gold"></div>
    <div class="mesh-glow mesh-blue"></div>
    <div class="mesh-grid-pattern"></div>

    <!-- Absolute Top Navigation (Brand + Language Switcher) -->
    <header class="top-nav-bar">
      <router-link to="/" class="brand-logo-btn" title="Harmony Development Center">
        <img :src="logoImg" alt="HDC Logo" class="brand-logo-img" />
      </router-link>

      <button 
        type="button" 
        class="lang-pill" 
        @click="toggleLanguage"
        :title="lang === 'km' ? 'Switch to English' : 'ប្ដូរទៅភាសាខ្មែរ'"
      >
        <Languages :size="15" />
        <span>{{ lang === 'km' ? 'English' : 'ភាសាខ្មែរ' }}</span>
      </button>
    </header>

    <!-- Main Centerpiece (Dead Center of Screen) -->
    <main class="hero-centerpiece">
      <!-- 404 Giant Luminous Typography with Orbital Ring -->
      <div class="giant-404-container">
        <div class="orbit-glow-halo"></div>
        <div class="digit-box">
          <span class="glamour-digit">4</span>
          
          <!-- Animated Golden Portal Zero -->
          <div class="portal-zero">
            <div class="portal-ring ring-outer"></div>
            <div class="portal-ring ring-inner"></div>
            <div class="portal-core">
              <Compass class="core-compass-icon" :size="30" />
            </div>
            <span class="glamour-digit portal-digit">0</span>
          </div>

          <span class="glamour-digit">4</span>
        </div>
      </div>

      <!-- Institutional Luxury Tag -->
      <div class="luxury-badge">
        <Sparkles :size="13" class="badge-gold-sparkle" />
        <span>{{ lang === 'km' ? 'ទំព័រនេះមិនមាននៅក្នុងប្រព័ន្ធឡើយ • ERROR 404' : 'PAGE NOT FOUND • ERROR 404' }}</span>
      </div>

      <!-- Main Heading & Subtitle -->
      <h1 class="hero-title">
        {{ lang === 'km' ? 'រកមិនឃើញទំព័រដែលលោកអ្នកកំពុងស្វែងរក' : 'Lost in the Journey?' }}
      </h1>

      <p class="hero-description">
        {{
          lang === 'km'
            ? 'សូមអភ័យទោស! អាសយដ្ឋានដែលអ្នកកំពុងព្យាយាមចូលមើលប្រហែលជាត្រូវបានផ្លាស់ប្ដូរទីតាំង ឬមិនមានក្នុងប្រព័ន្ធឡើយ។'
            : 'The page you are looking for might have been moved, removed, or never existed in our system.'
        }}
      </p>

      <!-- Primary Action Buttons -->
      <div class="cta-cluster">
        <router-link to="/" class="luxury-btn btn-gold">
          <Home :size="17" />
          <span>{{ lang === 'km' ? 'ត្រឡប់ទៅទំព័រដើម' : 'Back to Homepage' }}</span>
        </router-link>

        <button type="button" class="luxury-btn btn-glass" @click="goBack">
          <ArrowLeft :size="17" />
          <span>{{ lang === 'km' ? 'ថយក្រោយមួយជំហាន' : 'Go Back' }}</span>
        </button>

        <router-link to="/contact" class="luxury-btn btn-glass">
          <PhoneCall :size="17" />
          <span>{{ lang === 'km' ? 'ទំនាក់ទំនងយើងខ្ញុំ' : 'Contact Support' }}</span>
        </router-link>
      </div>

      <!-- Sleek Horizontal Navigation Shortcuts -->
      <div class="shortcuts-ribbon">
        <span class="shortcuts-label">
          {{ lang === 'km' ? 'ទំព័រសំខាន់ៗ៖' : 'Quick Navigation:' }}
        </span>

        <div class="shortcuts-list">
          <router-link 
            v-for="link in quickLinks" 
            :key="link.path" 
            :to="link.path" 
            class="shortcut-chip"
          >
            <component :is="link.icon" :size="13" class="chip-icon" />
            <span>{{ lang === 'km' ? link.titleKm : link.titleEn }}</span>
          </router-link>
        </div>
      </div>
    </main>

    <!-- Absolute Bottom Minimalist Credit -->
    <footer class="bottom-credit">
      <span>© {{ new Date().getFullYear() }} Harmony Development Center (HDC)</span>
    </footer>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { useLanguage } from '../composables/useLanguage';
import logoImg from '@/assets/images/logo/logo.webp';
import {
  Compass,
  Sparkles,
  Home,
  ArrowLeft,
  PhoneCall,
  Languages,
  Award,
  Users,
  Briefcase,
  Gift,
  Building2
} from 'lucide-vue-next';

const router = useRouter();
const { lang, toggleLanguage } = useLanguage();

const goBack = () => {
  if (window.history.length > 1) {
    router.back();
  } else {
    router.push('/');
  }
};

const quickLinks = [
  {
    path: '/overview',
    icon: Award,
    titleKm: 'ទិដ្ឋភាពទូទៅ',
    titleEn: 'Overview',
  },
  {
    path: '/pillars',
    icon: Users,
    titleKm: 'សសរស្តម្ភធំៗ',
    titleEn: 'Pillars',
  },
  {
    path: '/services',
    icon: Briefcase,
    titleKm: 'សេវាកម្មចម្បង',
    titleEn: 'Services',
  },
  {
    path: '/facilities',
    icon: Building2,
    titleKm: 'មជ្ឈមណ្ឌល',
    titleEn: 'Facilities',
  },
  {
    path: '/packages',
    icon: Gift,
    titleKm: 'កញ្ចប់សេវាកម្ម',
    titleEn: 'Packages',
  },
];
</script>

<style scoped>
/* Fullscreen Canvas with Absolute Center Alignment */
.luxury-404-canvas {
  min-height: 100vh;
  width: 100%;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at 50% 30%, #08284d 0%, #041933 50%, #020f20 100%);
  color: #ffffff;
  font-family: var(--font-body);
  padding: 30px 24px;
  box-sizing: border-box;
}

/* Atmospheric Ambient Lights */
.mesh-glow {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  filter: blur(140px);
  z-index: 1;
}

.mesh-gold {
  top: 15%;
  left: 50%;
  transform: translateX(-50%);
  width: 500px;
  height: 350px;
  background: radial-gradient(circle, rgba(229, 169, 27, 0.28) 0%, rgba(229, 169, 27, 0.05) 60%, transparent 80%);
}

.mesh-blue {
  bottom: 10%;
  right: 15%;
  width: 600px;
  height: 400px;
  background: radial-gradient(circle, rgba(13, 86, 150, 0.35) 0%, transparent 70%);
}

/* Subtle Grid Texture */
.mesh-grid-pattern {
  position: absolute;
  inset: 0;
  background-image: 
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 48px 48px;
  pointer-events: none;
  z-index: 1;
  mask-image: radial-gradient(ellipse at center, black 40%, transparent 80%);
  -webkit-mask-image: radial-gradient(ellipse at center, black 40%, transparent 80%);
}

/* Absolute Floating Top Bar */
.top-nav-bar {
  position: absolute;
  top: 24px;
  left: 0;
  right: 0;
  padding: 0 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 20;
  pointer-events: auto;
}

.brand-logo-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.16);
  padding: 6px;
  border-radius: 50%;
  width: 44px;
  height: 44px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
  transition: all 0.3s ease;
}

.brand-logo-btn:hover {
  background: rgba(255, 255, 255, 0.18);
  border-color: rgba(229, 169, 27, 0.7);
  box-shadow: 0 4px 20px rgba(229, 169, 27, 0.35);
  transform: translateY(-2px) scale(1.05);
}

.brand-logo-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 50%;
}

.lang-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 16px;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 9999px;
  color: #ffffff;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: inherit;
}

.lang-pill:hover {
  background: rgba(229, 169, 27, 0.2);
  border-color: #e5a91b;
  color: #f8c028;
  transform: translateY(-1px);
}

/* Hero Centerpiece (100% Dead Center) */
.hero-centerpiece {
  position: relative;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  max-width: 820px;
  width: 100%;
  margin: auto;
}

/* Giant 404 */
.giant-404-container {
  position: relative;
  margin-bottom: 2px;
}

.orbit-glow-halo {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 320px;
  height: 200px;
  background: radial-gradient(ellipse, rgba(229, 169, 27, 0.35) 0%, rgba(13, 86, 150, 0.15) 50%, transparent 75%);
  filter: blur(35px);
  pointer-events: none;
}

.digit-box {
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 0.88;
  user-select: none;
}

.glamour-digit {
  font-size: clamp(5.2rem, 11vw, 8.2rem);
  font-weight: 900;
  letter-spacing: -4px;
  font-family: var(--font-eng-title, 'Fraunces', serif);
  background: linear-gradient(180deg, #ffffff 0%, #d4e4f7 45%, rgba(229, 169, 27, 0.9) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 10px 25px rgba(0, 0, 0, 0.55));
}

/* Portal Zero with Rotating Rings */
.portal-zero {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin: 0 4px;
}

.portal-digit {
  opacity: 0.1;
  filter: blur(1px);
}

.portal-ring {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}

.ring-outer {
  width: 96px;
  height: 96px;
  border: 1.5px dashed rgba(229, 169, 27, 0.5);
  animation: rotateClockwise 25s linear infinite;
}

.ring-inner {
  width: 76px;
  height: 76px;
  border: 1.5px solid rgba(248, 192, 40, 0.35);
  animation: rotateCounterClockwise 15s linear infinite;
}

.portal-core {
  position: absolute;
  width: 54px;
  height: 54px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--hdc-navy, #162646) 0%, #0e192f 100%);
  border: 2px solid var(--hdc-gold, #BD9350);
  box-shadow: 0 0 20px rgba(189, 147, 80, 0.6), inset 0 0 12px rgba(189, 147, 80, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--hdc-gold, #BD9350);
}

.core-compass-icon {
  animation: compassPulse 4s ease-in-out infinite;
}

@keyframes rotateClockwise {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes rotateCounterClockwise {
  from { transform: rotate(360deg); }
  to { transform: rotate(0deg); }
}

@keyframes compassPulse {
  0%, 100% { transform: scale(1) rotate(0deg); }
  50% { transform: scale(1.08) rotate(15deg); }
}

/* Luxury Status Badge */
.luxury-badge {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 18px;
  background: rgba(229, 169, 27, 0.12);
  border: 1px solid rgba(229, 169, 27, 0.4);
  border-radius: 9999px;
  color: #f8c028;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.8px;
  margin-bottom: 14px;
  box-shadow: 0 0 16px rgba(229, 169, 27, 0.12);
}

.badge-gold-sparkle {
  color: #e5a91b;
}

/* Titles */
.hero-title {
  font-family: var(--font-khmer-title, 'Noto Serif Khmer', serif);
  font-size: clamp(1.45rem, 2.8vw, 2.1rem);
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 10px;
  line-height: 1.35;
  text-shadow: 0 2px 14px rgba(0, 0, 0, 0.4);
}

.hero-description {
  font-size: clamp(0.92rem, 1.6vw, 1.02rem);
  color: #cbd5e1;
  line-height: 1.65;
  max-width: 580px;
  margin: 0 auto 26px;
}

/* Action Buttons Cluster */
.cta-cluster {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 26px;
}

.luxury-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 24px;
  border-radius: 9999px;
  font-size: 0.94rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  font-family: inherit;
  border: 1px solid transparent;
}

.btn-gold {
  background: linear-gradient(135deg, #f8c028 0%, #e5a91b 50%, #b8860b 100%);
  color: #041c38;
  font-weight: 700;
  box-shadow: 0 4px 20px rgba(229, 169, 27, 0.4);
}

.btn-gold:hover {
  background: linear-gradient(135deg, #ffffff 0%, #f8c028 50%, #e5a91b 100%);
  box-shadow: 0 6px 28px rgba(229, 169, 27, 0.6);
  transform: translateY(-2px);
}

.btn-glass {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.16);
}

.btn-glass:hover {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(229, 169, 27, 0.6);
  color: #f8c028;
  transform: translateY(-2px);
}

/* Horizontal Shortcuts Ribbon */
.shortcuts-ribbon {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  width: 100%;
}

.shortcuts-label {
  font-size: 0.82rem;
  color: #94a3b8;
  letter-spacing: 0.5px;
}

.shortcuts-list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.shortcut-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 9999px;
  color: #e2e8f0;
  text-decoration: none;
  font-size: 0.84rem;
  font-weight: 500;
  transition: all 0.25s ease;
}

.shortcut-chip .chip-icon {
  color: #f8c028;
  opacity: 0.9;
}

.shortcut-chip:hover {
  background: rgba(255, 255, 255, 0.12);
  border-color: #e5a91b;
  color: #ffffff;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

/* Absolute Bottom Credit */
.bottom-credit {
  position: absolute;
  bottom: 16px;
  left: 0;
  right: 0;
  text-align: center;
  z-index: 10;
  font-size: 0.76rem;
  color: #64748b;
  letter-spacing: 0.5px;
  pointer-events: none;
}

/* Responsive Breakpoints */
@media (max-width: 768px) {
  .luxury-404-canvas {
    padding: 70px 16px 50px;
  }
  .top-nav-bar {
    padding: 0 16px;
    top: 16px;
  }
  .brand-chip-text {
    display: none;
  }
  .ring-outer {
    width: 78px;
    height: 78px;
  }
  .ring-inner {
    width: 62px;
    height: 62px;
  }
  .portal-core {
    width: 44px;
    height: 44px;
  }
  .core-compass-icon {
    width: 22px;
    height: 22px;
  }
  .cta-cluster {
    flex-direction: column;
    width: 100%;
  }
  .luxury-btn {
    width: 100%;
  }
}
</style>

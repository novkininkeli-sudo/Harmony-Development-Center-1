<template>
  <section v-if="pages && pages.length > 0" class="facility-menu-section" id="facility-menu">
    <!-- Header Row -->
    <div class="menu-section-header">
      <div class="menu-header-titles">
        <div class="menu-section-badge">
          <BookOpen :size="14" />
          <span>{{ lang === 'km' ? 'បញ្ជីមុខម្ហូប និងភេសជ្ជៈ' : 'FOOD & BEVERAGE MENU' }}</span>
        </div>
        <h2 class="menu-section-title">
          {{ menuTitle || (lang === 'km' ? 'មុខម្ហូប និងភេសជ្ជៈប្រចាំហាង' : 'Official Venue Menu') }}
        </h2>
        <p class="menu-section-sub">
          {{ lang === 'km' 
            ? 'សូមចុចលើទំព័រមុខម្ហូបដើម្បីពង្រីកមើលព័ត៌មានលម្អិត តម្លៃ និងជម្រើសភេសជ្ជៈយ៉ាងច្បាស់ (សរុប ' + pages.length + ' ទំព័រ)' 
            : 'Browse through our curated menu pages. Click any page to expand into high-definition reading mode (' + pages.length + ' pages total)' 
          }}
        </p>
      </div>

      <div class="menu-header-actions">
        <div class="menu-page-counter">
          <span class="counter-curr">{{ pages.length }}</span>
          <span class="counter-label">{{ lang === 'km' ? 'ទំព័រសរុប' : 'total pages' }}</span>
        </div>
      </div>
    </div>

    <!-- All Menu Pages Stacked Vertically Downward (Continuous Reading) -->
    <div class="menu-stack-list">
      <div 
        v-for="(pg, idx) in pages" 
        :key="idx" 
        class="menu-stack-item"
      >
        <div 
          class="menu-stack-frame"
          @click="openLightbox(idx)"
          role="button"
          tabindex="0"
          @keydown.enter="openLightbox(idx)"
          @keydown.space.prevent="openLightbox(idx)"
          :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពធំ (ទំព័រទី ' + (idx + 1) + ')' : 'Click to view full image (Page ' + (idx + 1) + ')'"
        >
          <img 
            :src="pg.src" 
            :alt="`${menuTitle || 'Menu'} - Page ${idx + 1}`" 
            class="menu-stack-img" 
            loading="lazy"
          />
          <div class="menu-hover-pill">
            <ZoomIn :size="16" />
            <span>{{ lang === 'km' ? 'ទំព័រទី ' + (idx + 1) + ' (ចុចពង្រីកធំ)' : 'Page ' + (idx + 1) + ' (Click to Enlarge)' }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Fullscreen Lightbox Modal -->
    <Teleport to="body">
      <Transition name="fade">
        <div 
          v-if="isLightboxOpen" 
          class="menu-lightbox-backdrop"
          @click="closeLightbox"
          @wheel.passive="handleWheel"
          @touchstart.passive="handleTouchStart"
          @touchend.passive="handleTouchEnd"
          role="dialog"
          aria-modal="true"
        >
          <div class="menu-lightbox-content" @click.stop>
            <!-- Top Bar -->
            <div class="lightbox-top-bar">
              <div class="lightbox-info">
                <Utensils :size="16" class="gold-ico" />
                <span class="lightbox-venue-name">{{ menuTitle }}</span>
                <span class="lightbox-page-badge">
                  {{ lang === 'km' ? 'ទំព័រទី ' + (activePageIndex + 1) + ' នៃ ' + pages.length : 'Page ' + (activePageIndex + 1) + ' of ' + pages.length }}
                </span>
              </div>

              <div class="lightbox-controls">
                <button 
                  type="button" 
                  class="lightbox-btn-icon"
                  @click="toggleZoom"
                  :title="isZoomed ? (lang === 'km' ? 'បង្រួម' : 'Zoom Out') : (lang === 'km' ? 'ពង្រីក' : 'Zoom In')"
                >
                  <ZoomOut v-if="isZoomed" :size="20" />
                  <ZoomIn v-else :size="20" />
                </button>

                <button 
                  type="button" 
                  class="lightbox-btn-icon close-btn"
                  @click="closeLightbox"
                  :title="lang === 'km' ? 'បិទ' : 'Close'"
                  aria-label="Close"
                >
                  <X :size="22" />
                </button>
              </div>
            </div>

            <!-- Lightbox Main Stage -->
            <div class="lightbox-body" :class="{ 'is-zoomed': isZoomed }">
              <button 
                type="button" 
                class="lightbox-arrow arrow-left"
                :disabled="activePageIndex === 0"
                @click.stop="prevPage"
                :title="lang === 'km' ? 'ទំព័រមុន' : 'Previous page'"
              >
                <ChevronLeft :size="28" />
              </button>

              <div class="lightbox-img-container" @click="toggleZoom">
                <img 
                  :src="pages[activePageIndex].src" 
                  :alt="`Menu Page ${activePageIndex + 1}`"
                  class="lightbox-menu-img"
                  :class="{ zoomed: isZoomed }"
                />
              </div>

              <button 
                type="button" 
                class="lightbox-arrow arrow-right"
                :disabled="activePageIndex === pages.length - 1"
                @click.stop="nextPage"
                :title="lang === 'km' ? 'ទំព័របន្ទាប់' : 'Next page'"
              >
                <ChevronRight :size="28" />
              </button>
            </div>

            <!-- Lightbox Bottom Navigation Indicator -->
            <div class="lightbox-bottom-nav">
              <button 
                type="button" 
                class="btn-light-nav" 
                :disabled="activePageIndex === 0" 
                @click="prevPage"
              >
                <ChevronLeft :size="16" />
                <span>{{ lang === 'km' ? 'ទំព័រមុន' : 'Previous' }}</span>
              </button>

              <div class="lightbox-jump-strip">
                <span class="jump-text">
                  {{ lang === 'km' ? 'ទំព័រទី' : 'Page' }}
                  <strong>{{ activePageIndex + 1 }}</strong> / {{ pages.length }}
                </span>
              </div>

              <button 
                type="button" 
                class="btn-light-nav" 
                :disabled="activePageIndex === pages.length - 1" 
                @click="nextPage"
              >
                <span>{{ lang === 'km' ? 'ទំព័របន្ទាប់' : 'Next' }}</span>
                <ChevronRight :size="16" />
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import { 
  BookOpen, ChevronLeft, ChevronRight, Maximize2, 
  ZoomIn, ZoomOut, X, Utensils 
} from 'lucide-vue-next';

const props = defineProps({
  pages: {
    type: Array,
    required: true,
    default: () => []
  },
  menuTitle: {
    type: String,
    default: ''
  }
});

const { lang } = useLanguage();

const activePageIndex = ref(0);
const isLightboxOpen = ref(false);
const isZoomed = ref(false);
const thumbsTrack = ref(null);

function selectPage(idx) {
  activePageIndex.value = idx;
  scrollThumbIntoView(idx);
}

function prevPage() {
  if (activePageIndex.value > 0) {
    activePageIndex.value--;
    scrollThumbIntoView(activePageIndex.value);
  }
}

function nextPage() {
  if (activePageIndex.value < props.pages.length - 1) {
    activePageIndex.value++;
    scrollThumbIntoView(activePageIndex.value);
  }
}

function openLightbox(idx = 0) {
  activePageIndex.value = idx;
  isZoomed.value = false;
  isLightboxOpen.value = true;
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  isLightboxOpen.value = false;
  isZoomed.value = false;
  document.body.style.overflow = '';
}

function toggleZoom() {
  isZoomed.value = !isZoomed.value;
}

function scrollThumbIntoView(idx) {
  if (!thumbsTrack.value) return;
  const thumbs = thumbsTrack.value.children;
  if (thumbs && thumbs[idx]) {
    thumbs[idx].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }
}

// Mobile swipe support (Horizontal & Vertical)
let touchStartX = 0;
let touchStartY = 0;
function handleTouchStart(e) {
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}
function handleTouchEnd(e) {
  const deltaX = e.changedTouches[0].clientX - touchStartX;
  const deltaY = e.changedTouches[0].clientY - touchStartY;
  if (Math.abs(deltaY) > Math.abs(deltaX) && Math.abs(deltaY) > 40) {
    if (deltaY < 0) {
      nextPage();
    } else {
      prevPage();
    }
  } else if (deltaX > 50) {
    prevPage();
  } else if (deltaX < -50) {
    nextPage();
  }
}

// Wheel vertical scroll support
function handleWheel(e) {
  if (isZoomed.value) return; // Allow natural scrolling when zoomed
  if (Math.abs(e.deltaY) > 25) {
    if (e.deltaY > 0) {
      nextPage();
    } else {
      prevPage();
    }
  }
}

// Keyboard navigation (ArrowLeft, ArrowRight, ArrowUp, ArrowDown)
function handleKeyDown(e) {
  if (!isLightboxOpen.value) return;
  if (e.key === 'Escape') {
    closeLightbox();
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    prevPage();
  } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
    nextPage();
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeyDown);
  document.body.style.overflow = '';
});
</script>

<style scoped>
.facility-menu-section {
  margin-top: 3rem;
  padding: 2.25rem 2rem;
  background: linear-gradient(180deg, rgba(254, 250, 240, 0.7) 0%, rgba(255, 255, 255, 0.95) 100%);
  border: 1px solid rgba(212, 160, 23, 0.25);
  border-radius: 1.25rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
}

.menu-section-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 1.5rem;
  margin-bottom: 2rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px dashed rgba(212, 160, 23, 0.35);
}

.menu-section-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.3rem 0.75rem;
  background: rgba(184, 134, 11, 0.12);
  color: #996515;
  border: 1px solid rgba(184, 134, 11, 0.3);
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  margin-bottom: 0.5rem;
}

.menu-section-title {
  font-size: 1.5rem;
  font-weight: 800;
  color: #1a1a1a;
  margin: 0 0 0.35rem 0;
  line-height: 1.3;
}

.menu-section-sub {
  font-size: 0.9rem;
  color: #666;
  margin: 0;
  max-width: 600px;
  line-height: 1.5;
}

.menu-header-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.menu-page-counter {
  display: flex;
  align-items: baseline;
  gap: 0.25rem;
  padding: 0.4rem 0.85rem;
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 0.6rem;
  font-family: inherit;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.03);
}

.counter-curr {
  font-size: 1.25rem;
  font-weight: 800;
  color: #996515;
}

.counter-sep {
  color: #aaa;
  font-size: 0.9rem;
}

.counter-total {
  font-size: 0.95rem;
  font-weight: 600;
  color: #555;
}

.counter-label {
  font-size: 0.75rem;
  color: #888;
  margin-left: 0.2rem;
}

.btn-menu-fullscreen {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.6rem 1.1rem;
  background: linear-gradient(135deg, #b8860b 0%, #d4a017 100%);
  color: #ffffff;
  border: none;
  border-radius: 0.6rem;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 4px 12px rgba(184, 134, 11, 0.25);
}

.btn-menu-fullscreen:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(184, 134, 11, 0.35);
  background: linear-gradient(135deg, #a07409 0%, #c49212 100%);
}

/* Continuous Vertical Stack List (Like Gallery Stack) */
.menu-stack-list {
  display: flex;
  flex-direction: column;
  gap: 28px;
  width: 100%;
  margin-top: 1.5rem;
}

.menu-stack-item {
  width: 100%;
}

.menu-stack-frame {
  position: relative;
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.08);
  border: 1.5px solid var(--border-light, #ede7dc);
  cursor: pointer;
  background: #ffffff;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.menu-stack-frame:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(22, 38, 70, 0.12);
  border-color: var(--accent-gold, #BD9350);
}

.menu-stack-img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: contain;
}

.menu-hover-pill {
  position: absolute;
  bottom: 16px;
  right: 16px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(22, 38, 70, 0.9);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  color: #ffffff;
  padding: 8px 18px;
  border-radius: 30px;
  font-size: 0.85rem;
  font-weight: 600;
  border: 1px solid rgba(189, 147, 80, 0.5);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
  transition: all 0.2s ease;
}

.menu-stack-frame:hover .menu-hover-pill {
  background: var(--hdc-navy, #162646);
  border-color: var(--accent-gold, #BD9350);
  transform: scale(1.04);
}

/* Stage Frame (Fallback) */
.menu-stage-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
}

.menu-page-display-frame {
  position: relative;
  max-width: 440px;
  width: 100%;
  aspect-ratio: 9 / 16;
  max-height: 680px;
  background: #2a2a2a;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(0, 0, 0, 0.05);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.menu-page-display-frame:hover {
  transform: scale(1.015);
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.2);
}

.active-menu-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  user-select: none;
}

.menu-hover-hint {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 1.25rem;
  background: rgba(0, 0, 0, 0.75);
  backdrop-filter: blur(8px);
  color: #ffffff;
  border-radius: 9999px;
  font-size: 0.85rem;
  font-weight: 700;
  opacity: 0;
  transition: opacity 0.2s ease, transform 0.2s ease;
  pointer-events: none;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
}

.menu-page-display-frame:hover .menu-hover-hint {
  opacity: 1;
  transform: translate(-50%, -50%) scale(1.05);
}

.menu-stage-page-tag {
  position: absolute;
  bottom: 0.85rem;
  right: 0.85rem;
  padding: 0.3rem 0.75rem;
  background: rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(6px);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: 0.4rem;
}

.menu-nav-arrow {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.08);
  color: #333;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
  flex-shrink: 0;
}

.menu-nav-arrow:hover:not(:disabled) {
  background: #b8860b;
  color: #ffffff;
  transform: scale(1.1);
  box-shadow: 0 6px 18px rgba(184, 134, 11, 0.3);
}

.menu-nav-arrow:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

/* Thumbs Strip */
.menu-thumbs-scroller {
  padding: 0.5rem 0;
  overflow-x: auto;
  scrollbar-width: thin;
  scrollbar-color: #d4a017 transparent;
}

.menu-thumbs-track {
  display: flex;
  gap: 0.75rem;
  padding: 0.5rem 0.25rem;
}

.menu-thumb-item {
  position: relative;
  flex: 0 0 68px;
  height: 98px;
  padding: 0;
  border: 2px solid transparent;
  border-radius: 0.5rem;
  overflow: hidden;
  background: #f0f0f0;
  cursor: pointer;
  transition: all 0.2s ease;
}

.menu-thumb-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.menu-thumb-item .thumb-page-num {
  position: absolute;
  bottom: 2px;
  right: 2px;
  padding: 1px 4px;
  background: rgba(0, 0, 0, 0.7);
  color: #ffffff;
  font-size: 0.65rem;
  font-weight: 700;
  border-radius: 3px;
}

.menu-thumb-item:hover {
  transform: translateY(-2px);
  border-color: rgba(212, 160, 23, 0.6);
}

.menu-thumb-item.active {
  border-color: #b8860b;
  box-shadow: 0 0 0 2px rgba(184, 134, 11, 0.3);
  transform: scale(1.05);
}

/* Page fade transition */
.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.2s ease;
}
.page-fade-enter-from,
.page-fade-leave-to {
  opacity: 0;
}

/* Lightbox Modal */
.menu-lightbox-backdrop {
  position: fixed;
  inset: 0;
  z-index: 99999;
  background: rgba(10, 10, 12, 0.95);
  backdrop-filter: blur(12px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

.menu-lightbox-content {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  max-width: 1400px;
}

.lightbox-top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1.25rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 0.75rem;
  color: #ffffff;
  margin-bottom: 0.75rem;
}

.lightbox-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.gold-ico {
  color: #e5b842;
}

.lightbox-venue-name {
  font-weight: 700;
  font-size: 1rem;
}

.lightbox-page-badge {
  padding: 0.25rem 0.6rem;
  background: rgba(229, 184, 66, 0.15);
  color: #e5b842;
  border: 1px solid rgba(229, 184, 66, 0.3);
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
}

.lightbox-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.lightbox-btn-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
}

.lightbox-btn-icon:hover {
  background: rgba(229, 184, 66, 0.25);
  color: #e5b842;
}

.lightbox-btn-icon.close-btn:hover {
  background: rgba(239, 68, 68, 0.3);
  color: #ff6b6b;
}

/* Lightbox Body */
.lightbox-body {
  position: relative;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.lightbox-img-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  overflow: auto;
  cursor: zoom-in;
}

.lightbox-body.is-zoomed .lightbox-img-container {
  cursor: zoom-out;
}

.lightbox-menu-img {
  max-width: 95%;
  max-height: 80vh;
  object-fit: contain;
  transition: transform 0.25s ease;
  user-select: none;
  border-radius: 0.5rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
}

.lightbox-menu-img.zoomed {
  max-width: none;
  max-height: none;
  transform: scale(1.6);
  transform-origin: center center;
}

.lightbox-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  z-index: 10;
}

.lightbox-arrow:hover:not(:disabled) {
  background: #e5b842;
  color: #000000;
  transform: translateY(-50%) scale(1.1);
}

.lightbox-arrow:disabled {
  opacity: 0.2;
  cursor: not-allowed;
}

.arrow-left {
  left: 1.5rem;
}

.arrow-right {
  right: 1.5rem;
}

/* Lightbox Bottom Nav */
.lightbox-bottom-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1.25rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 0.75rem;
  color: #ffffff;
  margin-top: 0.75rem;
}

.btn-light-nav {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.5rem 1rem;
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  border: none;
  border-radius: 0.5rem;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-light-nav:hover:not(:disabled) {
  background: rgba(229, 184, 66, 0.25);
  color: #e5b842;
}

.btn-light-nav:disabled {
  opacity: 0.25;
  cursor: not-allowed;
}

.jump-text {
  font-size: 0.9rem;
  color: #ddd;
}

.jump-text strong {
  color: #e5b842;
}

/* Responsive */
@media (max-width: 768px) {
  .facility-menu-section {
    padding: 1.5rem 1rem;
  }
  .menu-stage-wrapper {
    gap: 0.35rem;
  }
  .menu-nav-arrow {
    width: 36px;
    height: 36px;
  }
  .menu-page-display-frame {
    max-width: 300px;
  }
  .arrow-left {
    left: 0.5rem;
  }
  .arrow-right {
    right: 0.5rem;
  }
  .lightbox-arrow {
    width: 40px;
    height: 40px;
  }
}
</style>

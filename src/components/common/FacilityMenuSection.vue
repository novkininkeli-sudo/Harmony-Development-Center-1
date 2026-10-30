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

    <!-- Standardized BaseModal for Facility Menu (Faithful to BaseModal Architecture) -->
    <BaseModal
      :is-open="isLightboxOpen"
      :title="menuTitle || (lang === 'km' ? 'បញ្ជីមុខម្ហូប និងភេសជ្ជៈ' : 'Official Venue Menu')"
      :badge="`${activePageIndex + 1} / ${pages.length}`"
      :subtitle="lang === 'km' ? 'ចុចលើរូបភាពដើម្បីពង្រីក ឬរំកិលមើលទំព័រផ្សេងទៀត' : 'Click image to zoom or navigate through pages'"
      max-width="2xl"
      @close="closeLightbox"
    >
      <div class="menu-modal-stage-wrapper">
        <!-- Main Dark Frame -->
        <div class="menu-dark-stage" :class="{ 'is-zoomed': isZoomed }">
          <div class="menu-stage-img-container" @click="toggleZoom">
            <img 
              :src="pages[activePageIndex].src" 
              :alt="`Menu Page ${activePageIndex + 1}`"
              class="menu-stage-img"
              :class="{ zoomed: isZoomed }"
            />
          </div>

          <!-- Slide Counter Badge (Top Left inside Stage) -->
          <div class="menu-stage-counter-badge">
            {{ activePageIndex + 1 }} / {{ pages.length }}
          </div>

          <!-- Floating Vertical Pill Controls (Right side inside Stage) -->
          <div class="menu-floating-vertical-ctrls">
            <button 
              type="button" 
              class="menu-float-ctrl-btn" 
              :disabled="activePageIndex === 0"
              @click.stop="prevPage"
              title="Previous"
            >
              <ChevronUp :size="18" />
            </button>
            <span class="menu-float-ctrl-num">{{ activePageIndex + 1 }}/{{ pages.length }}</span>
            <button 
              type="button" 
              class="menu-float-ctrl-btn" 
              :disabled="activePageIndex === pages.length - 1"
              @click.stop="nextPage"
              title="Next"
            >
              <ChevronDown :size="18" />
            </button>
          </div>
        </div>

        <!-- Thumbnail Carousel Strip -->
        <div class="menu-thumbs-strip" ref="thumbsTrack">
          <button
            v-for="(pg, idx) in pages"
            :key="idx"
            type="button"
            class="menu-thumb-btn"
            :class="{ active: activePageIndex === idx }"
            @click="selectPage(idx)"
          >
            <img :src="pg.src" :alt="`Thumb ${idx + 1}`" />
          </button>
        </div>
      </div>

      <!-- Footer slot -->
      <template #footer>
        <div class="menu-modal-footer">
          <div class="menu-modal-footer-nav">
            <button 
              type="button" 
              class="menu-modal-nav-btn" 
              :disabled="activePageIndex === 0" 
              @click="prevPage"
            >
              <ChevronUp :size="16" />
              <span>{{ lang === 'km' ? 'ថយក្រោយ' : 'Previous' }}</span>
            </button>
            <button 
              type="button" 
              class="menu-modal-nav-btn" 
              :disabled="activePageIndex === pages.length - 1" 
              @click="nextPage"
            >
              <span>{{ lang === 'km' ? 'បន្ទាប់' : 'Next' }}</span>
              <ChevronDown :size="16" />
            </button>
          </div>

          <button 
            type="button" 
            class="menu-modal-close-btn" 
            @click="closeLightbox"
          >
            {{ lang === 'km' ? 'បិទ' : 'Close' }}
          </button>
        </div>
      </template>
    </BaseModal>
  </section>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import BaseModal from './BaseModal.vue';
import { 
  BookOpen, ChevronUp, ChevronDown, Maximize2, 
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

/* Standard BaseModal Menu Stage Styling */
.menu-modal-stage-wrapper {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px 14px 14px;
  background: #ffffff;
}

.menu-dark-stage {
  position: relative;
  width: 100%;
  height: 58vh;
  min-height: 380px;
  max-height: 640px;
  background: #0f172a;
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.4);
}

.menu-stage-img-container {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: zoom-in;
  overflow: auto;
}

.menu-dark-stage.is-zoomed .menu-stage-img-container {
  cursor: zoom-out;
}

.menu-stage-img {
  max-width: 96%;
  max-height: 96%;
  object-fit: contain;
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  user-select: none;
}

.menu-stage-img.zoomed {
  max-width: none;
  max-height: none;
  transform: scale(1.6);
  transform-origin: center center;
}

/* Slide Counter Badge (Top-left inside Stage) */
.menu-stage-counter-badge {
  position: absolute;
  top: 14px;
  left: 14px;
  padding: 4px 10px;
  background: rgba(15, 23, 42, 0.72);
  backdrop-filter: blur(8px);
  color: #f1f5f9;
  font-size: 0.75rem;
  font-weight: 700;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  pointer-events: none;
  z-index: 5;
}

/* Floating Vertical Pill Controls (Right-side inside Stage) */
.menu-floating-vertical-ctrls {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  background: rgba(15, 23, 42, 0.82);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 26px;
  padding: 6px 4px;
  gap: 4px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
  z-index: 10;
}

.menu-float-ctrl-btn {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: transparent;
  border: none;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.menu-float-ctrl-btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.18);
  color: #fbbf24;
  transform: scale(1.08);
}

.menu-float-ctrl-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.menu-float-ctrl-num {
  font-size: 0.68rem;
  font-weight: 700;
  color: #cbd5e1;
  padding: 2px 4px;
  user-select: none;
}

/* Thumbnail Carousel Strip */
.menu-thumbs-strip {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding: 4px 2px 8px;
  scrollbar-width: thin;
  scrollbar-color: #cbd5e1 transparent;
}

.menu-thumbs-strip::-webkit-scrollbar {
  height: 5px;
}
.menu-thumbs-strip::-webkit-scrollbar-track {
  background: transparent;
}
.menu-thumbs-strip::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 4px;
}

.menu-thumb-btn {
  flex: 0 0 68px;
  height: 52px;
  padding: 0;
  border: 2px solid transparent;
  border-radius: 8px;
  overflow: hidden;
  background: #1e293b;
  cursor: pointer;
  transition: all 0.2s ease;
  opacity: 0.65;
}

.menu-thumb-btn img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.menu-thumb-btn:hover {
  opacity: 1;
  transform: translateY(-2px);
  border-color: rgba(212, 175, 55, 0.5);
}

.menu-thumb-btn.active {
  opacity: 1;
  border-color: #d4af37;
  box-shadow: 0 0 0 2px rgba(212, 175, 55, 0.4);
  transform: scale(1.04);
}

/* Footer */
.menu-modal-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  gap: 12px;
}

.menu-modal-footer-nav {
  display: flex;
  align-items: center;
  gap: 8px;
}

.menu-modal-nav-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  background: #f8fafc;
  color: #334155;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.menu-modal-nav-btn:hover:not(:disabled) {
  background: #e2e8f0;
  color: #0f172a;
}

.menu-modal-nav-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.menu-modal-close-btn {
  padding: 7px 20px;
  background: #dc2626;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(220, 38, 38, 0.25);
}

.menu-modal-close-btn:hover {
  background: #b91c1c;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(220, 38, 38, 0.35);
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

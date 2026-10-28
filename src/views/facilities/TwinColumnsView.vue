<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box facility-main-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/facilities">{{ t.facilities.title }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? 'សសរភ្លោះ' : 'Twin Columns' }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="facility-header-section">
          <div class="header-badge">
            <Building2 size="14" />
            <span>{{ lang === 'km' ? 'ហេដ្ឋារចនាសម្ព័ន្ធ និងស្ថាបត្យកម្ម' : 'FACILITY & ARCHITECTURE' }}</span>
          </div>
          <h1 class="facility-title">{{ lang === 'km' ? 'សសរភ្លោះ (Twin Columns)' : 'Twin Columns' }}</h1>
          <p class="facility-subtitle">
            {{ lang === 'km' 
              ? 'និមិត្តរូបនៃភាពរឹងមាំ សោភ័ណភាព និងស្ថាបត្យកម្មដ៏ពិសិដ្ឋនៅកោះស្លាកែត ស្ទូឌីយោ' 
              : 'Architectural landmark and iconic twin columns setting at Koh Slaket Studios.' 
            }}
          </p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Photo Gallery -->
        <div class="gallery-stack">
          <div 
            v-for="(img, idx) in galleryImages" 
            :key="idx" 
            class="gallery-photo-card"
          >
            <div 
              class="photo-frame"
              @click="openModal(idx)"
              :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពធំ' : 'Click to view full image'"
              role="button"
              tabindex="0"
              @keydown.enter="openModal(idx)"
              @keydown.space.prevent="openModal(idx)"
            >
              <img 
                :src="img.src" 
                :alt="`Twin Columns Photo ${idx + 1}`" 
                class="gallery-photo-img" 
                loading="lazy"
              />
              
              <!-- Hover Overlay Action Pill -->
              <div class="photo-hover-pill">
                <ZoomIn size="18" />
                <span>{{ lang === 'km' ? 'ពង្រីករូបភាពធំ' : 'View Full Image' }}</span>
              </div>
            </div>
          </div>
        </div>
      </article>

      <!-- Lightbox Modal for Fullscreen Gallery -->
      <Teleport to="body">
        <Transition name="fade">
          <div 
            v-if="isModalOpen" 
            class="lightbox-backdrop" 
            @click="closeModal"
            role="dialog"
            aria-modal="true"
          >
            <div class="lightbox-container" @click.stop>
              <!-- Close Button -->
              <button 
                class="lightbox-btn close-btn" 
                @click="closeModal" 
                :title="lang === 'km' ? 'បិទ' : 'Close'"
                aria-label="Close"
              >
                <X size="22" />
              </button>

              <!-- Prev Button -->
              <button 
                v-if="galleryImages.length > 1"
                class="lightbox-btn nav-btn prev-btn" 
                @click="prevImage" 
                :title="lang === 'km' ? 'រូបមុន' : 'Previous'"
                aria-label="Previous image"
              >
                <ChevronLeft size="26" />
              </button>

              <!-- Image Display -->
              <div class="lightbox-image-wrap">
                <img 
                  :src="galleryImages[currentIdx]?.src" 
                  :alt="`Twin Columns Photo ${currentIdx + 1}`" 
                  class="lightbox-full-img" 
                />
                
                <!-- Image Counter -->
                <div class="lightbox-counter">
                  {{ currentIdx + 1 }} / {{ galleryImages.length }}
                </div>
              </div>

              <!-- Next Button -->
              <button 
                v-if="galleryImages.length > 1"
                class="lightbox-btn nav-btn next-btn" 
                @click="nextImage" 
                :title="lang === 'km' ? 'រូបបន្ទាប់' : 'Next'"
                aria-label="Next image"
              >
                <ChevronRight size="26" />
              </button>
            </div>
          </div>
        </Transition>
      </Teleport>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { Building2, ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-vue-next';

import twin01 from '../../assets/images/Twin Columns/twin-columns-01.webp';
import twin02 from '../../assets/images/Twin Columns/twin-columns-02.webp';
import twin03 from '../../assets/images/Twin Columns/twin-columns-03.webp';
import twin04 from '../../assets/images/Twin Columns/twin-columns-04.webp';
import twin05 from '../../assets/images/Twin Columns/twin-columns-05.webp';
import twin06 from '../../assets/images/Twin Columns/twin-columns-06.webp';
import twin07 from '../../assets/images/Twin Columns/twin-columns-07.webp';

const { t, lang } = useLanguage();

const galleryImages = [
  { src: twin01 },
  { src: twin02 },
  { src: twin03 },
  { src: twin04 },
  { src: twin05 },
  { src: twin06 },
  { src: twin07 }
];

const isModalOpen = ref(false);
const currentIdx = ref(0);

const openModal = (index) => {
  currentIdx.value = index;
  isModalOpen.value = true;
};

const closeModal = () => {
  isModalOpen.value = false;
};

const nextImage = () => {
  currentIdx.value = (currentIdx.value + 1) % galleryImages.length;
};

const prevImage = () => {
  currentIdx.value = (currentIdx.value - 1 + galleryImages.length) % galleryImages.length;
};

const handleKeyDown = (e) => {
  if (!isModalOpen.value) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowRight') nextImage();
  if (e.key === 'ArrowLeft') prevImage();
};

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown);
});
</script>

<style scoped>
.facility-main-card {
  padding: 30px 34px 38px;
  background: #ffffff;
  border-radius: var(--radius-md);
  border: none;
  box-shadow: 0 2px 12px rgba(0, 45, 92, 0.06);
}

.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--text-muted);
  margin-bottom: 22px;
}

.breadcrumb-trail a {
  color: var(--primary-blue);
  text-decoration: none;
  transition: color 0.15s ease;
}

.breadcrumb-trail a:hover {
  color: var(--accent-red);
}

.crumb-sep {
  color: #cbd5e1;
}

.active-crumb {
  color: #0f172a;
  font-weight: 700;
}

.facility-header-section {
  margin-bottom: 30px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(189, 147, 80, 0.12);
  color: var(--accent-gold-dark, #8b6827);
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 12px;
}

.facility-title {
  font-size: 1.55rem;
  font-weight: 800;
  color: var(--primary-blue, #002d5c);
  line-height: 1.35;
  margin-bottom: 10px;
}

.facility-subtitle {
  font-size: 0.95rem;
  line-height: 1.6;
  color: #475569;
  max-width: 900px;
  margin-bottom: 16px;
}

.gold-divider {
  width: 54px;
  height: 3px;
  background: var(--accent-gold, #BD9350);
  border-radius: 2px;
}

/* Photo Gallery Stack */
.gallery-stack {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.gallery-photo-card {
  width: 100%;
}

.photo-frame {
  position: relative;
  width: 100%;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(0, 45, 92, 0.08);
  border: 1px solid #e2e8f0;
  background: #f8fafc;
  cursor: pointer;
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

.photo-frame:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 45, 92, 0.14);
}

.gallery-photo-img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.photo-frame:hover .gallery-photo-img {
  transform: scale(1.015);
}

.photo-hover-pill {
  position: absolute;
  bottom: 16px;
  right: 16px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(15, 23, 42, 0.78);
  backdrop-filter: blur(4px);
  color: #ffffff;
  padding: 8px 16px;
  border-radius: 24px;
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.2px;
  opacity: 0;
  transform: translateY(6px);
  transition: all 0.2s ease;
  pointer-events: none;
}

.photo-frame:hover .photo-hover-pill {
  opacity: 1;
  transform: translateY(0);
}

/* Lightbox Modal */
.lightbox-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.92);
  backdrop-filter: blur(8px);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.lightbox-container {
  position: relative;
  max-width: 92vw;
  max-height: 90vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.lightbox-image-wrap {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.lightbox-full-img {
  max-width: 90vw;
  max-height: 82vh;
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.5);
}

.lightbox-counter {
  margin-top: 12px;
  color: #cbd5e1;
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 1px;
}

.lightbox-btn {
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.lightbox-btn:hover {
  background: rgba(255, 255, 255, 0.28);
  transform: scale(1.08);
}

.close-btn {
  position: absolute;
  top: -48px;
  right: 0;
  width: 40px;
  height: 40px;
}

.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 48px;
  height: 48px;
  z-index: 2;
}

.prev-btn {
  left: -64px;
}

.next-btn {
  right: -64px;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 768px) {
  .facility-main-card {
    padding: 20px 16px 28px;
  }
  .facility-title {
    font-size: 1.3rem;
  }
  .prev-btn {
    left: 8px;
  }
  .next-btn {
    right: 8px;
  }
  .close-btn {
    top: 8px;
    right: 8px;
  }
}
</style>

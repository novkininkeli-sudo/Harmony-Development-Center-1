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
          <router-link to="/facilities/wellness">{{ lang === 'km' ? 'សុខុមាលភាព (Wellness)' : 'Wellness' }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? 'អាងហែលទឹក (Swimming Pool)' : 'Swimming Pool' }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="facility-header-section">
          <div class="header-badge">
            <Waves size="14" />
            <span>{{ lang === 'km' ? 'សុខុមាលភាព HDC' : 'HDC WELLNESS' }}</span>
          </div>
          <h1 class="facility-title">
            {{ lang === 'km' ? 'អាងហែលទឹក (Swimming Pool)' : 'Swimming Pool' }}
          </h1>
          <p class="facility-subtitle">
            {{ lang === 'km' 
              ? 'អាងហែលទឹកកណ្តាលវាលខ្យល់អាកាសបរិសុទ្ធ ទឹកថ្លាឈ្វេង ក្រោមម្លប់ឈើត្រឈឹងត្រឈៃសម្រាប់សម្រាកកាយ និងហាត់ប្រាណ' 
              : 'Olympic-style outdoor freshwater swimming pool nestled in lush tropical landscaping for relaxation and athletic training.' }}
          </p>
          <div class="gold-divider"></div>
        </header>

        <!-- Highlights Bar -->
        <div class="wellness-feature-grid">
          <div class="feature-pill">
            <Sparkles size="16" class="pill-icon" />
            <div>
              <strong>{{ lang === 'km' ? 'ទឹកស្អាតស្តង់ដារ' : 'Pure Water Filtration' }}</strong>
              <small>{{ lang === 'km' ? 'ប្រព័ន្ធចម្រោះកម្រិតខ្ពស់' : 'Advanced multi-stage system' }}</small>
            </div>
          </div>
          <div class="feature-pill">
            <Clock size="16" class="pill-icon" />
            <div>
              <strong>{{ lang === 'km' ? 'ម៉ោងបើកបម្រើ' : 'Opening Hours' }}</strong>
              <small>6:00 AM – 8:00 PM</small>
            </div>
          </div>
          <div class="feature-pill">
            <ShieldCheck size="16" class="pill-icon" />
            <div>
              <strong>{{ lang === 'km' ? 'សុវត្ថិភាពខ្ពស់' : 'Lifeguard & Safety' }}</strong>
              <small>{{ lang === 'km' ? 'មានអ្នកការពារសុវត្ថិភាព' : 'Trained on-site support' }}</small>
            </div>
          </div>
        </div>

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
                :alt="`Swimming Pool Photo ${idx + 1}`" 
                class="gallery-photo-img" 
                loading="lazy"
              />
              
              <div class="photo-hover-pill">
                <ZoomIn size="18" />
                <span>{{ lang === 'km' ? 'ពង្រីករូបភាពធំ' : 'View Full Image' }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom Actions -->
        <div class="detail-bottom-bar">
          <router-link to="/facilities/wellness" class="back-link">
            &larr; {{ lang === 'km' ? 'ត្រឡប់ទៅមជ្ឈមណ្ឌលសុខុមាលភាព' : 'Back to Wellness Center' }}
          </router-link>
          <button @click="openInquiryModal({ title: 'Swimming Pool (Wellness)', type: 'facilities' })" class="action-book-btn">
            <Waves size="14" />
            <span>{{ lang === 'km' ? 'កក់សំបុត្រ ឬសេវាកម្ម' : 'Book Pool Access' }}</span>
          </button>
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
              <button 
                class="lightbox-btn close-btn" 
                @click="closeModal" 
                :title="lang === 'km' ? 'បិទ' : 'Close'"
                aria-label="Close"
              >
                <X size="22" />
              </button>

              <button 
                v-if="galleryImages.length > 1"
                class="lightbox-btn nav-btn prev-btn" 
                @click="prevImage" 
                :title="lang === 'km' ? 'រូបមុន' : 'Previous'"
                aria-label="Previous image"
              >
                <ChevronLeft size="26" />
              </button>

              <div class="lightbox-image-wrap">
                <img 
                  :src="galleryImages[currentIdx]?.src" 
                  :alt="`Swimming Pool Photo ${currentIdx + 1}`" 
                  class="lightbox-full-img" 
                />
                
                <div class="lightbox-counter">
                  {{ currentIdx + 1 }} / {{ galleryImages.length }}
                </div>
              </div>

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
import { 
  Waves, ZoomIn, X, ChevronLeft, ChevronRight, 
  Sparkles, Clock, ShieldCheck 
} from 'lucide-vue-next';

import imgPool1 from '../../assets/images/swimm/select Swimming pool1.webp';
import imgPool2 from '../../assets/images/swimm/select2.webp';
import imgIMG1413 from '../../assets/images/swimm/IMG_1413.webp';
import imgSnap from '../../assets/images/swimm/vlcsnap-2024-11-02-10h10m01s758.webp';

const { t, lang, openInquiryModal } = useLanguage();

const galleryImages = [
  { src: imgPool1 },
  { src: imgPool2 },
  { src: imgIMG1413 },
  { src: imgSnap }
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

const onKeydown = (e) => {
  if (!isModalOpen.value) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowRight') nextImage();
  if (e.key === 'ArrowLeft') prevImage();
};

onMounted(() => window.addEventListener('keydown', onKeydown));
onUnmounted(() => window.removeEventListener('keydown', onKeydown));
</script>

<style scoped>
.facility-main-card {
  padding: 24px;
}

.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: #64748b;
  margin-bottom: 18px;
  flex-wrap: wrap;
}

.breadcrumb-trail a {
  color: var(--primary-blue);
  font-weight: 600;
  text-decoration: none;
}

.breadcrumb-trail a:hover {
  text-decoration: underline;
}

.crumb-sep {
  color: #cbd5e1;
}

.active-crumb {
  color: var(--accent-red);
  font-weight: 600;
}

.facility-header-section {
  margin-bottom: 20px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f0f7ff;
  color: var(--primary-blue);
  padding: 3px 10px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}

.facility-title {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
  line-height: 1.35;
}

.facility-subtitle {
  font-size: 0.92rem;
  color: #64748b;
  margin: 0 0 14px 0;
  line-height: 1.5;
}

.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}

/* Highlights */
.wellness-feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px;
  margin: 18px 0 24px;
}

.feature-pill {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  padding: 12px 16px;
  border-radius: 8px;
}

.pill-icon {
  color: var(--primary-blue);
  flex-shrink: 0;
}

.feature-pill strong {
  display: block;
  font-size: 0.88rem;
  color: var(--primary-blue);
}

.feature-pill small {
  font-size: 0.76rem;
  color: #64748b;
}

/* Gallery Stack */
.gallery-stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.gallery-photo-card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.05);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.gallery-photo-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}

.photo-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  cursor: pointer;
  overflow: hidden;
  background: #0f172a;
}

.gallery-photo-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.photo-frame:hover .gallery-photo-img {
  transform: scale(1.03);
}

.photo-hover-pill {
  position: absolute;
  bottom: 16px;
  right: 16px;
  background: rgba(9, 60, 102, 0.88);
  backdrop-filter: blur(6px);
  color: #ffffff;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
  opacity: 0;
  transform: translateY(6px);
  transition: all 0.25s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.photo-frame:hover .photo-hover-pill {
  opacity: 1;
  transform: translateY(0);
}

/* Bottom Bar */
.detail-bottom-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 20px;
  margin-top: 24px;
  border-top: 1px solid #e2e8f0;
  gap: 16px;
  flex-wrap: wrap;
}

.back-link {
  color: var(--primary-blue);
  font-weight: 600;
  font-size: 0.88rem;
  text-decoration: none;
}

.back-link:hover {
  text-decoration: underline;
}

.action-book-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--accent-red);
  color: #ffffff;
  border: none;
  padding: 8px 18px;
  border-radius: 6px;
  font-weight: 700;
  font-size: 0.85rem;
  cursor: pointer;
  transition: background 0.2s ease;
}

.action-book-btn:hover {
  background: #a81e1e;
}

/* Lightbox Modal */
.lightbox-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(3, 14, 26, 0.92);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 16px;
}

.lightbox-container {
  position: relative;
  max-width: 95vw;
  max-height: 90vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.lightbox-image-wrap {
  position: relative;
  max-width: 1200px;
  max-height: 85vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.lightbox-full-img {
  max-width: 100%;
  max-height: 85vh;
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
}

.lightbox-counter {
  position: absolute;
  bottom: -32px;
  left: 50%;
  transform: translateX(-50%);
  color: #cbd5e1;
  font-size: 0.85rem;
  font-weight: 600;
  background: rgba(0, 0, 0, 0.6);
  padding: 4px 12px;
  border-radius: 12px;
}

.lightbox-btn {
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: #ffffff;
  border-radius: 50%;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  z-index: 10;
}

.lightbox-btn:hover {
  background: var(--accent-red);
  border-color: var(--accent-red);
  transform: scale(1.08);
}

.close-btn {
  position: absolute;
  top: -48px;
  right: 0;
}

.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
}

.prev-btn {
  left: -58px;
}

.next-btn {
  right: -58px;
}

@media (max-width: 768px) {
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

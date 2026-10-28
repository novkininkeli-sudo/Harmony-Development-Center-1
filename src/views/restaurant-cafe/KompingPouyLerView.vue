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
          <router-link to="/facilities/restaurant-cafe">{{ lang === 'km' ? 'ភោជនីយដ្ឋាន និងហាងកាហ្វេ' : 'Restaurant & Café' }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? 'ភោជនីយដ្ឋានកំពីងពួយលើ' : 'Komping Pouy Ler' }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="facility-header-section">
          <div class="header-badge">
            <Utensils size="14" />
            <span>{{ lang === 'km' ? 'ភោជនីយដ្ឋានលើមាត់ទឹក' : 'UPPER LAKESIDE RESTAURANT' }}</span>
          </div>
          <h1 class="facility-title">{{ lang === 'km' ? 'Komping Pouy Ler ភោជនីយដ្ឋានកំពីងពួយលើ' : 'Komping Pouy Ler Restaurant (Upper Pavilion)' }}</h1>
          <p class="facility-subtitle">{{ lang === 'km' ? 'ភោជនីយដ្ឋានកំពីងពួយលើ ជាភោជនីយដ្ឋានបែបកញ្ចុះវែង ដែលមានទីតាំងតាមបណ្តោយស្រះឈូក ជាទីតាំងសម្រាប់ការទទួលទានអាហារបែបខ្មែរ គយគន់មើលទេសភាពស្រះឈូក និងស្រូបយកនូវខ្យល់បរិសុទ្ធបែបធម្មជាតិ។' : 'Immerse yourself in authentic Khmer cuisine at our charming long wooden hut beside a tranquil pond. Escape the city, breathe in crisp fresh air, and savor exquisite dishes in a setting cherished by locals.' }}</p>
          <div class="header-action-row" style="margin-top: 1rem;">
            <a href="#facility-menu" class="btn-jump-menu">
              <BookOpen size="14" />
              <span>{{ lang === 'km' ? 'មើលបញ្ជីមុខម្ហូប និងភេសជ្ជៈ (៤២ ទំព័រ)' : 'View Food & Drink Menu (42 Pages)' }}</span>
            </a>
          </div>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Key Highlights -->
        <div class="venue-highlights-grid">
          <div class="highlight-item">
            <CheckCircle2 size="16" class="hl-ico" />
            <span>{{ lang === 'km' ? 'ទេសភាពស្រស់ស្អាតបែបធម្មជាតិ អមដោយស្រះទឹក និងរុក្ខជាតិបៃតង' : 'Breathtaking Natural Scenery with Ponds & Greenery' }}</span>
          </div>
          <div class="highlight-item">
            <CheckCircle2 size="16" class="hl-ico" />
            <span>{{ lang === 'km' ? 'ខ្យល់អាកាសបរិសុទ្ធ និងជំនោរត្រជាក់ពីស្រះឈូក' : 'Fresh Air & Cool Breezes by the Pond' }}</span>
          </div>
          <div class="highlight-item">
            <CheckCircle2 size="16" class="hl-ico" />
            <span>{{ lang === 'km' ? 'ការទទួលទានអាហារបែបខ្មែរលើកញ្ចុះក្បែរមាត់ទឹក' : 'Authentic Khmer Cuisine on Waterside Long Hut' }}</span>
          </div>
          <div class="highlight-item">
            <CheckCircle2 size="16" class="hl-ico" />
            <span>{{ lang === 'km' ? 'ស័ក្តិសមសម្រាប់ការជួបជុំគ្រួសារ មិត្តភក្តិ និងក្រុមការងារ' : 'Ideal for Family Gatherings, Retreats & Groups' }}</span>
          </div>
        </div>

        <!-- 4. Photo Gallery -->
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
                :alt="`Komping Pouy Ler Photo ${idx + 1}`" 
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

        <!-- 5. Food & Drink Menu Section -->
        <div class="menu-tabs-selector" style="margin-top: 3rem; margin-bottom: -2.5rem; position: relative; z-index: 2; display: flex; gap: 0.75rem; flex-wrap: wrap;">
          <button 
            type="button" 
            :class="['btn-menu-tab', { active: activeMenuTab === 'main' }]"
            @click="activeMenuTab = 'main'"
          >
            {{ lang === 'km' ? 'មុខម្ហូបកំពីងពួយលើ (៤២ ទំព័រ)' : 'Komping Pouy Menu (42 Pages)' }}
          </button>
          <button 
            type="button" 
            :class="['btn-menu-tab', { active: activeMenuTab === 'lertek' }]"
            @click="activeMenuTab = 'lertek'"
          >
            {{ lang === 'km' ? 'មុខម្ហូបពិសេសលើទឹក LERTEK (២ ទំព័រ)' : 'LERTEK Overwater Menu (2 Pages)' }}
          </button>
        </div>

        <FacilityMenuSection 
          :pages="activeMenuTab === 'lertek' ? lertekMenu : kompingPouyMenu" 
          :menu-title="activeMenuTab === 'lertek' 
            ? (lang === 'km' ? 'មុខម្ហូបពិសេសភោជនីយដ្ឋានលើទឹក LERTEK' : 'LERTEK Overwater Restaurant Menu') 
            : (lang === 'km' ? 'បញ្ជីមុខម្ហូប និងភេសជ្ជៈ ភោជនីយដ្ឋានកំពីងពួយលើ' : 'Komping Pouy Ler Food & Beverage Menu')" 
        />

        <!-- 6. Inquiry Action Box -->
        <div class="booking-inquiry-box">
          <div class="booking-text">
            <h3>{{ lang === 'km' ? 'កក់តុអាហារនៅកំពីងពួយលើ?' : 'Reserve a Table at Komping Pouy Ler?' }}</h3>
            <p>{{ lang === 'km' ? 'សូមទំនាក់ទំនងមកកាន់យើងខ្ញុំដើម្បីទទួលបានតុអាហារទេសភាពល្អ និងបញ្ជាទិញមុខម្ហូបពិសេសជាមុន។' : 'Contact our reservations host for table arrangements, group dining, and specialty menus.' }}</p>
          </div>
          <button 
            type="button" 
            class="booking-cta-btn" 
            @click="openInquiryModal({ title: 'Komping Pouy Ler ភោជនីយដ្ឋានកំពីងពួយលើ', type: 'restaurant' })"
          >
            <Send size="15" />
            <span>{{ lang === 'km' ? 'កក់តុអាហារឥឡូវនេះ' : 'Reserve a Table' }}</span>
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
                  :alt="`Komping Pouy Ler Photo ${currentIdx + 1}`" 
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
import FacilityMenuSection from '../../components/common/FacilityMenuSection.vue';
import { kompingPouyMenu, lertekMenu } from '../../data/facilityMenus.js';
import { Utensils, ZoomIn, X, ChevronLeft, ChevronRight, CheckCircle2, Send, BookOpen } from 'lucide-vue-next';

const activeMenuTab = ref('main');

import kpl1 from '../../assets/images/restaurant-cafe/komping-pouy-ler/slide-1.webp';
import kpl2 from '../../assets/images/restaurant-cafe/komping-pouy-ler/slide-2.webp';
import kpl3 from '../../assets/images/restaurant-cafe/komping-pouy-ler/slide-3.webp';
import kpl4 from '../../assets/images/restaurant-cafe/komping-pouy-ler/slide-4.webp';
import img45 from '../../assets/images/resturant/45.webp';
import imgDji from '../../assets/images/resturant/DJI_0538.webp';

const { t, lang, openInquiryModal } = useLanguage();

const galleryImages = [
  { src: kpl1 },
  { src: kpl2 },
  { src: kpl3 },
  { src: kpl4 },
  { src: img45 },
  { src: imgDji }
];

const isModalOpen = ref(false);
const currentIdx = ref(0);

const openModal = (index) => {
  currentIdx.value = index;
  isModalOpen.value = true;
  document.body.style.overflow = 'hidden';
};

const closeModal = () => {
  isModalOpen.value = false;
  document.body.style.overflow = '';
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

onMounted(() => window.addEventListener('keydown', handleKeyDown));
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown);
  document.body.style.overflow = '';
});
</script>

<style scoped>
.page-layout-grid {
  display: grid;
  grid-template-columns: 280px 1fr 280px;
  gap: 20px;
  align-items: start;
  margin-top: 20px;
  margin-bottom: 40px;
}

@media (max-width: 1200px) {
  .page-layout-grid {
    grid-template-columns: 260px 1fr;
  }
}

@media (max-width: 900px) {
  .page-layout-grid {
    grid-template-columns: 1fr;
  }
}

.main-content-pane {
  min-width: 0;
}

.facility-main-card {
  background: #ffffff;
  border-radius: 12px;
  padding: 28px;
  box-shadow: 0 4px 16px rgba(0, 45, 92, 0.06);
  border: 1px solid rgba(0, 45, 92, 0.08);
}

.breadcrumb-trail {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 0.85rem;
  color: #64748b;
  margin-bottom: 20px;
}

.breadcrumb-trail a {
  color: var(--primary-blue, #002d5c);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.breadcrumb-trail a:hover {
  color: var(--accent-gold, #c5a059);
}

.crumb-sep {
  color: #cbd5e1;
}

.active-crumb {
  color: #0f172a;
  font-weight: 600;
}

.facility-header-section {
  margin-bottom: 24px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #fdf8ed;
  color: #966e1e;
  border: 1px solid rgba(197, 160, 89, 0.3);
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 12px;
}

.facility-title {
  font-size: 1.65rem;
  font-weight: 800;
  color: var(--primary-blue, #002d5c);
  line-height: 1.35;
  margin-bottom: 10px;
}

.facility-subtitle {
  font-size: 0.96rem;
  color: #475569;
  line-height: 1.65;
  margin-bottom: 16px;
}

.gold-divider {
  width: 60px;
  height: 3px;
  background: linear-gradient(90deg, #c5a059, #dfba73);
  border-radius: 2px;
}

.venue-highlights-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 12px;
  margin-bottom: 28px;
  background: #f8fafc;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
}

.highlight-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.88rem;
  color: #334155;
  font-weight: 500;
}

.hl-ico {
  color: #10b981;
  flex-shrink: 0;
}

.gallery-stack {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.gallery-photo-card {
  width: 100%;
}

.photo-frame {
  position: relative;
  width: 100%;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  background: #f1f5f9;
}

.gallery-photo-img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: contain;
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
  background: rgba(0, 45, 92, 0.85);
  backdrop-filter: blur(4px);
  color: #ffffff;
  padding: 8px 16px;
  border-radius: 30px;
  font-size: 0.84rem;
  font-weight: 600;
  opacity: 0;
  transform: translateY(8px);
  transition: all 0.25s ease;
  pointer-events: none;
}

.photo-frame:hover .photo-hover-pill {
  opacity: 1;
  transform: translateY(0);
}

.booking-inquiry-box {
  margin-top: 36px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  background: linear-gradient(135deg, #002d5c 0%, #0a407c 100%);
  color: #ffffff;
  padding: 24px 28px;
  border-radius: 12px;
}

@media (max-width: 640px) {
  .booking-inquiry-box {
    flex-direction: column;
    text-align: center;
  }
}

.booking-text h3 {
  font-size: 1.15rem;
  font-weight: 700;
  color: #fce7b2;
  margin-bottom: 6px;
}

.booking-text p {
  font-size: 0.88rem;
  color: #e2e8f0;
}

.booking-cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #d4af37, #b8860b);
  color: #ffffff;
  border: none;
  padding: 12px 22px;
  border-radius: 8px;
  font-size: 0.92rem;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s ease;
}

.booking-cta-btn:hover {
  background: linear-gradient(135deg, #e6c250, #c99718);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(184, 134, 11, 0.4);
}

/* Lightbox Modal */
.lightbox-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.92);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 20px;
}

.lightbox-container {
  position: relative;
  max-width: 90vw;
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
  max-width: 85vw;
  max-height: 82vh;
  object-fit: contain;
  border-radius: 6px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
}

.lightbox-counter {
  margin-top: 10px;
  color: #e2e8f0;
  font-size: 0.85rem;
  font-weight: 600;
}

.lightbox-btn {
  position: absolute;
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: #ffffff;
  border-radius: 50%;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  z-index: 10;
}

.lightbox-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: scale(1.08);
}

.close-btn {
  top: -50px;
  right: 0;
}

.prev-btn {
  left: -60px;
}

.next-btn {
  right: -60px;
}

@media (max-width: 768px) {
  .prev-btn { left: 10px; }
  .next-btn { right: 10px; }
  .close-btn { top: -45px; right: 10px; }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.btn-jump-menu {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.55rem 1.15rem;
  background: rgba(184, 134, 11, 0.12);
  color: #996515;
  border: 1px solid rgba(184, 134, 11, 0.35);
  border-radius: 9999px;
  font-size: 0.85rem;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.2s ease;
}

.btn-jump-menu:hover {
  background: #b8860b;
  color: #ffffff;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(184, 134, 11, 0.25);
}

.btn-menu-tab {
  padding: 0.6rem 1.25rem;
  border-radius: 0.75rem 0.75rem 0 0;
  border: 1px solid rgba(212, 160, 23, 0.3);
  border-bottom: none;
  background: #ffffff;
  color: #666;
  font-weight: 700;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-menu-tab:hover {
  color: #996515;
  background: rgba(254, 250, 240, 0.9);
}

.btn-menu-tab.active {
  background: linear-gradient(180deg, #b8860b 0%, #996515 100%);
  color: #ffffff;
  border-color: #996515;
  box-shadow: 0 -4px 10px rgba(184, 134, 11, 0.15);
}
</style>

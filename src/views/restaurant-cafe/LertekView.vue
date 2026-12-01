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
          <router-link to="/facilities/restaurant-cafe">{{ lang === 'km' ? 'ភោជនីយដ្ឋាន & កាហ្វេ' : 'Restaurant & Café' }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? 'លឺទឹក (LERTEK)' : 'LERTEK' }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="facility-header-section">
          <div class="header-badge">
            <Utensils size="14" />
            <span>{{ lang === 'km' ? 'ភោជនីយដ្ឋាន លឺទឹក — កោះស្លាកែត ស្ទូឌីយោ' : 'LERTEK RESTAURANT • KOH SLAKET STUDIOS' }}</span>
          </div>
          <h1 class="facility-title">
            {{ lang === 'km' ? 'ភោជនីយដ្ឋាន លឺទឹក (LERTEK Restaurant)' : 'LERTEK Restaurant' }}
          </h1>
          <p class="facility-subtitle">
            {{ lang === 'km'
              ? 'ទីកន្លែងដែលរសជាតិអាហារ ភាពកក់ក្តៅ និងមិត្តភាព ជួបគ្នាក្នុងភាពសុខដុមរមនា — សម្រាប់ជួបជុំគ្រួសារ ភ្ញៀវកិត្តិយស និងបណ្តាញទំនាក់ទំនងធុរកិច្ចនៅកោះស្លាកែត ស្ទូឌីយោ'
              : 'Where refined flavor, warmth, and fellowship meet in harmony — a welcoming waterside dining sanctuary at Koh Slaket Studios for families, guests, and business gatherings.' }}
          </p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Menu Viewer Section -->
        <FacilityMenuSection
          :pages="lertekMenu"
          :menu-title="lang === 'km' ? 'បញ្ជីមុខម្ហូប និងភេសជ្ជៈប្រចាំភោជនីយដ្ឋាន លឺទឹក (LERTEK)' : 'LERTEK Official Signature Menu'"
        />

        <!-- 4. Photo Gallery (Full-Width Stack matching sibling Facilities) -->
        <section v-if="galleryImages.length" class="gallery-section">
          <div class="gallery-header">
            <h2>{{ lang === 'km' ? 'រូបភាពភោជនីយដ្ឋាន លឺទឹក (LERTEK)' : 'LERTEK Restaurant Gallery' }}</h2>
            <span class="photo-count">{{ galleryImages.length }} {{ lang === 'km' ? 'រូបភាព' : 'Photos' }}</span>
          </div>

          <div class="gallery-stack">
            <div
              v-for="(imgUrl, idx) in galleryImages"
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
                  :src="imgUrl"
                  :alt="`LERTEK Restaurant - Photo ${idx + 1}`"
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
        </section>

        <!-- 6. Reservation CTA Box -->
        <div class="booking-cta-box">
          <div class="cta-text">
            <h3>{{ lang === 'km' ? 'កក់តុអាហារ ឬរៀបចំកម្មវិធីនៅភោជនីយដ្ឋាន LERTEK' : 'Reserve a Table or Private Gathering at LERTEK' }}</h3>
            <p>{{ lang === 'km' ? 'ទំនាក់ទំនងក្រុមការងាររបស់យើង ដើម្បីកក់តុគ្រួសារ ជំនួបធុរកិច្ច ឬពិធីជប់លៀងពិសេស។' : 'Contact our hospitality team to arrange family dining, business luncheons, or celebratory banquets.' }}</p>
          </div>
          <button
            type="button"
            class="cta-book-btn"
            @click="openInquiryModal({ title: 'LERTEK Restaurant (ភោជនីយដ្ឋាន លឺទឹក)', type: 'restaurant' })"
          >
            <Send size="16" />
            <span>{{ lang === 'km' ? 'កក់តុ / សាកសួរព័ត៌មាន' : 'Book Table / Inquire' }}</span>
          </button>
        </div>
      </article>
    </main>

    <RightSidebar />

    <GalleryPhotoModal
      :is-open="isModalOpen"
      :photos="galleryImages"
      :current-index="currentIdx"
      :title="lang === 'km' ? 'ភោជនីយដ្ឋាន លឺទឹក (LERTEK Restaurant)' : 'LERTEK Restaurant'"
      :subtitle="lang === 'km' ? 'កោះស្លាកែត ស្ទូឌីយោ — មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា' : 'Koh Slaket Studios — Harmony Development Center'"
      @close="isModalOpen = false"
      @change="currentIdx = $event"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { Utensils, Send, ZoomIn } from 'lucide-vue-next';
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import FacilityMenuSection from '../../components/common/FacilityMenuSection.vue';
import GalleryPhotoModal from '../../components/common/GalleryPhotoModal.vue';
import { lertekMenu } from '../../data/facilityMenus.js';

const { t, lang, openInquiryModal } = useLanguage();

const lertekSlideGlob = import.meta.glob('../../assets/images/restaurant-cafe/lertek/slide-*.webp', {
  eager: true,
  import: 'default'
});

const galleryImages = Object.keys(lertekSlideGlob)
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
  .map((key) => lertekSlideGlob[key]);
const isModalOpen = ref(false);
const currentIdx = ref(0);

const openModal = (idx) => {
  currentIdx.value = idx;
  isModalOpen.value = true;
};
</script>

<style scoped>
.facility-main-card {
  padding: 28px 32px 36px;
  background: #ffffff;
  border-radius: var(--radius-md);
  box-shadow: 0 2px 12px rgba(0, 45, 92, 0.06);
}

.breadcrumb-trail {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 0.8rem;
  color: #64748b;
  margin-bottom: 18px;
}

.breadcrumb-trail a {
  color: var(--primary-blue);
  font-weight: 600;
  text-decoration: none;
}

.breadcrumb-trail a:hover {
  color: var(--accent-gold);
}

.crumb-sep {
  color: #cbd5e1;
}

.active-crumb {
  color: var(--accent-red);
  font-weight: 600;
}

.facility-header-section {
  margin-bottom: 24px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f0f7ff;
  color: var(--primary-blue);
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.4px;
  margin-bottom: 10px;
}

.facility-title {
  font-family: var(--font-khmer-title);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 8px 0;
  line-height: 1.35;
}

.facility-subtitle {
  font-size: 0.94rem;
  color: #475569;
  margin: 0 0 16px 0;
  line-height: 1.6;
}

.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}

.gallery-section {
  margin-top: 28px;
}

.gallery-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}

.gallery-header h2 {
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
}

.photo-count {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--primary-blue);
  background: #eff6ff;
  padding: 4px 10px;
  border-radius: 999px;
  flex-shrink: 0;
}

.gallery-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  margin-top: 10px;
}

.gallery-photo-card {
  width: 100%;
}

.photo-frame {
  position: relative;
  width: 100%;
  border-radius: 16px;
  overflow: hidden;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(0, 45, 92, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
  display: flex;
  justify-content: center;
  align-items: center;
}

.photo-frame:hover {
  transform: translateY(-2px);
  border-color: #93c5fd;
  box-shadow: 0 12px 28px rgba(8, 59, 102, 0.12);
}

.gallery-photo-img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.photo-frame:hover .gallery-photo-img {
  transform: scale(1.015);
}

.photo-hover-pill {
  position: absolute;
  bottom: 20px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(8, 59, 102, 0.9);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: #ffffff;
  padding: 8px 20px;
  border-radius: 30px;
  font-size: 0.88rem;
  font-weight: 600;
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.25);
  opacity: 0;
  transform: translateY(8px);
  transition: all 0.25s ease;
  pointer-events: none;
}

.photo-frame:hover .photo-hover-pill {
  opacity: 1;
  transform: translateY(0);
}

.booking-cta-box {
  margin-top: 30px;
  padding: 20px 24px;
  border-radius: 12px;
  background: linear-gradient(135deg, #002d5c 0%, #0b4a8b 100%);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.cta-text h3 {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: #facc15;
  margin: 0 0 4px 0;
}

.cta-text p {
  font-size: 0.85rem;
  color: #e2e8f0;
  margin: 0;
  line-height: 1.5;
}

.cta-book-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 20px;
  border-radius: 8px;
  border: none;
  background: #d4af37;
  color: #002d5c;
  font-weight: 700;
  font-size: 0.88rem;
  cursor: pointer;
  white-space: nowrap;
  transition: transform 0.2s ease, background 0.2s ease;
}

.cta-book-btn:hover {
  background: #e5c150;
  transform: translateY(-1px);
}

@media (max-width: 768px) {
  .facility-main-card {
    padding: 20px 16px 26px;
  }

  .gallery-stack {
    gap: 16px;
  }

  .photo-frame {
    border-radius: 12px;
  }

  .booking-cta-box {
    flex-direction: column;
    align-items: flex-start;
  }

  .cta-book-btn {
    width: 100%;
    justify-content: center;
  }
}
</style>

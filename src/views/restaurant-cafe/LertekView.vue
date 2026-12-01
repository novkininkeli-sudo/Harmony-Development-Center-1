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

        <!-- 3. Highlights Grid -->
        <div class="venue-highlights-grid">
          <div class="highlight-card">
            <Users size="20" class="hi-icon" />
            <div>
              <strong>{{ lang === 'km' ? 'ជួបជុំគ្រួសារ និងមនុស្សជាទីស្រឡាញ់' : 'Family & Loved Ones' }}</strong>
              <p>{{ lang === 'km' ? 'បរិយាកាសកក់ក្តៅ និងឯកជនភាពល្អសម្រាប់អាហារជួបជុំគ្រួសារប្រកបដោយសុភមង្គល' : 'Warm, welcoming setting crafted for joyful family meals and meaningful moments together' }}</p>
            </div>
          </div>
          <div class="highlight-card">
            <Sparkles size="20" class="hi-icon" />
            <div>
              <strong>{{ lang === 'km' ? 'រសជាតិអាហារពិសេសប្រចាំហាង' : 'Curated Signature Cuisine' }}</strong>
              <p>{{ lang === 'km' ? 'ម្ហូបអាហារឈ្ងុយឆ្ងាញ់ ចម្រុះមុខ និងការរៀបចំប្រកបដោយភាពផ្ចិតផ្ចង់' : 'Thoughtfully prepared dishes and specialty beverages crafted with quality ingredients' }}</p>
            </div>
          </div>
          <div class="highlight-card">
            <Coffee size="20" class="hi-icon" />
            <div>
              <strong>{{ lang === 'km' ? 'បណ្តាញទំនាក់ទំនង និងធុរកិច្ច' : 'Business & Networking' }}</strong>
              <p>{{ lang === 'km' ? 'ទីកន្លែងស័ក្តិសមសម្រាប់ជំនួបពិភាក្សា ចែករំលែកគំនិត និងពង្រឹងមិត្តភាព' : 'Ideal setting for executive luncheons, collaboration talks, and partner hospitality' }}</p>
            </div>
          </div>
          <div class="highlight-card">
            <MapPin size="20" class="hi-icon" />
            <div>
              <strong>{{ lang === 'km' ? 'ទេសភាពកោះស្លាកែត ស្ទូឌីយោ' : 'Koh Slaket Studios Campus' }}</strong>
              <p>{{ lang === 'km' ? 'បរិយាកាសធម្មជាតិស្រស់បំព្រង ខ្យល់អាកាសបរិសុទ្ធ និងសេវាកម្មរួសរាយរាក់ទាក់' : 'Natural waterside serenity with attentive hospitality right within Koh Slaket Studios' }}</p>
            </div>
          </div>
        </div>

        <!-- 4. Menu Viewer Section -->
        <FacilityMenuSection
          :pages="lertekMenu"
          :menu-title="lang === 'km' ? 'បញ្ជីមុខម្ហូប និងភេសជ្ជៈប្រចាំភោជនីយដ្ឋាន លឺទឹក (LERTEK)' : 'LERTEK Official Signature Menu'"
        />

        <!-- 5. Photo Gallery -->
        <section v-if="galleryImages.length" class="gallery-section">
          <div class="gallery-header">
            <h2>{{ lang === 'km' ? 'រូបភាពភោជនីយដ្ឋាន លឺទឹក (LERTEK)' : 'LERTEK Restaurant Gallery' }}</h2>
            <span class="photo-count">{{ galleryImages.length }} {{ lang === 'km' ? 'រូបភាព' : 'Photos' }}</span>
          </div>

          <div class="gallery-grid">
            <button
              v-for="(imgUrl, idx) in galleryImages"
              :key="idx"
              type="button"
              class="gallery-thumb-btn"
              @click="openModal(idx)"
              :aria-label="`LERTEK photo ${idx + 1}`"
            >
              <img
                :src="imgUrl"
                :alt="`LERTEK Restaurant - Photo ${idx + 1}`"
                class="gallery-thumb-img"
                loading="lazy"
              />
              <span class="thumb-hover-overlay">
                <Maximize2 size="18" />
              </span>
            </button>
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
import { Utensils, Users, Sparkles, Coffee, MapPin, Send, Maximize2 } from 'lucide-vue-next';
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import FacilityMenuSection from '../../components/common/FacilityMenuSection.vue';
import GalleryPhotoModal from '../../components/common/GalleryPhotoModal.vue';
import { lertekMenu } from '../../data/facilityMenus.js';
import { getNov23EventPhotos } from '../../assets/images/main events/index.js';

const { t, lang, openInquiryModal } = useLanguage();

const lertekSlideGlob = import.meta.glob('../../assets/images/restaurant-cafe/lertek/slide-*.webp', {
  eager: true,
  import: 'default'
});

const lertekSlides = Object.keys(lertekSlideGlob)
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
  .map((key) => lertekSlideGlob[key]);

const galleryImages = [...lertekSlides, ...getNov23EventPhotos()];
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

.venue-highlights-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
  margin-bottom: 26px;
}

.highlight-card {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 16px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
}

.hi-icon {
  color: var(--accent-gold, #c5a059);
  flex-shrink: 0;
  margin-top: 2px;
}

.highlight-card strong {
  display: block;
  font-size: 0.88rem;
  color: var(--primary-blue);
  margin-bottom: 4px;
}

.highlight-card p {
  font-size: 0.8rem;
  color: #64748b;
  margin: 0;
  line-height: 1.45;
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

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.gallery-thumb-btn {
  position: relative;
  aspect-ratio: 4 / 3;
  border: none;
  border-radius: 10px;
  overflow: hidden;
  padding: 0;
  background: #f1f5f9;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 45, 92, 0.08);
}

.gallery-thumb-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.3s ease;
}

.thumb-hover-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 45, 92, 0.35);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.25s ease;
}

.gallery-thumb-btn:hover .gallery-thumb-img {
  transform: scale(1.04);
}

.gallery-thumb-btn:hover .thumb-hover-overlay {
  opacity: 1;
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

  .venue-highlights-grid {
    grid-template-columns: 1fr;
  }

  .gallery-grid {
    grid-template-columns: repeat(2, 1fr);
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

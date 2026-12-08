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
          <span class="active-crumb">Harmony Hall</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="facility-header-section">
          <div class="header-badge">
            <Building size="14" />
            <span>{{ lang === 'km' ? 'សាលសុខដុមរមនា — កោះស្លាកែត ស្ទូឌីយោ' : 'HARMONY HALL • KOH SLAKET STUDIOS' }}</span>
          </div>
          <h1 class="facility-title">
            {{ lang === 'km' ? 'សាលសុខដុមរមនា (Harmony Hall)' : 'Harmony Hall' }}
          </h1>
          <p class="facility-subtitle">
            {{ lang === 'km'
              ? 'សាលសុខដុមរមនាចំណុះពី ៥០ ដល់ ៣០០ នាក់ បំពាក់ប្រព័ន្ធបច្ចេកវិទ្យាទំនើប — សាលមហោស្រព និងសន្និសីទពហុបំណងប្រកបដោយផាសុកភាពខ្ពស់ សម្រាប់សិក្ខាសាលា វេទិកាអភិវឌ្ឍន៍គ្រួសារ កិច្ចប្រជុំថ្នាក់ដឹកនាំ និងពិធីជប់លៀងផ្លូវការនៅកោះស្លាកែត ស្ទូឌីយោ'
              : 'Harmony Hall accommodates 50 to 300 guests and is equipped with modern technology — a signature multipurpose convention and gathering hall at Koh Slaket Studios, tailored for executive forums, family harmony seminars, cultural showcases, and formal banquets.' }}
          </p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Key Features Grid -->
        <div class="venue-highlights-grid">
          <div class="highlight-card">
            <Users size="20" class="hi-icon" />
            <div>
              <strong>{{ lang === 'km' ? 'ចំណុះពី ៥០ ដល់ ៣០០ នាក់' : 'Capacity: 50 to 300 Guests' }}</strong>
              <p>{{ lang === 'km' ? 'សាលសុខដុមរមនាចំណុះពី ៥០ ដល់ ៣០០ នាក់ បំពាក់ប្រព័ន្ធបច្ចេកវិទ្យាទំនើប និងការរៀបចំបត់បែនតាមកម្មវិធី' : 'Harmony Hall accommodates 50 to 300 guests and is equipped with modern technology, with adaptable layouts for seminars, forums, and banquets' }}</p>
            </div>
          </div>
          <div class="highlight-card">
            <Mic size="20" class="hi-icon" />
            <div>
              <strong>{{ lang === 'km' ? 'ប្រព័ន្ធសំឡេង និងអេក្រង់ LED ទំនើប' : 'Pro Acoustics & Visual Stage' }}</strong>
              <p>{{ lang === 'km' ? 'បំពាក់ប្រព័ន្ធសំឡេងស្តង់ដារ ភ្លើងបំភ្លឺ និងបច្ចេកវិទ្យាបង្ហាញរូបភាពច្បាស់ល្អ' : 'Equipped with engineered room acoustics, stage lighting, and crisp LED visual systems' }}</p>
            </div>
          </div>
          <div class="highlight-card">
            <Sparkles size="20" class="hi-icon" />
            <div>
              <strong>{{ lang === 'km' ? 'វេទិកាសិក្ខាសាលា និងកម្មវិធីវប្បធម៌' : 'Seminars & Cultural Galas' }}</strong>
              <p>{{ lang === 'km' ? 'ទីតាំងគោលសម្រាប់កម្មវិធីបណ្តុះបណ្តាល គូព្រេងព្រឹទ្ធ និងកិច្ចប្រជុំកម្រិតជាតិ' : 'Dedicated host venue for Kou PrenGPret leadership forums, training camps, and cultural ceremonies' }}</p>
            </div>
          </div>
          <div class="highlight-card">
            <CalendarCheck size="20" class="hi-icon" />
            <div>
              <strong>{{ lang === 'km' ? 'សេវាកម្មបដិសណ្ឋារកិច្ចពេញលេញ' : 'Full Hospitality Integration' }}</strong>
              <p>{{ lang === 'km' ? 'ភ្ជាប់ជាមួយសេវាអាហារសម្រន់ ប៊ូហ្វេ និងកន្លែងស្នាក់នៅក្នុងបរិវេណតែមួយ' : 'Seamlessly paired with coffee breaks, buffet catering, and on-campus retreat accommodation' }}</p>
            </div>
          </div>
        </div>

        <!-- 4. Photo Gallery -->
        <section class="gallery-section">
          <div class="gallery-header">
            <h2>{{ lang === 'km' ? 'រូបភាពសកម្មភាព និងបរិយាកាសសាល Harmony Hall' : 'Harmony Hall & Events Gallery' }}</h2>
            <span class="photo-count">{{ galleryImages.length }} {{ lang === 'km' ? 'រូបភាព' : 'Photos' }}</span>
          </div>

          <div class="gallery-grid">
            <button
              v-for="(imgUrl, idx) in galleryImages"
              :key="idx"
              type="button"
              class="gallery-thumb-btn"
              @click="openModal(idx)"
              :aria-label="`Harmony Hall photo ${idx + 1}`"
            >
              <img
                :src="imgUrl"
                :alt="`Harmony Hall - Photo ${idx + 1}`"
                class="gallery-thumb-img"
                loading="lazy"
              />
              <span class="thumb-hover-overlay">
                <Maximize2 size="18" />
              </span>
            </button>
          </div>
        </section>

        <!-- 5. Booking Action Box -->
        <div class="booking-cta-box">
          <div class="cta-text">
            <h3>{{ lang === 'km' ? 'ត្រូវការកក់សាល Harmony Hall សម្រាប់កម្មវិធី?' : 'Host Your Event at Harmony Hall' }}</h3>
            <p>{{ lang === 'km' ? 'សាកសួរព័ត៌មានលម្អិតអំពីកាលវិភាគទំនេរ ទំហំចំណុះភ្ញៀវ និងកញ្ចប់សេវាកម្មបដិសណ្ឋារកិច្ច។' : 'Inquire about availability, seating configurations, audiovisual setup, and customized event packages.' }}</p>
          </div>
          <button
            type="button"
            class="cta-book-btn"
            @click="openInquiryModal({ title: 'Harmony Hall (សាលសុខដុមរមនា)', type: 'facilities' })"
          >
            <Send size="16" />
            <span>{{ lang === 'km' ? 'សាកសួរ / កក់ទីតាំង' : 'Reserve Harmony Hall' }}</span>
          </button>
        </div>
      </article>
    </main>

    <RightSidebar />

    <GalleryPhotoModal
      :is-open="isModalOpen"
      :photos="galleryImages"
      :current-index="currentIdx"
      :title="lang === 'km' ? 'សាលសុខដុមរមនា (Harmony Hall)' : 'Harmony Hall'"
      :subtitle="lang === 'km' ? 'កោះស្លាកែត ស្ទូឌីយោ — មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា' : 'Koh Slaket Studios — Harmony Development Center'"
      @close="isModalOpen = false"
      @change="currentIdx = $event"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { Building, Users, Mic, Sparkles, CalendarCheck, Send, Maximize2 } from 'lucide-vue-next';
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import GalleryPhotoModal from '../../components/common/GalleryPhotoModal.vue';
import { getSeminarPhotos } from '../../assets/images/Seminar-Program-Kou Preng Pret/index.js';

import hallImg1 from '../../assets/images/hall/IMG_1277.webp';
import hallImg2 from '../../assets/images/hall/217.webp';
import hallImg3 from '../../assets/images/hall/IMG_4716.webp';
import campusAerialImg from '../../assets/images/korsala/DJI_0048.webp';

const harmonyHallGlob = import.meta.glob('../../assets/images/harmony-hall/*.webp', { eager: true, import: 'default' });
const newHarmonyHallImages = Object.keys(harmonyHallGlob)
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
  .map(k => harmonyHallGlob[k]);

const { t, lang, openInquiryModal } = useLanguage();

const galleryImages = [
  ...newHarmonyHallImages,
  hallImg1,
  hallImg2,
  hallImg3,
  ...getSeminarPhotos('26-May-2026-Koh slaket').slice(0, 6),
  campusAerialImg
];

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
  margin-top: 8px;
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

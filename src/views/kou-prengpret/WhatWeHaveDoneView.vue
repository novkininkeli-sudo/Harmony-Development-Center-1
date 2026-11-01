<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <div class="content-box what-we-done-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/kou-prengpret">{{ t.kouPrenGPret.title }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/kou-prengpret/activities">{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធគំរូ' : 'Role Models' }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? 'បេសកកម្មដែលបានធ្វើ' : 'What We Have Done' }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="page-header-section">
          <div class="header-badge">
            <CheckCircle2 size="14" />
            <span>{{ lang === 'km' ? 'បេសកកម្ម និងសមិទ្ធផល' : 'MISSIONS & ACCOMPLISHMENTS' }}</span>
          </div>
          <h1 class="page-main-title">
            {{ lang === 'km' ? 'បេសកកម្មដែលបានធ្វើ (What We Have Done)' : 'What We Have Done' }}
          </h1>
          <p class="page-sub-title">
            {{ lang === 'km' 
              ? 'កម្រងរូបភាព និងសកម្មភាពបេសកកម្មនានាដែលគូព្រេងព្រឹទ្ធ និងក្រុមការងារ HDC បានអនុវត្តកន្លងមក' 
              : 'Official gallery and highlights of missions, engagements, and impactful activities accomplished by KouPrenGPret and HDC' 
            }}
          </p>
          <div class="gold-divider"></div>
        </header>

        <!-- Role Model Quick Tabs / Navigation Switcher -->
        <div class="role-models-nav-tabs">
          <router-link 
            to="/kou-prengpret/activities" 
            class="tab-btn"
          >
            <Award size="15" />
            <span>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធ Senior (៣៨ គូ)' : 'Senior KouPrenGPret (38 Couples)' }}</span>
          </router-link>
          <router-link 
            to="/kou-prengpret/junior-couples" 
            class="tab-btn"
          >
            <Sparkles size="15" />
            <span>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធ Junior (១០ គូ)' : 'Junior KouPrenGPret (10 Couples)' }}</span>
          </router-link>
          <router-link 
            to="/kou-prengpret/what-we-have-done" 
            class="tab-btn active"
          >
            <CheckCircle2 size="15" />
            <span>{{ lang === 'km' ? 'បេសកកម្មដែលបានធ្វើ' : 'What We Have Done' }}</span>
          </router-link>
          <router-link 
            to="/kou-prengpret/new-couples" 
            class="tab-btn"
          >
            <UserPlus size="15" />
            <span>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធថ្មីៗ (ចុះឈ្មោះ)' : 'New Couples (Join)' }}</span>
          </router-link>
        </div>

        <!-- Featured Mission Story Box -->
        <div class="mission-story-banner">
          <div class="story-badge-row">
            <span class="story-tag">
              <HeartHandshake size="14" />
              <span>{{ lang === 'km' ? 'បេសកកម្មជួបជុំគ្រួសារ' : 'Family Reunion Mission' }}</span>
            </span>
            <span class="story-date-badge">
              <Calendar size="13" />
              <span>{{ lang === 'km' ? 'រយៈពេល ៩ ឆ្នាំ' : 'After 9 Years' }}</span>
            </span>
          </div>

          <h2 class="story-title">
            {{ lang === 'km'
              ? 'ជំនួប និងពិភាក្សាការងារជាមួយ លោក ករុណា ដែលជាសមាជិកគូព្រេងព្រឹទ្ធ KouPrenGPret ស្ដីពីការជួបជុំគ្រួសារឡើងវិញ ក្រោយការបែកគ្នារយៈពេល ៩ ឆ្នាំ'
              : 'Meeting and discussion with Mr. Karona, Junior at KouPrenGPret, regarding a reunion with their family after 9 years.'
            }}
          </h2>

          <p class="story-desc">
            {{ lang === 'km'
              ? 'កិច្ចពិភាក្សាដ៏មានអត្ថន័យ និងកក់ក្តៅរវាងថ្នាក់ដឹកនាំមជ្ឈមណ្ឌល HDC និងលោក ករុណា (សមាជិកគូព្រេងព្រឹទ្ធ Junior) ក្នុងការជួយសម្របសម្រួល ផ្តល់ការប្រឹក្សា និងគាំទ្រដល់ដំណើរការជួបជុំគ្រួសារឡើងវិញប្រកបដោយក្តីសង្ឃឹម សេចក្តីស្រឡាញ់ និងសុភមង្គលពិតប្រាកដ បន្ទាប់ពីការបែកគ្នារយៈពេល ៩ ឆ្នាំកន្លងមក។'
              : 'An inspiring and heartfelt consultation session between HDC leadership and Mr. Karona (Junior member of KouPrenGPret) to provide guidance, emotional support, and facilitation for reuniting with family members after a nine-year separation.'
            }}
          </p>

          <div class="story-meta-grid">
            <div class="meta-item">
              <Users size="16" class="meta-icon" />
              <div>
                <span class="meta-label">{{ lang === 'km' ? 'តួអង្គសំខាន់' : 'Key Participant' }}</span>
                <span class="meta-val">{{ lang === 'km' ? 'លោក ករុណា (គូព្រេងព្រឹទ្ធ Junior)' : 'Mr. Karona (Junior Member)' }}</span>
              </div>
            </div>
            <div class="meta-item">
              <Compass size="16" class="meta-icon" />
              <div>
                <span class="meta-label">{{ lang === 'km' ? 'គោលបំណង' : 'Purpose' }}</span>
                <span class="meta-val">{{ lang === 'km' ? 'ការជួបជុំគ្រួសារឡើងវិញ' : 'Family Reunion & Harmony' }}</span>
              </div>
            </div>
            <div class="meta-item">
              <Sparkles size="16" class="meta-icon" />
              <div>
                <span class="meta-label">{{ lang === 'km' ? 'តម្លៃស្នូល' : 'Core Value' }}</span>
                <span class="meta-val">{{ lang === 'km' ? 'គូស្នេហ៍ • អាជីព • គ្រួសារ' : 'Couple • Career • Family' }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 3. Photo Gallery Showcase -->
        <section class="gallery-showcase-section">
          <div class="gallery-section-header">
            <div class="header-left">
              <Camera size="20" class="gold-ico" />
              <h2 class="gallery-title">
                {{ lang === 'km' ? 'កម្រងរូបភាពបេសកកម្មផ្លូវការ' : 'Official Mission Photo Gallery' }}
              </h2>
            </div>
            <span class="photo-count-pill">
              <Sparkles size="13" />
              <span>{{ photos.length }} {{ lang === 'km' ? 'រូបសន្លឹក' : 'Photos' }}</span>
            </span>
          </div>

          <div class="gallery-cards-grid">
            <div 
              v-for="(photo, idx) in photos" 
              :key="idx"
              class="mission-photo-card"
              role="button"
              tabindex="0"
              :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពធំ' : 'Click to view full photo'"
              @click="openModal(idx)"
              @keydown.enter="openModal(idx)"
              @keydown.space.prevent="openModal(idx)"
            >
              <div class="photo-wrapper">
                <img 
                  :src="photo.src" 
                  :alt="photo.alt" 
                  class="photo-img"
                  loading="lazy" 
                />
                <div class="photo-overlay">
                  <div class="zoom-pill">
                    <ZoomIn size="16" />
                    <span>{{ lang === 'km' ? 'ពង្រីកធំ' : 'View Full' }}</span>
                  </div>
                  <span class="photo-number-tag">#{{ idx + 1 }}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>

    <!-- Lightbox Modal -->
    <GalleryPhotoModal
      :is-open="isModalOpen"
      :photos="photos"
      v-model:current-index="currentPhotoIdx"
      :title="lang === 'km' ? 'បេសកកម្មដែលបានធ្វើ (What We Have Done)' : 'What We Have Done'"
      :subtitle="lang === 'km' ? 'ជំនួប និងពិភាក្សាការងារជាមួយ លោក ករុណា (Junior KouPrenGPret)' : 'Meeting & Discussion with Mr. Karona (Junior KouPrenGPret)'"
      @close="closeModal"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import LeftSidebar from '@/components/layout/LeftSidebar.vue';
import GalleryPhotoModal from '@/components/common/GalleryPhotoModal.vue';
import { useLanguage } from '@/composables/useLanguage';
import { 
  Award, Sparkles, UserPlus, CheckCircle2, Camera, ZoomIn, 
  HeartHandshake, Calendar, Users, Compass 
} from 'lucide-vue-next';

import img1 from '@/assets/images/picture/1.webp';
import img2 from '@/assets/images/picture/2.webp';
import img3 from '@/assets/images/picture/3.webp';
import img4 from '@/assets/images/picture/4.webp';
import img5 from '@/assets/images/picture/5.webp';
import img6 from '@/assets/images/picture/6.webp';

const { lang, t } = useLanguage();

const photos = [
  { src: img1, alt: 'ជំនួប និងពិភាក្សាការងារជាមួយ លោក ករុណា - រូបភាពទី ១' },
  { src: img2, alt: 'ជំនួប និងពិភាក្សាការងារជាមួយ លោក ករុណា - រូបភាពទី ២' },
  { src: img3, alt: 'ជំនួប និងពិភាក្សាការងារជាមួយ លោក ករុណា - រូបភាពទី ៣' },
  { src: img4, alt: 'ជំនួប និងពិភាក្សាការងារជាមួយ លោក ករុណា - រូបភាពទី ៤' },
  { src: img5, alt: 'ជំនួប និងពិភាក្សាការងារជាមួយ លោក ករុណា - រូបភាពទី ៥' },
  { src: img6, alt: 'ជំនួប និងពិភាក្សាការងារជាមួយ លោក ករុណា - រូបភាពទី ៦' }
];

const isModalOpen = ref(false);
const currentPhotoIdx = ref(0);

const openModal = (index) => {
  currentPhotoIdx.value = index;
  isModalOpen.value = true;
};

const closeModal = () => {
  isModalOpen.value = false;
};
</script>

<style scoped>
.what-we-done-card {
  padding: 30px 34px 40px;
  background: #ffffff;
  border-radius: var(--radius-md);
  border: none;
  box-shadow: 0 2px 12px rgba(0, 45, 92, 0.06);
  min-width: 0;
}

/* Breadcrumb */
.breadcrumb-trail {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 0.85rem;
  color: var(--text-muted);
  margin-bottom: 20px;
}

.breadcrumb-trail a {
  color: var(--primary-color);
  text-decoration: none;
  transition: color 0.2s;
}

.breadcrumb-trail a:hover {
  color: var(--primary-light);
  text-decoration: underline;
}

.crumb-sep {
  color: #c0c6cc;
}

.active-crumb {
  color: var(--text-dark);
  font-weight: 600;
}

/* Header */
.page-header-section {
  margin-bottom: 24px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(184, 134, 11, 0.1);
  color: #996515;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  padding: 4px 10px;
  border-radius: 999px;
  margin-bottom: 10px;
  border: 1px solid rgba(184, 134, 11, 0.25);
}

.page-main-title {
  font-size: 1.55rem;
  font-weight: 800;
  color: var(--primary-dark);
  margin: 0 0 8px;
  line-height: 1.35;
}

.page-sub-title {
  font-size: 0.92rem;
  color: var(--text-muted);
  line-height: 1.55;
  margin: 0 0 16px;
}

.gold-divider {
  width: 54px;
  height: 3px;
  background: linear-gradient(90deg, #b8860b, #e6ca65);
  border-radius: 2px;
}

/* Role Model Tabs */
.role-models-nav-tabs {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 18px 0 24px;
  padding: 6px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  flex-wrap: wrap;
}

.tab-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  font-size: 0.84rem;
  font-weight: 600;
  color: #64748b;
  background: transparent;
  border-radius: 6px;
  text-decoration: none;
  transition: all 0.15s ease;
}

.tab-btn:hover {
  color: var(--primary-blue, #002d5c);
  background: #ffffff;
}

.tab-btn.active {
  color: var(--primary-blue, #002d5c) !important;
  background: #ffffff !important;
  font-weight: 700;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
  border: 1px solid #e2e8f0;
}

/* Featured Mission Story Banner */
.mission-story-banner {
  background: linear-gradient(135deg, #0b2240 0%, #173863 100%);
  border-radius: 16px;
  padding: 26px 28px;
  margin-bottom: 30px;
  color: #ffffff;
  box-shadow: 0 6px 20px rgba(11, 34, 64, 0.15);
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(230, 202, 101, 0.25);
}

.mission-story-banner::after {
  content: '';
  position: absolute;
  top: -50px;
  right: -50px;
  width: 180px;
  height: 180px;
  background: radial-gradient(circle, rgba(230, 202, 101, 0.15) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

.story-badge-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 14px;
}

.story-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(230, 202, 101, 0.2);
  color: #f7e7a9;
  border: 1px solid rgba(230, 202, 101, 0.4);
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.78rem;
  font-weight: 700;
}

.story-date-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: rgba(255, 255, 255, 0.12);
  color: #e2e8f0;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.78rem;
  font-weight: 600;
}

.story-title {
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.48;
  color: #ffffff;
  margin: 0 0 12px;
  letter-spacing: -0.01em;
}

.story-desc {
  font-size: 0.92rem;
  line-height: 1.65;
  color: #cbd5e1;
  margin: 0 0 20px;
}

.story-meta-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  background: rgba(255, 255, 255, 0.06);
  padding: 14px 18px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.meta-icon {
  color: #e6ca65;
  flex-shrink: 0;
}

.meta-label {
  display: block;
  font-size: 0.7rem;
  text-transform: uppercase;
  color: #94a3b8;
  font-weight: 600;
  letter-spacing: 0.04em;
  margin-bottom: 2px;
}

.meta-val {
  display: block;
  font-size: 0.85rem;
  font-weight: 700;
  color: #f8fafc;
}

/* Gallery Showcase */
.gallery-showcase-section {
  margin-top: 10px;
}

.gallery-section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid #edf1f5;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.gold-ico {
  color: #b8860b;
}

.gallery-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--primary-dark);
  margin: 0;
}

.photo-count-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.78rem;
  font-weight: 700;
  color: #996515;
  background: #fff8e7;
  border: 1px solid #f0d58a;
  padding: 4px 10px;
  border-radius: 12px;
}

/* Cards Grid */
.gallery-cards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.mission-photo-card {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  background: #0f172a;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: transform 0.28s ease, box-shadow 0.28s ease;
  aspect-ratio: 4 / 3;
}

.mission-photo-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 24px rgba(0, 45, 92, 0.18);
}

.photo-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
}

.photo-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;
}

.mission-photo-card:hover .photo-img {
  transform: scale(1.05);
}

.photo-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.6) 0%, transparent 60%);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.25s ease;
}

.mission-photo-card:hover .photo-overlay {
  opacity: 1;
}

.zoom-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  background: rgba(255, 255, 255, 0.95);
  color: var(--primary-dark);
  font-size: 0.8rem;
  font-weight: 700;
  border-radius: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
}

.photo-number-tag {
  position: absolute;
  bottom: 10px;
  right: 12px;
  font-size: 0.75rem;
  font-weight: 700;
  color: #ffffff;
  background: rgba(0, 0, 0, 0.55);
  padding: 2px 8px;
  border-radius: 6px;
}

/* Responsive */
@media (max-width: 992px) {
  .gallery-cards-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .story-meta-grid {
    grid-template-columns: 1fr;
    gap: 10px;
  }
}

@media (max-width: 600px) {
  .what-we-done-card {
    padding: 20px 16px 28px;
  }
  .gallery-cards-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .story-title {
    font-size: 1.05rem;
  }
}
</style>

<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box service-main-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/services">{{ t.revenue.title }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ currentStream.title }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="service-header-section">
          <div class="header-badge">
            <MessageSquareHeart size="14" />
            <span>{{ lang === 'km' ? 'សេវាកម្មស្នូលទី ០១' : 'CORE SERVICE 01' }}</span>
          </div>
          <h1 class="service-title">{{ currentStream.title }}</h1>
         
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Scope Card -->
        <div class="service-hero-scope">
          <div class="scope-icon-wrap">
            <MessageSquareHeart size="26" />
          </div>
          <div class="scope-content">
            <p class="scope-desc">{{ currentStream.desc }}</p>
          </div>
        </div>

        <!-- 4. Focus Items Grid (Existing items preserved) -->
        <div class="service-cards-grid">
          <div v-for="(item, idx) in currentStream.items" :key="idx" class="service-focus-card">
            <div class="card-head">
              <span class="card-num">0{{ idx + 1 }}</span>
              <div class="card-icon-wrap">
                <component :is="itemIcons[idx] || Sparkles" size="18" />
              </div>
            </div>
            <h3 class="card-title">{{ item }}</h3>
          </div>
        </div>

        <!-- 5. Featured Mission Story & Actual Accomplishments (Merged from What We Have Done) -->
        <section class="mission-story-section">
          <div class="section-subhead-divider">
            <div class="subhead-title-wrap">
              <HeartHandshake size="20" class="gold-ico" />
              <h2 class="subhead-title">
                {{ lang === 'km' ? 'សមិទ្ធផល និងបេសកកម្មជាក់ស្តែង' : 'Accomplishments & Actual Missions' }}
              </h2>
            </div>
            <span class="section-tag-badge">
              {{ lang === 'km' ? 'បេសកកម្មដែលបានធ្វើ' : 'What We Have Done' }}
            </span>
          </div>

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

            <h3 class="story-title">
              {{ lang === 'km'
                ? 'ជំនួប និងពិភាក្សាការងារជាមួយ លោក ករុណា ដែលជាសមាជិកគូព្រេងព្រឹទ្ធ KouPrenGPret ស្ដីពីការជួបជុំគ្រួសារឡើងវិញ ក្រោយការបែកគ្នារយៈពេល ៩ ឆ្នាំ'
                : 'Meeting and discussion with Mr. Karona, Junior at KouPrenGPret, regarding a reunion with their family after 9 years.'
              }}
            </h3>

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
                  <span class="meta-label">{{ lang === 'km' ? 'គោលបំណងបេសកកម្ម' : 'Mission Purpose' }}</span>
                  <span class="meta-val">{{ lang === 'km' ? 'ការប្រឹក្សា និងសម្របសម្រួលជួបជុំគ្រួសារ' : 'Family Reunion & Counselling' }}</span>
                </div>
              </div>
              <div class="meta-item">
                <CheckCircle2 size="16" class="meta-icon" />
                <div>
                  <span class="meta-label">{{ lang === 'km' ? 'លទ្ធផលជាក់ស្តែង' : 'Actual Outcome' }}</span>
                  <span class="meta-val">{{ lang === 'km' ? 'ទទួលបានលទ្ធផលវិជ្ជមាន និងកក់ក្តៅ' : 'Successful & Meaningful' }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- 6. Mission Photo Gallery Showcase -->
          <div class="gallery-showcase-section">
            <div class="gallery-section-header">
              <div class="header-left">
                <Camera size="18" class="gold-ico" />
                <h3 class="gallery-title">
                  {{ lang === 'km' ? 'កម្រងរូបភាពសកម្មភាពជាក់ស្តែង' : 'Actual Mission Gallery Highlights' }}
                </h3>
              </div>
              <span class="photo-count-pill">
                {{ photos.length }} {{ lang === 'km' ? 'សន្លឹក' : 'Photos' }}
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
                      <ZoomIn size="15" />
                      <span>{{ lang === 'km' ? 'ពង្រីកធំ' : 'View Full' }}</span>
                    </div>
                    <span class="photo-number-tag">#{{ idx + 1 }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </article>
    </main>

    <RightSidebar />

    <!-- Lightbox Modal for Mission Photos -->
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
import { ref, computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import GalleryPhotoModal from '../../components/common/GalleryPhotoModal.vue';
import { 
  MessageSquareHeart, 
  User, 
  Heart, 
  Sparkles, 
  ShieldCheck, 
  Users, 
  Compass,
  HeartHandshake,
  Calendar,
  CheckCircle2,
  Camera,
  ZoomIn
} from 'lucide-vue-next';

import img1 from '@/assets/images/picture/1.webp';
import img2 from '@/assets/images/picture/2.webp';
import img3 from '@/assets/images/picture/3.webp';
import img4 from '@/assets/images/picture/4.webp';
import img5 from '@/assets/images/picture/5.webp';
import img6 from '@/assets/images/picture/6.webp';

const { t, lang } = useLanguage();

const currentStream = computed(() => {
  return t.value.revenue?.list?.find(s => s.id === 'counselling') || {
    title: lang.value === 'km' ? '១. ការប្រឹក្សា និងការណែនាំអភិវឌ្ឍជីវិត' : '1. Coaching & Counselling',
    tag: '',
    desc: lang.value === 'km' 
      ? 'ផ្តល់សេវាប្រឹក្សា និងការណែនាំប្រកបដោយវិជ្ជាជីវៈ ដើម្បីជួយបុគ្គល និងគ្រួសារ ស្វែងរកភាពច្បាស់លាស់ បង្កើនសមត្ថភាពគ្រប់គ្រងជីវិត និងកសាងទំនាក់ទំនងប្រកបដោយភាពសុខដុមរមនា រួមមាន៖'
      : 'Providing professional coaching and counselling to help individuals and families find clarity, enhance life management capabilities, and build harmonious relationships, including:',
    items: lang.value === 'km' ? [
      'ការណែនាំ និងអភិវឌ្ឍបុគ្គល',
      'ការប្រឹក្សាគូស្នេហ៍ និងគូជីវិត',
      'ការប្រឹក្សាមុនរៀបអាពាហ៍ពិពាហ៍',
      'ការគាំទ្រ និងប្រឹក្សាជីវិតអាពាហ៍ពិពាហ៍',
      'ការប្រឹក្សាគ្រួសារ',
      'ការណែនាំសម្រាប់ការអភិវឌ្ឍខ្លួន និងគុណភាពជីវិត'
    ] : [
      'Personal Coaching & Development',
      'Couple & Life Partner Counselling',
      'Premarital Counselling',
      'Marital Support & Counselling',
      'Family Counselling',
      'Personal Growth & Quality of Life Guidance'
    ],
    action: lang.value === 'km' ? 'កក់ការប្រឹក្សា' : 'Book a Session'
  };
});

const itemIcons = [User, Heart, Sparkles, ShieldCheck, Users, Compass];

// Mission Photos & Lightbox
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
.service-main-card {
  padding: 30px 34px 40px;
  background: #ffffff;
  border-radius: var(--radius-md);
  border: none;
  box-shadow: 0 4px 20px rgba(0, 45, 92, 0.04);
}

.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.82rem;
  color: #64748b;
  margin-bottom: 18px;
}

.breadcrumb-trail a {
  color: var(--primary-blue);
  font-weight: 600;
  text-decoration: none;
}

.crumb-sep {
  color: #cbd5e1;
}

.active-crumb {
  color: var(--accent-red);
  font-weight: 600;
}

/* Header Section */
.service-header-section {
  margin-bottom: 22px;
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

.service-title {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
  line-height: 1.35;
}

.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}

/* Hero Scope Banner */
.service-hero-scope {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 18px 22px;
  background: #f8fafc;
  border-radius: 12px;
  margin-bottom: 26px;
  border-left: 4px solid var(--primary-blue);
}

.scope-icon-wrap {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  background: #e0edfa;
  color: var(--primary-blue);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.scope-content {
  flex: 1;
}

.scope-desc {
  font-size: 0.98rem;
  color: #1e293b;
  line-height: 1.75;
  margin: 0;
  font-weight: 500;
}

/* Focus Cards Grid */
.service-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 34px;
}

.service-focus-card {
  padding: 20px 22px;
  background: #f8fafc;
  border-radius: 12px;
  border: 1px solid #eef2f6;
  transition: all var(--transition-fast);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.02);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.service-focus-card:hover {
  background: #f0f6ff;
  border-color: #d0e1fd;
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(8, 59, 102, 0.07);
}

.card-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.card-num {
  font-size: 1.2rem;
  font-weight: 800;
  color: var(--accent-gold);
  line-height: 1;
}

.card-icon-wrap {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: #e0edfa;
  color: var(--primary-blue);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-fast);
}

.service-focus-card:hover .card-icon-wrap {
  background: var(--primary-blue);
  color: #ffffff;
}

.card-title {
  font-family: var(--font-khmer-title);
  font-size: 1.02rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
  line-height: 1.5;
}

/* =========================================================
   Mission Story & Actual Accomplishments Section (Merged)
   ========================================================= */
.mission-story-section {
  margin-top: 10px;
  padding-top: 24px;
  border-top: 1px dashed #e2e8f0;
}

.section-subhead-divider {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  flex-wrap: wrap;
  gap: 10px;
}

.subhead-title-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
}

.subhead-title {
  font-family: var(--font-khmer-title);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
}

.section-tag-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #fef9c3;
  color: #854d0e;
  border: 1px solid #fde047;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.78rem;
  font-weight: 700;
}

.mission-story-banner {
  background: #ffffff;
  border-radius: 14px;
  padding: 24px 26px;
  margin-bottom: 28px;
  color: #1e293b;
  box-shadow: 0 4px 18px rgba(0, 45, 92, 0.06);
  border: 1px solid #e2e8f0;
  border-left: 5px solid #d4af37;
}

.story-badge-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 12px;
}

.story-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #eff6ff;
  color: #1d4ed8;
  border: 1px solid #bfdbfe;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.78rem;
  font-weight: 700;
}

.story-date-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: #f1f5f9;
  color: #475569;
  border: 1px solid #e2e8f0;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.78rem;
  font-weight: 600;
}

.story-title {
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1.55;
  color: #0b2240;
  margin: 0 0 12px;
}

.story-desc {
  font-size: 0.95rem;
  line-height: 1.75;
  color: #334155;
  margin: 0 0 18px;
}

.story-meta-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  background: #f8fafc;
  padding: 14px 18px;
  border-radius: 10px;
  border: 1px solid #e2e8f0;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.meta-icon {
  color: #b8860b;
  flex-shrink: 0;
}

.meta-label {
  display: block;
  font-size: 0.7rem;
  text-transform: uppercase;
  color: #64748b;
  font-weight: 700;
  letter-spacing: 0.05em;
  margin-bottom: 2px;
}

.meta-val {
  display: block;
  font-size: 0.88rem;
  font-weight: 700;
  color: #0f172a;
}

/* Gallery Showcase */
.gallery-showcase-section {
  margin-top: 10px;
}

.gallery-section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
  padding-bottom: 10px;
  border-bottom: 1px solid #edf1f5;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.gold-ico {
  color: #b8860b;
}

.gallery-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
}

.photo-count-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.75rem;
  font-weight: 700;
  color: #996515;
  background: #fff8e7;
  border: 1px solid #f0d58a;
  padding: 3px 10px;
  border-radius: 12px;
}

/* Cards Grid */
.gallery-cards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.mission-photo-card {
  position: relative;
  border-radius: 10px;
  overflow: hidden;
  background: #0f172a;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.07);
  cursor: pointer;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  aspect-ratio: 4 / 3;
}

.mission-photo-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0, 45, 92, 0.15);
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
  padding: 5px 12px;
  background: rgba(255, 255, 255, 0.95);
  color: var(--primary-blue);
  font-size: 0.78rem;
  font-weight: 700;
  border-radius: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
}

.photo-number-tag {
  position: absolute;
  bottom: 8px;
  right: 10px;
  font-size: 0.72rem;
  font-weight: 700;
  color: #ffffff;
  background: rgba(0, 0, 0, 0.55);
  padding: 2px 6px;
  border-radius: 4px;
}

@media (max-width: 900px) {
  .service-cards-grid {
    grid-template-columns: 1fr;
  }
  .gallery-cards-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .story-meta-grid {
    grid-template-columns: 1fr;
    gap: 10px;
  }
}

@media (max-width: 768px) {
  .service-main-card {
    padding: 20px 16px 30px;
  }

  .service-hero-scope {
    flex-direction: column;
    align-items: flex-start;
    padding: 16px;
  }

  .gallery-cards-grid {
    grid-template-columns: 1fr;
  }
}
</style>

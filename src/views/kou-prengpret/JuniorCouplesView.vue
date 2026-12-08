<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <div class="content-box junior-couples-main-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/kou-prengpret">{{ t.kouPrenGPret.title }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/kou-prengpret/activities">{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធគំរូ' : 'Role Models' }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធ Junior' : 'Junior KouPrenGPret' }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="page-header-section">
          <div class="header-badge">
            <Award size="14" />
            <span>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធគំរូ ជំនាន់ក្រោយ' : 'JUNIOR ROLE MODELS' }}</span>
          </div>
          <h1 class="page-main-title">
            {{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធ Junior (Junior KouPrenGPret)' : 'Junior KouPrenGPret Couples' }}
          </h1>
          <p class="page-sub-title">
            {{ lang === 'km' 
              ? 'គំរូភាពនៃសុភមង្គល ការយល់ចិត្ត និងការកសាងគ្រឹះជីវិតគ្រួសាររឹងមាំយូរអង្វែង ពី គូទី ០១ ដល់ គូទី ១០' 
              : 'Exemplary couples of mutual respect, marital harmony, and family building from Couple 01 to Couple 10' 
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
            class="tab-btn active"
          >
            <Sparkles size="15" />
            <span>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធ Junior (១០ គូ)' : 'Junior KouPrenGPret (10 Couples)' }}</span>
          </router-link>
          <router-link 
            to="/kou-prengpret/new-couples" 
            class="tab-btn"
          >
            <UserPlus size="15" />
            <span>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធថ្មីៗ (ចុះឈ្មោះ)' : 'New Couples (Join)' }}</span>
          </router-link>
        </div>

        <!-- 3. OFFICIAL JUNIOR COUPLES SHOWCASE -->
        <section id="junior-couples-showcase" class="couples-showcase-container">
          <div class="showcase-header-clean">
            <div class="showcase-title-row">
              <div class="showcase-title-left">
                <Award size="24" class="header-icon gold-ico" />
                <h2 class="showcase-main-heading">
                  {{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធគំរូផ្លូវការ Junior (Junior Role Models)' : 'Official Junior KouPrenGPret Couples' }}
                </h2>
              </div>
              <span class="couples-count-badge">
                <Sparkles size="13" class="gold-ico" />
                <span>{{ juniorCouples.length }} {{ lang === 'km' ? 'គូ' : 'Couples' }}</span>
              </span>
            </div>
            <p class="showcase-sub-heading">
              {{ lang === 'km' 
                ? 'បញ្ជីរាយនាមគូស្វាមីភរិយាគូព្រេងព្រឹទ្ធ Junior ដែលជាគំរូភាពនៃសុភមង្គល និងការយល់ចិត្តគ្នាទៅវិញទៅមក' 
                : 'Official roster of junior KouPrenGPret couples exemplifying lifelong happiness, mutual respect, and family harmony' 
              }}
            </p>
            <div class="structure-header-line"></div>
          </div>

          <!-- GRID VIEW OF JUNIOR COUPLES (2 per row on desktop) -->
          <div class="couples-cards-grid">
            <div 
              v-for="couple in juniorCouples" 
              :key="couple.id" 
              class="couple-profile-card"
            >
              <!-- Card Header Badge -->
              <div class="card-top-bar">
                <span class="couple-number-badge">{{ couple.orderLabel }}</span>
                <span v-if="couple.marriageLabel" class="pin-badge">
                  <Heart size="11" class="pin-heart" fill="currentColor" />
                  <span>{{ couple.marriageLabel }}</span>
                </span>
              </div>

              <!-- Compressed WebP Image Wrapper -->
              <div class="couple-photo-container" @click="openCoupleModal(couple)">
                <img 
                  :src="getJuniorCouplePrimaryImage(couple.number)" 
                  :alt="couple.husband + ' & ' + couple.wife"
                  class="couple-img"
                  loading="lazy"
                  @error="onImageError"
                />
                <div class="photo-overlay-actions">
                  <div class="zoom-indicator">
                    <Maximize2 size="16" />
                    <span>{{ lang === 'km' ? 'ពង្រីកមើលរូប' : 'Expand' }}</span>
                  </div>
                </div>

                <!-- Multiple photos count badge -->
                <div 
                  v-if="getGalleryList(couple.number).length > 1" 
                  class="multi-photo-pill"
                  :title="lang === 'km' ? 'មានរូបភាពចំនួន ' + getGalleryList(couple.number).length + ' សន្លឹក' : getGalleryList(couple.number).length + ' photos available'"
                >
                  <Images size="13" />
                  <span>{{ getGalleryList(couple.number).length }} {{ lang === 'km' ? 'សន្លឹក' : 'Photos' }}</span>
                </div>
              </div>

              <!-- Couple Info Body (Romantic Couple Design) -->
              <div class="couple-card-body">
                <div class="romantic-couple-container">
                  <!-- Husband Name -->
                  <div class="couple-person husband-side">
                    <span class="couple-name">{{ couple.husband }}</span>
                  </div>

                  <!-- Romantic Heart Connector -->
                  <div class="romantic-connector">
                    <span class="connector-line"></span>
                    <div class="connector-heart-wrap" title="Love & Harmony">
                      <Heart size="14" class="connector-heart" fill="currentColor" />
                    </div>
                    <span class="connector-line"></span>
                  </div>

                  <!-- Wife Name -->
                  <div class="couple-person wife-side">
                    <span class="couple-name">{{ couple.wife }}</span>
                  </div>
                </div>

                <!-- Becoming Date & Action -->
                <div class="couple-card-footer">
                  <div class="date-chip">
                    <Calendar size="12" />
                    <span>{{ couple.date }}</span>
                  </div>

                  <div class="couple-card-btns">
                    <button 
                      type="button" 
                      @click="openCoupleModal(couple, false)" 
                      class="btn-view-gallery"
                    >
                      <Eye size="13" />
                      <span>{{ lang === 'km' ? 'មើលរូបភាព' : 'View Photos' }}</span>
                    </button>
                    <button
                      type="button"
                      @click="openCoupleModal(couple, true)"
                      class="btn-share-couple"
                      :title="lang === 'km' ? 'ចែករំលែកគូនេះ' : 'Share this couple'"
                    >
                      <Share2 size="13" />
                      <span>{{ lang === 'km' ? 'ចែករំលែក' : 'Share' }}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Bottom Link to Senior Role Models -->
        <div class="senior-cta-strip">
          <div class="senior-cta-left">
            <Award size="22" class="gold-ico" />
            <div>
              <strong>{{ lang === 'km' ? 'ស្វែងយល់បន្ថែមអំពី «គូព្រេងព្រឹទ្ធ Senior»' : 'Explore Senior KouPrenGPret Role Models' }}</strong>
              <p>{{ lang === 'km' ? 'បណ្តាញគូស្វាមីភរិយាគំរូរៀមច្បងទាំង ៣៨ គូ និងគូស្ថាបនិក' : 'Exemplary founders and 38 distinguished veteran couples' }}</p>
            </div>
          </div>
          <router-link to="/kou-prengpret/activities" class="btn-senior-link">
            <span>{{ lang === 'km' ? 'មើលបញ្ជីរាយនាម Senior' : 'View Senior Couples' }}</span>
            <ArrowRight size="14" />
          </router-link>
        </div>
      </div>
    </main>

    <RightSidebar />

    <!-- Couple Photo Lightbox Modal -->
    <CouplePhotoModal 
      :is-open="isModalOpen"
      :initial-index="selectedCoupleIdx"
      :couples="juniorCouples"
      :gallery-resolver="getJuniorCoupleGalleryImages"
      :primary-resolver="getJuniorCouplePrimaryImage"
      share-base-path="/kou-prengpret/junior-couples"
      :initial-share-open="openModalWithShare"
      @close="closeCoupleModal"
      @change="(newIdx) => selectedCoupleIdx = newIdx"
    />
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import CouplePhotoModal from '../../components/common/CouplePhotoModal.vue';
import { 
  getJuniorCouplePrimaryImage, 
  getJuniorCoupleGalleryImages 
} from '../../assets/images/kou-prengpret-junior/index.js';
import { 
  UserPlus, Sparkles, Award, Heart, Calendar, 
  Eye, Images, Maximize2, ArrowRight, CheckCircle2, Share2 
} from 'lucide-vue-next';

const route = useRoute();
const { t, lang } = useLanguage();

// Modal state
const isModalOpen = ref(false);
const selectedCoupleIdx = ref(0);
const openModalWithShare = ref(false);

// Junior Couples list from data
const juniorCouples = computed(() => {
  return t.value?.kouPrenGPret?.junior || [];
});

// Gallery helper for count badge
function getGalleryList(coupleNum) {
  return getJuniorCoupleGalleryImages(coupleNum);
}

// Image fallback
function onImageError(e) {
  e.target.style.opacity = '0.7';
}

// Open Couple Modal (No audio played)
function openCoupleModal(couple, withShare = false) {
  if (!couple) return;
  const idx = juniorCouples.value.findIndex(c => c.id === couple.id);
  selectedCoupleIdx.value = idx >= 0 ? idx : 0;
  openModalWithShare.value = !!withShare;
  isModalOpen.value = true;
}

// Close Couple Modal
function closeCoupleModal() {
  isModalOpen.value = false;
  openModalWithShare.value = false;
}

watch(
  () => route.query.couple,
  (rawCouple) => {
    if (rawCouple === undefined || rawCouple === null || rawCouple === '') return;
    const num = parseInt(String(rawCouple), 10);
    const found = juniorCouples.value.find(c => c.number === num || c.id === num);
    if (found) {
      openCoupleModal(found, false);
    }
  },
  { immediate: true }
);
</script>

<style scoped>
.junior-couples-main-card {
  padding: 28px 32px 36px;
  background: #ffffff;
  border-radius: var(--radius-md);
  border: 1px solid #e2e8f0;
  box-shadow: 0 4px 20px rgba(0, 45, 92, 0.04);
}

.couple-card-btns {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.btn-share-couple {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 11px;
  border-radius: 999px;
  border: 1px solid rgba(29, 78, 216, 0.25);
  background: #eff6ff;
  color: #1d4ed8;
  font-family: var(--font-khmer-title, sans-serif);
  font-size: 0.76rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.18s ease;
}

.btn-share-couple:hover {
  background: #1d4ed8;
  color: #ffffff;
  border-color: #1d4ed8;
}

/* Breadcrumb Trail */
.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: var(--text-muted);
  margin-bottom: 14px;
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
  color: #94a3b8;
}
.active-crumb {
  color: var(--accent-red);
  font-weight: 600;
}

/* Page Header */
.page-header-section {
  margin-bottom: 20px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.76rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--primary-blue);
  background: #eef6ff;
  border: 1px solid #d0e4f7;
  padding: 4px 12px;
  border-radius: 20px;
  margin-bottom: 10px;
}

.page-main-title {
  font-family: var(--font-khmer-title);
  font-size: 1.48rem;
  font-weight: 700;
  color: var(--primary-blue);
  line-height: 1.38;
  margin: 0 0 6px 0;
}

.page-sub-title {
  font-size: 0.92rem;
  color: #64748b;
  margin: 0 0 16px 0;
  line-height: 1.55;
}

.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.2) 80%, transparent 100%);
  width: 100%;
}

/* Role Models Navigation Tabs */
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
  color: var(--primary-blue);
  background: #ffffff;
}

.tab-btn.active {
  color: var(--primary-blue);
  background: #ffffff;
  font-weight: 700;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
  border: 1px solid #e2e8f0;
}

/* COUPLES SHOWCASE */
.couples-showcase-container {
  margin-top: 10px;
}

.showcase-header-clean {
  margin-bottom: 26px;
}

.showcase-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 8px;
}

.showcase-title-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.gold-ico {
  color: #d4af37;
  flex-shrink: 0;
}

.showcase-main-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--primary-blue);
  line-height: 1.45;
  margin: 0;
}

.couples-count-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  background: #fffbeb;
  border: 1px solid #fde68a;
  color: #92400e;
  font-size: 0.8rem;
  font-weight: 700;
  border-radius: 20px;
}

.showcase-sub-heading {
  font-size: 0.88rem;
  color: #64748b;
  line-height: 1.5;
  margin: 0 0 16px 0;
}

.structure-header-line {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}

/* GRID CARDS LAYOUT: 2 per row */
.couples-cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
}

.couple-profile-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all var(--transition-fast, 0.2s ease);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);
}

.couple-profile-card:hover {
  transform: translateY(-3px);
  border-color: #cbd5e1;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
}

/* Card Top Bar */
.card-top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 14px;
  background: #f8fafc;
  border-bottom: 1px solid #f1f5f9;
}

.couple-number-badge {
  font-size: 0.85rem;
  font-weight: 800;
  color: var(--primary-blue);
  letter-spacing: 0.3px;
}

.pin-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  background: #fef3c7;
  color: #b45309;
  border: 1px solid rgba(212, 175, 55, 0.35);
  border-radius: 12px;
  font-size: 0.74rem;
  font-weight: 700;
}

.pin-heart {
  color: #e11d48;
}

/* Photo Wrapper */
.couple-photo-container {
  position: relative;
  width: 100%;
  background: #f8fafc;
  overflow: hidden;
  cursor: pointer;
}

.couple-img {
  display: block;
  width: 100%;
  height: auto;
}

.photo-overlay-actions {
  position: absolute;
  inset: 0;
  background: rgba(15, 23, 42, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity var(--transition-fast, 0.2s ease);
}

.couple-photo-container:hover .photo-overlay-actions {
  opacity: 1;
}

.zoom-indicator {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background: rgba(255, 255, 255, 0.95);
  color: var(--primary-blue);
  border-radius: 20px;
  font-size: 0.78rem;
  font-weight: 700;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
}

.multi-photo-pill {
  position: absolute;
  bottom: 8px;
  right: 8px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  background: rgba(15, 23, 42, 0.75);
  color: #ffffff;
  border-radius: 12px;
  font-size: 0.72rem;
  font-weight: 700;
  backdrop-filter: blur(4px);
}

/* Card Body */
.couple-card-body {
  padding: 14px 14px 16px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

/* ROMANTIC COUPLE DESIGN */
.romantic-couple-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 14px 12px;
  background: linear-gradient(180deg, rgba(255, 247, 247, 0.85) 0%, rgba(255, 252, 245, 0.95) 100%);
  border: 1px solid rgba(244, 114, 182, 0.22);
  border-radius: 12px;
  position: relative;
  transition: all var(--transition-fast, 0.2s ease);
  box-shadow: 0 2px 8px rgba(225, 29, 72, 0.04);
}

.couple-profile-card:hover .romantic-couple-container {
  border-color: rgba(225, 29, 72, 0.4);
  background: linear-gradient(180deg, rgba(255, 241, 242, 0.95) 0%, rgba(254, 249, 235, 0.95) 100%);
  box-shadow: 0 4px 16px rgba(225, 29, 72, 0.08);
}

.couple-person {
  width: 100%;
}

.couple-name {
  display: block;
  font-size: 1.05rem;
  font-weight: 700;
  line-height: 1.45;
  letter-spacing: 0.1px;
}

.husband-side .couple-name {
  color: #1e3a8a;
}

.wife-side .couple-name {
  color: #9f1239;
}

/* Connector Line & Glowing Heart */
.romantic-connector {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  gap: 10px;
  margin: 8px 0;
}

.connector-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(244, 63, 94, 0.35), transparent);
}

.connector-heart-wrap {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #fff;
  border: 1px solid rgba(244, 63, 94, 0.25);
  box-shadow: 0 2px 6px rgba(244, 63, 94, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #e11d48;
  transition: transform 0.25s ease, background 0.25s ease;
}

.couple-profile-card:hover .connector-heart-wrap {
  transform: scale(1.18);
  background: #ffe4e6;
  border-color: #f43f5e;
}

.connector-heart {
  animation: subtleHeartbeat 2.8s ease-in-out infinite;
}

@keyframes subtleHeartbeat {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.14); }
}

/* Card Footer */
.couple-card-footer {
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid #f1f5f9;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.date-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.75rem;
  color: var(--text-muted);
}

.btn-view-gallery {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: none;
  border: none;
  color: var(--primary-blue);
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 6px;
  transition: all var(--transition-fast, 0.2s ease);
}

.btn-view-gallery:hover {
  color: var(--accent-red);
  background: #f8fafc;
}

/* Senior CTA Strip */
.senior-cta-strip {
  margin-top: 36px;
  padding: 16px 20px;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;
}

.senior-cta-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.senior-cta-left strong {
  display: block;
  font-size: 0.95rem;
  color: var(--primary-blue);
}

.senior-cta-left p {
  margin: 2px 0 0;
  font-size: 0.82rem;
  color: #64748b;
}

.btn-senior-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: var(--primary-blue);
  color: #ffffff;
  border-radius: 8px;
  font-size: 0.82rem;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.2s ease;
}

.btn-senior-link:hover {
  background: var(--primary-dark, #001f3f);
  transform: translateX(2px);
}

/* Responsive */
@media (max-width: 1080px) {
  .couples-cards-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .junior-couples-main-card {
    padding: 18px 14px 24px;
  }
  .couples-cards-grid {
    grid-template-columns: 1fr;
    gap: 18px;
  }
}
</style>

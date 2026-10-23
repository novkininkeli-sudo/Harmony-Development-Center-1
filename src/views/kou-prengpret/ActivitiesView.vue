<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <div class="content-box">
        <div class="breadcrumb-trail">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span>/</span>
          <router-link to="/kou-prengpret">{{ t.kouPrenGPret.title }}</router-link>
          <span>/</span>
          <span class="active-crumb">G. {{ t.kouPrenGPret.activitiesTitle }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">G. {{ t.kouPrenGPret.activitiesTitle }}</h1>
          <p class="section-sub-title">{{ lang === 'km' ? 'សកម្មភាពសង្គម សិក្ខាសាលា និងការជួបជុំសមាជិកគូព្រេងព្រឹទ្ធ' : 'Community Initiatives, Workshops & Couple Networking Gatherings' }}</p>
        </div>
      </div>

      <!-- Pillar 1: Role Models of KouPrenGPret -->
      <section id="role-models" class="content-box pillar-section">
        <!-- 32 Couples Showcase Section (Clean & Elegant, Direct Grid like StructureView) -->
        <div class="couples-showcase-container">
          <div class="showcase-header-clean">
            <div class="showcase-title-row">
              <Award size="24" class="header-icon gold-ico" />
              <h2 class="showcase-main-heading">
                {{ lang === 'km' ? '១. គូព្រេងព្រឹទ្ធគំរូផ្លូវការ (Role Models)' : '1. Official KouPrenGPret Role Model Couples' }}
              </h2>
            </div>
            <p class="showcase-sub-heading">
              {{ lang === 'km' 
                ? 'គំរូភាពនៃសុភមង្គល ការយល់ចិត្ត និងសាមគ្គីភាពក្នុងជីវិតគ្រួសាររឹងមាំយូរអង្វែង ពី គូស្វាមីភរិយាស្ថាបនិក រហូតដល់ គូទី ៣២' 
                : 'Exemplary couples of enduring love, mutual respect, and family harmony from Founders to Couple 32' 
              }}
            </p>
            <div class="structure-header-line"></div>
          </div>

          <!-- PRESIDENT & FOUNDER COUPLE (Top Showcase - Strictly No Order Number) -->
          <div v-if="founderCouple" class="founder-showcase-wrapper">
            <div class="founder-card-container">
              <div class="couple-profile-card founder-profile-card">
                <!-- Card Header Badge (No sequence number, only Founder & Official Pin badges) -->
                <div class="card-top-bar founder-card-top-bar">
                  <span class="founder-badge-label">
                    <Sparkles size="13" class="gold-sparkle" />
                    <span>{{ lang === 'km' ? 'ស្ថាបនិក និងប្រធាន' : 'President & Founder' }}</span>
                  </span>
                  <span v-if="founderCouple.hasPin" class="pin-badge gold-pin-badge" :title="lang === 'km' ? 'ទទួលបានផ្លាកសញ្ញាផ្លូវការ' : 'Official Pin Received'">
                    <CheckCircle2 size="13" />
                    <span>{{ lang === 'km' ? 'ផ្លាកសញ្ញាផ្លូវការ' : 'Official Pin' }}</span>
                  </span>
                </div>

                <!-- Compressed WebP Image Wrapper -->
                <div class="couple-photo-container founder-photo-container" @click="openCoupleModal(founderCouple)">
                  <img 
                    :src="getCouplePrimaryImage(0)" 
                    :alt="founderCouple.husband + ' & ' + founderCouple.wife"
                    loading="lazy"
                    class="couple-img founder-img"
                    @error="onImageError"
                  />
                  <div class="photo-overlay-actions">
                    <div class="zoom-indicator">
                      <Maximize2 size="16" />
                      <span>{{ lang === 'km' ? 'ពង្រីកមើលរូប' : 'Expand' }}</span>
                    </div>
                  </div>
                </div>

                <!-- Couple Info Body (Romantic Couple Design) -->
                <div class="couple-card-body">
                  <div class="romantic-couple-container">
                    <!-- Husband Name -->
                    <div class="couple-person husband-side">
                      <span class="couple-name">{{ founderCouple.husband }}</span>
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
                      <span class="couple-name">{{ founderCouple.wife }}</span>
                    </div>
                  </div>

                  <!-- Becoming Date & Action -->
                  <div class="couple-card-footer">
                    <div class="date-chip founder-chip">
                      <Sparkles size="12" class="gold-ico" />
                      <span>{{ founderCouple.date }}</span>
                    </div>

                    <button 
                      type="button" 
                      @click="openCoupleModal(founderCouple)" 
                      class="btn-view-gallery"
                    >
                      <Eye size="13" />
                      <span>{{ lang === 'km' ? 'មើលរូបភាព' : 'View Photo' }}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Subtle Section Transition to 32 Couples -->
            <div class="showcase-divider-row">
              <span class="showcase-divider-line"></span>
              <span class="showcase-divider-badge">
                <Award size="15" class="gold-ico" />
                <span>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធគំរូទាំង ៣២ គូ' : 'Official 32 Role Model Couples' }}</span>
              </span>
              <span class="showcase-divider-line"></span>
            </div>
          </div>

          <!-- GRID VIEW OF 32 COUPLES (2 per row) -->
          <div class="couples-cards-grid">
            <div 
              v-for="couple in numberedCouples" 
              :key="couple.id" 
              class="couple-profile-card"
            >
              <!-- Card Header Badge -->
              <div class="card-top-bar">
                <span class="couple-number-badge">{{ couple.orderLabel }}</span>
                <span v-if="couple.hasPin" class="pin-badge" :title="lang === 'km' ? 'ទទួលបានផ្លាកសញ្ញាផ្លូវការ' : 'Official Pin Received'">
                  <CheckCircle2 size="13" />
                  <span>{{ lang === 'km' ? 'ផ្លាកសញ្ញាផ្លូវការ' : 'Official Pin' }}</span>
                </span>
              </div>

              <!-- Compressed WebP Image Wrapper -->
              <div class="couple-photo-container" @click="openCoupleModal(couple)">
                <img 
                  :src="getCouplePrimaryImage(couple.number)" 
                  :alt="couple.husband + ' & ' + couple.wife"
                  loading="lazy"
                  class="couple-img"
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

                  <button 
                    type="button" 
                    @click="openCoupleModal(couple)" 
                    class="btn-view-gallery"
                  >
                    <Eye size="13" />
                    <span>{{ lang === 'km' ? 'មើលរូបភាព' : 'View Photo' }}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Pillar 2: New Couples of KouPrenGPret -->
      <section id="new-couples" class="content-box pillar-section">
        <div class="pillar-hero-header">
          <div class="act-badge-icon blue-badge">
            <UserPlus size="30" />
          </div>
          <div class="pillar-hero-text">
            <h2>{{ lang === 'km' ? '២. គូព្រេងព្រឹទ្ធថ្មីៗ (New couples of KouPrenGPret)' : '2. New couples of KouPrenGPret' }}</h2>
            <p>{{ lang === 'km' ? 'ការទទួលស្វាគមន៍ និងការចុះឈ្មោះគូស្វាមីភរិយាថ្មីថ្មោង ឬគូស្នេហ៍ដែលត្រៀមរៀបការ ដើម្បីចូលរួមក្នុងសហគមន៍ ទទួលបានការណែនាំពីគូព្រេងព្រឹទ្ធគំរូ និងការកសាងគ្រឹះគ្រួសាររឹងមាំយូរអង្វែង។' : 'Welcoming and onboarding engaged or newlywed couples into the fellowship, providing pre-marital guidance and foundational support from exemplary mentors.' }}</p>
            <button @click="openInquiryModal({ title: lang === 'km' ? 'គូព្រេងព្រឹទ្ធថ្មីៗ' : 'New couples of KouPrenGPret', type: 'kou-prengpret' })" class="join-act-btn">
              <Send size="14" />
              <span>{{ lang === 'km' ? 'ចុះឈ្មោះជាគូស្វាមីភរិយាថ្មី' : 'Register as a New Couple' }}</span>
            </button>
          </div>
        </div>

        <div class="sub-pillars-grid">
          <div class="sub-card">
            <HeartHandshake size="24" class="sub-card-icon" />
            <h4>{{ lang === 'km' ? 'ការផ្គូផ្គងអ្នកណែនាំ (Couple Mentorship)' : 'Couple Mentorship Matching' }}</h4>
            <p>{{ lang === 'km' ? 'ការភ្ជាប់ទំនាក់ទំនងរវាងគូថ្មីថ្មោង ជាមួយគូព្រេងព្រឹទ្ធគំរូ ដើម្បីទទួលបានការប្រឹក្សា និងបទពិសោធន៍ផ្ទាល់។' : 'Direct connection between new couples and experienced role models for personalized marital coaching.' }}</p>
          </div>
          <div class="sub-card">
            <Calendar size="24" class="sub-card-icon" />
            <h4>{{ lang === 'km' ? 'កម្មវិធីស្វាគមន៍ប្រចាំខែ (Monthly Welcome Circles)' : 'Monthly Welcome Circles' }}</h4>
            <p>{{ lang === 'km' ? 'ការជួបជុំសន្ទនា និងផ្លាស់ប្តូរទស្សនៈក្នុងការកសាងជីវិតគូឱ្យមានភាពសុខដុមរមនា និងចីរភាព។' : 'Warm informal gatherings to build companionship, address early marriage milestones, and share lessons.' }}</p>
          </div>
        </div>
      </section>

      <!-- Pillar 3: Workshops & Training -->
      <section id="workshops" class="content-box pillar-section">
        <div class="pillar-hero-header">
          <div class="act-badge-icon purple-badge">
            <BookOpenCheck size="30" />
          </div>
          <div class="pillar-hero-text">
            <h2>{{ lang === 'km' ? '៣. សិក្ខាសាលា និងការបណ្តុះបណ្តាល (Workshops & Training)' : '3. Workshops & Training' }}</h2>
            <p>{{ lang === 'km' ? 'កម្មវិធីសិក្ខាសាលា វគ្គបំប៉ន និងការបណ្តុះបណ្តាលជំនាញទំនាក់ទំនង ការយល់ដឹងពីចិត្តសាស្ត្រដៃគូ និងការគ្រប់គ្រងហិរញ្ញវត្ថុគ្រួសារប្រកបដោយចីរភាព ដោយគ្រូជំនាញ និងគូជីវិតគំរូ។' : 'Comprehensive masterclasses, seminars, and relational skills training covering psychological intelligence, effective communication, and marital vitality.' }}</p>
            <button @click="openInquiryModal({ title: lang === 'km' ? 'សិក្ខាសាលា និងការបណ្តុះបណ្តាល' : 'Workshops & Training', type: 'kou-prengpret' })" class="join-act-btn">
              <Send size="14" />
              <span>{{ lang === 'km' ? 'ចុះឈ្មោះចូលរួមសិក្ខាសាលា' : 'Enroll in Workshop Series' }}</span>
            </button>
          </div>
        </div>

        <div class="sub-pillars-grid">
          <div class="sub-card">
            <Sparkles size="24" class="sub-card-icon" />
            <h4>{{ lang === 'km' ? 'ចិត្តសាស្ត្រជីវិតគូ (Couple Psychology)' : 'Couple Psychology' }}</h4>
            <p>{{ lang === 'km' ? 'យល់ដឹងពីភាពខុសគ្នានៃការគិត អារម្មណ៍ និងរបៀបដោះស្រាយជម្លោះប្រកបដោយភាពចាស់ទុំ។' : 'Master conflict resolution, empathy development, and emotional intelligence.' }}</p>
          </div>
          <div class="sub-card">
            <Activity size="24" class="sub-card-icon" />
            <h4>{{ lang === 'km' ? 'ហិរញ្ញវត្ថុ និងអាជីពគ្រួសារ (Family Wealth & Career)' : 'Family Wealth & Career' }}</h4>
            <p>{{ lang === 'km' ? 'យុទ្ធសាស្ត្ររៀបចំថវិកាគ្រួសារ ការវិនិយោគរួម និងតុល្យភាពរវាងការងារនិងជីវិតគ្រួសារ។' : 'Joint budgeting, strategic investing, and balancing professional ambitions with family bliss.' }}</p>
          </div>
        </div>
      </section>
    </main>

    <RightSidebar />

    <!-- Couple Photo Lightbox Modal (Identical to Structure LeaderPhotoModal) -->
    <CouplePhotoModal 
      :is-open="isModalOpen"
      :initial-index="selectedCoupleIdx"
      :couples="allModalCouples"
      @close="closeCoupleModal"
      @change="(newIdx) => selectedCoupleIdx = newIdx"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import CouplePhotoModal from '../../components/common/CouplePhotoModal.vue';
import { getCouplePrimaryImage, getCoupleGalleryImages } from '../../assets/images/kou-prengpret/index.js';
import { 
  Activity, Award, UserPlus, BookOpenCheck, Send, Sparkles, CheckCircle2, 
  Calendar, Eye, Images, Heart, HeartHandshake, Maximize2 
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

// Modal state (Identical pattern to StructureView)
const isModalOpen = ref(false);
const selectedCoupleIdx = ref(0);

// Founder / President Couple (id: 0, isFounder: true) - Strictly No Order Number
const founderCouple = computed(() => {
  const seniorList = t.value?.kouPrenGPret?.senior || [];
  return seniorList.find(c => c.isFounder || c.id === 0) || null;
});

// 32 Numbered Couples (id 1..32)
const numberedCouples = computed(() => {
  const seniorList = t.value?.kouPrenGPret?.senior || [];
  return seniorList.filter(c => !c.isFounder && c.number >= 1 && c.number <= 32);
});

// Combined list for seamless modal browsing starting with President
const allModalCouples = computed(() => {
  const list = [];
  if (founderCouple.value) {
    list.push(founderCouple.value);
  }
  return list.concat(numberedCouples.value);
});

// Gallery helper
function getGalleryList(coupleNum) {
  return getCoupleGalleryImages(coupleNum);
}

// Image fallback
function onImageError(e) {
  e.target.style.opacity = '0.7';
}

// Open Couple Modal (matches StructureView openFullScreen)
function openCoupleModal(couple) {
  const idx = allModalCouples.value.findIndex(c => c.id === couple.id);
  selectedCoupleIdx.value = idx >= 0 ? idx : 0;
  isModalOpen.value = true;
}

// Close Couple Modal
function closeCoupleModal() {
  isModalOpen.value = false;
}
</script>

<style scoped>
.breadcrumb-trail {
  display: flex;
  gap: 8px;
  font-size: 0.8rem;
  color: var(--text-muted);
}
.breadcrumb-trail a {
  color: var(--primary-blue);
  font-weight: 600;
}
.active-crumb {
  color: var(--accent-red);
  font-weight: 600;
}

/* Quick Anchor Chips Nav */
.activities-overview-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 14px;
}
.act-anchor-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: #f1f5f9;
  color: var(--primary-blue);
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
  transition: all var(--transition-fast);
}
.act-anchor-chip:hover,
.act-anchor-chip.active {
  background: var(--primary-blue);
  color: #fff;
  transform: translateY(-1px);
}

/* Pillar Section Structure */
.pillar-section {
  scroll-margin-top: 80px;
  margin-top: 18px;
}
.pillar-hero-header {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  padding: 22px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
  margin-bottom: 24px;
}
.act-badge-icon {
  width: 56px;
  height: 56px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.gold-badge {
  background: #fffbeb;
  color: #d97706;
}
.blue-badge {
  background: #eff6ff;
  color: #2563eb;
}
.purple-badge {
  background: #faf5ff;
  color: #9333ea;
}
.pillar-hero-text h2 {
  font-size: 1.2rem;
  color: var(--primary-blue);
  margin-bottom: 8px;
}
.pillar-hero-text p {
  font-size: 0.92rem;
  color: var(--text-secondary);
  line-height: 1.65;
  margin-bottom: 14px;
}
.join-act-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 18px;
  background: var(--primary-blue);
  color: #fff;
  border: none;
  border-radius: var(--radius-sm);
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: background var(--transition-fast);
}
.join-act-btn:hover {
  background: var(--accent-red);
}

/* Showcase Header (Clean & Elegant like StructureView) */
.couples-showcase-container {
  margin-top: 10px;
}
.showcase-header-clean {
  margin-bottom: 26px;
}
.showcase-title-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}
.showcase-title-row .gold-ico {
  color: var(--accent-gold);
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

/* PRESIDENT / FOUNDER COUPLE (Top Featured - Strictly No Order Number) */
.founder-showcase-wrapper {
  margin: 22px 0 30px 0;
}
.founder-card-container {
  max-width: 540px;
  margin: 0 auto 30px auto;
}
.founder-profile-card {
  border: 1.5px solid rgba(212, 175, 55, 0.45);
  box-shadow: 0 4px 18px rgba(212, 175, 55, 0.12), 0 2px 6px rgba(0, 0, 0, 0.04);
}
.founder-profile-card:hover {
  border-color: #d4af37;
  transform: translateY(-4px);
  box-shadow: 0 12px 28px rgba(212, 175, 55, 0.22);
}
.founder-card-top-bar {
  background: linear-gradient(135deg, #fffdf8 0%, #fef9ed 100%);
  border-bottom: 1px solid rgba(212, 175, 55, 0.25);
  padding: 10px 14px;
}
.founder-badge-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.85rem;
  font-weight: 800;
  color: #92400e;
  letter-spacing: 0.3px;
}
.gold-sparkle {
  color: #d97706;
}
.gold-pin-badge {
  background: #fef3c7;
  color: #b45309;
  border: 1px solid rgba(212, 175, 55, 0.4);
}
.founder-photo-container {
  aspect-ratio: 4 / 3.4;
  background: #0b1329;
}
.founder-img {
  object-position: center center;
}
.founder-chip {
  background: #fffbeb;
  color: #92400e;
  border: 1px solid #fde68a;
  font-weight: 600;
}

/* Subtle Section Divider Between President and 32 couples */
.showcase-divider-row {
  display: flex;
  align-items: center;
  gap: 16px;
  margin: 10px 0 24px 0;
}
.showcase-divider-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, #e2e8f0 40%, #e2e8f0 60%, transparent);
}
.showcase-divider-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 18px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--primary-blue);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.03);
}

/* GRID CARDS LAYOUT: 2 per row */
.couples-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}
.couple-profile-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all var(--transition-fast);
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
  gap: 4px;
  padding: 2px 8px;
  background: #fef3c7;
  color: #b45309;
  border-radius: 10px;
  font-size: 0.72rem;
  font-weight: 700;
}

/* Photo Wrapper */
.couple-photo-container {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3.2;
  background: #0f172a;
  overflow: hidden;
  cursor: pointer;
}
.couple-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  transition: transform 0.4s ease;
}
.couple-photo-container:hover .couple-img {
  transform: scale(1.05);
}
.photo-overlay-actions {
  position: absolute;
  inset: 0;
  background: rgba(15, 23, 42, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity var(--transition-fast);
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
  transition: all var(--transition-fast);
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
  padding: 4px 6px;
  border-radius: 4px;
  transition: all var(--transition-fast);
}
.btn-view-gallery:hover {
  color: var(--accent-red);
  background: #f8fafc;
}
/* Sub pillars for 2 and 3 */
.sub-pillars-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-top: 14px;
}
.sub-card {
  padding: 18px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
  border: 1px solid #f1f5f9;
}
.sub-card-icon {
  color: var(--accent-gold);
  margin-bottom: 10px;
}
.sub-card h4 {
  font-size: 0.96rem;
  color: var(--primary-blue);
  margin-bottom: 6px;
}
.sub-card p {
  font-size: 0.85rem;
  color: var(--text-secondary);
  line-height: 1.55;
  margin: 0;
}
/* Responsive adjustments */
@media (max-width: 1080px) {
  .couples-cards-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 768px) {
  .couples-cards-grid {
    grid-template-columns: 1fr;
  }
  .sub-pillars-grid {
    grid-template-columns: 1fr;
  }
  .pillar-hero-header {
    flex-direction: column;
  }
  .founder-card-content {
    flex-direction: column;
    text-align: center;
  }
  .founder-roles {
    justify-content: center;
  }
}
</style>

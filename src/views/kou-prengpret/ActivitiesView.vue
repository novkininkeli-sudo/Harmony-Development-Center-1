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
          <span class="active-crumb">{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធ Senior' : 'Senior KouPrenGPret' }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធ Senior (Senior KouPrenGPret)' : 'Senior KouPrenGPret Role-Model Couples' }}</h1>
          <p class="section-sub-title">{{ lang === 'km' ? 'គំរូភាពនៃសុភមង្គល ការយល់ចិត្ត និងសាមគ្គីភាពក្នុងជីវិតគ្រួសាររឹងមាំយូរអង្វែង ពី គូស្វាមីភរិយាស្ថាបនិក រហូតដល់ គូទី ៣៨' : 'Exemplary veteran couples of enduring love, mutual respect, and family harmony from Founders to Couple 38' }}</p>
        </div>

        <!-- Role Model Quick Tabs / Navigation Switcher -->
        <div class="role-models-nav-tabs">
          <router-link 
            to="/kou-prengpret/activities" 
            class="tab-btn active"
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
            to="/kou-prengpret/new-couples" 
            class="tab-btn"
          >
            <UserPlus size="15" />
            <span>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធថ្មីៗ (ចុះឈ្មោះ)' : 'New Couples (Join)' }}</span>
          </router-link>
        </div>
      </div>

      <!-- Pillar 1: Role Models of KouPrenGPret -->
      <section id="role-models" class="content-box pillar-section">
        <!-- 32 Couples Showcase Section (Clean & Elegant, Direct Grid like StructureView) -->
        <div class="couples-showcase-container">
          <div class="showcase-header-clean">
            <div class="showcase-title-row">
              <div class="showcase-title-left">
                <Award size="24" class="header-icon gold-ico" />
                <h2 class="showcase-main-heading">
                  {{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធ Senior ផ្លូវការ (Senior Role Models)' : 'Official KouPrenGPret Senior Role Model Couples' }}
                </h2>
              </div>

              <!-- Role Models Theme Music Toggle -->
              <button 
                type="button" 
                class="section-theme-audio-btn" 
                :class="{ 'is-playing': isAudioPlaying }"
                @click="toggleThemeAudio"
                :title="isAudioPlaying ? (lang === 'km' ? 'ផ្អាកបទចម្រៀង' : 'Pause Theme Song') : (lang === 'km' ? 'ចាក់បទចម្រៀង' : 'Play Theme Song')"
              >
                <Volume2 v-if="!isAudioPlaying" :size="14" />
                <span v-else class="audio-equalizer-bars">
                  <span class="bar bar1"></span>
                  <span class="bar bar2"></span>
                  <span class="bar bar3"></span>
                </span>
                <span>{{ isAudioPlaying ? (lang === 'km' ? 'កំពុងចាក់ចម្រៀង' : 'Playing') : (lang === 'km' ? 'បទចម្រៀង' : 'Theme Song') }}</span>
              </button>
            </div>
            <p class="showcase-sub-heading">
              {{ lang === 'km' 
                ? 'គំរូភាពនៃសុភមង្គល ការយល់ចិត្ត និងសាមគ្គីភាពក្នុងជីវិតគ្រួសាររឹងមាំយូរអង្វែង ពី គូស្វាមីភរិយាស្ថាបនិក រហូតដល់ គូទី ៣៨' 
                : 'Exemplary couples of enduring love, mutual respect, and family harmony from Founders to Couple 38' 
              }}
            </p>
            <div class="structure-header-line"></div>
          </div>

          <!-- PRESIDENT & FOUNDER COUPLE (Top Showcase - Strictly No Order Number) -->
          <div v-if="founderCouple" class="founder-showcase-wrapper">
            <div class="founder-card-container">
              <div class="couple-profile-card founder-profile-card">
                <!-- Card Header Badge (No sequence number, only Founder badge) -->
                <div class="card-top-bar founder-card-top-bar">
                  <span class="founder-badge-label">
                    <Sparkles size="13" class="gold-sparkle" />
                    <span>{{ founderCouple.orderLabel }}</span>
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

                  <!-- Multiple photos count badge -->
                  <div 
                    v-if="getGalleryList(0).length > 1" 
                    class="multi-photo-pill"
                    :title="lang === 'km' ? 'មានរូបភាពចំនួន ' + getGalleryList(0).length + ' សន្លឹក' : getGalleryList(0).length + ' photos available'"
                  >
                    <Images size="13" />
                    <span>{{ getGalleryList(0).length }} {{ lang === 'km' ? 'សន្លឹក' : 'Photos' }}</span>
                  </div>

                  <!-- Dictionary Quote badge -->
                  <div 
                    v-if="hasCoupleQuote(0)" 
                    class="quote-photo-pill"
                    :title="lang === 'km' ? 'មានពាក្យស្លោកក្នុងវចនានុក្រម' : 'Dictionary quote available'"
                  >
                    <BookOpen size="12" />
                    <span>{{ lang === 'km' ? 'ពាក្យស្លោក' : 'Motto' }}</span>
                  </div>
                </div>

                <!-- Couple Info Body (Romantic Couple Design) -->
                <div class="couple-card-body">
                  <div class="romantic-couple-container">
                    <!-- Husband Name -->
                    <div class="couple-person husband-side">
                      <span class="couple-name">{{ founderCouple.husband }}</span>
                      <span v-if="founderCouple.husbandRole" class="couple-role-text">{{ founderCouple.husbandRole }}</span>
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
                      <span v-if="founderCouple.wifeRole" class="couple-role-text wife-role">{{ founderCouple.wifeRole }}</span>
                    </div>
                  </div>

                  <!-- Becoming Date & Action -->
                  <div class="couple-card-footer">
                    <div class="date-chip founder-chip">
                      <Sparkles size="12" class="gold-ico" />
                      <span>{{ founderCouple.date }}</span>
                    </div>

                    <div class="couple-card-btns">
                      <button 
                        type="button" 
                        @click="openCoupleModal(founderCouple, false)" 
                        class="btn-view-gallery"
                      >
                        <Eye size="13" />
                        <span>{{ lang === 'km' ? 'មើលរូបភាព' : 'View Photo' }}</span>
                      </button>
                      <button
                        type="button"
                        @click="openCoupleModal(founderCouple, true)"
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

            <!-- Subtle Section Transition to 32 Couples -->
            <div class="showcase-divider-row">
              <span class="showcase-divider-line"></span>
              <span class="showcase-divider-badge">
                <Award size="15" class="gold-ico" />
                <span>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធគំរូទាំង ៣៨ គូ' : 'Official 38 Role Model Couples' }}</span>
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

                <!-- Dictionary Quote badge -->
                <div 
                  v-if="hasCoupleQuote(couple.number)" 
                  class="quote-photo-pill"
                  :title="lang === 'km' ? 'មានពាក្យស្លោកក្នុងវចនានុក្រម' : 'Dictionary quote available'"
                >
                  <BookOpen size="12" />
                  <span>{{ lang === 'km' ? 'ពាក្យស្លោក' : 'Motto' }}</span>
                </div>
              </div>

              <!-- Couple Info Body (Romantic Couple Design) -->
              <div class="couple-card-body">
                <div class="romantic-couple-container">
                  <!-- Husband Name -->
                  <div class="couple-person husband-side">
                    <span class="couple-name">{{ couple.husband }}</span>
                    <span v-if="couple.husbandRole" class="couple-role-text">{{ couple.husbandRole }}</span>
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
                    <span v-if="couple.wifeRole" class="couple-role-text wife-role">{{ couple.wifeRole }}</span>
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
                      <span>{{ lang === 'km' ? 'មើលរូបភាព' : 'View Photo' }}</span>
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

          <!-- Bottom Link to Junior Role Models -->
          <div class="junior-cta-strip">
            <div class="junior-cta-left">
              <Sparkles size="22" class="gold-ico" />
              <div>
                <strong>{{ lang === 'km' ? 'ស្វែងយល់បន្ថែមអំពី «គូព្រេងព្រឹទ្ធ Junior»' : 'Explore Junior KouPrenGPret Role Models' }}</strong>
                <p>{{ lang === 'km' ? 'បណ្តាញគូស្វាមីភរិយាគំរូ ជំនាន់ក្រោយ ទាំង ១០ គូ' : 'Discover 10 inspiring junior couples exemplifying mutual respect and marital harmony' }}</p>
              </div>
            </div>
            <router-link to="/kou-prengpret/junior-couples" class="btn-junior-link">
              <span>{{ lang === 'km' ? 'មើលបញ្ជីរាយនាម Junior' : 'View Junior Couples' }}</span>
              <ArrowRight size="14" />
            </router-link>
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
      share-base-path="/kou-prengpret/activities"
      :initial-share-open="openModalWithShare"
      @close="closeCoupleModal"
      @change="(newIdx) => selectedCoupleIdx = newIdx"
    />

    <!-- FLOATING AUDIO DOCK PLAYER (appears when any couple audio is active/playing) -->
    <Transition name="dock-slide">
      <div v-if="audioCouple && !isModalOpen" class="floating-audio-dock">
        <div class="audio-dock-inner">
          <!-- Play / Pause Button -->
          <button 
            type="button" 
            class="dock-play-btn"
            @click="toggleCoupleAudio(audioCouple)"
            :title="isAudioPlaying ? (lang === 'km' ? 'ផ្អាក' : 'Pause') : (lang === 'km' ? 'ចាក់សំឡេង' : 'Play')"
          >
            <Pause v-if="isAudioPlaying" :size="16" fill="currentColor" />
            <Play v-else :size="16" fill="currentColor" />
          </button>

          <!-- Controls & Scrubber Center -->
          <div class="audio-dock-controls">
            <div class="dock-buttons-row">
              <div 
                class="dock-status-label" 
                @click="openCoupleModal(audioCouple)"
                style="cursor: pointer;"
                :title="lang === 'km' ? 'បើកផ្ទាំងរូបភាព និងចម្រៀង' : 'Open Music & Photo Modal'"
              >
                <span class="live-dot" :class="{ active: isAudioPlaying }"></span>
                <span class="dock-audio-tag">{{ lang === 'km' ? 'បទចម្រៀងគូព្រេងព្រឹទ្ធ' : 'KouPrenGPret Theme Song' }}</span>
                <Maximize2 :size="12" style="opacity: 0.6; margin-left: 2px;" />
              </div>
              <div class="dock-time-text">
                <span>{{ formattedCurrentTime }}</span>
                <span class="time-sep">/</span>
                <span>{{ formattedDuration }}</span>
              </div>
            </div>

            <!-- Scrubber Bar -->
            <div class="dock-scrubber-track" @click="handleDockScrubber">
              <div class="dock-scrubber-fill" :style="{ width: audioProgress + '%' }"></div>
            </div>
          </div>

          <!-- Close Action Right -->
          <div class="audio-dock-actions">
            <button 
              type="button" 
              class="dock-close-btn" 
              @click="stopAudio"
              :title="lang === 'km' ? 'បិទសំឡេង' : 'Close Player'"
            >
              <CloseIcon :size="15" />
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';
import { useLanguage } from '../../composables/useLanguage.js';
import { useCoupleAudio } from '../../composables/useCoupleAudio.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import CouplePhotoModal from '../../components/common/CouplePhotoModal.vue';
import { getCouplePrimaryImage, getCoupleGalleryImages, hasCoupleQuote } from '../../assets/images/kou-prengpret/index.js';
import { 
  Award, Sparkles, Calendar, Eye, Images, Heart, Maximize2,
  Volume2, Play, Pause, X as CloseIcon, UserPlus, ArrowRight, BookOpen, CheckCircle2, Share2 
} from 'lucide-vue-next';

const route = useRoute();
const { t, lang } = useLanguage();

// Couple Audio System
const {
  currentCouple: audioCouple,
  isPlaying: isAudioPlaying,
  isLoading: isAudioLoading,
  userPaused,
  progress: audioProgress,
  formattedCurrentTime,
  formattedDuration,
  hasAudio,
  isCouplePlaying,
  isCoupleActive,
  play: playCoupleAudio,
  toggle: toggleCoupleAudio,
  seek: seekAudio,
  stop: stopAudio
} = useCoupleAudio();

function handleDockScrubber(event) {
  const rect = event.currentTarget.getBoundingClientRect();
  const clickX = event.clientX - rect.left;
  const percent = Math.max(0, Math.min(100, (clickX / rect.width) * 100));
  seekAudio(percent);
}

// Modal state (Identical pattern to StructureView)
const isModalOpen = ref(false);
const selectedCoupleIdx = ref(0);
const openModalWithShare = ref(false);

// Founder / President Couple (id: 0, isFounder: true) - Strictly No Order Number
const founderCouple = computed(() => {
  const seniorList = t.value?.kouPrenGPret?.senior || [];
  return seniorList.find(c => c.isFounder || c.id === 0) || null;
});

// Numbered Couples (id 1..38+)
const numberedCouples = computed(() => {
  const seniorList = t.value?.kouPrenGPret?.senior || [];
  return seniorList.filter(c => !c.isFounder && c.number >= 1);
});

// Combined list for seamless modal browsing starting with President
const allModalCouples = computed(() => {
  const list = [];
  if (founderCouple.value) {
    list.push(founderCouple.value);
  }
  return list.concat(numberedCouples.value);
});

// Auto-play theme song for /activities#role-models
function autoPlayThemeSong() {
  if (userPaused.value || isAudioPlaying.value) return;
  const themeCouple = founderCouple.value || numberedCouples.value[0] || { number: 1, husband: 'គូព្រេងព្រឹទ្ធ', wife: 'KouPrenGPret' };
  playCoupleAudio(themeCouple);
}

function toggleThemeAudio() {
  const themeCouple = founderCouple.value || numberedCouples.value[0] || { number: 1, husband: 'គូព្រេងព្រឹទ្ធ', wife: 'KouPrenGPret' };
  openCoupleModal(themeCouple);
}

function handleFirstInteraction() {
  if (typeof window !== 'undefined') {
    window.removeEventListener('click', handleFirstInteraction);
    window.removeEventListener('touchstart', handleFirstInteraction);
  }
  if (!userPaused.value && !isAudioPlaying.value) {
    autoPlayThemeSong();
  }
}

onMounted(() => {
  // Auto-play theme song when entering #role-models
  if (!userPaused.value && !isAudioPlaying.value && (route.hash === '#role-models' || window.location.hash === '#role-models' || !route.hash)) {
    autoPlayThemeSong();
  }
  if (typeof window !== 'undefined') {
    window.addEventListener('click', handleFirstInteraction, { once: true, passive: true });
    window.addEventListener('touchstart', handleFirstInteraction, { once: true, passive: true });
  }
});

watch(() => route.hash, (newHash) => {
  if (userPaused.value || isAudioPlaying.value) return;
  if (newHash === '#role-models' || newHash === '') {
    autoPlayThemeSong();
  }
});

onBeforeUnmount(() => {
  stopAudio();
  if (typeof window !== 'undefined') {
    window.removeEventListener('click', handleFirstInteraction);
    window.removeEventListener('touchstart', handleFirstInteraction);
  }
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
function openCoupleModal(couple, withShare = false) {
  if (!couple) return;
  const idx = allModalCouples.value.findIndex(c => c.id === couple.id);
  selectedCoupleIdx.value = idx >= 0 ? idx : 0;
  openModalWithShare.value = !!withShare;
  isModalOpen.value = true;
  playCoupleAudio(couple);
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
    const found = allModalCouples.value.find(c => c.number === num || c.id === num);
    if (found) {
      openCoupleModal(found, false);
    }
  },
  { immediate: true }
);
</script>

<style scoped>
.breadcrumb-trail {
  display: flex;
  gap: 8px;
  font-size: 0.8rem;
  color: var(--text-muted);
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

.couple-role-text {
  display: inline-block;
  margin-top: 5px;
  padding: 4px 10px;
  border-radius: 10px;
  background: linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%);
  border: 1px solid rgba(30, 58, 138, 0.14);
  color: #334155;
  font-family: var(--font-khmer-body, sans-serif);
  font-size: 0.76rem;
  font-weight: 500;
  line-height: 1.5;
  text-align: center;
  max-width: 100%;
}

.couple-role-text.wife-role {
  background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 55%, #fff1f2 100%);
  border-color: rgba(180, 130, 30, 0.22);
  color: #5b2333;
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

/* Role Models Navigation Tabs */
.role-models-nav-tabs {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 18px 0 6px;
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

/* Junior CTA Strip */
.junior-cta-strip {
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

.junior-cta-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.junior-cta-left strong {
  display: block;
  font-size: 0.95rem;
  color: var(--primary-blue);
}

.junior-cta-left p {
  margin: 2px 0 0;
  font-size: 0.82rem;
  color: #64748b;
}

.btn-junior-link {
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

.btn-junior-link:hover {
  background: var(--primary-dark, #001f3f);
  transform: translateX(2px);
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
.section-theme-audio-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 14px;
  background: #f1f5f9;
  border: 1px solid #cbd5e1;
  color: var(--primary-blue);
  border-radius: 20px;
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
  transition: all var(--transition-fast);
}
.section-theme-audio-btn:hover {
  background: #e2e8f0;
  color: #0f172a;
}
.section-theme-audio-btn.is-playing {
  background: linear-gradient(135deg, #e0e7ff 0%, #ede9fe 100%);
  border-color: #a5b4fc;
  color: #4338ca;
  box-shadow: 0 2px 8px rgba(99, 102, 241, 0.22);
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
  background: #f8fafc;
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
  grid-template-columns:1fr;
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
.quote-photo-pill {
  position: absolute;
  bottom: 8px;
  left: 8px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  background: rgba(184, 134, 11, 0.85);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 12px;
  font-size: 0.72rem;
  font-weight: 700;
  backdrop-filter: blur(4px);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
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

/* Card Footer Actions & Audio Button */
.card-footer-actions {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.btn-card-audio {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  color: var(--primary-blue);
  font-size: 0.76rem;
  font-weight: 700;
  cursor: pointer;
  padding: 4px 10px;
  border-radius: 20px;
  transition: all var(--transition-fast);
}
.btn-card-audio:hover {
  background: #e2e8f0;
  border-color: #cbd5e1;
  color: #0f172a;
}
.btn-card-audio.is-playing {
  background: linear-gradient(135deg, #e0e7ff 0%, #ede9fe 100%);
  border-color: #c7d2fe;
  color: #4338ca;
  box-shadow: 0 2px 6px rgba(67, 56, 202, 0.16);
}

/* Audio Photo Badge */
.audio-photo-badge {
  position: absolute;
  top: 8px;
  left: 8px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 9px;
  background: rgba(15, 23, 42, 0.82);
  color: #ffffff;
  border-radius: 16px;
  font-size: 0.72rem;
  font-weight: 700;
  backdrop-filter: blur(6px);
  border: 1px solid rgba(255, 255, 255, 0.25);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.audio-photo-badge:hover {
  background: rgba(15, 23, 42, 0.95);
  border-color: rgba(255, 255, 255, 0.5);
  transform: scale(1.04);
}
.audio-photo-badge.is-playing {
  background: linear-gradient(135deg, #4338ca 0%, #6366f1 100%);
  border-color: #a5b4fc;
  box-shadow: 0 2px 10px rgba(99, 102, 241, 0.45);
}

/* Equalizer Animated Bars */
.audio-equalizer-bars {
  display: inline-flex;
  align-items: flex-end;
  gap: 2px;
  height: 12px;
}
.audio-equalizer-bars.mini {
  height: 10px;
  gap: 1.5px;
}
.audio-equalizer-bars .bar {
  width: 2.5px;
  background: currentColor;
  border-radius: 1px;
  animation: eqBounce 0.9s ease-in-out infinite alternate;
}
.audio-equalizer-bars.mini .bar {
  width: 2px;
}
.audio-equalizer-bars .bar1 {
  height: 35%;
  animation-delay: 0.1s;
}
.audio-equalizer-bars .bar2 {
  height: 100%;
  animation-delay: 0.35s;
}
.audio-equalizer-bars .bar3 {
  height: 60%;
  animation-delay: 0.2s;
}
@keyframes eqBounce {
  0% { height: 25%; }
  100% { height: 100%; }
}

/* FLOATING AUDIO DOCK PLAYER */
.floating-audio-dock {
  position: fixed;
  bottom: 22px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 999;
  width: min(92vw, 480px);
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(212, 175, 55, 0.45);
  border-radius: 20px;
  box-shadow: 0 14px 40px rgba(15, 23, 42, 0.2), 0 2px 8px rgba(0, 0, 0, 0.08);
  padding: 8px 16px;
}
.dock-slide-enter-active,
.dock-slide-leave-active {
  transition: all 0.32s cubic-bezier(0.16, 1, 0.3, 1);
}
.dock-slide-enter-from,
.dock-slide-leave-to {
  opacity: 0;
  transform: translate(-50%, 30px);
}
.audio-dock-inner {
  display: flex;
  align-items: center;
  gap: 14px;
}
.dock-status-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--primary-blue);
  line-height: 1;
}
.dock-audio-tag {
  color: var(--primary-blue);
  letter-spacing: -0.01em;
}
.live-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #94a3b8;
  flex-shrink: 0;
}
.live-dot.active {
  background: #22c55e;
  box-shadow: 0 0 6px rgba(34, 197, 94, 0.6);
  animation: liveDotPulse 1.5s infinite;
}
@keyframes liveDotPulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}
.audio-dock-controls {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}
.dock-buttons-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.dock-play-btn {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--primary-blue);
  color: #ffffff;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-fast);
  box-shadow: 0 2px 6px rgba(0, 45, 92, 0.25);
}
.dock-play-btn:hover {
  background: #001f3f;
  transform: scale(1.08);
}
.dock-time-text {
  font-size: 0.72rem;
  font-weight: 600;
  color: #64748b;
  font-variant-numeric: tabular-nums;
  display: flex;
  align-items: center;
  gap: 4px;
}
.time-sep {
  opacity: 0.5;
}
.dock-scrubber-track {
  width: 100%;
  height: 6px;
  background: #e2e8f0;
  border-radius: 6px;
  overflow: hidden;
  cursor: pointer;
  position: relative;
  transition: height 0.15s ease;
}
.dock-scrubber-track:hover {
  height: 8px;
}
.dock-scrubber-fill {
  height: 100%;
  background: linear-gradient(90deg, #d4af37 0%, #e11d48 100%);
  border-radius: 6px;
  transition: width 0.1s linear;
}
.audio-dock-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}
.dock-view-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px 10px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--primary-blue);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.dock-view-btn:hover {
  background: #f1f5f9;
  border-color: #cbd5e1;
}
.dock-close-btn {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid #e2e8f0;
  background: #ffffff;
  color: #64748b;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-fast);
}
.dock-close-btn:hover {
  background: #fee2e2;
  color: #ef4444;
  border-color: #fca5a5;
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
  .floating-audio-dock {
    bottom: 14px;
    width: 94vw;
    padding: 8px 14px;
  }
}
</style>

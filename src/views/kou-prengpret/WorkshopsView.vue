<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box workshops-main-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/kou-prengpret">{{ t.kouPrenGPret.title }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? 'សិក្ខាសាលា និងការបណ្តុះបណ្តាល' : 'Workshops & Training' }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="page-header-section">
          <div class="header-badge">
            <GraduationCap size="14" />
            <span>{{ lang === 'km' ? 'សកម្មភាពគូព្រេងព្រឹទ្ធទី ០៣' : 'KOU PRENG PRET INITIATIVE 03' }}</span>
          </div>
          <h1 class="page-main-title">
            {{ lang === 'km' ? 'សិក្ខាសាលា និងការបណ្តុះបណ្តាល' : 'Workshops & Training Activities' }}
          </h1>
          <p class="page-sub-title">
            {{ lang === 'km' 
              ? 'កម្មវិធីសិក្ខាសាលា វគ្គបំប៉នជំនាញទំនាក់ទំនង ការយល់ដឹងពីចិត្តសាស្ត្រដៃគូ និងការគ្រប់គ្រងហិរញ្ញវត្ថុគ្រួសារប្រកបដោយចីរភាព' 
              : 'Masterclasses, psychological insight seminars, communication skills workshops, and sustainable family wealth management' 
            }}
          </p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Two-Part Switcher (២ ផ្នែកផ្សេងគ្នា - Compact Segmented Control) -->
        <div class="two-part-switcher">
          <button 
            type="button" 
            class="part-switch-btn" 
            :class="{ active: currentTab === 'workshops' }"
            @click="switchTab('workshops')"
          >
            <GraduationCap size="15" />
            <span class="part-main-title">{{ lang === 'km' ? 'ទី ១៖ សិក្ខាសាលា និងការបណ្តុះបណ្តាល' : '1: Workshops & Training' }}</span>
            <span class="part-count-badge">{{ workshopEvents.length }}</span>
          </button>

          <button 
            type="button" 
            class="part-switch-btn" 
            :class="{ active: currentTab === 'seminars' }"
            @click="switchTab('seminars')"
          >
            <BookOpenCheck size="15" />
            <span class="part-main-title">{{ lang === 'km' ? 'ទី ២៖ កម្មវិធីសិក្ខាសាលាគូព្រេងព្រឹទ្ធ' : '2: Seminar Program' }}</span>
            <span class="part-count-badge">{{ seminarProgramEvents.length }}</span>
          </button>
        </div>

        <!-- 4. Dropdown Filters Bar (ដាក់ជា Dropdown) -->
        <div class="filters-search-wrapper">
          <div class="filters-dropdowns-grid">
            <!-- Year Dropdown Filter -->
            <div class="dropdown-filter-item">
              <label for="filter-year" class="dropdown-label">
                <Calendar size="14" class="label-icon" />
                <span>{{ lang === 'km' ? 'ឆ្នាំ' : 'Year' }}</span>
              </label>
              <div class="custom-select-box">
                <select id="filter-year" v-model="selectedYear" class="styled-dropdown-select">
                  <option value="all">{{ lang === 'km' ? 'ឆ្នាំទាំងអស់ (All Years)' : 'All Years' }}</option>
                  <option v-for="yr in availableYears" :key="yr" :value="yr">
                    {{ lang === 'km' ? `ឆ្នាំ ${yr}` : `Year ${yr}` }}
                  </option>
                </select>
                <ChevronDown size="16" class="select-chevron-icon" />
              </div>
            </div>

            <!-- Location Dropdown Filter -->
            <div class="dropdown-filter-item">
              <label for="filter-location" class="dropdown-label">
                <MapPin size="14" class="label-icon" />
                <span>{{ lang === 'km' ? 'ទីតាំង' : 'Location' }}</span>
              </label>
              <div class="custom-select-box">
                <select id="filter-location" v-model="selectedLocation" class="styled-dropdown-select">
                  <option value="all">{{ lang === 'km' ? 'ទីតាំងទាំងអស់ (All Locations)' : 'All Locations' }}</option>
                  <option value="koh-slaket">{{ lang === 'km' ? 'កោះស្លាកែត (Koh Slaket Studios)' : 'Koh Slaket Studios' }}</option>
                  <option value="provinces">{{ lang === 'km' ? 'បណ្តាខេត្ត (Provincial Roadshow)' : 'Provincial Roadshow' }}</option>
                </select>
                <ChevronDown size="16" class="select-chevron-icon" />
              </div>
            </div>

            <!-- Search Field -->
            <div class="dropdown-filter-item search-filter-item">
              <label for="filter-search" class="dropdown-label">
                <Search size="14" class="label-icon" />
                <span>{{ lang === 'km' ? 'ស្វែងរក' : 'Search' }}</span>
              </label>
              <div class="custom-search-box">
                <input 
                  id="filter-search"
                  v-model="searchQuery" 
                  type="text" 
                  class="styled-search-input"
                  :placeholder="lang === 'km' ? 'ស្វែងរកតាមឈ្មោះ ឬទីតាំង...' : 'Search by title or location...'"
                />
                <button 
                  v-if="searchQuery" 
                  type="button" 
                  class="search-clear-btn" 
                  @click="searchQuery = ''"
                  title="Clear"
                >
                  <X size="14" />
                </button>
              </div>
            </div>
          </div>

          <!-- Filter Status & Reset Action -->
          <div class="filter-footer-bar">
            <div class="results-counter-pill">
              <span class="pulse-dot"></span>
              <span>{{ lang === 'km' ? `បង្ហាញ ${activeFilteredList.length} ក្នុងចំណោម ${activeTotalCount} កម្មវិធី` : `Showing ${activeFilteredList.length} of ${activeTotalCount} events` }}</span>
            </div>

            <button 
              v-if="selectedYear !== 'all' || selectedLocation !== 'all' || searchQuery"
              type="button" 
              class="btn-reset-filter-action"
              @click="resetFilters"
            >
              <RotateCcw size="13" />
              <span>{{ lang === 'km' ? 'កំណត់ឡើងវិញ' : 'Reset Filters' }}</span>
            </button>
          </div>
        </div>

        <!-- 5. Events List Cards Grid -->
        <section class="workshops-list-section">
          <div v-if="activeFilteredList.length === 0" class="empty-results-box">
            <FolderSearch size="44" class="empty-icon" />
            <h3 class="empty-title">{{ lang === 'km' ? 'រកមិនឃើញកម្មវិធីទេ' : 'No events match your filter' }}</h3>
            <p class="empty-desc">{{ lang === 'km' ? 'សូមជ្រើសរើសឆ្នាំ ឬទីតាំងផ្សេងទៀត ឬសម្អាតពាក្យស្វែងរក។' : 'Please adjust your search terms or filters to see available events.' }}</p>
            <button type="button" class="btn-reset-filters" @click="resetFilters">
              {{ lang === 'km' ? 'កំណត់តម្រងឡើងវិញ' : 'Reset All Filters' }}
            </button>
          </div>

          <div v-else class="events-cards-grid">
            <article 
              v-for="ev in activeFilteredList" 
              :key="ev.id"
              class="event-card-item"
            >
              <!-- Top Cover Image -->
              <div class="event-image-wrapper" @click="openGalleryModal(ev, 0)">
                <img 
                  :src="getEventCover(ev)" 
                  :alt="ev.titleKm" 
                  class="event-cover-img"
                  loading="lazy"
                  @error="onImageError"
                />
                
                <!-- Floating Overlay Badges -->
                <div class="image-top-badges">
                  <span class="badge-pill date-pill">
                    <Calendar size="12" />
                    <span>{{ ev.date }}</span>
                  </span>
                  <span class="badge-pill photo-count-pill">
                    <Images size="12" />
                    <span>{{ getEventPhotos(ev).length }} {{ lang === 'km' ? 'សន្លឹក' : 'Photos' }}</span>
                  </span>
                </div>

                <div class="image-hover-curtain">
                  <div class="curtain-btn">
                    <Maximize2 size="16" />
                    <span>{{ lang === 'km' ? 'មើលរូបភាពទាំងអស់' : 'View Full Album' }}</span>
                  </div>
                </div>
              </div>

              <!-- Event Card Body -->
              <div class="event-card-body">
                <!-- Location & Year Row -->
                <div class="event-meta-row">
                  <span class="event-location-badge" :class="ev.category">
                    <MapPin size="12" />
                    <span>{{ lang === 'km' ? ev.locationKm : ev.locationEn }}</span>
                  </span>
                  <span class="event-year-tag">{{ ev.year }}</span>
                </div>

                <!-- Event Title -->
                <h3 class="event-title-main" @click="openGalleryModal(ev, 0)">
                  {{ lang === 'km' ? ev.titleKm : ev.titleEn }}
                </h3>

                <!-- Event Description -->
                <p class="event-desc-text">
                  {{ lang === 'km' ? ev.descKm : ev.descEn }}
                </p>

                <!-- Quick Preview Thumbnails Strip -->
                <div class="quick-thumbs-strip" v-if="getEventPhotos(ev).length > 1">
                  <div 
                    v-for="(photoUrl, pIdx) in getEventPhotos(ev).slice(1, 5)" 
                    :key="pIdx"
                    class="thumb-preview-box"
                    @click.stop="openGalleryModal(ev, pIdx + 1)"
                    :title="lang === 'km' ? `រូបភាពទី ${pIdx + 2}` : `Photo ${pIdx + 2}`"
                  >
                    <img :src="photoUrl" :alt="`Thumbnail ${pIdx + 2}`" loading="lazy" />
                    <div 
                      v-if="pIdx === 3 && getEventPhotos(ev).length > 5" 
                      class="more-photos-overlay"
                    >
                      +{{ getEventPhotos(ev).length - 5 }}
                    </div>
                  </div>
                </div>

                <!-- Bottom Action Row -->
                <div class="event-card-actions">
                  <button 
                    type="button" 
                    class="btn-view-album"
                    @click="openGalleryModal(ev, 0)"
                  >
                    <Images size="15" />
                    <span>{{ lang === 'km' ? `មើលកម្រងរូបភាព (${getEventPhotos(ev).length})` : `Open Album (${getEventPhotos(ev).length})` }}</span>
                  </button>

                  <button 
                    type="button" 
                    class="btn-inquire-ws"
                    @click="openInquiryModal({ title: lang === 'km' ? ev.titleKm : ev.titleEn, type: 'training' })"
                    :title="lang === 'km' ? 'សាកសួរព័ត៌មានបន្ថែម' : 'Inquire about this event'"
                  >
                    <MessageSquareText size="14" />
                    <span>{{ lang === 'km' ? 'សាកសួរ' : 'Inquire' }}</span>
                  </button>
                </div>
              </div>
            </article>
          </div>
        </section>

        <!-- 6. Call to Action Banner -->
        <section class="cta-section">
          <div class="action-banner-card">
            <div class="action-banner-content">
              <h4 class="action-banner-title">
                {{ lang === 'km' ? 'ចាប់អារម្មណ៍ចូលរួមវគ្គសិក្ខាសាលា និងការបណ្តុះបណ្តាលខាងមុខ?' : 'Interested in joining our upcoming workshop or seminar?' }}
              </h4>
              <p class="action-banner-subtitle">
                {{ lang === 'km'
                  ? 'ទំនាក់ទំនងមកកាន់មជ្ឈមណ្ឌល HDC ដើម្បីកក់កន្លែង និងទទួលបានព័ត៌មានលម្អិតអំពីកាលវិភាគវគ្គសិក្ខាសាលាថ្មីៗ។'
                  : 'Contact HDC Center today to reserve your seats and receive the full agenda of our upcoming training cohorts.'
                }}
              </p>
            </div>
            <div class="action-banner-btns">
              <button 
                type="button" 
                class="btn-apply-primary"
                @click="openInquiryModal({ title: lang === 'km' ? 'ចុះឈ្មោះវគ្គបណ្តុះបណ្តាលគូព្រេងព្រឹទ្ធ' : 'Register for KouPrenGPret Workshop', type: 'training' })"
              >
                <BookOpenCheck size="16" />
                <span>{{ lang === 'km' ? 'ចុះឈ្មោះចូលរៀន' : 'Enroll in Workshop' }}</span>
              </button>
              <router-link to="/kou-prengpret/activities" class="btn-view-models">
                <Award size="16" />
                <span>{{ lang === 'km' ? 'មើលសកម្មភាពគូគំរូ' : 'View Role Models' }}</span>
              </router-link>
            </div>
          </div>
        </section>

      </article>
    </main>

    <RightSidebar />

    <!-- 7. Interactive Lightbox / Fullscreen Gallery Modal (Matching StructureView & BaseModal) -->
    <BaseModal
      :is-open="!!activeModalEvent"
      :title="activeModalEvent ? (lang === 'km' ? activeModalEvent.titleKm : activeModalEvent.titleEn) : ''"
      :subtitle="activeModalEvent ? `${lang === 'km' ? activeModalEvent.locationKm : activeModalEvent.locationEn} • ${activeModalEvent.date}` : ''"
      :badge="activeModalPhotos.length > 0 ? `${currentPhotoIndex + 1} / ${activeModalPhotos.length}` : ''"
      max-width="2xl"
      :scrollable="false"
      :close-title="lang === 'km' ? 'បិទ' : 'Close'"
      @close="closeGalleryModal"
    >
      <div class="workshop-modal-content">
        <!-- Main Photo Stage with Vertical TikTok-Style Snapping Feed -->
        <div class="leader-photo-stage tiktok-stage">
          <!-- TikTok Scroll Feed (Vertical Snap Scroll) -->
          <div 
            ref="tiktokFeedRef"
            class="tiktok-scroll-feed"
            @scroll.passive="onFeedScroll"
          >
            <div 
              v-for="(photoUrl, pIdx) in activeModalPhotos" 
              :key="pIdx"
              :ref="el => setSlideRef(el, pIdx)"
              class="tiktok-photo-slide"
              :class="{ 'is-active': pIdx === currentPhotoIndex }"
            >
              <div class="tiktok-slide-inner">
                <img 
                  :src="photoUrl" 
                  :alt="`Photo ${pIdx + 1}`"
                  class="leader-large-photo tiktok-photo-img"
                  loading="lazy"
                  @error="onImageError"
                />
              </div>

              <!-- Floating Photo Badge (TikTok Style) -->
              <div class="tiktok-slide-badge">
                <span class="tiktok-index-pill">{{ pIdx + 1 }} / {{ activeModalPhotos.length }}</span>
              </div>
            </div>
          </div>

          <!-- TikTok Floating Vertical Controls (Right Side) -->
          <div v-if="activeModalPhotos.length > 1" class="tiktok-floating-controls">
            <button
              type="button"
              class="tiktok-chevron-btn"
              :disabled="currentPhotoIndex === 0"
              @click="scrollToIndex(currentPhotoIndex - 1)"
              :title="lang === 'km' ? 'រូបភាពមុន (អូសចុះក្រោម)' : 'Previous photo'"
              aria-label="Previous Photo"
            >
              <ChevronUp :size="20" />
            </button>

            <span class="tiktok-floating-count">
              {{ currentPhotoIndex + 1 }}<small>/{{ activeModalPhotos.length }}</small>
            </span>

            <button
              type="button"
              class="tiktok-chevron-btn"
              :disabled="currentPhotoIndex === activeModalPhotos.length - 1"
              @click="scrollToIndex(currentPhotoIndex + 1)"
              :title="lang === 'km' ? 'រូបភាពបន្ទាប់ (អូសឡើងលើ)' : 'Next photo'"
              aria-label="Next Photo"
            >
              <ChevronDown :size="20" />
            </button>
          </div>

          <!-- TikTok Hint (Animated Pill showing swipe hint) -->
          <Transition name="fade-hint">
            <div v-if="showSwipeHint" class="tiktok-swipe-hint">
              <span class="hint-arrows-anim">↕</span>
              <span>{{ lang === 'km' ? 'អូសឡើងលើ/ចុះក្រោម ដូច TikTok' : 'Scroll vertically like TikTok' }}</span>
            </div>
          </Transition>
        </div>

        <!-- Bottom Thumbnail Carousel Strip -->
        <div v-if="activeModalPhotos.length > 1" class="workshop-thumbs-strip">
          <div ref="thumbsStripRef" class="strip-thumbnails-scroll">
            <button 
              v-for="(photoUrl, pIdx) in activeModalPhotos" 
              :key="pIdx"
              :ref="el => setThumbRef(el, pIdx)"
              type="button"
              class="workshop-thumb-btn"
              :class="{ active: pIdx === currentPhotoIndex }"
              @click="scrollToIndex(pIdx)"
              :title="lang === 'km' ? `រូបភាពទី ${pIdx + 1}` : `Photo ${pIdx + 1}`"
            >
              <img :src="photoUrl" :alt="`Thumb ${pIdx + 1}`" loading="lazy" />
            </button>
          </div>
        </div>
      </div>

      <!-- Modal Footer Controls -->
      <template #footer>
        <div class="modal-footer-nav">
          <div class="nav-controls-left">
            <button 
              v-if="activeModalPhotos.length > 1"
              type="button"
              class="footer-nav-btn"
              :disabled="currentPhotoIndex === 0"
              @click="scrollToIndex(currentPhotoIndex - 1)"
            >
              <ChevronUp :size="16" />
              <span>{{ lang === 'km' ? 'ថយក្រោយ' : 'Previous' }}</span>
            </button>
            <button 
              v-if="activeModalPhotos.length > 1"
              type="button"
              class="footer-nav-btn"
              :disabled="currentPhotoIndex === activeModalPhotos.length - 1"
              @click="scrollToIndex(currentPhotoIndex + 1)"
            >
              <span>{{ lang === 'km' ? 'បន្ទាប់' : 'Next' }}</span>
              <ChevronDown :size="16" />
            </button>
          </div>

          <button 
            type="button" 
            class="footer-close-btn"
            @click="closeGalleryModal"
          >
            {{ lang === 'km' ? 'បិទ' : 'Close' }}
          </button>
        </div>
      </template>
    </BaseModal>
  </div>
</template>

<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue';
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import BaseModal from '../../components/common/BaseModal.vue';
import { workshopEvents } from '../../data/workshopsData.js';
import { seminarProgramEvents } from '../../data/seminarProgramData.js';
import { getWorkshopPhotos, getWorkshopCover } from '../../assets/images/Workshop/index.js';
import { getSeminarPhotos, getSeminarCover } from '../../assets/images/Seminar-Program-Kou Preng Pret/index.js';
import { 
  GraduationCap, BookOpenCheck, Award,
  MapPin, Search, X,
  FolderSearch, Calendar, Images, Maximize2, MessageSquareText,
  ChevronLeft, ChevronRight, ChevronUp, ChevronDown, RotateCcw
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

// Current Active Tab: 'workshops' or 'seminars'
const currentTab = ref('workshops');

function switchTab(tabName) {
  currentTab.value = tabName;
  resetFilters();
}

// Filters State
const selectedYear = ref('all');
const selectedLocation = ref('all');
const searchQuery = ref('');

// Lightbox Modal State
const activeModalEvent = ref(null);
const currentPhotoIndex = ref(0);

// Active Events Source
const activeEventList = computed(() => {
  return currentTab.value === 'workshops' ? workshopEvents : seminarProgramEvents;
});

const activeTotalCount = computed(() => {
  return activeEventList.value.length;
});

// Helper functions for photos based on event type / tab
function getEventPhotos(ev) {
  if (currentTab.value === 'workshops') {
    return getWorkshopPhotos(ev.folder);
  }
  return getSeminarPhotos(ev.folder);
}

function getEventCover(ev) {
  if (currentTab.value === 'workshops') {
    return getWorkshopCover(ev.folder);
  }
  return getSeminarCover(ev.folder);
}

// Available Years dynamically computed for current tab
const availableYears = computed(() => {
  const yrs = [...new Set(activeEventList.value.map(e => e.year))];
  return yrs.sort((a, b) => b - a);
});

// Filtered Events
const activeFilteredList = computed(() => {
  return activeEventList.value.filter(ev => {
    // Year filter
    if (selectedYear.value !== 'all' && ev.year !== Number(selectedYear.value)) {
      return false;
    }
    // Location category filter
    if (selectedLocation.value === 'koh-slaket' && ev.category !== 'koh-slaket') {
      return false;
    }
    if (selectedLocation.value === 'provinces' && ev.category !== 'provinces') {
      return false;
    }
    // Search query filter
    if (searchQuery.value.trim()) {
      const q = searchQuery.value.trim().toLowerCase();
      const matchKm = (ev.titleKm || '').toLowerCase().includes(q) || (ev.locationKm || '').toLowerCase().includes(q) || (ev.descKm || '').toLowerCase().includes(q);
      const matchEn = (ev.titleEn || '').toLowerCase().includes(q) || (ev.locationEn || '').toLowerCase().includes(q) || (ev.descEn || '').toLowerCase().includes(q);
      const matchDate = (ev.date || '').toLowerCase().includes(q);
      if (!matchKm && !matchEn && !matchDate) {
        return false;
      }
    }
    return true;
  });
});

function resetFilters() {
  selectedYear.value = 'all';
  selectedLocation.value = 'all';
  searchQuery.value = '';
}

// Modal Photos & TikTok-Style Vertical Scroll State
const activeModalPhotos = computed(() => {
  if (!activeModalEvent.value) return [];
  return getEventPhotos(activeModalEvent.value);
});

const tiktokFeedRef = ref(null);
const thumbsStripRef = ref(null);
const slideRefs = ref([]);
const thumbRefs = ref([]);
const showSwipeHint = ref(true);

function setSlideRef(el, idx) {
  if (el) {
    slideRefs.value[idx] = el;
  }
}

function setThumbRef(el, idx) {
  if (el) {
    thumbRefs.value[idx] = el;
  }
}

let isProgrammaticScroll = false;
let scrollDebounceTimer = null;

function onFeedScroll() {
  if (isProgrammaticScroll || !tiktokFeedRef.value) return;
  if (showSwipeHint.value) {
    showSwipeHint.value = false;
  }

  const container = tiktokFeedRef.value;
  const slideHeight = container.clientHeight;
  if (!slideHeight) return;

  const newIndex = Math.round(container.scrollTop / slideHeight);
  if (newIndex >= 0 && newIndex < activeModalPhotos.value.length && newIndex !== currentPhotoIndex.value) {
    currentPhotoIndex.value = newIndex;
    scrollActiveThumbIntoView(newIndex);
  }
}

function scrollToIndex(idx, smooth = true) {
  if (idx < 0 || idx >= activeModalPhotos.value.length) return;
  currentPhotoIndex.value = idx;
  showSwipeHint.value = false;

  if (tiktokFeedRef.value) {
    isProgrammaticScroll = true;
    const slideHeight = tiktokFeedRef.value.clientHeight;
    tiktokFeedRef.value.scrollTo({
      top: idx * slideHeight,
      behavior: smooth ? 'smooth' : 'auto'
    });
    clearTimeout(scrollDebounceTimer);
    scrollDebounceTimer = setTimeout(() => {
      isProgrammaticScroll = false;
    }, 450);
  }
  scrollActiveThumbIntoView(idx);
}

function scrollActiveThumbIntoView(idx) {
  nextTick(() => {
    const thumbEl = thumbRefs.value[idx];
    if (thumbEl && typeof thumbEl.scrollIntoView === 'function') {
      thumbEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  });
}

function openGalleryModal(eventItem, initialIndex = 0) {
  activeModalEvent.value = eventItem;
  currentPhotoIndex.value = initialIndex;
  showSwipeHint.value = true;
  document.body.style.overflow = 'hidden';

  setTimeout(() => {
    showSwipeHint.value = false;
  }, 4000);

  nextTick(() => {
    scrollToIndex(initialIndex, false);
  });
}

function closeGalleryModal() {
  activeModalEvent.value = null;
  currentPhotoIndex.value = 0;
  slideRefs.value = [];
  thumbRefs.value = [];
  document.body.style.overflow = '';
}

function prevPhoto() {
  scrollToIndex(currentPhotoIndex.value - 1);
}

function nextPhoto() {
  scrollToIndex(currentPhotoIndex.value + 1);
}

function handleKeydown(e) {
  if (!activeModalEvent.value) return;
  if (e.key === 'Escape') {
    closeGalleryModal();
  } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
    e.preventDefault();
    prevPhoto();
  } else if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === ' ') {
    e.preventDefault();
    nextPhoto();
  }
}

function onImageError(e) {
  e.target.style.display = 'none';
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown);
  document.body.style.overflow = '';
});
</script>

<style scoped>
.workshops-main-card {
  padding: 32px 36px 40px;
  background: #ffffff;
  border-radius: var(--radius-md);
  border: 1px solid #e2e8f0;
  box-shadow: 0 4px 20px rgba(0, 45, 92, 0.04);
}

/* Page Header */
.page-header-section {
  margin-bottom: 24px;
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
  font-size: 1.55rem;
  font-weight: 700;
  color: var(--primary-blue);
  line-height: 1.38;
  margin: 0 0 8px 0;
}

.page-sub-title {
  font-size: 0.94rem;
  color: #64748b;
  margin: 0 0 16px 0;
  line-height: 1.6;
}

.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.2) 80%, transparent 100%);
  width: 100%;
}

/* Two-Part Switcher (២ ផ្នែកផ្សេងគ្នា - Sleek Segmented Control) */
.two-part-switcher {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px;
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  margin: 16px 0 20px;
  max-width: 100%;
}

.part-switch-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 14px;
  font-size: 0.84rem;
  font-weight: 600;
  color: #475569;
  background: transparent;
  border: none;
  border-radius: 7px;
  cursor: pointer;
  transition: all 0.18s ease;
  white-space: nowrap;
}

.part-switch-btn:hover {
  color: var(--primary-blue);
  background: rgba(255, 255, 255, 0.7);
}

.part-switch-btn.active {
  background: var(--primary-blue);
  color: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 45, 92, 0.22);
}

.part-main-title {
  font-family: var(--font-khmer-title);
  font-size: 0.86rem;
  font-weight: 700;
  line-height: 1.3;
}

.part-count-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 1px 7px;
  font-size: 0.72rem;
  font-weight: 700;
  border-radius: 10px;
  background: #e2e8f0;
  color: #334155;
  transition: all 0.18s ease;
}

.part-switch-btn.active .part-count-badge {
  background: #fef3c7;
  color: #92400e;
}

.part-switch-btn.active .part-sub-count {
  color: #93c5fd;
}

/* Filters & Search Dropdowns Wrapper */
.filters-search-wrapper {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 18px 20px;
  margin: 0 0 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.filters-dropdowns-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1.4fr;
  gap: 14px;
}

.dropdown-filter-item {
  display: flex;
  flex-direction: column;
}

.dropdown-label {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 0.8rem;
  font-weight: 700;
  color: #475569;
  margin-bottom: 6px;
}

.label-icon {
  color: #004ea8;
}

.custom-select-box {
  position: relative;
  display: flex;
  align-items: center;
}

.styled-dropdown-select {
  width: 100%;
  height: 42px;
  padding: 0 34px 0 12px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 0.86rem;
  color: #1e293b;
  font-weight: 500;
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.styled-dropdown-select:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
}

.select-chevron-icon {
  position: absolute;
  right: 12px;
  color: #64748b;
  pointer-events: none;
}

.custom-search-box {
  position: relative;
  display: flex;
  align-items: center;
}

.styled-search-input {
  width: 100%;
  height: 42px;
  padding: 0 34px 0 12px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 0.86rem;
  color: #1e293b;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.styled-search-input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
}

.search-clear-btn {
  position: absolute;
  right: 10px;
  background: transparent;
  border: none;
  color: #94a3b8;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
}

.search-clear-btn:hover {
  color: #475569;
}

/* Filter Status Footer */
.filter-footer-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 10px;
  border-top: 1px solid #e2e8f0;
  gap: 12px;
  flex-wrap: wrap;
}

.results-counter-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 0.8rem;
  color: #475569;
  font-weight: 600;
}

.pulse-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.2);
}

.btn-reset-filter-action {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: #ffffff;
  color: #475569;
  border: 1px solid #cbd5e1;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-reset-filter-action:hover {
  background: #f1f5f9;
  color: #0f172a;
}

/* Empty State */
.empty-results-box {
  text-align: center;
  padding: 60px 20px;
  background: #f8fafc;
  border: 1px dashed #cbd5e1;
  border-radius: 14px;
  margin: 20px 0;
}

.empty-icon {
  color: #94a3b8;
  margin-bottom: 12px;
}

.empty-title {
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  color: #1e293b;
  margin: 0 0 6px 0;
}

.empty-desc {
  font-size: 0.88rem;
  color: #64748b;
  margin: 0 0 16px 0;
}

.btn-reset-filters {
  padding: 8px 18px;
  background: #002d5c;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-reset-filters:hover {
  background: #004080;
}

/* Events Cards Grid */
.events-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 22px;
  margin-bottom: 34px;
}

.event-card-item {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);
  display: flex;
  flex-direction: column;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.event-card-item:hover {
  transform: translateY(-4px);
  border-color: #93c5fd;
  box-shadow: 0 12px 28px rgba(0, 45, 92, 0.1);
}

/* Cover Image Wrapper */
.event-image-wrapper {
  position: relative;
  width: 100%;
  height: 220px;
  background: #f1f5f9;
  cursor: pointer;
  overflow: hidden;
}

.event-cover-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.event-card-item:hover .event-cover-img {
  transform: scale(1.04);
}

.image-top-badges {
  position: absolute;
  top: 10px;
  left: 10px;
  right: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  pointer-events: none;
}

.badge-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 20px;
  backdrop-filter: blur(8px);
}

.date-pill {
  background: rgba(0, 45, 92, 0.82);
  color: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.photo-count-pill {
  background: rgba(255, 255, 255, 0.92);
  color: #0f172a;
  border: 1px solid rgba(255, 255, 255, 0.5);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.image-hover-curtain {
  position: absolute;
  inset: 0;
  background: rgba(0, 45, 92, 0.35);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.25s ease;
}

.event-image-wrapper:hover .image-hover-curtain {
  opacity: 1;
}

.curtain-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #ffffff;
  color: #002d5c;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 700;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.2);
  transform: translateY(6px);
  transition: transform 0.2s ease;
}

.event-image-wrapper:hover .curtain-btn {
  transform: translateY(0);
}

/* Event Card Body */
.event-card-body {
  padding: 20px 22px 22px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.event-meta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
  gap: 8px;
}

.event-location-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.74rem;
  font-weight: 600;
  color: #0369a1;
  background: #f0f9ff;
  border: 1px solid #bae6fd;
  padding: 2px 8px;
  border-radius: 6px;
}

.event-location-badge.provinces {
  color: #b45309;
  background: #fffbeb;
  border-color: #fde68a;
}

.event-year-tag {
  font-size: 0.74rem;
  font-weight: 700;
  color: #64748b;
  background: #f1f5f9;
  padding: 2px 8px;
  border-radius: 6px;
}

.event-title-main {
  font-family: var(--font-khmer-title);
  font-size: 1.08rem;
  font-weight: 700;
  color: #002d5c;
  line-height: 1.45;
  margin: 0 0 10px 0;
  cursor: pointer;
  transition: color 0.2s ease;
}

.event-title-main:hover {
  color: #0284c7;
}

.event-desc-text {
  font-size: 0.86rem;
  line-height: 1.65;
  color: #475569;
  margin: 0 0 16px 0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-align: left;
  text-align-last: left;
}

/* Quick Thumbnails Strip */
.quick-thumbs-strip {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  margin-bottom: 18px;
}

.thumb-preview-box {
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: 6px;
  overflow: hidden;
  background: #e2e8f0;
  cursor: pointer;
}

.thumb-preview-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.2s;
}

.thumb-preview-box:hover img {
  transform: scale(1.08);
}

.more-photos-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 45, 92, 0.75);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.76rem;
  font-weight: 700;
}

/* Event Card Actions */
.event-card-actions {
  margin-top: auto;
  display: flex;
  align-items: center;
  gap: 10px;
  padding-top: 14px;
  border-top: 1px solid #f1f5f9;
}

.btn-view-album {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 8px 14px;
  background: #f0f7ff;
  color: #004ea8;
  border: 1px solid #bfdbfe;
  border-radius: 8px;
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-view-album:hover {
  background: #002d5c;
  color: #ffffff;
  border-color: #002d5c;
  box-shadow: 0 2px 8px rgba(0, 45, 92, 0.15);
}

.btn-inquire-ws {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 8px 12px;
  background: #ffffff;
  color: #475569;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-inquire-ws:hover {
  background: #f8fafc;
  color: #0f172a;
  border-color: #94a3b8;
}

/* Call to Action Banner */
.cta-section {
  margin-top: 36px;
}

.action-banner-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 24px 28px;
  background: linear-gradient(135deg, #002d5c 0%, #004080 100%);
  border-radius: 14px;
  color: #ffffff;
  box-shadow: 0 8px 24px rgba(0, 45, 92, 0.15);
}

.action-banner-title {
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  font-weight: 700;
  margin: 0 0 6px 0;
  color: #ffffff;
}

.action-banner-subtitle {
  font-size: 0.86rem;
  line-height: 1.6;
  color: #cbd5e1;
  margin: 0;
}

.action-banner-btns {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.btn-apply-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: linear-gradient(135deg, #d4af37 0%, #b89114 100%);
  color: #002d5c;
  border: none;
  border-radius: 24px;
  font-size: 0.88rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3);
  transition: transform 0.2s, box-shadow 0.2s;
}

.btn-apply-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(212, 175, 55, 0.4);
}

.btn-view-models {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 24px;
  font-size: 0.86rem;
  font-weight: 600;
  text-decoration: none;
  backdrop-filter: blur(4px);
  transition: all 0.2s;
}

.btn-view-models:hover {
  background: rgba(255, 255, 255, 0.22);
}

/* Modal Content Styling (TikTok-Style Vertical Snap Reel) */
.workshop-modal-content {
  display: flex;
  flex-direction: column;
  gap: 10px;
  height: 100%;
  overflow: hidden;
}

/* Stage & Photo (TikTok-Style Vertical Reel Stage) */
.leader-photo-stage.tiktok-stage {
  position: relative;
  display: flex;
  flex-direction: column;
  background: #125535;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 12px 36px rgba(18, 85, 53, 0.3), inset 0 1px 2px rgba(255, 255, 255, 0.15);
  flex: 1 1 auto;
  min-height: 0;
  height: calc(84vh - 140px);
}

/* TikTok Scroll Feed Container (Vertical Snap Scroll) */
.tiktok-scroll-feed {
  width: 100%;
  height: 100%;
  overflow-y: scroll;
  overflow-x: hidden;
  scroll-snap-type: y mandatory;
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
  display: flex;
  flex-direction: column;
  scrollbar-width: none;
  background: #125535;
}

.tiktok-scroll-feed::-webkit-scrollbar {
  display: none;
}

/* Individual Fullscreen Snap Slide */
.tiktok-photo-slide {
  width: 100%;
  height: 100%;
  min-height: 100%;
  max-height: 100%;
  flex: 0 0 100%;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  background: linear-gradient(180deg, #196f46 0%, #125535 35%, #125535 65%, #196f46 100%);
}

.tiktok-slide-inner {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
}

.tiktok-photo-img {
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  display: block;
  border-radius: 8px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.45);
  user-select: none;
  -webkit-user-drag: none;
}

/* Slide Badge (TikTok Style) */
.tiktok-slide-badge {
  position: absolute;
  top: 14px;
  left: 14px;
  z-index: 4;
  pointer-events: none;
}

.tiktok-index-pill {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  background: rgba(15, 23, 42, 0.75);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #f7d57f;
  font-size: 0.78rem;
  font-weight: 700;
  border-radius: 20px;
  letter-spacing: 0.5px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

/* TikTok Floating Controls (Right Side) */
.tiktok-floating-controls {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  z-index: 10;
  background: rgba(15, 23, 42, 0.65);
  backdrop-filter: blur(14px) saturate(180%);
  -webkit-backdrop-filter: blur(14px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 8px 6px;
  border-radius: 30px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
}

.tiktok-chevron-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.tiktok-chevron-btn:hover:not(:disabled) {
  background: var(--accent-gold);
  color: var(--primary-dark);
  border-color: var(--accent-gold);
  transform: scale(1.1);
  box-shadow: 0 4px 14px rgba(212, 175, 55, 0.45);
}

.tiktok-chevron-btn:disabled {
  opacity: 0.25;
  cursor: not-allowed;
}

.tiktok-floating-count {
  font-size: 0.78rem;
  font-weight: 700;
  color: #ffffff;
  padding: 2px 4px;
  text-align: center;
}

.tiktok-floating-count small {
  font-size: 0.68rem;
  color: #cbd5e1;
  font-weight: 400;
}

/* TikTok Swipe Hint */
.tiktok-swipe-hint {
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 16px;
  background: rgba(15, 23, 42, 0.82);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(212, 175, 55, 0.45);
  color: #f7d57f;
  font-size: 0.8rem;
  font-weight: 600;
  border-radius: 20px;
  z-index: 12;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
  pointer-events: none;
  animation: bounceVertical 2s infinite ease-in-out;
}

.hint-arrows-anim {
  font-size: 1rem;
  font-weight: 900;
  color: #ffffff;
}

@keyframes bounceVertical {
  0%, 100% {
    transform: translateX(-50%) translateY(0);
  }
  50% {
    transform: translateX(-50%) translateY(-6px);
  }
}

.fade-hint-enter-active,
.fade-hint-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-hint-enter-from,
.fade-hint-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(10px);
}

/* Thumbnails Strip */
.workshop-thumbs-strip {
  padding: 6px 4px 2px;
  border-top: 1px solid rgba(226, 232, 240, 0.8);
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-radius: 8px;
}

.strip-thumbnails-scroll {
  display: flex;
  align-items: center;
  gap: 8px;
  overflow-x: auto;
  padding: 4px 2px;
  scrollbar-width: thin;
}

.workshop-thumb-btn {
  width: 58px;
  height: 44px;
  border-radius: 6px;
  overflow: hidden;
  border: 2px solid #e2e8f0;
  cursor: pointer;
  flex-shrink: 0;
  opacity: 0.65;
  transition: all 0.2s;
  padding: 0;
  background: none;
}

.workshop-thumb-btn:hover {
  opacity: 0.95;
  border-color: #94a3b8;
}

.workshop-thumb-btn.active {
  border-color: var(--accent-gold);
  opacity: 1;
  transform: scale(1.06);
  box-shadow: 0 2px 8px rgba(212, 175, 55, 0.35);
}

.workshop-thumb-btn img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* Footer Navigation (Exact match to Structure LeaderPhotoModal) */
.modal-footer-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  gap: 12px;
}

.nav-controls-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.footer-nav-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 8px;
  border: 1px solid rgba(203, 213, 225, 0.7);
  background: rgba(255, 255, 255, 0.75);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: var(--primary-blue);
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.footer-nav-btn:hover:not(:disabled) {
  background: rgba(241, 245, 249, 0.9);
  border-color: var(--primary-blue);
  transform: translateY(-1px);
}

.footer-nav-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.footer-close-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 22px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: linear-gradient(135deg, rgba(220, 38, 38, 0.94) 0%, rgba(185, 28, 28, 0.98) 100%);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: #ffffff;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
  box-shadow: 0 4px 16px rgba(220, 38, 38, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.4);
}

.footer-close-btn:hover {
  background: linear-gradient(135deg, #b91c1c 0%, #991b1b 100%);
  color: #ffffff;
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(220, 38, 38, 0.45);
}

/* Transition for Photo Change */
.photo-fade-enter-active,
.photo-fade-leave-active {
  transition: opacity 0.2s ease;
}

.photo-fade-enter-from,
.photo-fade-leave-to {
  opacity: 0;
}

/* Responsive Styles */
@media (max-width: 1024px) {
  .events-cards-grid {
    grid-template-columns: 1fr;
  }

  .filters-dropdowns-grid {
    grid-template-columns: 1fr 1fr;
  }

  .search-filter-item {
    grid-column: span 2;
  }
}

@media (max-width: 768px) {
  .workshops-main-card {
    padding: 20px 16px 28px;
  }

  .two-part-switcher {
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: 4px;
  }

  .part-switch-btn {
    width: 100%;
    justify-content: space-between;
    padding: 8px 12px;
    font-size: 0.8rem;
    white-space: normal;
  }

  .leader-photo-stage.tiktok-stage {
    border-radius: 10px;
    height: 100%;
    flex: 1 1 auto;
    min-height: 280px;
  }

  .tiktok-slide-inner {
    padding: 6px;
  }

  .tiktok-floating-controls {
    right: 8px;
    padding: 6px 4px;
    gap: 6px;
  }

  .tiktok-chevron-btn {
    width: 32px;
    height: 32px;
  }

  .tiktok-floating-count {
    font-size: 0.72rem;
  }

  .tiktok-swipe-hint {
    bottom: 12px;
    font-size: 0.72rem;
    padding: 5px 12px;
  }

  .workshop-thumb-btn {
    width: 48px;
    height: 36px;
  }
}
</style>

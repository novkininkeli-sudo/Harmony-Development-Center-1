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

        <!-- 3. Photo Gallery (Full-Width Stack matching sibling Facilities) -->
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
                @click="openVenueModal(idx)"
                :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពធំ' : 'Click to view full image'"
                role="button"
                tabindex="0"
                @keydown.enter="openVenueModal(idx)"
                @keydown.space.prevent="openVenueModal(idx)"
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

        <!-- 4. LERTEK Official Menu Showcase -->
        <section v-if="allMenuItems.length" class="lertek-menu-section" id="lertek-menu">
          <div class="menu-section-header">
            <div class="menu-header-titles">
              <div class="menu-section-badge">
                <BookOpen :size="14" />
                <span>{{ lang === 'km' ? 'បញ្ជីមុខម្ហូប និងភេសជ្ជៈ' : 'FOOD & BEVERAGE MENU' }}</span>
              </div>
              <h2 class="menu-section-title">
                {{ lang === 'km' ? 'បញ្ជីមុខម្ហូប ភោជនីយដ្ឋាន លឺទឹក (LERTEK Menu)' : 'LERTEK Restaurant Official Menu' }}
              </h2>
              <p class="menu-section-sub">
                {{ lang === 'km'
                  ? 'សូមចុចលើទំព័រមុខម្ហូប ឬរូបភាពណាមួយ ដើម្បីពង្រីកមើលព័ត៌មានលម្អិត តម្លៃ និងជម្រើសអាហារ-ភេសជ្ជៈឱ្យបានច្បាស់'
                  : 'Click any menu page or featured dish poster to view full-resolution details, prices, and seasonal drinks' }}
              </p>
            </div>

            <div class="menu-page-counter">
              <span class="counter-curr">{{ allMenuItems.length }}</span>
              <span class="counter-label">{{ lang === 'km' ? 'សន្លឹកសរុប' : 'Total Pages' }}</span>
            </div>
          </div>

          <!-- Category Filter Tabs -->
          <div class="menu-filter-tabs" role="tablist" :aria-label="lang === 'km' ? 'ប្រភេទម៉ឺនុយ' : 'Menu categories'">
            <button
              v-for="tab in menuTabs"
              :key="tab.id"
              type="button"
              role="tab"
              :aria-selected="activeMenuTab === tab.id"
              class="menu-filter-pill"
              :class="{ 'is-active': activeMenuTab === tab.id }"
              @click="activeMenuTab = tab.id"
            >
              <span>{{ tab.label }}</span>
              <span class="pill-count">{{ tab.count }}</span>
            </button>
          </div>

          <!-- 4A. Official Main Menu Spreads (Full-Width for Crisp Price Reading) -->
          <div v-if="(activeMenuTab === 'all' || activeMenuTab === 'main') && mainMenuPages.length" class="menu-group-block">
            <div class="menu-group-heading">
              <Utensils :size="16" class="group-ico" />
              <h3>{{ lang === 'km' ? 'បញ្ជីមុខម្ហូបផ្លូវការ និងតម្លៃ' : 'Official Main Menu & Pricing' }}</h3>
              <span class="group-badge">{{ mainMenuPages.length }} {{ lang === 'km' ? 'ទំព័រ' : 'Pages' }}</span>
            </div>
            <div class="menu-spread-stack">
              <div
                v-for="(item, idx) in mainMenuPages"
                :key="item.key"
                class="menu-spread-card"
                @click="openMenuModal(item.globalIndex)"
                role="button"
                tabindex="0"
                @keydown.enter="openMenuModal(item.globalIndex)"
                @keydown.space.prevent="openMenuModal(item.globalIndex)"
                :title="lang === 'km' ? 'ចុចដើម្បីពង្រីកមើលម៉ឺនុយច្បាស់' : 'Click to enlarge menu page'"
              >
                <img
                  :src="item.src"
                  :alt="lang === 'km' ? `បញ្ជីមុខម្ហូប LERTEK - ទំព័រទី ${idx + 1}` : `LERTEK Main Menu - Page ${idx + 1}`"
                  class="menu-spread-img"
                  loading="lazy"
                />
                <div class="menu-card-caption">
                  <span>{{ idx === 0
                    ? (lang === 'km' ? 'បញ្ជីមុខម្ហូប និងតម្លៃពេញលេញ' : 'Full Food & Noodle Menu')
                    : (lang === 'km' ? 'ក្របម៉ឺនុយ និងព័ត៌មានទំនាក់ទំនង LERTEK' : 'Menu Cover & Contact Information') }}</span>
                  <span class="caption-zoom">
                    <ZoomIn :size="14" />
                    {{ lang === 'km' ? 'ពង្រីក' : 'Zoom' }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- 4B. Seasonal Special Drinks (2-Column Grid) -->
          <div v-if="(activeMenuTab === 'all' || activeMenuTab === 'drinks') && drinkMenuPages.length" class="menu-group-block">
            <div class="menu-group-heading">
              <Sparkles :size="16" class="group-ico" />
              <h3>{{ lang === 'km' ? 'ភេសជ្ជៈពិសេសប្រចាំរដូវកាល' : 'Seasonal Special Drinks' }}</h3>
              <span class="group-badge">{{ drinkMenuPages.length }} {{ lang === 'km' ? 'មុខ' : 'Items' }}</span>
            </div>
            <div class="menu-drinks-grid">
              <div
                v-for="(item, idx) in drinkMenuPages"
                :key="item.key"
                class="menu-poster-card"
                @click="openMenuModal(item.globalIndex)"
                role="button"
                tabindex="0"
                @keydown.enter="openMenuModal(item.globalIndex)"
                @keydown.space.prevent="openMenuModal(item.globalIndex)"
                :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពធំ' : 'Click to view full image'"
              >
                <img
                  :src="item.src"
                  :alt="lang === 'km' ? `ភេសជ្ជៈពិសេស LERTEK ទី ${idx + 1}` : `LERTEK Seasonal Drink ${idx + 1}`"
                  class="menu-poster-img"
                  loading="lazy"
                />
                <div class="poster-zoom-badge">
                  <ZoomIn :size="14" />
                </div>
              </div>
            </div>
          </div>

          <!-- 4C. Signature Dish Posters (3-Column Grid) -->
          <div v-if="(activeMenuTab === 'all' || activeMenuTab === 'dishes') && dishPosterPages.length" class="menu-group-block">
            <div class="menu-group-heading">
              <Flame :size="16" class="group-ico" />
              <h3>{{ lang === 'km' ? 'មុខម្ហូបពិសេសប្រចាំហាង' : 'Signature Dish Highlights' }}</h3>
              <span class="group-badge">{{ dishPosterPages.length }} {{ lang === 'km' ? 'មុខម្ហូប' : 'Dishes' }}</span>
            </div>
            <div class="menu-posters-grid">
              <div
                v-for="(item, idx) in dishPosterPages"
                :key="item.key"
                class="menu-poster-card"
                @click="openMenuModal(item.globalIndex)"
                role="button"
                tabindex="0"
                @keydown.enter="openMenuModal(item.globalIndex)"
                @keydown.space.prevent="openMenuModal(item.globalIndex)"
                :title="lang === 'km' ? `មុខម្ហូបទី ${idx + 1} (ចុចដើម្បីពង្រីក)` : `Signature Dish #${idx + 1} (Click to enlarge)`"
              >
                <img
                  :src="item.src"
                  :alt="lang === 'km' ? `មុខម្ហូបពិសេស LERTEK ទី ${idx + 1}` : `LERTEK Signature Dish ${idx + 1}`"
                  class="menu-poster-img"
                  loading="lazy"
                />
                <span class="poster-num-tag">#{{ idx + 1 }}</span>
                <div class="poster-zoom-badge">
                  <ZoomIn :size="14" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 5. Reservation CTA Box -->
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
      :photos="activeModalPhotos"
      :current-index="currentIdx"
      :title="activeModalTitle"
      :subtitle="activeModalSubtitle"
      @close="isModalOpen = false"
      @change="currentIdx = $event"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { Utensils, Send, ZoomIn, BookOpen, Sparkles, Flame } from 'lucide-vue-next';
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import GalleryPhotoModal from '../../components/common/GalleryPhotoModal.vue';

const { t, lang, openInquiryModal } = useLanguage();

// 1. Venue Gallery Slides
const lertekSlideGlob = import.meta.glob('../../assets/images/restaurant-cafe/lertek/slide-*.webp', {
  eager: true,
  import: 'default'
});

const galleryImages = Object.keys(lertekSlideGlob)
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
  .map((key) => lertekSlideGlob[key]);

// 2. Official LERTEK Menu Assets (Compressed WebP)
const lertekMenuAssetsGlob = import.meta.glob('../../assets/images/lertek/*.webp', {
  eager: true,
  import: 'default'
});

const pickSorted = (prefix) =>
  Object.keys(lertekMenuAssetsGlob)
    .filter((k) => k.split('/').pop().startsWith(prefix))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map((key) => ({ key, src: lertekMenuAssetsGlob[key] }));

const rawMainPages = pickSorted('menu-');
const rawDrinkPages = pickSorted('drink-');
const rawDishPages = pickSorted('poster-');

const allMenuItems = [
  ...rawMainPages,
  ...rawDrinkPages,
  ...rawDishPages
].map((item, idx) => ({ ...item, globalIndex: idx }));

const mainMenuPages = allMenuItems.slice(0, rawMainPages.length);
const drinkMenuPages = allMenuItems.slice(rawMainPages.length, rawMainPages.length + rawDrinkPages.length);
const dishPosterPages = allMenuItems.slice(rawMainPages.length + rawDrinkPages.length);

const activeMenuTab = ref('all');

const menuTabs = computed(() => [
  { id: 'all', label: lang.value === 'km' ? 'ទាំងអស់' : 'All Menu', count: allMenuItems.length },
  { id: 'main', label: lang.value === 'km' ? 'បញ្ជីមុខម្ហូបផ្លូវការ' : 'Main Menu', count: mainMenuPages.length },
  { id: 'drinks', label: lang.value === 'km' ? 'ភេសជ្ជៈពិសេស' : 'Special Drinks', count: drinkMenuPages.length },
  { id: 'dishes', label: lang.value === 'km' ? 'មុខម្ហូបប្រចាំហាង' : 'Signature Dishes', count: dishPosterPages.length }
]);

// Lightbox Modal State (handles both Venue Gallery and Menu)
const isModalOpen = ref(false);
const modalMode = ref('venue');
const currentIdx = ref(0);

const activeModalPhotos = computed(() =>
  modalMode.value === 'menu' ? allMenuItems : galleryImages
);

const activeModalTitle = computed(() => {
  if (modalMode.value === 'menu') {
    return lang.value === 'km'
      ? 'បញ្ជីមុខម្ហូប ភោជនីយដ្ឋាន លឺទឹក (LERTEK Menu)'
      : 'LERTEK Restaurant Menu';
  }
  return lang.value === 'km'
    ? 'ភោជនីយដ្ឋាន លឺទឹក (LERTEK Restaurant)'
    : 'LERTEK Restaurant';
});

const activeModalSubtitle = computed(() => {
  if (modalMode.value === 'menu') {
    return lang.value === 'km'
      ? 'រំកិលចុះក្រោម ឬចុចព្រួញ ដើម្បីមើលមុខម្ហូប និងភេសជ្ជៈទាំងអស់'
      : 'Scroll or use arrows to browse all LERTEK menu pages & dishes';
  }
  return lang.value === 'km'
    ? 'កោះស្លាកែត ស្ទូឌីយោ — មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា'
    : 'Koh Slaket Studios — Harmony Development Center';
});

const openVenueModal = (idx) => {
  modalMode.value = 'venue';
  currentIdx.value = idx;
  isModalOpen.value = true;
};

const openMenuModal = (idx) => {
  modalMode.value = 'menu';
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

/* 4. LERTEK Official Menu Showcase */
.lertek-menu-section {
  margin-top: 38px;
  padding-top: 32px;
  border-top: 2px solid #f1f5f9;
}

.menu-section-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
}

.menu-header-titles {
  flex: 1;
  min-width: 0;
}

.menu-section-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(212, 175, 55, 0.14);
  color: #8c6812;
  border: 1px solid rgba(212, 175, 55, 0.35);
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.4px;
  margin-bottom: 8px;
}

.menu-section-title {
  font-family: var(--font-khmer-title);
  font-size: 1.32rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
  line-height: 1.4;
}

.menu-section-sub {
  font-size: 0.88rem;
  color: #64748b;
  margin: 0;
  line-height: 1.6;
}

.menu-page-counter {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 78px;
  padding: 10px 14px;
  border-radius: 12px;
  background: linear-gradient(135deg, #002d5c 0%, #0b4a8b 100%);
  color: #ffffff;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(0, 45, 92, 0.15);
}

.counter-curr {
  font-size: 1.3rem;
  font-weight: 800;
  line-height: 1.1;
  color: #facc15;
}

.counter-label {
  font-size: 0.7rem;
  font-weight: 600;
  color: #e2e8f0;
  margin-top: 2px;
}

.menu-filter-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
}

.menu-filter-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #334155;
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.menu-filter-pill:hover {
  border-color: var(--primary-blue);
  color: var(--primary-blue);
  background: #f8fafc;
}

.menu-filter-pill.is-active {
  background: var(--primary-blue);
  border-color: var(--primary-blue);
  color: #ffffff;
  box-shadow: 0 4px 12px rgba(0, 45, 92, 0.2);
}

.pill-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 20px;
  padding: 0 6px;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 700;
  background: #f1f5f9;
  color: #475569;
}

.menu-filter-pill.is-active .pill-count {
  background: rgba(250, 204, 21, 0.22);
  color: #facc15;
}

.menu-group-block {
  margin-bottom: 30px;
}

.menu-group-block:last-child {
  margin-bottom: 6px;
}

.menu-group-heading {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
  padding-bottom: 8px;
  border-bottom: 1px solid #e2e8f0;
}

.group-ico {
  color: #c59b27;
  flex-shrink: 0;
}

.menu-group-heading h3 {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
}

.group-badge {
  margin-left: auto;
  font-size: 0.75rem;
  font-weight: 700;
  color: #475569;
  background: #f1f5f9;
  padding: 3px 10px;
  border-radius: 999px;
}

/* 4A. Official Wide Menu Spreads */
.menu-spread-stack {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.menu-spread-card {
  position: relative;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  background: #f8fafc;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(0, 45, 92, 0.06);
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.menu-spread-card:hover {
  transform: translateY(-2px);
  border-color: #d4af37;
  box-shadow: 0 12px 28px rgba(0, 45, 92, 0.12);
}

.menu-spread-img {
  width: 100%;
  height: auto;
  display: block;
}

.menu-card-caption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 16px;
  background: #ffffff;
  border-top: 1px solid #edf2f7;
  font-size: 0.86rem;
  font-weight: 600;
  color: #1e293b;
}

.caption-zoom {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--primary-blue);
  font-size: 0.8rem;
  font-weight: 700;
  flex-shrink: 0;
}

/* 4B. Seasonal Drinks (1 Full-Width Frame per Row for Clear Viewing) */
.menu-drinks-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

/* 4C. Signature Dish Posters (1 Full-Width Frame per Row for Clear Viewing) */
.menu-posters-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

.menu-poster-card {
  position: relative;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  background: #f8fafc;
  cursor: pointer;
  box-shadow: 0 3px 12px rgba(0, 45, 92, 0.05);
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.menu-poster-card:hover {
  transform: translateY(-3px);
  border-color: #d4af37;
  box-shadow: 0 10px 24px rgba(0, 45, 92, 0.14);
}

.menu-poster-img {
  width: 100%;
  height: auto;
  display: block;
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.menu-poster-card:hover .menu-poster-img {
  transform: scale(1.025);
}

.poster-num-tag {
  position: absolute;
  top: 8px;
  left: 8px;
  background: rgba(0, 45, 92, 0.82);
  color: #facc15;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
  backdrop-filter: blur(4px);
  pointer-events: none;
}

.poster-zoom-badge {
  position: absolute;
  bottom: 10px;
  right: 10px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(0, 45, 92, 0.86);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transform: scale(0.9);
  transition: opacity 0.2s ease, transform 0.2s ease;
  pointer-events: none;
}

.menu-poster-card:hover .poster-zoom-badge {
  opacity: 1;
  transform: scale(1);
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

  .menu-section-header {
    flex-direction: column;
  }

  .menu-page-counter {
    flex-direction: row;
    gap: 8px;
    padding: 7px 14px;
    width: auto;
  }

  .menu-posters-grid,
  .menu-drinks-grid {
    grid-template-columns: 1fr;
    gap: 14px;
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

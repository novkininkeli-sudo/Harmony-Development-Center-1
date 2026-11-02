<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <!-- Breadcrumb and Page Header -->
      <div class="content-box">
        <div class="breadcrumb-trail">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span>/</span>
          <router-link to="/events">{{ t.events.title }}</router-link>
          <span>/</span>
          <span class="active-crumb">{{ lang === 'km' ? 'កម្មវិធីធំៗប្រចាំឆ្នាំ' : 'Main Events' }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">
            {{ lang === 'km' ? 'កម្មវិធីធំៗប្រចាំឆ្នាំ (Main Events)' : 'Main Events & Conferences' }}
          </h1>
          <p class="section-sub-title">
            {{ lang === 'km'
              ? 'កាលពីថ្ងៃទី០១ ខែវិច្ឆិកា ឆ្នាំ២០២៦ លោកស្រី ច័ន្ទ ដាវី សហស្ថាបនិក និងជាអគ្គនាយិកា នៃគូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា បានទទួលស្វាគមន៍ និងជួបពិភាក្សាការងារជាមួយវិនិយោគិនមកពីសហរដ្ឋអាមេរិក និងជប៉ុន គឺលោក AKINORI DONO (នាយកគ្រប់គ្រងក្រុមហ៊ុន LONGEVITY JAPAN FOOD Co., Ltd) និងលោក JUN KURODA (មន្ត្រីផ្នែកលក់នៃក្រុមហ៊ុន VOLONTE Real Estate CO., LTD)។ ជំនួបនេះបានផ្តោតសំខាន់លើកិច្ចសហប្រតិបត្តិការផលិតបទចម្រៀង និងខ្សែភាពយន្តនៅកោះស្លាកែតស្ទូឌីយោ ព្រមទាំងការពង្រីកវិស័យសិល្បៈ វប្បធម៌ និងអាជីវកម្មផ្សេងៗ ដើម្បីលើកកម្ពស់គុណភាពផលិតកម្ម និងពង្រីកវិសាលភាពការងារកម្រិតអន្តរជាតិ។'
              : 'On November 1, 2026, Ms. Chan Davy, Co-Founder and President of KouPrenGPret Harmony Development Center, welcomed US and Japanese investors Mr. Akinori Dono (Managing Director of LONGEVITY JAPAN FOOD Co., Ltd.) and Mr. Jun Kuroda (Sales at VOLONTE Real Estate Co., Ltd.). The productive meeting focused on future partnerships in music video and film production at Cambodia\'s Koh Slaket Studio, alongside broader collaborations in arts, culture, and business, marking a key milestone for international growth and elevated production quality.'
            }}
          </p>
        </div>
      </div>

      <!-- Photo Gallery Section -->
      <section class="content-box gallery-main-card">
        <div class="gallery-controls-header">
          <div class="header-left">
            <Camera size="18" class="gold-ico" />
            <h3 class="gallery-heading">
              {{ lang === 'km' ? 'កម្រងរូបភាពព្រឹត្តិការណ៍ធំៗ (Main Events Gallery)' : 'Main Events Photo Highlights' }}
            </h3>
            <span class="count-pill">
              {{ filteredPhotos.length }} / {{ photos.length }} {{ lang === 'km' ? 'សន្លឹក' : 'Photos' }}
            </span>
          </div>

          <!-- Filter Category Tabs -->
          <div class="filter-tab-pills">
            <button 
              type="button" 
              class="tab-pill" 
              :class="{ active: selectedCategory === 'all' }"
              @click="selectedCategory = 'all'"
            >
              {{ lang === 'km' ? 'ទាំងអស់' : 'All Photos' }} ({{ photos.length }})
            </button>
            <button 
              type="button" 
              class="tab-pill" 
              :class="{ active: selectedCategory === 'drone' }"
              @click="selectedCategory = 'drone'"
            >
              {{ lang === 'km' ? 'ទិដ្ឋភាពពីលើអាកាស (Drone)' : 'Drone / Aerial' }} ({{ droneCount }})
            </button>
            <button 
              type="button" 
              class="tab-pill" 
              :class="{ active: selectedCategory === 'ground' }"
              @click="selectedCategory = 'ground'"
            >
              {{ lang === 'km' ? 'សកម្មភាពកម្មវិធី' : 'Ceremonies' }} ({{ groundCount }})
            </button>
          </div>
        </div>

        <!-- Photos Grid -->
        <div class="photos-grid">
          <div 
            v-for="(photo, idx) in filteredPhotos" 
            :key="photo.id"
            class="photo-card"
            role="button"
            tabindex="0"
            :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពធំ' : 'Click to view full image'"
            @click="openGalleryModal(photo.originalIndex)"
            @keydown.enter="openGalleryModal(photo.originalIndex)"
            @keydown.space.prevent="openGalleryModal(photo.originalIndex)"
          >
            <div class="img-wrapper">
              <img 
                :src="photo.src" 
                :alt="photo.alt" 
                class="gallery-img" 
                loading="lazy" 
              />
              <div class="photo-overlay">
                <div class="zoom-pill">
                  <ZoomIn size="14" />
                  <span>{{ lang === 'km' ? 'ពង្រីក' : 'Zoom' }}</span>
                </div>
                <span v-if="photo.isDrone" class="drone-tag">Drone</span>
                <span class="photo-idx-tag">#{{ photo.originalIndex + 1 }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <RightSidebar />

    <!-- Lightbox Modal -->
    <GalleryPhotoModal
      :is-open="isModalOpen"
      :photos="photos"
      v-model:current-index="currentPhotoIndex"
      :title="lang === 'km' ? 'កម្មវិធីធំៗប្រចាំឆ្នាំ (Main Events)' : 'Annual Main Events & Retreat'"
      :subtitle="lang === 'km' ? 'កោះស្លាកែត ស្ទូឌីយោ និងរីសត • កម្រងរូបភាពគុណភាពខ្ពស់' : 'Koh Slaket Studios & Resort • Official High-Res Highlights'"
      @close="closeGalleryModal"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import GalleryPhotoModal from '../../components/common/GalleryPhotoModal.vue';
import { getMainEventPhotos } from '../../assets/images/main events/index.js';
import { 
  Calendar, 
  MapPin, 
  Building, 
  Sparkles, 
  Camera, 
  ZoomIn 
} from 'lucide-vue-next';

const { t, lang } = useLanguage();

// Import all WebP photos from main events folder
const rawPhotoUrls = getMainEventPhotos();

const photos = rawPhotoUrls.map((src, index) => {
  const isDrone = src.includes('DJI_');
  return {
    id: index,
    src,
    isDrone,
    originalIndex: index,
    alt: isDrone 
      ? `Main Event Aerial Drone Shot ${index + 1}` 
      : `Main Event Ceremony Photo ${index + 1}`
  };
});

const selectedCategory = ref('all');
const droneCount = computed(() => photos.filter(p => p.isDrone).length);
const groundCount = computed(() => photos.filter(p => !p.isDrone).length);

const filteredPhotos = computed(() => {
  if (selectedCategory.value === 'drone') {
    return photos.filter(p => p.isDrone);
  }
  if (selectedCategory.value === 'ground') {
    return photos.filter(p => !p.isDrone);
  }
  return photos;
});

// Modal state
const isModalOpen = ref(false);
const currentPhotoIndex = ref(0);

const openGalleryModal = (index) => {
  currentPhotoIndex.value = index;
  isModalOpen.value = true;
};

const closeGalleryModal = () => {
  isModalOpen.value = false;
};
</script>

<style scoped>
.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.82rem;
  color: #64748b;
}

.breadcrumb-trail a {
  color: var(--primary-blue);
  font-weight: 600;
  text-decoration: none;
}

.active-crumb {
  color: var(--accent-red);
  font-weight: 600;
}

/* Hero Card */
.main-event-hero-card {
  padding: 24px 28px;
  background: #ffffff;
  border-radius: var(--radius-md);
  box-shadow: 0 4px 18px rgba(0, 45, 92, 0.05);
}

.hero-top-badges {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
  flex-wrap: wrap;
}

.badge-tag-primary {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(220, 38, 38, 0.08);
  color: var(--accent-red);
  border: 1px solid rgba(220, 38, 38, 0.2);
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.76rem;
  font-weight: 700;
}

.badge-tag-location {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: #f1f5f9;
  color: #475569;
  border: 1px solid #e2e8f0;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.76rem;
  font-weight: 600;
}

.hero-content-split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  align-items: center;
}

.hero-featured-image-box {
  position: relative;
  aspect-ratio: 16 / 9;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.1);
  background: #0f172a;
}

.hero-lead-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;
}

.hero-featured-image-box:hover .hero-lead-img {
  transform: scale(1.04);
}

.hero-image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.65) 0%, transparent 55%);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 12px;
}

.cover-tag {
  align-self: flex-start;
  background: rgba(0, 0, 0, 0.6);
  color: #ffffff;
  padding: 3px 8px;
  border-radius: 4px;
  font-size: 0.7rem;
  font-weight: 600;
}

.hero-image-overlay .zoom-pill {
  align-self: center;
  margin-top: auto;
  margin-bottom: auto;
  opacity: 0;
  transition: opacity 0.25s ease;
}

.hero-featured-image-box:hover .hero-image-overlay .zoom-pill {
  opacity: 1;
}

.hero-info-pane {
  display: flex;
  flex-direction: column;
}

.studio-badge-row {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--accent-gold);
  margin-bottom: 6px;
}

.hero-title {
  font-family: var(--font-khmer-title);
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--primary-blue);
  line-height: 1.45;
  margin: 0 0 10px;
}

.hero-desc {
  font-size: 0.92rem;
  line-height: 1.7;
  color: #334155;
  margin: 0 0 18px;
}

.hero-meta-strip {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  background: #f8fafc;
  padding: 12px 16px;
  border-radius: 10px;
  border: 1px solid #e2e8f0;
}

.meta-box {
  display: flex;
  align-items: center;
  gap: 10px;
}

.meta-ico {
  color: var(--accent-gold);
  flex-shrink: 0;
}

.meta-box small {
  display: block;
  font-size: 0.7rem;
  text-transform: uppercase;
  color: #64748b;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.meta-box strong {
  display: block;
  font-size: 0.88rem;
  color: #0f172a;
}

/* Gallery Section */
.gallery-main-card {
  padding: 24px 28px 32px;
  background: #ffffff;
  border-radius: var(--radius-md);
  box-shadow: 0 4px 18px rgba(0, 45, 92, 0.05);
}

.gallery-controls-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  padding-bottom: 14px;
  border-bottom: 1px solid #edf1f5;
  flex-wrap: wrap;
  gap: 12px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.gold-ico {
  color: var(--accent-gold);
}

.gallery-heading {
  font-size: 1.12rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
}

.count-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.75rem;
  font-weight: 700;
  color: #996515;
  background: #fff8e7;
  border: 1px solid #f0d58a;
  padding: 3px 10px;
  border-radius: 12px;
}

.filter-tab-pills {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.tab-pill {
  background: #f1f5f9;
  color: #475569;
  border: 1px solid #e2e8f0;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.tab-pill:hover {
  background: #e2e8f0;
  color: var(--primary-blue);
}

.tab-pill.active {
  background: var(--primary-blue);
  color: #ffffff;
  border-color: var(--primary-blue);
}

/* Photos Grid */
.photos-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.photo-card {
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: 10px;
  overflow: hidden;
  background: #0f172a;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  border: 1px solid #e2e8f0;
}

.photo-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 18px rgba(0, 45, 92, 0.16);
}

.img-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
}

.gallery-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.32s ease;
}

.photo-card:hover .gallery-img {
  transform: scale(1.06);
}

.photo-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.65) 0%, transparent 60%);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.22s ease;
}

.photo-card:hover .photo-overlay {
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

.drone-tag {
  position: absolute;
  top: 8px;
  left: 8px;
  font-size: 0.68rem;
  font-weight: 700;
  color: #ffffff;
  background: var(--accent-red);
  padding: 2px 6px;
  border-radius: 4px;
}

.photo-idx-tag {
  position: absolute;
  bottom: 8px;
  right: 8px;
  font-size: 0.7rem;
  font-weight: 700;
  color: #ffffff;
  background: rgba(0, 0, 0, 0.55);
  padding: 2px 6px;
  border-radius: 4px;
}

/* Responsive */
@media (max-width: 1024px) {
  .photos-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  .hero-content-split {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .main-event-hero-card,
  .gallery-main-card {
    padding: 16px 14px;
    overflow: hidden;
  }

  .hero-featured-image-box {
    margin: -16px -14px 16px -14px;
    width: calc(100% + 28px);
    border-radius: 0;
    aspect-ratio: 16 / 9;
  }

  .hero-image-overlay .zoom-pill {
    opacity: 1;
  }

  /* Full screen width mobile images */
  .photos-grid {
    grid-template-columns: 1fr;
    gap: 16px;
    margin: 0 -14px;
    width: calc(100% + 28px);
  }

  .photo-card {
    border-radius: 0;
    border-left: none;
    border-right: none;
    aspect-ratio: 16 / 9;
    box-shadow: none;
    border-top: 1px solid #e2e8f0;
    border-bottom: 1px solid #e2e8f0;
  }

  .photo-card .photo-overlay {
    opacity: 1;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.45) 0%, transparent 40%);
  }

  .photo-card .zoom-pill {
    display: none;
  }

  .gallery-controls-header {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }

  .filter-tab-pills {
    display: flex;
    overflow-x: auto;
    width: 100%;
    padding-bottom: 4px;
    gap: 6px;
    flex-wrap: nowrap;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }

  .tab-pill {
    flex-shrink: 0;
    white-space: nowrap;
  }
}
</style>


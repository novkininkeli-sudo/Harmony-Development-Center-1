<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box mou-main-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav?.home || 'Home' }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/events">{{ lang === 'km' ? 'កម្មវិធីធំៗ' : 'Events' }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="crumb-parent">MOU</span>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ currentTitle }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="mou-header-section">
          <div class="header-badge">
            <Building2 size="14" />
            <span>{{ badgeText }}</span>
          </div>
          <h1 class="mou-title">{{ currentTitle }}</h1>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Photo Gallery (All Images from folder) -->
        <div class="gallery-stack">
          <div 
            v-for="(img, idx) in galleryImages" 
            :key="idx" 
            class="gallery-photo-card"
          >
            <div 
              class="photo-frame"
              @click="openModal(idx)"
              :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពធំ' : 'Click to view full image'"
              role="button"
              tabindex="0"
              @keydown.enter="openModal(idx)"
              @keydown.space.prevent="openModal(idx)"
            >
              <img 
                :src="img.src" 
                :alt="`${currentTitle} - Photo ${idx + 1}`" 
                class="gallery-photo-img" 
                loading="lazy"
              />
              
              <!-- Hover Overlay Action Pill -->
              <div class="photo-hover-pill">
                <ZoomIn size="18" />
                <span>{{ lang === 'km' ? 'ពង្រីករូបភាពធំ' : 'View Full Image' }}</span>
              </div>
            </div>
          </div>
        </div>
      </article>

      <!-- Lightbox Modal for Fullscreen Gallery (Standardized BaseModal Design) -->
      <GalleryPhotoModal
        :is-open="isModalOpen"
        :photos="galleryImages"
        v-model:current-index="currentIdx"
        :title="currentTitle"
        :subtitle="lang === 'km' ? 'មជ្ឈមណ្ឌលអភិវឌ្ឍន៍ ហាម៉ូនី (HDC)' : 'Harmony Development Center (HDC)'"
        @close="closeModal"
      />
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import GalleryPhotoModal from '../../components/common/GalleryPhotoModal.vue';
import { Building2, ZoomIn } from 'lucide-vue-next';
import { getMouPhotosByKey } from '../../assets/images/MOU/index.js';

const props = defineProps({
  slug: {
    type: String,
    required: true
  }
});

const { t, lang } = useLanguage();

const titlesMap = {
  'min-of-info-2025': {
    km: 'Ministry of Information (១៥ មីនា ២០២៥)',
    en: 'Ministry of Information (March 15, 2025)',
    photoKey: 'info-2025'
  },
  'min-of-culture-fine-arts': {
    km: 'Ministry of Culture & Fine Arts (១៨ កុម្ភៈ ២០២៥)',
    en: 'Ministry of Culture & Fine Arts (February 18, 2025)',
    photoKey: 'art-2025'
  },
  'min-of-info-2022': {
    km: 'Ministry of Information (មីនា ២០២២)',
    en: 'Ministry of Information (March 2022)',
    photoKey: 'info-2022'
  },
  'governor-of-mondulkiri': {
    km: 'Courtesy Visit Governor of Mondulkiri (២៥ កញ្ញា ២០២៦)',
    en: 'Courtesy Visit Governor of Mondulkiri (September 25, 2026)',
    photoKey: 'mondulkiri-2026'
  }
};

const currentInfo = computed(() => {
  return titlesMap[props.slug] || titlesMap['min-of-info-2025'];
});

const currentTitle = computed(() => {
  return currentInfo.value[lang.value] || currentInfo.value.en;
});

const badgeText = computed(() => {
  return lang.value === 'km' ? 'កម្រងរូបភាពផ្លូវការ' : 'OFFICIAL PHOTO GALLERY';
});

const galleryImages = computed(() => {
  const urls = getMouPhotosByKey(currentInfo.value.photoKey);
  return urls.map((url, i) => ({
    src: url,
    alt: `${currentTitle.value} Photo ${i + 1}`,
    thumb: url
  }));
});

const isModalOpen = ref(false);
const currentIdx = ref(0);

const openModal = (index) => {
  currentIdx.value = index;
  isModalOpen.value = true;
};

const closeModal = () => {
  isModalOpen.value = false;
};
</script>

<style scoped>
.mou-main-card {
  padding: 30px 34px 38px;
  background: #ffffff;
  border-radius: var(--radius-md);
  border: none;
  box-shadow: 0 2px 12px rgba(0, 45, 92, 0.06);
  min-width: 0;
  overflow: hidden;
}

/* Breadcrumb */
.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.82rem;
  margin-bottom: 18px;
  flex-wrap: wrap;
}

.breadcrumb-trail a {
  color: var(--primary-blue, #083b66);
  font-weight: 600;
  text-decoration: none;
}
.breadcrumb-trail a:hover {
  text-decoration: underline;
}

.crumb-sep {
  color: #cbd5e1;
}

.crumb-parent {
  color: var(--text-secondary, #64748b);
  font-weight: 600;
}

.active-crumb {
  color: var(--accent-red, #dc2626);
  font-weight: 600;
}

/* Header Section */
.mou-header-section {
  margin-bottom: 24px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f0f7ff;
  color: var(--primary-blue, #083b66);
  border: none;
  padding: 3px 10px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}

.mou-title {
  font-family: var(--font-khmer-title, inherit);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue, #083b66);
  margin: 0 0 6px 0;
  line-height: 1.35;
}

.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}

/* Photo Gallery Stack (Standardized single-column 100% card stack like MeetingHallView & NationalCollabView) */
.gallery-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  margin-top: 18px;
}

.gallery-photo-card {
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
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
  max-width: 100%;
  display: block;
  object-fit: cover;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.photo-frame:hover .gallery-photo-img {
  transform: scale(1.015);
}

/* Hover Action Pill */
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
</style>

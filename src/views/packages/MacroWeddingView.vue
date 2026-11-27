<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box package-main-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/packages">{{ t.packages.title }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">4. {{ lang === 'km' ? 'មង្គលការដ៏អធិកអធម (Grand Wedding)' : 'Grand Wedding' }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="package-header-section">
          <div class="header-badge">
            <HeartHandshake size="14" />
            <span>{{ lang === 'km' ? 'កញ្ចប់អាពាហ៍ពិពាហ៍ និងការរៀបចំជីវិតគូ' : 'MARRIAGE ADVENTURE & WEDDING' }}</span>
          </div>
          <h1 class="package-title">
            {{ lang === 'km' ? 'មង្គលការដ៏អធិកអធម (Grand Wedding)' : 'Grand Wedding' }}
          </h1>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Main Content -->
        <section class="package-content-section">
          <div class="package-desc-box">
            <p class="package-desc-text">
              {{ lang === 'km' 
                ? 'មង្គលការដ៏អធិកអធម គឺជាពិធីមង្គលការដែលរៀបចំឡើងយ៉ាងអធិកអធម ប្រណីត ស្រស់ស្អាត និងមានភាពទាក់ទាញ ដោយយកចិត្តទុកដាក់លើការតុបតែងលម្អ ទីតាំងរៀបចំពិធី ពិធីការតាមប្រពៃណី ការទទួលភ្ញៀវ កម្មវិធីកម្សាន្ត និងបរិយាកាសដ៏ពិសេស ដើម្បីបង្កើតអនុស្សាវរីយ៍ដ៏មានតម្លៃសម្រាប់គូស្វាមីភរិយា ក្រុមគ្រួសារ និងភ្ញៀវកិត្តិយស។' 
                : 'A Grand Wedding is a wedding ceremony celebrated in a magnificent, elegant, and impressive style. It often features luxurious decorations, a beautiful venue, many guests, elaborate traditional ceremonies, entertainment, and detailed arrangements to create a memorable celebration.' 
              }}
            </p>
            <p class="package-desc-text second-para">
              {{ lang === 'km' 
                ? 'មង្គលការដ៏អធិកអធមផ្តោតលើ ភាពអស្ចារ្យ ភាពប្រណីត ភាពថ្លៃថ្នូរ និងបទពិសោធន៍ដ៏លេចធ្លោ។ វាមិនចាំបាច់ត្រូវមានភ្ញៀវច្រើនជានិច្ចនោះទេ។' 
                : 'A grand wedding is characterized by its grandeur, elegance, prestige, and memorable atmosphere. It does not necessarily have to involve a specific number of guests.' 
              }}
            </p>
          </div>
        </section>

        <!-- 4. Photo Gallery -->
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
                :alt="`Grand Wedding Photo ${idx + 1}`" 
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
      </article>

      <!-- Lightbox Modal for Fullscreen Gallery (Standardized BaseModal Design) -->
      <GalleryPhotoModal
        :is-open="isModalOpen"
        :photos="galleryImages"
        v-model:current-index="currentIdx"
        :title="lang === 'km' ? 'មង្គលការដ៏អធិកអធម Grand Wedding' : 'Grand Wedding'"
        :subtitle="lang === 'km' ? 'មជ្ឈមណ្ឌលអភិវឌ្ឍន៍ ហាម៉ូនី (HDC)' : 'Harmony Development Center (HDC)'"
        @close="closeModal"
      />
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import GalleryPhotoModal from '../../components/common/GalleryPhotoModal.vue';
import { HeartHandshake, ZoomIn } from 'lucide-vue-next';

import img0804 from '../../assets/images/grand-wedding/IMG_0804.webp';
import img0813 from '../../assets/images/grand-wedding/IMG_0813.webp';
import img0817 from '../../assets/images/grand-wedding/IMG_0817.webp';
import img0821 from '../../assets/images/grand-wedding/IMG_0821.webp';
import img0841 from '../../assets/images/grand-wedding/IMG_0841.webp';
import img0842 from '../../assets/images/grand-wedding/IMG_0842.webp';
import img0848 from '../../assets/images/grand-wedding/IMG_0848.webp';
import img0849 from '../../assets/images/grand-wedding/IMG_0849.webp';
import img4709 from '../../assets/images/grand-wedding/IMG_4709.webp';

const { t, lang } = useLanguage();

const galleryImages = [
  { src: img0804 },
  { src: img0813 },
  { src: img0817 },
  { src: img0821 },
  { src: img0841 },
  { src: img0842 },
  { src: img0848 },
  { src: img0849 },
  { src: img4709 }
];

const isModalOpen = ref(false);
const currentIdx = ref(0);

const openModal = (index) => {
  currentIdx.value = index;
  isModalOpen.value = true;
  document.body.style.overflow = 'hidden';
};

const closeModal = () => {
  isModalOpen.value = false;
  document.body.style.overflow = '';
};

const nextImage = () => {
  currentIdx.value = (currentIdx.value + 1) % galleryImages.length;
};

const prevImage = () => {
  currentIdx.value = (currentIdx.value - 1 + galleryImages.length) % galleryImages.length;
};

const handleKeyDown = (e) => {
  if (!isModalOpen.value) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowRight') nextImage();
  if (e.key === 'ArrowLeft') prevImage();
};

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown);
  document.body.style.overflow = '';
});
</script>

<style scoped>
.package-main-card {
  padding: 30px 34px 38px;
  background: #ffffff;
  border-radius: var(--radius-md);
  border: none;
  box-shadow: 0 2px 12px rgba(0, 45, 92, 0.06);
}

.breadcrumb-trail {
  display: flex;
  align-items: center;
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

.crumb-sep {
  color: #cbd5e1;
}

.active-crumb {
  color: var(--accent-red);
  font-weight: 600;
}

.package-header-section {
  margin-bottom: 20px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f0f7ff;
  color: var(--primary-blue);
  border: none;
  padding: 3px 10px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 10px;
}

.package-title {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 14px 0;
  line-height: 1.4;
}

.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}

.package-content-section {
  margin-top: 22px;
}

.package-desc-box {
  background: #f8fafc;
  padding: 22px 26px;
  border-left: 4px solid #d4af37;
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  box-shadow: 0 1px 4px rgba(0, 45, 92, 0.03);
}

.package-desc-text {
  font-size: 1.05rem;
  line-height: 1.9;
  color: #334155;
  margin: 0;
}

.package-desc-text.second-para {
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px dashed #e2e8f0;
}

/* Photo Gallery Stack */
.gallery-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  margin-top: 28px;
}

.gallery-photo-card {
  width: 100%;
}

.photo-frame {
  position: relative;
  width: 100%;
  border-radius: 12px;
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
  right: 20px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(8, 59, 102, 0.9);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: #ffffff;
  padding: 8px 18px;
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

@media (max-width: 768px) {
  .package-main-card {
    padding: 20px 18px 26px;
  }

  .package-title {
    font-size: 1.25rem;
  }

  .package-desc-box {
    padding: 16px 18px;
  }

  .package-desc-text {
    font-size: 0.95rem;
  }

  .gallery-stack {
    gap: 16px;
    margin-top: 20px;
  }

  .photo-frame {
    border-radius: 8px;
  }
}
</style>

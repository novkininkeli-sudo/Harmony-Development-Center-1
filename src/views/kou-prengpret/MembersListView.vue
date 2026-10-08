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
          <span class="active-crumb">H. {{ t.kouPrenGPret.listTitle }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">H. {{ t.kouPrenGPret.listTitle }}</h1>
          <p class="section-sub-title">{{ lang === 'km' ? 'បញ្ជីរាយនាមសមាជិកជាន់ខ្ពស់ និងយុវវ័យគូព្រេងព្រឹទ្ធ' : 'Senior & Junior Kou PrenGPret Member Cohorts' }}</p>
        </div>
      </div>

      <section class="content-box">
        <!-- 1. Senior Kou PrenGPret -->
        <div id="senior" class="roster-sub-section">
          <div class="roster-badge-title">
            <div class="title-with-icon">
              <Award size="18" />
              <h3>1. Senior Kou PrenGPret (គូព្រេងព្រឹទ្ធ ជំនាន់រៀមច្បង)</h3>
            </div>
            <span class="count-tag-pill">{{ seniorImages.length }} {{ lang === 'km' ? 'រូបភាព' : 'Photos' }}</span>
          </div>

          <!-- Photo Gallery Grid for Senior Members -->
          <div class="senior-gallery-grid">
            <div 
              v-for="(img, idx) in seniorImages" 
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
                  :alt="`Senior Kou PrenGPret Photo ${idx + 1}`" 
                  class="gallery-photo-img" 
                  loading="lazy"
                />
                
                <!-- Hover Overlay Action Pill -->
                <div class="photo-hover-pill">
                  <ZoomIn size="16" />
                  <span>{{ lang === 'km' ? 'ពង្រីករូបភាពធំ' : 'View Full Image' }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 2. Junior Kou PrenGPret -->
        <div id="junior" class="roster-sub-section" style="margin-top: 36px;">
          <div class="roster-badge-title junior-badge">
            <div class="title-with-icon">
              <Sparkles size="18" />
              <h3>2. Junior Kou PrenGPret (គូព្រេងព្រឹទ្ធ យុវវ័យ)</h3>
            </div>
          </div>
          <div class="roster-table-wrap">
            <table class="roster-table">
              <thead>
                <tr>
                  <th>{{ lang === 'km' ? 'ជំនាន់' : 'Cohort' }}</th>
                  <th>{{ lang === 'km' ? 'ចំនួនសមាជិក' : 'Members' }}</th>
                  <th>{{ lang === 'km' ? 'លក្ខណៈពិសេស' : 'Highlights' }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(jun, idx) in t.kouPrenGPret.junior" :key="idx">
                  <td class="cohort-name"><strong>{{ jun.name }}</strong></td>
                  <td><span class="count-tag junior-tag">{{ jun.count }}</span></td>
                  <td class="highlight-cell">{{ jun.highlight }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- Lightbox Modal for Fullscreen Gallery -->
      <Teleport to="body">
        <Transition name="fade">
          <div 
            v-if="isModalOpen" 
            class="lightbox-backdrop" 
            @click="closeModal"
            role="dialog"
            aria-modal="true"
          >
            <div class="lightbox-container" @click.stop>
              <!-- Close Button -->
              <button 
                class="lightbox-btn close-btn" 
                @click="closeModal" 
                :title="lang === 'km' ? 'បិទ' : 'Close'"
                aria-label="Close"
              >
                <X size="22" />
              </button>

              <!-- Prev Button -->
              <button 
                v-if="seniorImages.length > 1"
                class="lightbox-btn nav-btn prev-btn" 
                @click="prevImage" 
                :title="lang === 'km' ? 'រូបមុន' : 'Previous'"
                aria-label="Previous image"
              >
                <ChevronLeft size="26" />
              </button>

              <!-- Image Display -->
              <div class="lightbox-image-wrap">
                <img 
                  :src="seniorImages[currentIdx]?.src" 
                  :alt="`Senior Kou PrenGPret Photo ${currentIdx + 1}`" 
                  class="lightbox-full-img" 
                />
                
                <!-- Image Counter -->
                <div class="lightbox-counter">
                  {{ currentIdx + 1 }} / {{ seniorImages.length }}
                </div>
              </div>

              <!-- Next Button -->
              <button 
                v-if="seniorImages.length > 1"
                class="lightbox-btn nav-btn next-btn" 
                @click="nextImage" 
                :title="lang === 'km' ? 'រូបបន្ទាប់' : 'Next'"
                aria-label="Next image"
              >
                <ChevronRight size="26" />
              </button>
            </div>
          </div>
        </Transition>
      </Teleport>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { Award, Sparkles, ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-vue-next';

const { t, lang } = useLanguage();

// Dynamically import all images from PrengPrit folder
const imageModules = import.meta.glob('../../assets/images/PrengPrit/*.{jpg,JPG,jpeg,JPEG,png,PNG}', {
  eager: true,
  import: 'default'
});

const seniorImages = Object.entries(imageModules).map(([path, src], index) => {
  const filename = path.split('/').pop();
  return {
    id: index + 1,
    src,
    name: filename
  };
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

const nextImage = () => {
  currentIdx.value = (currentIdx.value + 1) % seniorImages.length;
};

const prevImage = () => {
  currentIdx.value = (currentIdx.value - 1 + seniorImages.length) % seniorImages.length;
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
});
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
.roster-badge-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 16px;
  color: var(--primary-blue);
}
.title-with-icon {
  display: flex;
  align-items: center;
  gap: 10px;
}
.roster-badge-title h3 {
  font-size: 1.05rem;
  margin: 0;
}
.count-tag-pill {
  background: #e0f2fe;
  color: #0369a1;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 700;
}
.junior-badge {
  color: #0284c7;
  justify-content: flex-start;
}

/* Photo Gallery Grid */
.senior-gallery-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  width: 100%;
  margin-top: 10px;
}

.gallery-photo-card {
  width: 100%;
}

.photo-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: 14px;
  overflow: hidden;
  background: #0f172a;
  border: 1px solid #e2e8f0;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(0, 45, 92, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
  display: flex;
  justify-content: center;
  align-items: center;
}

.photo-frame:hover {
  transform: translateY(-3px);
  border-color: #93c5fd;
  box-shadow: 0 10px 24px rgba(8, 59, 102, 0.12);
}

.gallery-photo-img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: center center;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.photo-frame:hover .gallery-photo-img {
  transform: scale(1.03);
}

/* Hover Action Pill */
.photo-hover-pill {
  position: absolute;
  bottom: 14px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(8, 59, 102, 0.9);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: #ffffff;
  padding: 6px 14px;
  border-radius: 30px;
  font-size: 0.78rem;
  font-weight: 600;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.25);
  opacity: 0;
  transform: translateY(6px);
  transition: all 0.25s ease;
  pointer-events: none;
}

.photo-frame:hover .photo-hover-pill {
  opacity: 1;
  transform: translateY(0);
}

/* Table styling for Junior */
.roster-table-wrap {
  overflow-x: auto;
}
.roster-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
}
.roster-table th {
  background: #f1f5f9;
  color: var(--primary-blue);
  font-weight: 700;
  text-align: left;
  padding: 12px 16px;
  border: none;
}
.roster-table td {
  padding: 12px 16px;
  border: none;
  color: var(--text-secondary);
}
.cohort-name {
  color: var(--primary-blue);
}
.count-tag {
  background: #e0f2fe;
  color: #0369a1;
  padding: 4px 10px;
  border-radius: 4px;
  font-weight: 700;
  font-size: 0.82rem;
}
.junior-tag {
  background: #fef3c7;
  color: #b45309;
}
.highlight-cell {
  font-size: 0.85rem;
}

/* Lightbox Modal */
.lightbox-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.9);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 20px;
}

.lightbox-container {
  position: relative;
  max-width: 95vw;
  max-height: 92vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.lightbox-image-wrap {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.lightbox-full-img {
  max-width: 90vw;
  max-height: 85vh;
  object-fit: contain;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
}

.lightbox-counter {
  margin-top: 12px;
  background: rgba(255, 255, 255, 0.15);
  color: #ffffff;
  font-size: 0.85rem;
  font-weight: 600;
  padding: 4px 14px;
  border-radius: 20px;
  backdrop-filter: blur(4px);
}

/* Lightbox Buttons */
.lightbox-btn {
  background: #ffffff;
  color: #1e293b;
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
  transition: transform 0.2s ease, background 0.2s ease;
  z-index: 10;
}

.lightbox-btn:hover {
  transform: scale(1.1);
  background: #f1f5f9;
}

.close-btn {
  position: absolute;
  top: -18px;
  right: -18px;
  width: 40px;
  height: 40px;
}

.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 46px;
  height: 46px;
}

.nav-btn:hover {
  transform: translateY(-50%) scale(1.1);
}

.prev-btn {
  left: -24px;
}

.next-btn {
  right: -24px;
}

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 768px) {
  .senior-gallery-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }
  .close-btn {
    top: 8px;
    right: 8px;
  }
  .prev-btn {
    left: 8px;
  }
  .next-btn {
    right: 8px;
  }
  .lightbox-full-img {
    max-width: 95vw;
    max-height: 75vh;
  }
}
</style>

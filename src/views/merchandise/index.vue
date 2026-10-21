<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <div class="content-box">
        <div class="breadcrumb-trail">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">C. {{ t.merchandise.title }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">{{ t.merchandise.title }}</h1>
          <p class="section-sub-title">{{ t.merchandise.subtitle }}</p>
        </div>
      </div>

      <!-- Merchandise Catalog Grid (Pure Images Only) -->
      <div class="content-box">
        <div class="merch-store-grid">
          <div 
            v-for="(item, idx) in items" 
            :key="item.id || idx" 
            class="merch-item-card"
            @click="openModal(idx)"
            role="button"
            tabindex="0"
            :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពធំ' : 'Click to view full image'"
            @keydown.enter="openModal(idx)"
            @keydown.space.prevent="openModal(idx)"
          >
            <div class="merch-img-box">
              <img 
                :src="item.image" 
                :alt="item.name" 
                class="merch-full-img" 
                loading="lazy" 
              />
              <span class="merch-name-tag">{{ item.name }}</span>
              <div class="photo-hover-pill">
                <ZoomIn size="18" />
                <span>{{ lang === 'km' ? 'ពង្រីករូបភាពធំ' : 'View Full Image' }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Shipping and Inquiry Notice Box -->
      <div class="content-box store-policy-box">
        <Truck size="24" class="policy-icon" />
        <div class="policy-info">
          <h5>{{ lang === 'km' ? 'សេវាដឹកជញ្ជូន និងការទទួលទំនិញ' : 'Delivery & Pickup Information' }}</h5>
          <p>
            {{ lang === 'km'
              ? 'HDC ផ្តល់សេវាដឹកជញ្ជូនរហ័សទូទាំង ២៥ រាជធានី-ខេត្ត ឬអាចមកទទួលផ្ទាល់នៅទីស្នាក់ការកោះស្លាកែត និងការស្នាក់នៅ HDC Accommodation។'
              : 'Express delivery nationwide across Cambodia, or pick up directly at HDC Koh Slaket & HDC Accommodation campuses.'
            }}
          </p>
        </div>
      </div>
    </main>

    <RightSidebar />

    <!-- Lightbox Modal for Fullscreen View -->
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
              v-if="items.length > 1"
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
                :src="items[currentIdx]?.image" 
                :alt="items[currentIdx]?.name" 
                class="lightbox-full-img" 
              />
              
              <!-- Info Bar with Product Name Tag and Counter -->
              <div class="lightbox-bar">
                <span class="lightbox-name-tag">{{ items[currentIdx]?.name }}</span>
                <span class="lightbox-counter">{{ currentIdx + 1 }} / {{ items.length }}</span>
              </div>
            </div>

            <!-- Next Button -->
            <button 
              v-if="items.length > 1"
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
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { Truck, ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-vue-next';

const { t, lang } = useLanguage();

const items = computed(() => {
  return t.value.merchandise?.items || [];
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
  if (items.value.length === 0) return;
  currentIdx.value = (currentIdx.value + 1) % items.value.length;
};

const prevImage = () => {
  if (items.value.length === 0) return;
  currentIdx.value = (currentIdx.value - 1 + items.value.length) % items.value.length;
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
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: #64748b;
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

.merch-store-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
}

.merch-item-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: var(--radius-sm);
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 45, 92, 0.04);
  cursor: pointer;
  transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}

.merch-item-card:hover {
  transform: translateY(-4px);
  border-color: var(--accent-gold);
  box-shadow: 0 10px 24px rgba(8, 59, 102, 0.12);
}

.merch-img-box {
  position: relative;
  width: 100%;
  overflow: hidden;
  background: #f8fafc;
  display: flex;
  align-items: center;
  justify-content: center;
}

.merch-full-img {
  width: 100%;
  height: auto;
  display: block;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.merch-item-card:hover .merch-full-img {
  transform: scale(1.02);
}

.merch-name-tag {
  position: absolute;
  top: 10px;
  left: 10px;
  max-width: calc(100% - 20px);
  background: rgba(8, 59, 102, 0.88);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  color: #ffffff;
  font-size: 0.74rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 4px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  line-height: 1.35;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  z-index: 2;
  pointer-events: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.photo-hover-pill {
  position: absolute;
  bottom: 14px;
  left: 50%;
  transform: translateX(-50%) translateY(8px);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(8, 59, 102, 0.92);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  color: #ffffff;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 0.78rem;
  font-weight: 600;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.25);
  opacity: 0;
  transition: all 0.25s ease;
  pointer-events: none;
  z-index: 2;
}

.merch-item-card:hover .photo-hover-pill {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

.store-policy-box {
  display: flex;
  align-items: center;
  gap: 16px;
  background: #f8fafc;
}

.policy-icon {
  color: var(--accent-gold);
  flex-shrink: 0;
}

.policy-info h5 {
  font-size: 0.92rem;
  color: var(--primary-blue);
  margin-bottom: 4px;
}

.policy-info p {
  font-size: 0.82rem;
  color: var(--text-secondary);
  margin: 0;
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

.lightbox-bar {
  margin-top: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  background: rgba(15, 23, 42, 0.85);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  padding: 8px 18px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #ffffff;
  max-width: 90vw;
}

.lightbox-name-tag {
  font-size: 0.88rem;
  font-weight: 600;
  color: #ffffff;
}

.lightbox-counter {
  background: rgba(255, 255, 255, 0.15);
  color: #ffffff;
  font-size: 0.82rem;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 12px;
  flex-shrink: 0;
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

@media (max-width: 900px) {
  .merch-store-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}

@media (max-width: 600px) {
  .merch-store-grid {
    grid-template-columns: 1fr;
    gap: 16px;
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

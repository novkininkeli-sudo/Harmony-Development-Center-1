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
          <span class="active-crumb">{{ lang === 'km' ? '៨. បន្ទប់ស្នាក់នៅ VIP' : '8. Accommodation' }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="facility-header-section">
          <div class="header-badge">
            <BedDouble size="14" />
            <span>{{ lang === 'km' ? 'ហេដ្ឋារចនាសម្ព័ន្ធ និងការស្នាក់នៅ' : 'FACILITY & VIP ACCOMMODATION' }}</span>
          </div>
          <h1 class="facility-title">{{ lang === 'km' ? '៨. បន្ទប់ស្នាក់នៅលំដាប់ VIP (Accommodation)' : '8. VIP Accommodation & Retreat Villas' }}</h1>
          <p class="facility-subtitle">{{ lang === 'km' ? 'បន្ទប់ស្នាក់នៅប្រណីត និងវីឡាបុរាណ-ទំនើបចម្រុះរចនាបថ សម្រាប់វាគ្មិន សិក្ខាកាម និងភ្ញៀវកិត្តិយស' : 'Luxury villas and themed boutique suites (Khmer, Lung Vek, French, Japanese, Chic & Gardens)' }}</p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Category Filter Tabs -->
        <div class="filter-tabs-bar">
          <button 
            v-for="cat in categories" 
            :key="cat.id" 
            class="filter-pill-btn"
            :class="{ active: activeCategory === cat.id }"
            @click="activeCategory = cat.id"
          >
            <span>{{ lang === 'km' ? cat.nameKm : cat.nameEn }}</span>
            <span class="count-tag">{{ getCategoryCount(cat.id) }}</span>
          </button>
        </div>

        <!-- 4. Photo Gallery Stack -->
        <div class="gallery-stack">
          <div 
            v-for="(img, idx) in displayedImages" 
            :key="img.id || idx" 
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
                :alt="img.title || `Accommodation Photo ${idx + 1}`" 
                class="gallery-photo-img" 
                loading="lazy"
              />
              
              <!-- Hover Overlay Action Pill -->
              <div class="photo-hover-pill">
                <ZoomIn size="18" />
                <span>{{ lang === 'km' ? 'ពង្រីករូបភាពធំ' : 'View Full Image' }}</span>
              </div>

              <!-- Category Tag Badge on Image -->
              <div class="photo-category-badge">
                {{ lang === 'km' ? img.categoryKm : img.categoryEn }}
              </div>
            </div>
          </div>
        </div>
      </article>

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
                v-if="displayedImages.length > 1"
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
                  :src="displayedImages[currentIdx]?.src" 
                  :alt="`Accommodation Photo ${currentIdx + 1}`" 
                  class="lightbox-full-img" 
                />
                
                <!-- Image Info Bar -->
                <div class="lightbox-info-bar">
                  <span class="lightbox-category">
                    {{ lang === 'km' ? displayedImages[currentIdx]?.categoryKm : displayedImages[currentIdx]?.categoryEn }}
                  </span>
                  <span class="lightbox-counter">
                    {{ currentIdx + 1 }} / {{ displayedImages.length }}
                  </span>
                </div>
              </div>

              <!-- Next Button -->
              <button 
                v-if="displayedImages.length > 1"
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
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { BedDouble, ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-vue-next';

// Khmer House
import khmer001 from '../../assets/images/8-Accoommendation/Khmer House/06.03.22.H.M 02.00_09_06_07.Still001.webp';
import khmer002 from '../../assets/images/8-Accoommendation/Khmer House/06.03.22.H.M 02.00_09_07_16.Still002.webp';
import khmer79 from '../../assets/images/8-Accoommendation/Khmer House/79 (2).webp';
import khmer82 from '../../assets/images/8-Accoommendation/Khmer House/82.webp';
import khmer85 from '../../assets/images/8-Accoommendation/Khmer House/85 (2).webp';

// Lung Vek House
import lungvek003 from '../../assets/images/8-Accoommendation/Lung Vek House/06.03.22.H.M 02.00_09_15_01.Still003.webp';
import lungvek004 from '../../assets/images/8-Accoommendation/Lung Vek House/06.03.22.H.M 02.00_09_16_03.Still004.webp';
import lungvek005 from '../../assets/images/8-Accoommendation/Lung Vek House/06.03.22.H.M 02.00_09_20_18.Still005.webp';
import lungvek006 from '../../assets/images/8-Accoommendation/Lung Vek House/06.03.22.H.M 02.00_09_22_14.Still006.webp';
import lungvek007 from '../../assets/images/8-Accoommendation/Lung Vek House/06.03.22.H.M 02.00_09_30_01.Still007.webp';
import lungvek88 from '../../assets/images/8-Accoommendation/Lung Vek House/88 (2).webp';
import lungvek97 from '../../assets/images/8-Accoommendation/Lung Vek House/97 (2).webp';
import lungvek98 from '../../assets/images/8-Accoommendation/Lung Vek House/98 (2).webp';

// French House & Villa
import french014 from '../../assets/images/8-Accoommendation/French House/06.03.22.H.M 02.00_07_53_16.Still014.webp';
import french015 from '../../assets/images/8-Accoommendation/French House/06.03.22.H.M 02.00_08_54_17.Still015.webp';
import french11 from '../../assets/images/8-Accoommendation/French House/11_1.webp';
import french19 from '../../assets/images/8-Accoommendation/French House/19 (2).webp';
import french23 from '../../assets/images/8-Accoommendation/French House/23 (2).webp';
import french297 from '../../assets/images/8-Accoommendation/French House/297116061_441249757922380_7967866097368597052_n.webp';
import frenchVilla78 from '../../assets/images/8-Accoommendation/Fench Vill/78 (2).webp';

// Japanese House
import japan008 from '../../assets/images/8-Accoommendation/Japanese house/06.03.22.H.M 02.00_09_32_19.Still008.webp';
import japan009 from '../../assets/images/8-Accoommendation/Japanese house/06.03.22.H.M 02.00_09_34_24.Still009.webp';
import japan010 from '../../assets/images/8-Accoommendation/Japanese house/06.03.22.H.M 02.00_09_38_12.Still010.webp';
import japan32 from '../../assets/images/8-Accoommendation/Japanese house/32 (2).webp';
import japan35 from '../../assets/images/8-Accoommendation/Japanese house/35 (2).webp';
import japan39 from '../../assets/images/8-Accoommendation/Japanese house/39_1.webp';
import japan44 from '../../assets/images/8-Accoommendation/Japanese house/44 (2).webp';
import japan53 from '../../assets/images/8-Accoommendation/Japanese house/53 (2).webp';

// Chic House
import chic011 from '../../assets/images/8-Accoommendation/Chic House/06.03.22.H.M 02.00_09_54_01.Still011.webp';
import chic012 from '../../assets/images/8-Accoommendation/Chic House/06.03.22.H.M 02.00_09_59_15.Still012.webp';
import chic48 from '../../assets/images/8-Accoommendation/Chic House/48 (2).webp';

// Outdoor
import out016 from '../../assets/images/8-Accoommendation/Outdoor/06.03.22.H.M 02.00_09_39_22.Still016.webp';
import out119c from '../../assets/images/8-Accoommendation/Outdoor/119-color.webp';
import out120c from '../../assets/images/8-Accoommendation/Outdoor/120-color.webp';
import out124c from '../../assets/images/8-Accoommendation/Outdoor/124-color.webp';
import out131c from '../../assets/images/8-Accoommendation/Outdoor/131-color.webp';
import out118 from '../../assets/images/8-Accoommendation/Outdoor/118.webp';
import out121 from '../../assets/images/8-Accoommendation/Outdoor/121.webp';
import out122 from '../../assets/images/8-Accoommendation/Outdoor/122.webp';
import out125 from '../../assets/images/8-Accoommendation/Outdoor/125.webp';
import out127 from '../../assets/images/8-Accoommendation/Outdoor/127.webp';
import out128 from '../../assets/images/8-Accoommendation/Outdoor/128.webp';
import out130 from '../../assets/images/8-Accoommendation/Outdoor/130.webp';

const { t, lang } = useLanguage();

const categories = [
  { id: 'all', nameKm: 'ទាំងអស់', nameEn: 'All Accommodation' },
  { id: 'khmer', nameKm: 'ផ្ទះខ្មែរបុរាណ', nameEn: 'Khmer House' },
  { id: 'lungvek', nameKm: 'ផ្ទះលង្វែក', nameEn: 'Lung Vek House' },
  { id: 'french', nameKm: 'ផ្ទះបារាំង & វីឡា', nameEn: 'French House & Villa' },
  { id: 'japanese', nameKm: 'ផ្ទះជប៉ុន', nameEn: 'Japanese House' },
  { id: 'chic', nameKm: 'ផ្ទះ Chic', nameEn: 'Chic House' },
  { id: 'outdoor', nameKm: 'ទេសភាពជុំវិញ', nameEn: 'Outdoor & Grounds' }
];

const allGalleryImages = [
  // Khmer House
  { id: 'k1', src: khmer82, catId: 'khmer', categoryKm: 'ផ្ទះខ្មែរបុរាណ', categoryEn: 'Khmer House' },
  { id: 'k2', src: khmer85, catId: 'khmer', categoryKm: 'ផ្ទះខ្មែរបុរាណ', categoryEn: 'Khmer House' },
  { id: 'k3', src: khmer79, catId: 'khmer', categoryKm: 'ផ្ទះខ្មែរបុរាណ', categoryEn: 'Khmer House' },
  { id: 'k4', src: khmer001, catId: 'khmer', categoryKm: 'ផ្ទះខ្មែរបុរាណ', categoryEn: 'Khmer House' },
  { id: 'k5', src: khmer002, catId: 'khmer', categoryKm: 'ផ្ទះខ្មែរបុរាណ', categoryEn: 'Khmer House' },

  // Lung Vek House
  { id: 'lv1', src: lungvek88, catId: 'lungvek', categoryKm: 'ផ្ទះលង្វែក', categoryEn: 'Lung Vek House' },
  { id: 'lv2', src: lungvek97, catId: 'lungvek', categoryKm: 'ផ្ទះលង្វែក', categoryEn: 'Lung Vek House' },
  { id: 'lv3', src: lungvek98, catId: 'lungvek', categoryKm: 'ផ្ទះលង្វែក', categoryEn: 'Lung Vek House' },
  { id: 'lv4', src: lungvek003, catId: 'lungvek', categoryKm: 'ផ្ទះលង្វែក', categoryEn: 'Lung Vek House' },
  { id: 'lv5', src: lungvek004, catId: 'lungvek', categoryKm: 'ផ្ទះលង្វែក', categoryEn: 'Lung Vek House' },
  { id: 'lv6', src: lungvek005, catId: 'lungvek', categoryKm: 'ផ្ទះលង្វែក', categoryEn: 'Lung Vek House' },
  { id: 'lv7', src: lungvek006, catId: 'lungvek', categoryKm: 'ផ្ទះលង្វែក', categoryEn: 'Lung Vek House' },
  { id: 'lv8', src: lungvek007, catId: 'lungvek', categoryKm: 'ផ្ទះលង្វែក', categoryEn: 'Lung Vek House' },

  // French House
  { id: 'f1', src: french11, catId: 'french', categoryKm: 'ផ្ទះបារាំង & វីឡា', categoryEn: 'French House & Villa' },
  { id: 'f2', src: french19, catId: 'french', categoryKm: 'ផ្ទះបារាំង & វីឡា', categoryEn: 'French House & Villa' },
  { id: 'f3', src: french23, catId: 'french', categoryKm: 'ផ្ទះបារាំង & វីឡា', categoryEn: 'French House & Villa' },
  { id: 'f4', src: frenchVilla78, catId: 'french', categoryKm: 'ផ្ទះបារាំង & វីឡា', categoryEn: 'French House & Villa' },
  { id: 'f5', src: french014, catId: 'french', categoryKm: 'ផ្ទះបារាំង & វីឡា', categoryEn: 'French House & Villa' },
  { id: 'f6', src: french015, catId: 'french', categoryKm: 'ផ្ទះបារាំង & វីឡា', categoryEn: 'French House & Villa' },
  { id: 'f7', src: french297, catId: 'french', categoryKm: 'ផ្ទះបារាំង & វីឡា', categoryEn: 'French House & Villa' },

  // Japanese House
  { id: 'j1', src: japan32, catId: 'japanese', categoryKm: 'ផ្ទះជប៉ុន', categoryEn: 'Japanese House' },
  { id: 'j2', src: japan35, catId: 'japanese', categoryKm: 'ផ្ទះជប៉ុន', categoryEn: 'Japanese House' },
  { id: 'j3', src: japan39, catId: 'japanese', categoryKm: 'ផ្ទះជប៉ុន', categoryEn: 'Japanese House' },
  { id: 'j4', src: japan44, catId: 'japanese', categoryKm: 'ផ្ទះជប៉ុន', categoryEn: 'Japanese House' },
  { id: 'j5', src: japan53, catId: 'japanese', categoryKm: 'ផ្ទះជប៉ុន', categoryEn: 'Japanese House' },
  { id: 'j6', src: japan008, catId: 'japanese', categoryKm: 'ផ្ទះជប៉ុន', categoryEn: 'Japanese House' },
  { id: 'j7', src: japan009, catId: 'japanese', categoryKm: 'ផ្ទះជប៉ុន', categoryEn: 'Japanese House' },
  { id: 'j8', src: japan010, catId: 'japanese', categoryKm: 'ផ្ទះជប៉ុន', categoryEn: 'Japanese House' },

  // Chic House
  { id: 'c1', src: chic48, catId: 'chic', categoryKm: 'ផ្ទះ Chic', categoryEn: 'Chic House' },
  { id: 'c2', src: chic011, catId: 'chic', categoryKm: 'ផ្ទះ Chic', categoryEn: 'Chic House' },
  { id: 'c3', src: chic012, catId: 'chic', categoryKm: 'ផ្ទះ Chic', categoryEn: 'Chic House' },

  // Outdoor
  { id: 'o1', src: out119c, catId: 'outdoor', categoryKm: 'ទេសភាពជុំវិញ', categoryEn: 'Outdoor & Grounds' },
  { id: 'o2', src: out120c, catId: 'outdoor', categoryKm: 'ទេសភាពជុំវិញ', categoryEn: 'Outdoor & Grounds' },
  { id: 'o3', src: out124c, catId: 'outdoor', categoryKm: 'ទេសភាពជុំវិញ', categoryEn: 'Outdoor & Grounds' },
  { id: 'o4', src: out131c, catId: 'outdoor', categoryKm: 'ទេសភាពជុំវិញ', categoryEn: 'Outdoor & Grounds' },
  { id: 'o5', src: out118, catId: 'outdoor', categoryKm: 'ទេសភាពជុំវិញ', categoryEn: 'Outdoor & Grounds' },
  { id: 'o6', src: out121, catId: 'outdoor', categoryKm: 'ទេសភាពជុំវិញ', categoryEn: 'Outdoor & Grounds' },
  { id: 'o7', src: out122, catId: 'outdoor', categoryKm: 'ទេសភាពជុំវិញ', categoryEn: 'Outdoor & Grounds' },
  { id: 'o8', src: out125, catId: 'outdoor', categoryKm: 'ទេសភាពជុំវិញ', categoryEn: 'Outdoor & Grounds' },
  { id: 'o9', src: out127, catId: 'outdoor', categoryKm: 'ទេសភាពជុំវិញ', categoryEn: 'Outdoor & Grounds' },
  { id: 'o10', src: out128, catId: 'outdoor', categoryKm: 'ទេសភាពជុំវិញ', categoryEn: 'Outdoor & Grounds' },
  { id: 'o11', src: out130, catId: 'outdoor', categoryKm: 'ទេសភាពជុំវិញ', categoryEn: 'Outdoor & Grounds' },
  { id: 'o12', src: out016, catId: 'outdoor', categoryKm: 'ទេសភាពជុំវិញ', categoryEn: 'Outdoor & Grounds' }
];

const activeCategory = ref('all');

const displayedImages = computed(() => {
  if (activeCategory.value === 'all') {
    return allGalleryImages;
  }
  return allGalleryImages.filter(img => img.catId === activeCategory.value);
});

const getCategoryCount = (catId) => {
  if (catId === 'all') return allGalleryImages.length;
  return allGalleryImages.filter(img => img.catId === catId).length;
};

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
  currentIdx.value = (currentIdx.value + 1) % displayedImages.value.length;
};

const prevImage = () => {
  currentIdx.value = (currentIdx.value - 1 + displayedImages.value.length) % displayedImages.value.length;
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
.facility-main-card {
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

.facility-header-section {
  margin-bottom: 24px;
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
  margin-bottom: 8px;
}

.facility-title {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
  line-height: 1.35;
}

.facility-subtitle {
  font-size: 0.92rem;
  color: #64748b;
  margin: 0 0 14px 0;
  line-height: 1.5;
}

.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}

/* Category Filter Tabs */
.filter-tabs-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 18px;
  margin-bottom: 22px;
}

.filter-pill-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  background: #f1f5f9;
  color: #334155;
  border: 1px solid #e2e8f0;
  border-radius: 30px;
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.filter-pill-btn:hover {
  background: #e2e8f0;
  color: var(--primary-blue);
}

.filter-pill-btn.active {
  background: var(--primary-blue);
  color: #ffffff;
  border-color: var(--primary-blue);
  box-shadow: 0 3px 10px rgba(0, 45, 92, 0.2);
}

.count-tag {
  background: rgba(0, 0, 0, 0.08);
  padding: 1px 7px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 700;
}

.filter-pill-btn.active .count-tag {
  background: rgba(255, 255, 255, 0.25);
  color: #ffffff;
}

/* Gallery Stack */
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

.photo-category-badge {
  position: absolute;
  top: 14px;
  left: 14px;
  background: rgba(8, 59, 102, 0.85);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  color: #ffffff;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  border: 1px solid rgba(255, 255, 255, 0.2);
  pointer-events: none;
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
  max-height: 82vh;
  object-fit: contain;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
}

.lightbox-info-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 12px;
}

.lightbox-category {
  background: rgba(212, 175, 55, 0.9);
  color: #ffffff;
  font-size: 0.82rem;
  font-weight: 700;
  padding: 4px 14px;
  border-radius: 20px;
}

.lightbox-counter {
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
  .facility-main-card {
    padding: 20px 16px 28px;
  }
  .filter-tabs-bar {
    gap: 6px;
  }
  .filter-pill-btn {
    font-size: 0.78rem;
    padding: 6px 10px;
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
    max-height: 72vh;
  }
}
</style>

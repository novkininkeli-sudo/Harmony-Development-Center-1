<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box facility-main-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? 'ការស្នាក់នៅ (Accommodation)' : 'Accommodation' }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="facility-header-section">
          <div class="header-badge">
            <BedDouble size="14" />
            <span>{{ lang === 'km' ? 'កន្លែងស្នាក់នៅ និងវីឡាប្រណីត' : 'VIP ACCOMMODATION & RETREAT VILLAS' }}</span>
          </div>
          <h1 class="facility-title">{{ lang === 'km' ? 'ការស្នាក់នៅ (Accommodation)' : 'Accommodation & Retreat Villas' }}</h1>
          <p class="facility-subtitle">{{ lang === 'km' ? 'វីឡាបុរាណ-ទំនើបចម្រុះរចនាបថប្រណីត ផ្ទះខ្មែរ ផ្ទះលង្វែក ផ្ទះឈីក ផ្ទះជប៉ុន និងផ្ទះបារាំង សម្រាប់វាគ្មិន សិក្ខាកាម គូស្វាមីភរិយា និងភ្ញៀវកិត្តិយស' : 'Boutique architectural suites and private luxury villas (Khmer, Longvek, Chic, Japanese, and French Colonial) tailored for restorative retreats, VIP delegations, and peaceful family living.' }}</p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Villa Quick Navigation Cards -->
        <div class="houses-showcase-grid">
          <router-link to="/accommodation/khmer-house" class="house-showcase-card">
            <div class="house-card-img-wrap">
              <img :src="khmerThumb" alt="The Khmer House" class="house-card-img" />
              <div class="house-card-badge">{{ lang === 'km' ? 'ផ្ទះខ្មែរ' : 'Khmer' }}</div>
            </div>
            <div class="house-card-body">
              <h4>{{ lang === 'km' ? 'ផ្ទះខ្មែរ' : 'The Khmer House' }}</h4>
              <p>{{ lang === 'km' ? 'ស្ថាបត្យកម្មឈើខ្មែរប្រណីត បែបបុរាណពិតៗ' : 'Traditional Khmer timber villa & garden veranda' }}</p>
              <span class="house-view-btn">{{ lang === 'km' ? 'ចូលមើលព័ត៌មានលម្អិត' : 'View Gallery & Details' }} &rarr;</span>
            </div>
          </router-link>

          <router-link to="/accommodation/longvek-house" class="house-showcase-card">
            <div class="house-card-img-wrap">
              <img :src="longvekThumb" alt="The Longvek House" class="house-card-img" />
              <div class="house-card-badge">{{ lang === 'km' ? 'ផ្ទះលង្វែក' : 'Longvek' }}</div>
            </div>
            <div class="house-card-body">
              <h4>{{ lang === 'km' ? 'ផ្ទះលង្វែក' : 'The Longvek House' }}</h4>
              <p>{{ lang === 'km' ? 'រចនាបថសម័យកាលលង្វែកដ៏រុងរឿង ធំទូលាយ' : 'Historic Longvek architectural residence' }}</p>
              <span class="house-view-btn">{{ lang === 'km' ? 'ចូលមើលព័ត៌មានលម្អិត' : 'View Gallery & Details' }} &rarr;</span>
            </div>
          </router-link>

          <router-link to="/accommodation/chic-house" class="house-showcase-card">
            <div class="house-card-img-wrap">
              <img :src="chicThumb" alt="The Chic House" class="house-card-img" />
              <div class="house-card-badge">{{ lang === 'km' ? 'ផ្ទះឈីក' : 'Chic' }}</div>
            </div>
            <div class="house-card-body">
              <h4>{{ lang === 'km' ? 'ផ្ទះឈីក' : 'The Chic House' }}</h4>
              <p>{{ lang === 'km' ? 'រចនាបថទាន់សម័យ Chic Minimalist ផាសុកភាព' : 'Contemporary chic aesthetics & sunlit living' }}</p>
              <span class="house-view-btn">{{ lang === 'km' ? 'ចូលមើលព័ត៌មានលម្អិត' : 'View Gallery & Details' }} &rarr;</span>
            </div>
          </router-link>

          <router-link to="/accommodation/japanese-house" class="house-showcase-card">
            <div class="house-card-img-wrap">
              <img :src="japanThumb" alt="The Japanese House" class="house-card-img" />
              <div class="house-card-badge">{{ lang === 'km' ? 'ផ្ទះជប៉ុន' : 'Japanese' }}</div>
            </div>
            <div class="house-card-body">
              <h4>{{ lang === 'km' ? 'ផ្ទះជប៉ុន' : 'The Japanese House' }}</h4>
              <p>{{ lang === 'km' ? 'រចនាបថជប៉ុន Zen សាមញ្ញ ជ្រះថ្លា និងស្ងប់ស្ងាត់' : 'Japanese Zen architecture with peaceful courtyards' }}</p>
              <span class="house-view-btn">{{ lang === 'km' ? 'ចូលមើលព័ត៌មានលម្អិត' : 'View Gallery & Details' }} &rarr;</span>
            </div>
          </router-link>

          <router-link to="/accommodation/french-house" class="house-showcase-card">
            <div class="house-card-img-wrap">
              <img :src="frenchThumb" alt="The French House" class="house-card-img" />
              <div class="house-card-badge">{{ lang === 'km' ? 'ផ្ទះបារាំង' : 'French' }}</div>
            </div>
            <div class="house-card-body">
              <h4>{{ lang === 'km' ? 'ផ្ទះបារាំង' : 'The French House' }}</h4>
              <p>{{ lang === 'km' ? 'ស្ថាបត្យកម្មអាណានិគមបារាំង ថ្លៃថ្នូរ និងល្អប្រណីត' : 'French colonial style suites & grand verandas' }}</p>
              <span class="house-view-btn">{{ lang === 'km' ? 'ចូលមើលព័ត៌មានលម្អិត' : 'View Gallery & Details' }} &rarr;</span>
            </div>
          </router-link>
        </div>

        <!-- 4. Category Filter Tabs for Gallery -->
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

        <!-- 5. Photo Gallery Stack -->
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
              
              <div class="photo-hover-pill">
                <ZoomIn size="18" />
                <span>{{ lang === 'km' ? 'ពង្រីករូបភាពធំ' : 'View Full Image' }}</span>
              </div>

              <div class="photo-category-badge">
                {{ lang === 'km' ? img.categoryKm : img.categoryEn }}
              </div>
            </div>
          </div>
        </div>

        <!-- 6. Inquiry Action Box -->
        <div class="booking-inquiry-box">
          <div class="booking-text">
            <h3>{{ lang === 'km' ? 'ត្រូវការកក់បន្ទប់ស្នាក់នៅ HDC Accommodation?' : 'Reserve Your Stay at HDC Accommodation' }}</h3>
            <p>{{ lang === 'km' ? 'សូមទំនាក់ទំនងមកកាន់ក្រុមការងារបដិសណ្ឋារកិច្ចរបស់យើងខ្ញុំដើម្បីទទួលបានតម្លៃពិសេស និងការទទួលស្វាគមន៍យ៉ាងកក់ក្តៅ។' : 'Contact our retreat hospitality desk for custom group bookings, executive retreats, and availability.' }}</p>
          </div>
          <button 
            type="button" 
            class="booking-cta-btn" 
            @click="openInquiryModal({ title: 'HDC Accommodation ការស្នាក់នៅ', type: 'accommodation' })"
          >
            <Send size="15" />
            <span>{{ lang === 'km' ? 'ទំនាក់ទំនងកក់បន្ទប់ឥឡូវនេះ' : 'Contact Reservation Desk' }}</span>
          </button>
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
              <button 
                class="lightbox-btn close-btn" 
                @click="closeModal" 
                :title="lang === 'km' ? 'បិទ' : 'Close'"
                aria-label="Close"
              >
                <X size="22" />
              </button>

              <button 
                v-if="displayedImages.length > 1"
                class="lightbox-btn nav-btn prev-btn" 
                @click="prevImage" 
                :title="lang === 'km' ? 'រូបមុន' : 'Previous'"
                aria-label="Previous image"
              >
                <ChevronLeft size="26" />
              </button>

              <div class="lightbox-image-wrap">
                <img 
                  :src="displayedImages[currentIdx]?.src" 
                  :alt="`Accommodation Photo ${currentIdx + 1}`" 
                  class="lightbox-full-img" 
                />
                
                <div class="lightbox-info-bar">
                  <span class="lightbox-category">
                    {{ lang === 'km' ? displayedImages[currentIdx]?.categoryKm : displayedImages[currentIdx]?.categoryEn }}
                  </span>
                  <span class="lightbox-counter">
                    {{ currentIdx + 1 }} / {{ displayedImages.length }}
                  </span>
                </div>
              </div>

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
import { BedDouble, ZoomIn, X, ChevronLeft, ChevronRight, Send } from 'lucide-vue-next';

// Khmer House
import khmerImg11 from '../../assets/images/8-Accoommendation/Khmer House/khmer-house-image-11.webp';
import khmerH1 from '../../assets/images/8-Accoommendation/Khmer House/khmer-house-1.webp';
import khmerH2 from '../../assets/images/8-Accoommendation/Khmer House/khmer-house-2.webp';
import khmer001 from '../../assets/images/8-Accoommendation/Khmer House/06.03.22.H.M 02.00_09_06_07.Still001.webp';
import khmer002 from '../../assets/images/8-Accoommendation/Khmer House/06.03.22.H.M 02.00_09_07_16.Still002.webp';
import khmer79 from '../../assets/images/8-Accoommendation/Khmer House/79 (2).webp';
import khmer82 from '../../assets/images/8-Accoommendation/Khmer House/82.webp';
import khmer85 from '../../assets/images/8-Accoommendation/Khmer House/85 (2).webp';

// Lung Vek House
import lungvek1 from '../../assets/images/8-Accoommendation/Lung Vek House/thai-house-1.webp';
import lungvek2 from '../../assets/images/8-Accoommendation/Lung Vek House/thai-house-2.webp';
import lungvek3 from '../../assets/images/8-Accoommendation/Lung Vek House/thai-house-3.webp';
import lungvek4 from '../../assets/images/8-Accoommendation/Lung Vek House/thai-house-4.webp';
import lungvek5 from '../../assets/images/8-Accoommendation/Lung Vek House/thai-house-5.webp';
import lungvek6 from '../../assets/images/8-Accoommendation/Lung Vek House/thai-house-6.webp';
import lungvek003 from '../../assets/images/8-Accoommendation/Lung Vek House/06.03.22.H.M 02.00_09_15_01.Still003.webp';
import lungvek004 from '../../assets/images/8-Accoommendation/Lung Vek House/06.03.22.H.M 02.00_09_16_03.Still004.webp';
import lungvek005 from '../../assets/images/8-Accoommendation/Lung Vek House/06.03.22.H.M 02.00_09_20_18.Still005.webp';
import lungvek006 from '../../assets/images/8-Accoommendation/Lung Vek House/06.03.22.H.M 02.00_09_22_14.Still006.webp';
import lungvek007 from '../../assets/images/8-Accoommendation/Lung Vek House/06.03.22.H.M 02.00_09_30_01.Still007.webp';
import lungvek88 from '../../assets/images/8-Accoommendation/Lung Vek House/88 (2).webp';
import lungvek97 from '../../assets/images/8-Accoommendation/Lung Vek House/97 (2).webp';
import lungvek98 from '../../assets/images/8-Accoommendation/Lung Vek House/98 (2).webp';

// French House & Villa
import frenchCottage from '../../assets/images/8-Accoommendation/French House/french-cottage.webp';
import french5 from '../../assets/images/8-Accoommendation/French House/french-house-5.webp';
import french1 from '../../assets/images/8-Accoommendation/French House/french-house-1.webp';
import french2 from '../../assets/images/8-Accoommendation/French House/french-house-2.webp';
import french3 from '../../assets/images/8-Accoommendation/French House/french-house-3.webp';
import french4 from '../../assets/images/8-Accoommendation/French House/french-house-4.webp';
import french6 from '../../assets/images/8-Accoommendation/French House/french-house-6.webp';
import french014 from '../../assets/images/8-Accoommendation/French House/06.03.22.H.M 02.00_07_53_16.Still014.webp';
import french015 from '../../assets/images/8-Accoommendation/French House/06.03.22.H.M 02.00_08_54_17.Still015.webp';
import french11 from '../../assets/images/8-Accoommendation/French House/11_1.webp';
import french19 from '../../assets/images/8-Accoommendation/French House/19 (2).webp';
import french23 from '../../assets/images/8-Accoommendation/French House/23 (2).webp';
import french297 from '../../assets/images/8-Accoommendation/French House/297116061_441249757922380_7967866097368597052_n.webp';
import frenchVilla78 from '../../assets/images/8-Accoommendation/Fench Vill/78 (2).webp';

// Japanese House
import japan1 from '../../assets/images/8-Accoommendation/Japanese house/japanese-house-1.webp';
import japan2 from '../../assets/images/8-Accoommendation/Japanese house/japanese-house-2.webp';
import japan3 from '../../assets/images/8-Accoommendation/Japanese house/japanese-house-3.webp';
import japan4 from '../../assets/images/8-Accoommendation/Japanese house/japanese-house-4.webp';
import japan5 from '../../assets/images/8-Accoommendation/Japanese house/japanese-house-5.webp';
import japan6 from '../../assets/images/8-Accoommendation/Japanese house/japanese-house-6.webp';
import japan008 from '../../assets/images/8-Accoommendation/Japanese house/06.03.22.H.M 02.00_09_32_19.Still008.webp';
import japan009 from '../../assets/images/8-Accoommendation/Japanese house/06.03.22.H.M 02.00_09_34_24.Still009.webp';
import japan010 from '../../assets/images/8-Accoommendation/Japanese house/06.03.22.H.M 02.00_09_38_12.Still010.webp';
import japan32 from '../../assets/images/8-Accoommendation/Japanese house/32 (2).webp';
import japan35 from '../../assets/images/8-Accoommendation/Japanese house/35 (2).webp';
import japan39 from '../../assets/images/8-Accoommendation/Japanese house/39_1.webp';
import japan44 from '../../assets/images/8-Accoommendation/Japanese house/44 (2).webp';
import japan53 from '../../assets/images/8-Accoommendation/Japanese house/53 (2).webp';

// Chic House
import chic2 from '../../assets/images/8-Accoommendation/Chic House/chic-house-2.webp';
import chic1 from '../../assets/images/8-Accoommendation/Chic House/chic-house-1.webp';
import chic3 from '../../assets/images/8-Accoommendation/Chic House/chic-house-3.webp';
import chic4 from '../../assets/images/8-Accoommendation/Chic House/chic-house-4.webp';
import chic5 from '../../assets/images/8-Accoommendation/Chic House/chic-house-5.webp';
import chic6 from '../../assets/images/8-Accoommendation/Chic House/chic-house-6.webp';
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

const khmerThumb = khmerImg11;
const longvekThumb = lungvek1;
const chicThumb = chic2;
const japanThumb = japan1;
const frenchThumb = frenchCottage;

const { t, lang, openInquiryModal } = useLanguage();

const categories = [
  { id: 'all', nameKm: 'ទាំងអស់', nameEn: 'All Accommodation' },
  { id: 'khmer', nameKm: 'ផ្ទះខ្មែរបុរាណ', nameEn: 'Khmer House' },
  { id: 'lungvek', nameKm: 'ផ្ទះលង្វែក', nameEn: 'Longvek House' },
  { id: 'chic', nameKm: 'ផ្ទះឈីក', nameEn: 'Chic House' },
  { id: 'japanese', nameKm: 'ផ្ទះជប៉ុន', nameEn: 'Japanese House' },
  { id: 'french', nameKm: 'ផ្ទះបារាំង & វីឡា', nameEn: 'French House & Villa' },
  { id: 'outdoor', nameKm: 'ទេសភាពជុំវិញ', nameEn: 'Outdoor & Grounds' }
];

const allGalleryImages = [
  // Khmer House
  { id: 'k1', src: khmerImg11, catId: 'khmer', categoryKm: 'ផ្ទះខ្មែរបុរាណ', categoryEn: 'Khmer House' },
  { id: 'k2', src: khmerH1, catId: 'khmer', categoryKm: 'ផ្ទះខ្មែរបុរាណ', categoryEn: 'Khmer House' },
  { id: 'k3', src: khmerH2, catId: 'khmer', categoryKm: 'ផ្ទះខ្មែរបុរាណ', categoryEn: 'Khmer House' },
  { id: 'k4', src: khmer82, catId: 'khmer', categoryKm: 'ផ្ទះខ្មែរបុរាណ', categoryEn: 'Khmer House' },
  { id: 'k5', src: khmer85, catId: 'khmer', categoryKm: 'ផ្ទះខ្មែរបុរាណ', categoryEn: 'Khmer House' },
  { id: 'k6', src: khmer79, catId: 'khmer', categoryKm: 'ផ្ទះខ្មែរបុរាណ', categoryEn: 'Khmer House' },
  { id: 'k7', src: khmer001, catId: 'khmer', categoryKm: 'ផ្ទះខ្មែរបុរាណ', categoryEn: 'Khmer House' },
  { id: 'k8', src: khmer002, catId: 'khmer', categoryKm: 'ផ្ទះខ្មែរបុរាណ', categoryEn: 'Khmer House' },

  // Lung Vek House
  { id: 'lv1', src: lungvek1, catId: 'lungvek', categoryKm: 'ផ្ទះលង្វែក', categoryEn: 'Longvek House' },
  { id: 'lv2', src: lungvek3, catId: 'lungvek', categoryKm: 'ផ្ទះលង្វែក', categoryEn: 'Longvek House' },
  { id: 'lv3', src: lungvek2, catId: 'lungvek', categoryKm: 'ផ្ទះលង្វែក', categoryEn: 'Longvek House' },
  { id: 'lv4', src: lungvek4, catId: 'lungvek', categoryKm: 'ផ្ទះលង្វែក', categoryEn: 'Longvek House' },
  { id: 'lv5', src: lungvek5, catId: 'lungvek', categoryKm: 'ផ្ទះលង្វែក', categoryEn: 'Longvek House' },
  { id: 'lv6', src: lungvek6, catId: 'lungvek', categoryKm: 'ផ្ទះលង្វែក', categoryEn: 'Longvek House' },
  { id: 'lv7', src: lungvek88, catId: 'lungvek', categoryKm: 'ផ្ទះលង្វែក', categoryEn: 'Longvek House' },
  { id: 'lv8', src: lungvek97, catId: 'lungvek', categoryKm: 'ផ្ទះលង្វែក', categoryEn: 'Longvek House' },
  { id: 'lv9', src: lungvek98, catId: 'lungvek', categoryKm: 'ផ្ទះលង្វែក', categoryEn: 'Longvek House' },
  { id: 'lv10', src: lungvek003, catId: 'lungvek', categoryKm: 'ផ្ទះលង្វែក', categoryEn: 'Longvek House' },
  { id: 'lv11', src: lungvek004, catId: 'lungvek', categoryKm: 'ផ្ទះលង្វែក', categoryEn: 'Longvek House' },
  { id: 'lv12', src: lungvek005, catId: 'lungvek', categoryKm: 'ផ្ទះលង្វែក', categoryEn: 'Longvek House' },
  { id: 'lv13', src: lungvek006, catId: 'lungvek', categoryKm: 'ផ្ទះលង្វែក', categoryEn: 'Longvek House' },
  { id: 'lv14', src: lungvek007, catId: 'lungvek', categoryKm: 'ផ្ទះលង្វែក', categoryEn: 'Longvek House' },

  // Chic House
  { id: 'c1', src: chic2, catId: 'chic', categoryKm: 'ផ្ទះឈីក', categoryEn: 'Chic House' },
  { id: 'c2', src: chic1, catId: 'chic', categoryKm: 'ផ្ទះឈីក', categoryEn: 'Chic House' },
  { id: 'c3', src: chic3, catId: 'chic', categoryKm: 'ផ្ទះឈីក', categoryEn: 'Chic House' },
  { id: 'c4', src: chic4, catId: 'chic', categoryKm: 'ផ្ទះឈីក', categoryEn: 'Chic House' },
  { id: 'c5', src: chic5, catId: 'chic', categoryKm: 'ផ្ទះឈីក', categoryEn: 'Chic House' },
  { id: 'c6', src: chic6, catId: 'chic', categoryKm: 'ផ្ទះឈីក', categoryEn: 'Chic House' },
  { id: 'c7', src: chic48, catId: 'chic', categoryKm: 'ផ្ទះឈីក', categoryEn: 'Chic House' },
  { id: 'c8', src: chic011, catId: 'chic', categoryKm: 'ផ្ទះឈីក', categoryEn: 'Chic House' },
  { id: 'c9', src: chic012, catId: 'chic', categoryKm: 'ផ្ទះឈីក', categoryEn: 'Chic House' },

  // Japanese House
  { id: 'j1', src: japan1, catId: 'japanese', categoryKm: 'ផ្ទះជប៉ុន', categoryEn: 'Japanese House' },
  { id: 'j2', src: japan2, catId: 'japanese', categoryKm: 'ផ្ទះជប៉ុន', categoryEn: 'Japanese House' },
  { id: 'j3', src: japan3, catId: 'japanese', categoryKm: 'ផ្ទះជប៉ុន', categoryEn: 'Japanese House' },
  { id: 'j4', src: japan4, catId: 'japanese', categoryKm: 'ផ្ទះជប៉ុន', categoryEn: 'Japanese House' },
  { id: 'j5', src: japan5, catId: 'japanese', categoryKm: 'ផ្ទះជប៉ុន', categoryEn: 'Japanese House' },
  { id: 'j6', src: japan6, catId: 'japanese', categoryKm: 'ផ្ទះជប៉ុន', categoryEn: 'Japanese House' },
  { id: 'j7', src: japan32, catId: 'japanese', categoryKm: 'ផ្ទះជប៉ុន', categoryEn: 'Japanese House' },
  { id: 'j8', src: japan35, catId: 'japanese', categoryKm: 'ផ្ទះជប៉ុន', categoryEn: 'Japanese House' },
  { id: 'j9', src: japan39, catId: 'japanese', categoryKm: 'ផ្ទះជប៉ុន', categoryEn: 'Japanese House' },
  { id: 'j10', src: japan44, catId: 'japanese', categoryKm: 'ផ្ទះជប៉ុន', categoryEn: 'Japanese House' },
  { id: 'j11', src: japan53, catId: 'japanese', categoryKm: 'ផ្ទះជប៉ុន', categoryEn: 'Japanese House' },
  { id: 'j12', src: japan008, catId: 'japanese', categoryKm: 'ផ្ទះជប៉ុន', categoryEn: 'Japanese House' },
  { id: 'j13', src: japan009, catId: 'japanese', categoryKm: 'ផ្ទះជប៉ុន', categoryEn: 'Japanese House' },
  { id: 'j14', src: japan010, catId: 'japanese', categoryKm: 'ផ្ទះជប៉ុន', categoryEn: 'Japanese House' },

  // French House
  { id: 'f1', src: frenchCottage, catId: 'french', categoryKm: 'ផ្ទះបារាំង & វីឡា', categoryEn: 'French House & Villa' },
  { id: 'f2', src: french5, catId: 'french', categoryKm: 'ផ្ទះបារាំង & វីឡា', categoryEn: 'French House & Villa' },
  { id: 'f3', src: french1, catId: 'french', categoryKm: 'ផ្ទះបារាំង & វីឡា', categoryEn: 'French House & Villa' },
  { id: 'f4', src: french2, catId: 'french', categoryKm: 'ផ្ទះបារាំង & វីឡា', categoryEn: 'French House & Villa' },
  { id: 'f5', src: french3, catId: 'french', categoryKm: 'ផ្ទះបារាំង & វីឡា', categoryEn: 'French House & Villa' },
  { id: 'f6', src: french4, catId: 'french', categoryKm: 'ផ្ទះបារាំង & វីឡា', categoryEn: 'French House & Villa' },
  { id: 'f7', src: french6, catId: 'french', categoryKm: 'ផ្ទះបារាំង & វីឡា', categoryEn: 'French House & Villa' },
  { id: 'f8', src: french11, catId: 'french', categoryKm: 'ផ្ទះបារាំង & វីឡា', categoryEn: 'French House & Villa' },
  { id: 'f9', src: french19, catId: 'french', categoryKm: 'ផ្ទះបារាំង & វីឡា', categoryEn: 'French House & Villa' },
  { id: 'f10', src: french23, catId: 'french', categoryKm: 'ផ្ទះបារាំង & វីឡា', categoryEn: 'French House & Villa' },
  { id: 'f11', src: frenchVilla78, catId: 'french', categoryKm: 'ផ្ទះបារាំង & វីឡា', categoryEn: 'French House & Villa' },
  { id: 'f12', src: french014, catId: 'french', categoryKm: 'ផ្ទះបារាំង & វីឡា', categoryEn: 'French House & Villa' },
  { id: 'f13', src: french015, catId: 'french', categoryKm: 'ផ្ទះបារាំង & វីឡា', categoryEn: 'French House & Villa' },
  { id: 'f14', src: french297, catId: 'french', categoryKm: 'ផ្ទះបារាំង & វីឡា', categoryEn: 'French House & Villa' },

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
  document.body.style.overflow = 'hidden';
};

const closeModal = () => {
  isModalOpen.value = false;
  document.body.style.overflow = '';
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

onMounted(() => window.addEventListener('keydown', handleKeyDown));
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown);
  document.body.style.overflow = '';
});
</script>

<style scoped>
.page-layout-grid {
  display: grid;
  grid-template-columns: 280px 1fr 280px;
  gap: 20px;
  align-items: start;
  margin-top: 20px;
  margin-bottom: 40px;
}

@media (max-width: 1200px) {
  .page-layout-grid {
    grid-template-columns: 260px 1fr;
  }
}

@media (max-width: 900px) {
  .page-layout-grid {
    grid-template-columns: 1fr;
  }
}

.main-content-pane {
  min-width: 0;
}

.facility-main-card {
  background: #ffffff;
  border-radius: 12px;
  padding: 28px;
  box-shadow: 0 4px 16px rgba(0, 45, 92, 0.06);
  border: 1px solid rgba(0, 45, 92, 0.08);
}

.breadcrumb-trail {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 0.85rem;
  color: #64748b;
  margin-bottom: 20px;
}

.breadcrumb-trail a {
  color: var(--primary-blue, #002d5c);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.breadcrumb-trail a:hover {
  color: var(--accent-gold, #c5a059);
}

.crumb-sep {
  color: #cbd5e1;
}

.active-crumb {
  color: #0f172a;
  font-weight: 600;
}

.facility-header-section {
  margin-bottom: 24px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #fdf8ed;
  color: #966e1e;
  border: 1px solid rgba(197, 160, 89, 0.3);
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 12px;
}

.facility-title {
  font-size: 1.65rem;
  font-weight: 800;
  color: var(--primary-blue, #002d5c);
  line-height: 1.35;
  margin-bottom: 10px;
}

.facility-subtitle {
  font-size: 0.96rem;
  color: #475569;
  line-height: 1.65;
  margin-bottom: 16px;
}

.gold-divider {
  width: 60px;
  height: 3px;
  background: linear-gradient(90deg, #c5a059, #dfba73);
  border-radius: 2px;
}

/* Houses Showcase Cards */
.houses-showcase-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  margin-bottom: 30px;
}

.house-showcase-card {
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  overflow: hidden;
  text-decoration: none;
  transition: all 0.25s ease;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);
}

.house-showcase-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(0, 45, 92, 0.12);
  border-color: var(--accent-gold, #c5a059);
}

.house-card-img-wrap {
  position: relative;
  height: 140px;
  background: #f1f5f9;
  overflow: hidden;
}

.house-card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.35s ease;
}

.house-showcase-card:hover .house-card-img {
  transform: scale(1.05);
}

.house-card-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: rgba(0, 45, 92, 0.85);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 4px;
  letter-spacing: 0.3px;
}

.house-card-body {
  padding: 14px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.house-card-body h4 {
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--primary-blue, #002d5c);
  margin-bottom: 6px;
}

.house-card-body p {
  font-size: 0.82rem;
  color: #64748b;
  line-height: 1.45;
  margin-bottom: 12px;
  flex: 1;
}

.house-view-btn {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--accent-gold-dark, #a88132);
  transition: color 0.2s;
}

/* Category Filter Tabs Bar */
.filter-tabs-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
  padding-bottom: 14px;
  border-bottom: 1px solid #f1f5f9;
}

.filter-pill-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  color: #475569;
  padding: 7px 14px;
  border-radius: 20px;
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.filter-pill-btn:hover {
  background: #e2e8f0;
  color: #0f172a;
}

.filter-pill-btn.active {
  background: var(--primary-blue, #002d5c);
  border-color: var(--primary-blue, #002d5c);
  color: #ffffff;
}

.count-tag {
  background: rgba(0, 0, 0, 0.1);
  padding: 1px 7px;
  border-radius: 10px;
  font-size: 0.72rem;
}

.filter-pill-btn.active .count-tag {
  background: rgba(255, 255, 255, 0.25);
  color: #ffffff;
}

/* Photo Gallery Stack */
.gallery-stack {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.gallery-photo-card {
  width: 100%;
}

.photo-frame {
  position: relative;
  width: 100%;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  background: #f1f5f9;
}

.gallery-photo-img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.photo-frame:hover .gallery-photo-img {
  transform: scale(1.015);
}

.photo-hover-pill {
  position: absolute;
  bottom: 16px;
  right: 16px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(0, 45, 92, 0.85);
  backdrop-filter: blur(4px);
  color: #ffffff;
  padding: 8px 16px;
  border-radius: 30px;
  font-size: 0.84rem;
  font-weight: 600;
  opacity: 0;
  transform: translateY(8px);
  transition: all 0.25s ease;
  pointer-events: none;
}

.photo-frame:hover .photo-hover-pill {
  opacity: 1;
  transform: translateY(0);
}

.photo-category-badge {
  position: absolute;
  top: 14px;
  left: 14px;
  background: rgba(15, 23, 42, 0.75);
  backdrop-filter: blur(4px);
  color: #ffffff;
  font-size: 0.76rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 6px;
}

.booking-inquiry-box {
  margin-top: 36px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  background: linear-gradient(135deg, #002d5c 0%, #0a407c 100%);
  color: #ffffff;
  padding: 24px 28px;
  border-radius: 12px;
}

@media (max-width: 640px) {
  .booking-inquiry-box {
    flex-direction: column;
    text-align: center;
  }
}

.booking-text h3 {
  font-size: 1.15rem;
  font-weight: 700;
  color: #fce7b2;
  margin-bottom: 6px;
}

.booking-text p {
  font-size: 0.88rem;
  color: #e2e8f0;
}

.booking-cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #d4af37, #b8860b);
  color: #ffffff;
  border: none;
  padding: 12px 22px;
  border-radius: 8px;
  font-size: 0.92rem;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s ease;
}

.booking-cta-btn:hover {
  background: linear-gradient(135deg, #e6c250, #c99718);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(184, 134, 11, 0.4);
}

/* Lightbox Modal */
.lightbox-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.92);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 20px;
}

.lightbox-container {
  position: relative;
  max-width: 90vw;
  max-height: 90vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.lightbox-image-wrap {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.lightbox-full-img {
  max-width: 85vw;
  max-height: 82vh;
  object-fit: contain;
  border-radius: 6px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
}

.lightbox-info-bar {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 10px;
  color: #e2e8f0;
  font-size: 0.85rem;
  font-weight: 600;
}

.lightbox-category {
  color: var(--accent-gold, #c5a059);
}

.lightbox-btn {
  position: absolute;
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: #ffffff;
  border-radius: 50%;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  z-index: 10;
}

.lightbox-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: scale(1.08);
}

.close-btn {
  top: -50px;
  right: 0;
}

.prev-btn {
  left: -60px;
}

.next-btn {
  right: -60px;
}

@media (max-width: 768px) {
  .prev-btn { left: 10px; }
  .next-btn { right: 10px; }
  .close-btn { top: -45px; right: 10px; }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

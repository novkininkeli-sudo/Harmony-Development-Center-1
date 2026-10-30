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
          <router-link to="/facilities/restaurant-cafe/cc-mart">{{ lang === 'km' ? 'ការលក់រាយ' : 'Retail' }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? 'រំដួល ម្លិះរួត' : 'Romduol Mlis Ruot' }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="facility-header-section">
          <div class="header-badge">
            <Sparkles size="14" />
            <span>{{ lang === 'km' ? 'ស្នាដៃប្រណិត រក្សាប្រលឹងវប្បធម៌ខ្មែរ' : 'AUTHENTIC CULTURE CONNECTED WITH EXQUISITE CRAFT' }}</span>
          </div>
          <h1 class="facility-title">{{ lang === 'km' ? 'រំដួលម្លិះរួត (Romduol Mlis Ruot)' : 'Romduol Mlis Ruot • Authentic Khmer Craft' }}</h1>
          
          <div class="facility-story-wrap">
            <template v-if="lang === 'km'">
              <p class="facility-lead-para">
                <strong>រំដួលម្លិះរួត</strong> ជាហាងលក់វត្ថុអនុស្សាវរីយ៍ធ្វើដោយដៃកូនខ្មែរពិតប្រាកដ ដែលស្នាដៃនីមួយៗបង្កប់នូវអត្តសញ្ញាណជាតិ សោភ័ណភាព និងភាពថ្លៃថ្នូរនៃវប្បធម៌ខ្មែរ។ ផលិតផលទាំងអស់ត្រូវបានបង្កើតឡើងដោយយកចិត្តទុកដាក់ និងភាពម៉ត់ចត់ ព្រមទាំងបង្កប់នូវក្តីស្រឡាញ់ចំពោះសិល្បៈខ្មែរ ដើម្បីនាំមកជូននូវស្នាដៃដ៏ប្រណិត ទាន់សម័យ និងមានតម្លៃ ស័ក្តិសមសម្រាប់មនុស្សគ្រប់រូប។
              </p>
              <p class="facility-sub-para">
                លើសពីនេះ រំដួលម្លិះរួត ក៏ជាផ្នែកមួយក្នុងការចូលរួមថែរក្សា ផ្សព្វផ្សាយ និងលើកតម្កើងកេរមរតកសិល្បៈ និងវប្បធម៌ខ្មែរដូនតា ឱ្យបន្តស្ថិតស្ថេរ និងរីកចម្រើនតទៅមុខ។
              </p>
            </template>
            <template v-else>
              <p class="facility-lead-para">
                <strong>Romduol Mlis Ruot</strong> is where the soul of Khmer heritage meets the art of exquisite craftsmanship. Each handcrafted piece, created by Cambodian artisans, embodies our cultural identity, timeless elegance, and ancestral artistry. Blending tradition with modern sophistication, we transform our heritage into treasures to cherish. More than souvenirs, every creation tells a Khmer story, preserving the beauty of our culture for generations to come.
              </p>
            </template>
          </div>

          <div class="gold-divider"></div>
        </header>

        <!-- 3. Key Highlights -->
        <div class="venue-highlights-grid">
          <div class="highlight-item">
            <CheckCircle2 size="16" class="hl-ico" />
            <span>{{ lang === 'km' ? 'ស្នាដៃធ្វើដោយដៃកូនខ្មែរពិតប្រាកដ ១០០%' : '100% Handcrafted by Cambodian Artisans' }}</span>
          </div>
          <div class="highlight-item">
            <CheckCircle2 size="16" class="hl-ico" />
            <span>{{ lang === 'km' ? 'បង្កប់នូវអត្តសញ្ញាណជាតិ សោភ័ណភាព និងភាពថ្លៃថ្នូរ' : 'Embodying Cultural Identity, Timeless Elegance & Dignity' }}</span>
          </div>
          <div class="highlight-item">
            <CheckCircle2 size="16" class="hl-ico" />
            <span>{{ lang === 'km' ? 'ផលិតផលប្រណិត ទាន់សម័យ និងមានតម្លៃស័ក្តិសមសម្រាប់មនុស្សគ្រប់រូប' : 'Exquisite & Modern Treasures for Cherishing' }}</span>
          </div>
          <div class="highlight-item">
            <CheckCircle2 size="16" class="hl-ico" />
            <span>{{ lang === 'km' ? 'ចូលរួមថែរក្សា ផ្សព្វផ្សាយ និងលើកតម្កើងកេរមរតកសិល្បៈខ្មែរដូនតា' : 'Preserving & Elevating Ancestral Khmer Heritage' }}</span>
          </div>
        </div>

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
                :alt="`Malisrout Photo ${idx + 1}`" 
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

        <!-- 5. Inquiry Action Box -->
        <div class="booking-inquiry-box">
          <div class="booking-text">
            <h3>{{ lang === 'km' ? 'ចាប់អារម្មណ៍វត្ថុអនុស្សាវរីយ៍ ឬស្នាដៃសិល្បៈនៅរំដួលម្លិះរួត?' : 'Interested in Handcrafted Treasures at Romduol Mlis Ruot?' }}</h3>
            <p>{{ lang === 'km' ? 'សូមទំនាក់ទំនងមកកាន់យើងខ្ញុំដើម្បីសាកសួរព័ត៌មានបន្ថែម ឬជាវវត្ថុអនុស្សាវរីយ៍ដ៏ប្រណិតសម្រាប់ខ្លួនឯង និងមនុស្សជាទីស្រឡាញ់។' : 'Contact our team to discover our curated collection of authentic Khmer artisan creations, souvenirs, and gifts.' }}</p>
          </div>
          <button 
            type="button" 
            class="booking-cta-btn" 
            @click="openInquiryModal({ title: 'Romduol Mlis Ruot រំដួលម្លិះរួត', type: 'retail' })"
          >
            <Send size="15" />
            <span>{{ lang === 'km' ? 'ទំនាក់ទំនងសាកសួរ ឬជាវឥឡូវនេះ' : 'Inquire / Order Now' }}</span>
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
                v-if="galleryImages.length > 1"
                class="lightbox-btn nav-btn prev-btn" 
                @click="prevImage" 
                :title="lang === 'km' ? 'រូបមុន' : 'Previous'"
                aria-label="Previous image"
              >
                <ChevronUp size="26" />
              </button>

              <div class="lightbox-content">
                <img 
                  :src="galleryImages[currentIdx].src" 
                  :alt="`Malisrout Photo ${currentIdx + 1}`" 
                  class="lightbox-img" 
                />
                <div class="lightbox-counter">
                  {{ currentIdx + 1 }} / {{ galleryImages.length }}
                </div>
              </div>

              <button 
                v-if="galleryImages.length > 1"
                class="lightbox-btn nav-btn next-btn" 
                @click="nextImage" 
                :title="lang === 'km' ? 'រូបបន្ទាប់' : 'Next'"
                aria-label="Next image"
              >
                <ChevronDown size="26" />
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
import { ref, computed, watch, onMounted, onUnmounted } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { Sparkles, ZoomIn, X, ChevronUp, ChevronDown, CheckCircle2, Send } from 'lucide-vue-next';

// 1. Bilingual posters (Khmer + English text)
import posterBilingual1 from '../../assets/images/restaurant-cafe/malisrout/RJ0001-RodoulJasmine-Poster-04.png';
import posterBilingual2 from '../../assets/images/restaurant-cafe/malisrout/RJ0001-RodoulJasmine-Poster2-A-04.png';

// 2. Khmer-only posters
import posterKm1 from '../../assets/images/restaurant-cafe/malisrout/RJ0001-RodoulJasmine-Poster-05.png';
import posterKm2 from '../../assets/images/restaurant-cafe/malisrout/RJ0001-RodoulJasmine-Poster2-A-05.png';

// 3. English-only posters
import posterEn1 from '../../assets/images/restaurant-cafe/malisrout/RJ0001-RodoulJasmine-Poster-06.png';
import posterEn2 from '../../assets/images/restaurant-cafe/malisrout/RJ0001-RodoulJasmine-Poster2-A-06.png';

const { t, lang, openInquiryModal } = useLanguage();

// Khmer image collection
const khmerImages = [
  { src: posterKm1, title: 'រំដួលម្លិះរួត - ផ្ទាំងរូបភាពភាសាខ្មែរ (តាំងគ្រឿងអលង្ការ)' },
  { src: posterKm2, title: 'រំដួលម្លិះរួត - ផ្ទាំងរូបភាពភាសាខ្មែរ (សំពត់សូត្រខ្មែរ)' },
  { src: posterBilingual1, title: 'រំដួលម្លិះរួត - ស្នាដៃប្រណិត រក្សាព្រលឹងវប្បធម៌ខ្មែរ' },
  { src: posterBilingual2, title: 'រំដួលម្លិះរួត - ស្នាដៃសូត្រប្រណិតវប្បធម៌ខ្មែរ' }
];

// English image collection
const englishImages = [
  { src: posterEn1, title: 'Romdoul MlisRuot - English Poster (Jewelry Display)' },
  { src: posterEn2, title: 'Romdoul MlisRuot - English Poster (Khmer Silk)' },
  { src: posterBilingual1, title: 'Romdoul MlisRuot - Authentic Culture Connected With Exquisite Craft' },
  { src: posterBilingual2, title: 'Romdoul MlisRuot - Exquisite Khmer Silk Craft' }
];

const galleryImages = computed(() => {
  return lang.value === 'km' ? khmerImages : englishImages;
});

const isModalOpen = ref(false);
const currentIdx = ref(0);

watch(lang, () => {
  if (currentIdx.value >= galleryImages.value.length) {
    currentIdx.value = 0;
  }
});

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
  currentIdx.value = (currentIdx.value + 1) % galleryImages.value.length;
};

const prevImage = () => {
  currentIdx.value = (currentIdx.value - 1 + galleryImages.value.length) % galleryImages.value.length;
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
  margin-bottom: 14px;
}

.facility-story-wrap {
  margin-bottom: 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.facility-lead-para,
.facility-sub-para {
  font-size: 0.98rem;
  color: #334155;
  line-height: 1.75;
  margin: 0;
  text-align: justify;
}

.facility-lead-para strong {
  color: var(--primary-blue, #002d5c);
  font-weight: 700;
}

.gold-divider {
  width: 60px;
  height: 3px;
  background: linear-gradient(90deg, #c5a059, #dfba73);
  border-radius: 2px;
}

.venue-highlights-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 12px;
  margin-bottom: 28px;
  background: #f8fafc;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
}

.highlight-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.88rem;
  color: #334155;
  font-weight: 500;
}

.hl-ico {
  color: #10b981;
  flex-shrink: 0;
}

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
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
  border: 1px solid #e2e8f0;
  cursor: pointer;
  background: #f1f5f9;
  line-height: 0;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.photo-frame:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 45, 92, 0.15);
}

.photo-frame:focus-visible {
  outline: 3px solid var(--accent-gold, #c5a059);
  outline-offset: 2px;
}

.gallery-photo-img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.photo-frame:hover .gallery-photo-img {
  transform: scale(1.02);
}

.photo-hover-pill {
  position: absolute;
  bottom: 16px;
  right: 16px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(0, 45, 92, 0.85);
  backdrop-filter: blur(4px);
  color: #ffffff;
  padding: 8px 14px;
  border-radius: 30px;
  font-size: 0.82rem;
  font-weight: 600;
  opacity: 0;
  transform: translateY(8px);
  transition: all 0.25s ease;
  pointer-events: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.photo-frame:hover .photo-hover-pill {
  opacity: 1;
  transform: translateY(0);
}

.booking-inquiry-box {
  margin-top: 36px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border: 1px solid #cbd5e1;
  border-left: 4px solid var(--accent-gold, #c5a059);
  border-radius: 8px;
  padding: 22px 26px;
}

@media (max-width: 640px) {
  .booking-inquiry-box {
    flex-direction: column;
    align-items: flex-start;
  }
}

.booking-text h3 {
  font-size: 1.15rem;
  color: var(--primary-blue, #002d5c);
  margin-bottom: 6px;
  font-weight: 700;
}

.booking-text p {
  font-size: 0.88rem;
  color: #64748b;
  line-height: 1.5;
  margin: 0;
}

.booking-cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, var(--accent-red, #dc2626) 0%, #b91c1c 100%);
  color: #ffffff;
  border: none;
  padding: 11px 22px;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  box-shadow: 0 3px 10px rgba(220, 38, 38, 0.25);
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.booking-cta-btn:hover {
  background: linear-gradient(135deg, #b91c1c 0%, #991b1b 100%);
  transform: translateY(-1px);
  box-shadow: 0 5px 14px rgba(220, 38, 38, 0.35);
}

/* Lightbox Modal */
.lightbox-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(10, 15, 30, 0.92);
  backdrop-filter: blur(8px);
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.lightbox-container {
  position: relative;
  max-width: 95vw;
  max-height: 95vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.lightbox-content {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 100%;
  max-height: 90vh;
}

.lightbox-img {
  max-width: 90vw;
  max-height: 85vh;
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.6);
}

.lightbox-counter {
  margin-top: 10px;
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.85rem;
  font-weight: 500;
  letter-spacing: 1px;
}

.lightbox-btn {
  position: absolute;
  background: rgba(255, 255, 255, 0.15);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 50%;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  z-index: 10;
}

.lightbox-btn:hover {
  background: rgba(255, 255, 255, 0.35);
  transform: scale(1.08);
}

.close-btn {
  top: -50px;
  right: 0;
}

@media (max-width: 768px) {
  .close-btn {
    top: 10px;
    right: 10px;
    background: rgba(0, 0, 0, 0.6);
  }
}

.prev-btn {
  left: -60px;
}

.next-btn {
  right: -60px;
}

@media (max-width: 900px) {
  .prev-btn {
    left: 10px;
    background: rgba(0, 0, 0, 0.5);
  }
  .next-btn {
    right: 10px;
    background: rgba(0, 0, 0, 0.5);
  }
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

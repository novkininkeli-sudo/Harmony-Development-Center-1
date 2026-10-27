<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box facility-main-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/accommodation">{{ lang === 'km' ? 'ការស្នាក់នៅ' : 'Accommodation' }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? 'ផ្ទះកូនកំលោះ' : "Groom's House" }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="facility-header-section">
          <div class="header-badge">
            <BedDouble size="14" />
            <span>{{ lang === 'km' ? 'ការស្នាក់នៅ និងវីឡាពិសេស' : 'SPECIAL ACCOMMODATION & SUITE' }}</span>
          </div>
          <h1 class="facility-title">{{ lang === 'km' ? 'ផ្ទះកូនកំលោះ (Groom\'s House)' : "Groom's House (Bridal & Groom Suite)" }}</h1>
          <p class="facility-subtitle">
            {{ lang === 'km' 
              ? 'ផ្ទះកូនកំលោះ ត្រូវបានរចនាឡើងយ៉ាងប្រណីតសម្រាប់កូនកំលោះ និងក្រុមគ្រួសារ ត្រៀមខ្លួនសម្រាប់ថ្ងៃមង្គលការដ៏មហោឡារិក ជាមួយនឹងបរិក្ខារទំនើប ផាសុកភាព និងឯកជនភាពកម្រិតខ្ពស់។' 
              : 'The Groom\'s House is an exclusively appointed suite designed for the groom and family preparations, offering luxurious comfort, serene surroundings, and premium retreat amenities.' 
            }}
          </p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Key Highlights -->
        <div class="venue-highlights-grid">
          <div class="highlight-item">
            <CheckCircle2 size="16" class="hl-ico" />
            <span>{{ lang === 'km' ? 'កន្លែងត្រៀមខ្លួន និងតុបតែងកាយសម្រាប់កូនកំលោះក្នុងថ្ងៃពិសេស' : 'Dedicated Groom Prep & Styling Suite' }}</span>
          </div>
          <div class="highlight-item">
            <CheckCircle2 size="16" class="hl-ico" />
            <span>{{ lang === 'km' ? 'បន្ទប់គេងប្រណីត បន្ទប់ទទួលភ្ញៀវទូលាយ និងបរិក្ខារទំនើប' : 'Master Bedroom & Spacious Living Lounge' }}</span>
          </div>
          <div class="highlight-item">
            <CheckCircle2 size="16" class="hl-ico" />
            <span>{{ lang === 'km' ? 'ទេសភាពស្ងប់ស្ងាត់ ធម្មជាតិស្រស់បំព្រង និងឯកជនភាពខ្ពស់' : 'Tranquil Natural Setting & Total Privacy' }}</span>
          </div>
          <div class="highlight-item">
            <CheckCircle2 size="16" class="hl-ico" />
            <span>{{ lang === 'km' ? 'សេវាកម្មបម្រើបដិសណ្ឋារកិច្ច និងជំនួយការពិធីការពេញលេញ' : 'VIP Hospitality & Wedding Protocol Assistance' }}</span>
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
                :alt="`Groom's House Photo ${idx + 1}`" 
                class="gallery-photo-img" 
                :loading="idx < 2 ? 'eager' : 'lazy'"
                :fetchpriority="idx === 0 ? 'high' : 'auto'"
                decoding="async"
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
            <h3>{{ lang === 'km' ? 'កក់ផ្ទះកូនកំលោះសម្រាប់ថ្ងៃមង្គលការ ឬការស្នាក់នៅ?' : "Book Groom's House for Your Wedding or Retreat?" }}</h3>
            <p>{{ lang === 'km' ? 'សូមទំនាក់ទំនងមកកាន់ក្រុមការងារ HDC ដើម្បីទទួលបានព័ត៌មានលម្អិត និងកញ្ចប់តម្លៃពិសេស។' : "Contact our reservations team for availability, wedding packages, and customized retreat stays." }}</p>
          </div>
          <button 
            type="button" 
            class="booking-cta-btn" 
            @click="openInquiryModal({ title: 'ផ្ទះកូនកំលោះ Groom\'s House', type: 'accommodation' })"
          >
            <Send size="15" />
            <span>{{ lang === 'km' ? 'ទាក់ទងកក់បន្ទប់' : 'Inquire & Reserve' }}</span>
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
                v-if="galleryImages.length > 1"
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
                  :src="galleryImages[currentIdx]?.src" 
                  :alt="`Groom's House Photo ${currentIdx + 1}`" 
                  class="lightbox-full-img" 
                />
                
                <!-- Image Counter -->
                <div class="lightbox-counter">
                  {{ currentIdx + 1 }} / {{ galleryImages.length }}
                </div>
              </div>

              <!-- Next Button -->
              <button 
                v-if="galleryImages.length > 1"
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
import { BedDouble, CheckCircle2, ZoomIn, X, ChevronLeft, ChevronRight, Send } from 'lucide-vue-next';

import out118 from '../../assets/images/8-Accoommendation/Outdoor/118.webp';
import chic48 from '../../assets/images/8-Accoommendation/Chic House/48 (2).webp';
import chic011 from '../../assets/images/8-Accoommendation/Chic House/06.03.22.H.M 02.00_09_54_01.Still011.webp';
import chic012 from '../../assets/images/8-Accoommendation/Chic House/06.03.22.H.M 02.00_09_59_15.Still012.webp';
import out125 from '../../assets/images/8-Accoommendation/Outdoor/125.webp';
import out127 from '../../assets/images/8-Accoommendation/Outdoor/127.webp';
import out128 from '../../assets/images/8-Accoommendation/Outdoor/128.webp';
import out130 from '../../assets/images/8-Accoommendation/Outdoor/130.webp';

const { t, lang, openInquiryModal } = useLanguage();

const galleryImages = [
  { src: out118 },
  { src: chic48 },
  { src: chic011 },
  { src: chic012 },
  { src: out125 },
  { src: out127 },
  { src: out128 },
  { src: out130 }
];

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
  font-weight: 500;
  color: var(--text-muted);
  margin-bottom: 22px;
}

.breadcrumb-trail a {
  color: var(--primary-blue);
  text-decoration: none;
  transition: color 0.15s ease;
}

.breadcrumb-trail a:hover {
  color: var(--accent-red);
}

.crumb-sep {
  color: #cbd5e1;
}

.active-crumb {
  color: #0f172a;
  font-weight: 700;
}

.facility-header-section {
  margin-bottom: 24px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(189, 147, 80, 0.12);
  color: var(--accent-gold-dark, #8b6827);
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 12px;
}

.facility-title {
  font-size: 1.55rem;
  font-weight: 800;
  color: var(--primary-blue, #002d5c);
  line-height: 1.35;
  margin-bottom: 10px;
}

.facility-subtitle {
  font-size: 0.95rem;
  line-height: 1.6;
  color: #475569;
  max-width: 900px;
  margin-bottom: 16px;
}

.gold-divider {
  width: 54px;
  height: 3px;
  background: var(--accent-gold, #BD9350);
  border-radius: 2px;
}

/* Venue Highlights Grid */
.venue-highlights-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 28px;
  background: #f8fafc;
  padding: 16px 18px;
  border-radius: 8px;
  border-left: 3px solid var(--accent-gold);
}

.highlight-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.88rem;
  color: #1e293b;
  font-weight: 500;
}

.hl-ico {
  color: #16a34a;
  flex-shrink: 0;
}

/* Photo Gallery Stack */
.gallery-stack {
  display: flex;
  flex-direction: column;
  gap: 22px;
  margin-bottom: 32px;
}

.gallery-photo-card {
  width: 100%;
}

.photo-frame {
  position: relative;
  width: 100%;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(0, 45, 92, 0.08);
  border: 1px solid #e2e8f0;
  background: #f8fafc;
  cursor: pointer;
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

.photo-frame:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 45, 92, 0.14);
}

.gallery-photo-img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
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
  background: rgba(15, 23, 42, 0.78);
  backdrop-filter: blur(4px);
  color: #ffffff;
  padding: 8px 16px;
  border-radius: 24px;
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.2px;
  opacity: 0;
  transform: translateY(6px);
  transition: all 0.2s ease;
  pointer-events: none;
}

.photo-frame:hover .photo-hover-pill {
  opacity: 1;
  transform: translateY(0);
}

/* Booking Inquiry Box */
.booking-inquiry-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  background: linear-gradient(135deg, #002d5c 0%, #001f3f 100%);
  color: #ffffff;
  padding: 22px 26px;
  border-radius: 10px;
  border-left: 4px solid var(--accent-gold);
  box-shadow: 0 6px 20px rgba(0, 45, 92, 0.15);
}

.booking-text h3 {
  font-size: 1.08rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 6px;
}

.booking-text p {
  font-size: 0.88rem;
  color: #cbd5e1;
  line-height: 1.5;
  margin: 0;
}

.booking-cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--accent-red);
  color: #ffffff;
  font-size: 0.88rem;
  font-weight: 700;
  padding: 10px 18px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.booking-cta-btn:hover {
  background: #b91c1c;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(185, 28, 28, 0.4);
}

/* Lightbox Modal */
.lightbox-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.92);
  backdrop-filter: blur(8px);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.lightbox-container {
  position: relative;
  max-width: 92vw;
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
  max-width: 90vw;
  max-height: 82vh;
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.5);
}

.lightbox-counter {
  margin-top: 12px;
  color: #cbd5e1;
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 1px;
}

.lightbox-btn {
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.lightbox-btn:hover {
  background: rgba(255, 255, 255, 0.28);
  transform: scale(1.08);
}

.close-btn {
  position: absolute;
  top: -48px;
  right: 0;
  width: 40px;
  height: 40px;
}

.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 48px;
  height: 48px;
  z-index: 2;
}

.prev-btn {
  left: -64px;
}

.next-btn {
  right: -64px;
}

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
  .facility-title {
    font-size: 1.3rem;
  }
  .venue-highlights-grid {
    grid-template-columns: 1fr;
  }
  .booking-inquiry-box {
    flex-direction: column;
    text-align: center;
  }
  .prev-btn {
    left: 8px;
  }
  .next-btn {
    right: 8px;
  }
  .close-btn {
    top: 8px;
    right: 8px;
  }
}
</style>

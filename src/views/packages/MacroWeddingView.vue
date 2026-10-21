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
          <span class="active-crumb">{{ lang === 'km' ? 'អាពាហ៍ពិពាហ៍ខ្នាតយក្ស' : 'Macro Wedding' }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="package-header-section">
          <div class="header-badge">
            <Sparkles size="14" />
            <span>{{ lang === 'km' ? 'មង្គលការខ្នាតធំពេញទំហឹង' : 'GRAND CELEBRATION & EXPANSIVE WEDDING' }}</span>
          </div>
          <h1 class="package-title">
            {{ lang === 'km' ? 'មង្គលការអធិកអធមគូព្រេងព្រឹទ្ធ (Grand Wedding)' : 'Grand Wedding' }}
          </h1>
          <p class="package-subtitle">
            {{ lang === 'km' 
              ? 'មង្គលការអធិកអធមគូព្រេងព្រឹទ្ធ (Grand Wedding) គឺជាពិធីមង្គលការដែលប្រារព្ធឡើងក្នុងទម្រង់ដ៏ប្រណីត អស្ចារ្យ និងលេចធ្លោ។ ជាទូទៅមានការតុបតែងលម្អបែបអភិជន ទីតាំងស្រស់ស្អាត ភ្ញៀវចូលរួមច្រើន ពិធីប្រពៃណីពេញលេញ ការកម្សាន្ត និងការរៀបចំយ៉ាងផ្ចិតផ្ចង់បំផុត ដើម្បីបង្កើតការចងចាំដ៏អស្ចារ្យ។' 
              : 'A Grand Wedding is a wedding ceremony celebrated in a magnificent, elegant, and impressive style. It often features luxurious decorations, a beautiful venue, many guests, elaborate traditional ceremonies, entertainment, and detailed arrangements to create a memorable celebration.' 
            }}
          </p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Concept & Purpose Card -->
        <section class="purpose-card">
          <div class="purpose-header">
            <PartyPopper size="18" class="purpose-icon" />
            <h3>{{ lang === 'km' ? 'ទស្សនទាននៃមង្គលការខ្នាតយក្ស (Grand Celebration Concept)' : 'Grand Celebration Concept & Philosophy' }}</h3>
          </div>
          <p class="purpose-desc">
            {{ lang === 'km' 
              ? 'អាពាហ៍ពិពាហ៍ខ្នាតយក្ស ត្រូវបានរចនាឡើងយ៉ាងផ្ចិតផ្ចង់សម្រាប់គូស្វាមីភរិយាដែលចង់បានកម្មវិធីមង្គលការអធិកអធម មានវត្តមានភ្ញៀវកិត្តិយសច្រើនកុះករ និងពោរពេញដោយថាមពលនៃក្តីរីករាយ។ យើងផ្តល់ជូននូវការគ្រប់គ្រងកម្មវិធីពេញលេញ ចាប់ពីពិធីការ ម្ហូបអាហារ បច្ចេកវិទ្យាពន្លឺសំឡេង រហូតដល់ការរៀបចំកន្លែងចតរថយន្ត និងសុវត្ថិភាព។' 
              : 'The Macro Wedding package is meticulously engineered for couples hosting large crowds, delivering high-capacity venues, executive dining, high-definition stage lighting, live entertainment, and robust logistics from start to finish.' 
            }}
          </p>

          <blockquote class="golden-quote-box">
            <Quote size="22" class="quote-mark-icon" />
            <p class="quote-text">
              {{ lang === 'km'
                ? '«ភាពអស្ចារ្យ និងអធិកអធមនៃថ្ងៃមង្គលការ ផ្សារភ្ជាប់ជាមួយនឹងការទទួលបដិសណ្ឋារកិច្ចដ៏កក់ក្តៅ និងល្អឥតខ្ចោះចំពោះភ្ញៀវកិត្តិយសគ្រប់រូប»'
                : '"Grandeur and joy intertwined with flawless hospitality and unforgettable moments for every honored guest."'
              }}
            </p>
          </blockquote>
        </section>

        <!-- 4. Key Advantages (4 Pillars) -->
        <section class="results-roadmap-card">
          <div class="roadmap-header">
            <div class="roadmap-badge">
              <CheckCircle2 size="15" />
              <span>{{ lang === 'km' ? 'ចំណុចលេចធ្លោ' : 'KEY CAPABILITIES' }}</span>
            </div>
            <h4>{{ lang === 'km' ? 'លក្ខណៈពិសេសនៃកញ្ចប់ Macro Wedding' : 'Key Highlights of Macro Wedding' }}</h4>
            <p class="roadmap-subtitle">
              {{ lang === 'km' 
                ? 'សមត្ថភាពគ្រប់គ្រង និងធនធានហេដ្ឋារចនាសម្ព័ន្ធកម្រិតស្ដង់ដាររបស់ HDC៖' 
                : 'HDC’s premier event infrastructure and coordination capabilities:' 
              }}
            </p>
          </div>

          <div class="pillars-grid">
            <div class="pillar-step-card">
              <div class="step-badge">01</div>
              <div class="pillar-icon-box icon-blue">
                <Building2 size="22" />
              </div>
              <h5 class="pillar-title">{{ lang === 'km' ? 'សាលប្រជុំ & សាលធំ' : 'Grand Halls' }}</h5>
              <span class="pillar-sub">{{ lang === 'km' ? 'ផ្ទុកភ្ញៀវរាប់រយនាក់' : 'Large Guest Capacity' }}</span>
            </div>

            <div class="pillar-step-card">
              <div class="step-badge">02</div>
              <div class="pillar-icon-box icon-amber">
                <Sliders size="22" />
              </div>
              <h5 class="pillar-title">{{ lang === 'km' ? 'សំឡេង & ពន្លឺទំនើប' : 'Acoustics & Lighting' }}</h5>
              <span class="pillar-sub">{{ lang === 'km' ? '4K LED & Intelligent Stage' : 'Concert-Grade Staging' }}</span>
            </div>

            <div class="pillar-step-card">
              <div class="step-badge">03</div>
              <div class="pillar-icon-box icon-emerald">
                <UtensilsCrossed size="22" />
              </div>
              <h5 class="pillar-title">{{ lang === 'km' ? 'ម្ហូបអាហារស្តង់ដារ' : 'Executive Catering' }}</h5>
              <span class="pillar-sub">{{ lang === 'km' ? 'តុប្រណីត និងភេសជ្ជៈពេញទំហឹង' : 'Deluxe Banquet Dining' }}</span>
            </div>

            <div class="pillar-step-card highlight">
              <div class="step-badge badge-gold">04</div>
              <div class="pillar-icon-box icon-purple">
                <ShieldCheck size="22" />
              </div>
              <h5 class="pillar-title">{{ lang === 'km' ? 'ពិធីការ & សន្តិសុខ' : 'Protocol & Safety' }}</h5>
              <span class="pillar-sub">{{ lang === 'km' ? 'ក្រុមសម្របសម្រួលជំនាញ' : 'Flawless Security & Flow' }}</span>
            </div>
          </div>
        </section>

        <!-- 5. Grand Hall & Venue Photo Gallery -->
        <section class="costume-gallery-section">
          <div class="section-badge-header">
            <Camera size="18" />
            <div>
              <h3>{{ lang === 'km' ? 'កម្រងរូបភាពសាលមហោស្រព និងបរិវេណរៀបចំពិធី' : 'Grand Hall & Celebration Gallery' }}</h3>
              <p class="section-desc-sub">{{ lang === 'km' ? 'សាលប្រជុំធំ HDC និងបរិវេណមាត់ទឹកកោះស្លាកែត' : 'Explore the spacious halls, intelligent lighting, and festive spaces.' }}</p>
            </div>
          </div>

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
                  :alt="`Macro Wedding Venue ${idx + 1}`" 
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

        <!-- 6. Package Inclusions & Pricing Summary -->
        <section class="inclusions-card">
          <div class="inclusions-header">
            <Sparkles size="20" class="inc-icon" />
            <div>
              <h4>{{ lang === 'km' ? 'សេវាកម្ម និងអត្ថប្រយោជន៍រួមបញ្ចូលក្នុងកញ្ចប់' : 'Package Inclusions & Highlights' }}</h4>
              <span class="price-tag-badge">{{ pkg.price }}</span>
            </div>
          </div>

          <div class="features-checklist-detail">
            <div v-for="(feat, idx) in pkg.features" :key="idx" class="pfeat-item">
              <div class="pfeat-num">{{ idx + 1 }}</div>
              <p>{{ feat }}</p>
            </div>
          </div>

          <!-- Booking Call to Action Box -->
          <div class="package-cta-box">
            <div>
              <h4>{{ lang === 'km' ? 'ចាប់អារម្មណ៍កញ្ចប់អាពាហ៍ពិពាហ៍ខ្នាតយក្ស?' : 'Planning Your Grand Macro Wedding Celebration?' }}</h4>
              <p>{{ lang === 'km' ? 'ទាក់ទងមកកាន់យើងខ្ញុំដើម្បីពិភាក្សាអំពីចំនួនភ្ញៀវ រៀបចំកាលវិភាគសាល និងកញ្ចប់ម្ហូបអាហារ' : 'Get in touch with our wedding event planners to reserve dates and customize banquet specifications' }}</p>
            </div>
            <button @click="openInquiryModal({ title: pkg.name + ' (' + pkg.price + ')', type: 'package' })" class="cta-enroll-btn">
              <Send size="16" />
              <span>{{ lang === 'km' ? 'កក់កញ្ចប់មង្គលការ' : 'Book Package' }}</span>
            </button>
          </div>
        </section>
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
              <button class="lightbox-btn close-btn" @click="closeModal" :title="lang === 'km' ? 'បិទ' : 'Close'" aria-label="Close">
                <X size="22" />
              </button>
              <button v-if="galleryImages.length > 1" class="lightbox-btn nav-btn prev-btn" @click="prevImage" :title="lang === 'km' ? 'រូបមុន' : 'Previous'" aria-label="Previous">
                <ChevronLeft size="26" />
              </button>
              <div class="lightbox-image-wrap">
                <img :src="galleryImages[currentIdx]?.src" :alt="`Macro Wedding Venue Photo ${currentIdx + 1}`" class="lightbox-full-img" />
                <div class="lightbox-counter">{{ currentIdx + 1 }} / {{ galleryImages.length }}</div>
              </div>
              <button v-if="galleryImages.length > 1" class="lightbox-btn nav-btn next-btn" @click="nextImage" :title="lang === 'km' ? 'រូបបន្ទាប់' : 'Next'" aria-label="Next">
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
import { 
  Sparkles, 
  Send, 
  Quote, 
  PartyPopper, 
  Building2, 
  Sliders, 
  UtensilsCrossed, 
  ShieldCheck, 
  CheckCircle2, 
  Camera, 
  ZoomIn, 
  X, 
  ChevronLeft, 
  ChevronRight 
} from 'lucide-vue-next';

import hallImg1 from '../../assets/images/hall/IMG_1277.webp';
import hallImg2 from '../../assets/images/hall/217.webp';
import hallImg3 from '../../assets/images/hall/IMG_4716.webp';
import hallImg4 from '../../assets/images/hall/photo_2022-03-03_18-21-10.webp';

const { t, lang, openInquiryModal } = useLanguage();

const pkg = computed(() => {
  return t.value.packages.list.find(p => p.id === 'macro-wedding') || t.value.packages.list[1];
});

const galleryImages = [
  { src: hallImg1 },
  { src: hallImg2 },
  { src: hallImg3 },
  { src: hallImg4 }
];

// Lightbox modal state
const isModalOpen = ref(false);
const currentIdx = ref(0);

const openModal = (idx) => {
  currentIdx.value = idx;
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
.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: var(--text-muted);
  margin-bottom: 12px;
}
.breadcrumb-trail a {
  color: var(--primary-blue);
  font-weight: 600;
  text-decoration: none;
}
.breadcrumb-trail a:hover {
  text-decoration: underline;
}
.crumb-sep {
  color: var(--text-muted);
}
.active-crumb {
  color: var(--accent-red);
  font-weight: 600;
}

.package-header-section {
  margin-bottom: 24px;
}
.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  background: #eff6ff;
  color: #1d4ed8;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 700;
  margin-bottom: 10px;
}
.package-title {
  font-size: 1.55rem;
  font-weight: 800;
  color: var(--primary-blue);
  line-height: 1.35;
  margin-bottom: 8px;
}
.package-subtitle {
  font-size: 0.92rem;
  color: var(--text-secondary);
  line-height: 1.6;
}
.gold-divider {
  width: 60px;
  height: 3px;
  background: var(--accent-gold);
  border-radius: 2px;
  margin-top: 14px;
}

/* Purpose Card */
.purpose-card {
  background: #f8fafc;
  padding: 22px;
  border-radius: var(--radius-md);
  margin-bottom: 28px;
}
.purpose-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}
.purpose-icon {
  color: var(--accent-gold);
}
.purpose-header h3 {
  font-size: 1.05rem;
  color: var(--primary-blue);
  margin: 0;
}
.purpose-desc {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.65;
  margin-bottom: 16px;
}
.golden-quote-box {
  display: flex;
  gap: 12px;
  padding: 16px;
  background: #fffbeb;
  border-left: 4px solid var(--accent-gold);
  border-radius: 4px;
  margin: 0;
}
.quote-mark-icon {
  color: var(--accent-gold);
  flex-shrink: 0;
}
.quote-text {
  font-size: 0.88rem;
  font-style: italic;
  color: #78350f;
  line-height: 1.55;
  margin: 0;
}

/* Roadmap Grid */
.results-roadmap-card {
  margin-bottom: 28px;
}
.roadmap-header {
  margin-bottom: 18px;
}
.roadmap-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--primary-blue);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 6px;
}
.roadmap-header h4 {
  font-size: 1.15rem;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
}
.roadmap-subtitle {
  font-size: 0.85rem;
  color: var(--text-muted);
  margin: 0;
}
.pillars-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
}
.pillar-step-card {
  background: #f8fafc;
  padding: 18px 14px;
  border-radius: var(--radius-sm);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  position: relative;
  transition: transform var(--transition-fast);
}
.pillar-step-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-sm);
}
.step-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  font-size: 0.7rem;
  font-weight: 800;
  color: var(--text-muted);
}
.pillar-icon-box {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
  margin-top: 4px;
}
.icon-blue { background: #e0f2fe; color: #0284c7; }
.icon-amber { background: #fef3c7; color: #d97706; }
.icon-purple { background: #f3e8ff; color: #9333ea; }
.icon-emerald { background: #d1fae5; color: #059669; }

.pillar-title {
  font-size: 0.92rem;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
  font-weight: 700;
}
.pillar-sub {
  font-size: 0.74rem;
  color: var(--text-muted);
}

/* Gallery Section */
.costume-gallery-section {
  margin-bottom: 28px;
}
.section-badge-header {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 16px;
  color: var(--primary-blue);
}
.section-badge-header h3 {
  font-size: 1.15rem;
  margin: 0;
  color: var(--primary-blue);
}
.section-desc-sub {
  font-size: 0.85rem;
  color: var(--text-muted);
  margin: 4px 0 0 0;
}
.gallery-stack {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}
.gallery-photo-card {
  border-radius: var(--radius-sm);
  overflow: hidden;
}
.photo-frame {
  position: relative;
  aspect-ratio: 4 / 3;
  cursor: pointer;
  overflow: hidden;
  border-radius: var(--radius-sm);
  background: #0b1a30;
}
.gallery-photo-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}
.photo-frame:hover .gallery-photo-img {
  transform: scale(1.04);
}
.photo-hover-pill {
  position: absolute;
  bottom: 14px;
  left: 50%;
  transform: translateX(-50%) translateY(10px);
  background: rgba(8, 59, 102, 0.85);
  backdrop-filter: blur(4px);
  color: #fff;
  padding: 6px 14px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.78rem;
  font-weight: 600;
  opacity: 0;
  transition: all 0.25s ease;
}
.photo-frame:hover .photo-hover-pill {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

/* Inclusions Card */
.inclusions-card {
  background: #ffffff;
  border-radius: var(--radius-md);
  padding: 22px;
  border: 1px solid #e2e8f0;
}
.inclusions-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
}
.inc-icon {
  color: var(--accent-gold);
}
.inclusions-header h4 {
  font-size: 1.1rem;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
}
.price-tag-badge {
  display: inline-block;
  background: var(--accent-red);
  color: #fff;
  font-size: 0.85rem;
  font-weight: 800;
  padding: 3px 10px;
  border-radius: 4px;
}
.features-checklist-detail {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 24px;
}
.pfeat-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
}
.pfeat-num {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--primary-blue);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.78rem;
  font-weight: bold;
  flex-shrink: 0;
}
.pfeat-item p {
  font-size: 0.88rem;
  color: var(--text-secondary);
  margin: 0;
}

/* CTA Box */
.package-cta-box {
  padding: 20px 24px;
  background: linear-gradient(135deg, #eff6ff 0%, #fef3c7 100%);
  border-radius: var(--radius-sm);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}
.package-cta-box h4 {
  font-size: 1rem;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
}
.package-cta-box p {
  font-size: 0.84rem;
  color: var(--text-secondary);
  margin: 0;
}
.cta-enroll-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: var(--accent-red);
  color: #fff;
  border: none;
  border-radius: var(--radius-sm);
  font-weight: 700;
  font-size: 0.88rem;
  cursor: pointer;
  transition: background var(--transition-fast);
}
.cta-enroll-btn:hover {
  background: var(--accent-red-hover);
}

/* Lightbox */
.lightbox-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.9);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
.lightbox-container {
  position: relative;
  max-width: 900px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.lightbox-image-wrap {
  position: relative;
  max-height: 85vh;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.lightbox-full-img {
  max-width: 100%;
  max-height: 80vh;
  object-fit: contain;
  border-radius: var(--radius-sm);
}
.lightbox-counter {
  margin-top: 10px;
  color: #fff;
  font-size: 0.85rem;
  opacity: 0.85;
}
.lightbox-btn {
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
  border: none;
  border-radius: 50%;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s;
}
.lightbox-btn:hover {
  background: rgba(255, 255, 255, 0.35);
}
.close-btn {
  position: absolute;
  top: -50px;
  right: 0;
}
.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
}
.prev-btn { left: -60px; }
.next-btn { right: -60px; }

@media (max-width: 768px) {
  .pillars-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .gallery-stack {
    grid-template-columns: 1fr;
  }
  .prev-btn { left: 10px; }
  .next-btn { right: 10px; }
}
@media (max-width: 480px) {
  .pillars-grid {
    grid-template-columns: 1fr;
  }
}
</style>

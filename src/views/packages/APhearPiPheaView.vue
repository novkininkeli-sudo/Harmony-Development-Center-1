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
          <span class="active-crumb">{{ lang === 'km' ? 'អាពាហ៍ពិពាហ៍គូព្រេងព្រឹទ្ធ' : 'A Phear PI Phea KouPrenGPret' }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="package-header-section">
          <div class="header-badge">
            <HeartHandshake size="14" />
            <span>{{ lang === 'km' ? 'កញ្ចប់អាពាហ៍ពិពាហ៍ប្រពៃណីខ្មែរពិតប្រាកដ' : 'TRADITIONAL KHMER HERITAGE WEDDING' }}</span>
          </div>
          <h1 class="package-title">
            {{ lang === 'km' ? 'អាពាហ៍ពិពាហ៍ គូព្រេងព្រឹទ្ធ (A Phear PI Phea KouPrenGPret)' : 'A Phear PI Phea KouPrenGPret Wedding Package' }}
          </h1>
          <p class="package-subtitle">
            {{ lang === 'km' 
              ? 'កញ្ចប់រៀបចំពិធីមង្គលការប្រពៃណីខ្មែរពេញលេញ ថែរក្សាកេរដំណែលវប្បធម៌ដូនតាប្រកបដោយភាពថ្លៃថ្នូរ និងកក់ក្តៅ រួមជាមួយការប្រឹក្សាត្រៀមជីវិតគូ' 
              : 'Authentic traditional Cambodian wedding celebration curated under Kou PrenGPret cultural heritage guidelines, blending sacred customs with pre-marital mentorship.' 
            }}
          </p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Key Philosophy & Cultural Purpose -->
        <section class="purpose-card">
          <div class="purpose-header">
            <Sparkles size="18" class="purpose-icon" />
            <h3>{{ lang === 'km' ? 'ខ្លឹមសារ និងអត្ថន័យវប្បធម៌ (Cultural Meaning)' : 'Cultural Heritage & Philosophy' }}</h3>
          </div>
          <p class="purpose-desc">
            {{ lang === 'km' 
              ? 'ពិធីអាពាហ៍ពិពាហ៍គូព្រេងព្រឹទ្ធ មិនត្រឹមតែជាពិធីជួបជុំសាច់ញាតិ និងមិត្តភក្តិប៉ុណ្ណោះទេ ប៉ុន្តែជាកិច្ចសច្ចាប្រណិធានដ៏ពិសិដ្ឋនៃការផ្សំផ្គុំព្រលឹងពីរ រៀបចំតាមក្បួនខ្នាតប្រពៃណីបុរាណខ្មែរដ៏បរិសុទ្ធ គោរពដឹងគុណមាតាបិតា និងបុព្វការីជនគ្រប់ជំនាន់។' 
              : 'The Kou PrenGPret Wedding is more than a gathering; it is a sacred covenant uniting two souls according to timeless Khmer ancestral rites, honouring parents, ancestors, and fostering an unbreakable lifelong bond.' 
            }}
          </p>

          <blockquote class="golden-quote-box">
            <Quote size="22" class="quote-mark-icon" />
            <p class="quote-text">
              {{ lang === 'km'
                ? '«អាពាហ៍ពិពាហ៍គូព្រេងព្រឹទ្ធ ភ្ជាប់និស្ស័យដោយក្តីមេត្តា ថែរក្សាក្បួនខ្នាតដូនតា កសាងសុភមង្គលគ្រួសាររឹងមាំយូរអង្វែង»'
                : '"A traditional covenant bound by compassion, preserving ancient heritage, and building a foundation of lasting family harmony."'
              }}
            </p>
          </blockquote>
        </section>

        <!-- 4. Sacred Khmer Wedding Ceremonial Steps (6 Stages) -->
        <section class="results-roadmap-card">
          <div class="roadmap-header">
            <div class="roadmap-badge">
              <ScrollText size="15" />
              <span>{{ lang === 'km' ? 'ក្បួនខ្នាតប្រពៃណី' : 'SACRED RITUALS' }}</span>
            </div>
            <h4>{{ lang === 'km' ? 'ពិធីការប្រពៃណីខ្មែរទាំង ៦ ជំហាន (Traditional Ceremonial Steps)' : '6 Foundational Traditional Khmer Wedding Rituals' }}</h4>
            <p class="roadmap-subtitle">
              {{ lang === 'km' 
                ? 'គ្រប់ពិធីការត្រូវបានដឹកនាំដោយអាចារ្យការ និងអ្នកជំនាញប្រពៃណីគូព្រេងព្រឹទ្ធយ៉ាងត្រឹមត្រូវតាមក្បួនបុរាណ៖' 
                : 'Every ceremony is orchestrated by experienced ritual masters under authentic cultural guidelines:' 
              }}
            </p>
          </div>

          <div class="pillars-grid">
            <div class="pillar-step-card">
              <div class="step-badge">01</div>
              <div class="pillar-icon-box icon-blue">
                <Sun size="22" />
              </div>
              <h5 class="pillar-title">{{ lang === 'km' ? 'សែនក្រុងពាលី' : 'Sacred Offering' }}</h5>
              <span class="pillar-sub">{{ lang === 'km' ? 'សុំសិរីសួស្តីបើករោង' : 'Ground & Spirit Blessing' }}</span>
            </div>

            <div class="pillar-step-card">
              <div class="step-badge">02</div>
              <div class="pillar-icon-box icon-amber">
                <Gift size="22" />
              </div>
              <h5 class="pillar-title">{{ lang === 'km' ? 'ហែជំនូនផ្លែឈើ' : 'Fruit Procession' }}</h5>
              <span class="pillar-sub">{{ lang === 'km' ? '៣៦ ឬ ៧២ ថាសប្រណីត' : '36 or 72 Sacred Trays' }}</span>
            </div>

            <div class="pillar-step-card">
              <div class="step-badge">03</div>
              <div class="pillar-icon-box icon-purple">
                <Scissors size="22" />
              </div>
              <h5 class="pillar-title">{{ lang === 'km' ? 'កាត់សក់បង្កក់សិរី' : 'Hair-Cutting' }}</h5>
              <span class="pillar-sub">{{ lang === 'km' ? 'ជម្រះគ្រោះ ចម្រើនសិរី' : 'Purification & New Dawn' }}</span>
            </div>

            <div class="pillar-step-card">
              <div class="step-badge">04</div>
              <div class="pillar-icon-box icon-gold">
                <Sparkles size="22" />
              </div>
              <h5 class="pillar-title">{{ lang === 'km' ? 'បង្វិលពពិល' : 'Popil Rotation' }}</h5>
              <span class="pillar-sub">{{ lang === 'km' ? 'ពរជ័យ ៧ ជុំពីចាស់ទុំ' : 'Circumambulation Rite' }}</span>
            </div>

            <div class="pillar-step-card">
              <div class="step-badge">05</div>
              <div class="pillar-icon-box icon-emerald">
                <Heart size="22" />
              </div>
              <h5 class="pillar-title">{{ lang === 'km' ? 'សំពះផ្ទឹម ចងដៃ' : 'Knot-Tying' }}</h5>
              <span class="pillar-sub">{{ lang === 'km' ? 'ផ្សំផ្គុំអំបោះសីមា' : 'Sacred Red Thread Rite' }}</span>
            </div>

            <div class="pillar-step-card highlight">
              <div class="step-badge badge-gold">06</div>
              <div class="pillar-icon-box icon-rose">
                <BookOpen size="22" />
              </div>
              <h5 class="pillar-title">{{ lang === 'km' ? 'ប្រឹក្សាជីវិតគូ' : 'Couples Coaching' }}</h5>
              <span class="pillar-sub">{{ lang === 'km' ? 'គ្រឹះគ្រួសារសុភមង្គល' : 'Foundations for Life' }}</span>
            </div>
          </div>
        </section>

        <!-- 5. Traditional Khmer Wedding Costume Photo Gallery -->
        <section class="costume-gallery-section">
          <div class="section-badge-header">
            <Camera size="18" />
            <div>
              <h3>{{ lang === 'km' ? 'កម្រងរូបភាពសម្លៀកបំពាក់ប្រពៃណីខ្មែរ (Khmer Traditional Costume)' : 'Khmer Traditional Costume Gallery' }}</h3>
              <p class="section-desc-sub">{{ lang === 'km' ? 'ភាពប្រណីត ស្រស់ស្អាត ផ្ចិតផ្ចង់ និងស័ក្តិសមឥតខ្ចោះសម្រាប់ពិធីមង្គលការគូព្រេងព្រឹទ្ធ' : 'Exquisite traditional Khmer wedding costumes curated for meaningful & royal heritage ceremonies.' }}</p>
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
                  :alt="`Khmer Traditional Costume ${idx + 1}`" 
                  class="gallery-photo-img" 
                  loading="lazy"
                />
                
                <!-- Hover Action Pill -->
                <div class="photo-hover-pill">
                  <ZoomIn size="18" />
                  <span>{{ lang === 'km' ? 'ពង្រីករូបភាពធំ' : 'View Full Image' }}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 6. Venue & Locations -->
        <section class="venues-section">
          <div class="section-badge-header">
            <Building2 size="18" />
            <div>
              <h3>{{ lang === 'km' ? 'ទីតាំងរៀបចំពិធីមង្គលការ (Venues & Ambience)' : 'Ceremonial Venues & Ambience' }}</h3>
              <p class="section-desc-sub">{{ lang === 'km' ? 'ទីតាំងប្រវត្តិសាស្ត្រ និងទេសភាពធម្មជាតិដ៏ស្ងប់ស្ងាត់' : 'Historic elegance and natural waterfront tranquility for your sacred day.' }}</p>
            </div>
          </div>

          <div class="venues-grid">
            <div class="venue-card">
              <div class="venue-img-wrap">
                <img :src="venueLvengChan" alt="Lveng Chan House" class="venue-img" />
                <span class="venue-tag">{{ lang === 'km' ? 'ផ្ទះល្វែងចន្ទ' : 'Lveng Chan House' }}</span>
              </div>
              <div class="venue-info">
                <h4>{{ lang === 'km' ? 'ផ្ទះបុរាណល្វែងចន្ទ (Traditional Wooden House)' : 'Heritage Wooden House (Lveng Chan)' }}</h4>
                <p>{{ lang === 'km' ? 'ផ្ទះឈើបុរាណខ្មែរបែបប្រពៃណី ស័ក្តិសមឥតខ្ចោះសម្រាប់ពិធីហែជំនូន ពិធីសែនព្រេន និងសំពះផ្ទឹមបែបកក់ក្តៅ និងអភិជន។' : 'Authentic traditional Khmer wooden architecture ideal for ceremonial processions, blessing rites, and family warmth.' }}</p>
              </div>
            </div>

            <div class="venue-card">
              <div class="venue-img-wrap">
                <img :src="venueKohSlaket" alt="Koh Slaket Waterfront" class="venue-img" />
                <span class="venue-tag">{{ lang === 'km' ? 'កោះស្លាកែត' : 'Koh Slaket' }}</span>
              </div>
              <div class="venue-info">
                <h4>{{ lang === 'km' ? 'បរិវេណកោះស្លាកែតមាត់ទឹក (Waterfront Garden Lawn)' : 'Koh Slaket Waterfront Garden Lawn' }}</h4>
                <p>{{ lang === 'km' ? 'បរិយាកាសមាត់ទឹកធម្មជាតិ ខ្យល់អាកាសបរិសុទ្ធ ផ្កាចម្រុះពណ៌ និងស្ទូឌីយោថតរូបកម្រិតខ្ពស់សម្រាប់អនុស្សាវរីយ៍មួយជីវិត។' : 'Breathtaking riverside natural setting with lush botanical gardens and outdoor cinematography spots.' }}</p>
              </div>
            </div>
          </div>
        </section>

        <!-- 7. Package Inclusions & Pricing Summary -->
        <section class="inclusions-card">
          <div class="inclusions-header">
            <HeartHandshake size="20" class="inc-icon" />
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
              <h4>{{ lang === 'km' ? 'ចាប់អារម្មណ៍កញ្ចប់អាពាហ៍ពិពាហ៍គូព្រេងព្រឹទ្ធ?' : 'Interested in the Kou PrenGPret Wedding Package?' }}</h4>
              <p>{{ lang === 'km' ? 'ទំនាក់ទំនងមកកាន់ HDC ឥឡូវនេះ ដើម្បីទទួលបានការពិគ្រោះយោបល់ និងរៀបចំកាលវិភាគពិធីមង្គលការរបស់លោកអ្នក' : 'Contact HDC today to consult with our wedding ritual directors and book your preferred date' }}</p>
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
                <img :src="galleryImages[currentIdx]?.src" :alt="`Khmer Traditional Costume Photo ${currentIdx + 1}`" class="lightbox-full-img" />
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
  HeartHandshake, 
  Send, 
  Sparkles, 
  Quote, 
  ScrollText, 
  Sun, 
  Gift, 
  Scissors, 
  Heart, 
  BookOpen, 
  Building2, 
  Camera, 
  ZoomIn, 
  X, 
  ChevronLeft, 
  ChevronRight 
} from 'lucide-vue-next';

import costumeDsc from '../../assets/images/Khmer Traditional Costume/DSC08769 copy.webp';
import costumeRetouch from '../../assets/images/Khmer Traditional Costume/IMG_1476-Retouch.webp';
import costume2115 from '../../assets/images/Khmer Traditional Costume/IMG_2115.webp';
import costume7294 from '../../assets/images/Khmer Traditional Costume/IMG_7294.webp';

import venueLvengChan from '../../assets/images/lvengchan/LevengChan-1.webp';
import venueKohSlaket from '../../assets/images/korsala/IMG_0323.webp';

const { t, lang, openInquiryModal } = useLanguage();

const pkg = computed(() => {
  return t.value.packages.list.find(p => p.id === 'a-phear-pi-phea') || t.value.packages.list[0];
});

const galleryImages = [
  { src: costumeDsc },
  { src: costumeRetouch },
  { src: costume2115 },
  { src: costume7294 }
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
  background: #fef3c7;
  color: #92400e;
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
  grid-template-columns: repeat(3, 1fr);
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
.icon-gold { background: #fef9c3; color: #ca8a04; }
.icon-emerald { background: #d1fae5; color: #059669; }
.icon-rose { background: #ffe4e6; color: #e11d48; }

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

/* Venues Section */
.venues-section {
  margin-bottom: 28px;
}
.venues-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}
.venue-card {
  background: #f8fafc;
  border-radius: var(--radius-sm);
  overflow: hidden;
}
.venue-img-wrap {
  position: relative;
  height: 170px;
}
.venue-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.venue-tag {
  position: absolute;
  top: 10px;
  left: 10px;
  background: var(--primary-blue);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 4px;
}
.venue-info {
  padding: 14px;
}
.venue-info h4 {
  font-size: 0.95rem;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
}
.venue-info p {
  font-size: 0.82rem;
  color: var(--text-secondary);
  line-height: 1.5;
  margin: 0;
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
  color: var(--accent-red);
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
    grid-template-columns: 1fr;
  }
  .gallery-stack, .venues-grid {
    grid-template-columns: 1fr;
  }
  .prev-btn { left: 10px; }
  .next-btn { right: 10px; }
}
</style>

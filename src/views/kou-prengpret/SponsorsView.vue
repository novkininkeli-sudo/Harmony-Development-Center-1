<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box sponsors-main-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/kou-prengpret">{{ t.kouPrenGPret.title }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? 'ដៃគូសហការ និងឧបត្ថម្ភផ្លូវការ' : 'Our Partners & Sponsors' }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="page-header-section">
          <div class="header-badge">
            <Handshake size="14" />
            <span>{{ lang === 'km' ? 'ដៃគូសហការ និងឧបត្ថម្ភផ្លូវការ' : 'OFFICIAL PARTNERS & SPONSORS' }}</span>
          </div>
          <h1 class="page-main-title">
            {{ lang === 'km' ? 'ដៃគូសហការ និងឧបត្ថម្ភផ្លូវការ (Our Partners & Sponsors)' : 'Official Strategic Partners & Sponsors' }}
          </h1>
          <p class="page-sub-title">
            {{ lang === 'km' 
              ? 'កិច្ចសហការ និងការគាំទ្រពីដៃគូយុទ្ធសាស្ត្រ និងសហគ្រាសឈានមុខក្នុងការរួមចំណែកកសាងគ្រួសាររឹងមាំ សុខដុមរមនា និងអភិវឌ្ឍន៍សង្គមជាតិប្រកបដោយនិរន្តរភាព' 
              : 'Collaborating with premier corporate sponsors and strategic partners dedicated to strengthening family institutions and fostering societal well-being.' 
            }}
          </p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Master Download Hero Card (កាតទាញយករូបភាពផ្លូវការកម្រិត 4K) -->
        <section class="master-download-card">
          <div class="master-card-header">
            <div class="header-left-col">
              <span class="badge-pill-gold">
                <Sparkles size="13" />
                {{ lang === 'km' ? 'ផ្ទាំងរូបភាពផ្លូវការកម្រិតច្បាស់ 4K' : 'Official Ultra-HD 4K Asset' }}
              </span>
              <h2 class="master-card-title">
                {{ lang === 'km' ? 'ផ្ទាំងឡូហ្គោដៃគូសហការ និងឧបត្ថម្ភផ្លូវការ' : 'Official Partners & Sponsors Master Banner' }}
              </h2>
              <p class="master-card-desc">
                {{ lang === 'km' 
                  ? 'ឯកសាររូបភាពដើមកម្រិត 4K (3798 × 1200 px) សម្រាប់ប្រើប្រាស់ក្នុងព្រឹត្តិការណ៍ សិក្ខាសាលា ការផ្សព្វផ្សាយ និងការបោះពុម្ពផ្លូវការ' 
                  : 'Official master high-resolution graphic asset (3798 × 1200 px) ready for press, publication, digital display, and event backdrops.' 
                }}
              </p>
            </div>

            <!-- Download & Action Buttons -->
            <div class="header-actions-col">
              <a 
                href="/images/sponsor/P01@4x.png" 
                download="KouPrenGPret_Official_Partners_Sponsors_P01@4x.png" 
                class="btn-primary-download"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download size="16" class="btn-icon" />
                <div class="btn-text-wrap">
                  <span class="btn-main-label">{{ lang === 'km' ? 'ទាញយកផ្ទាំងរូបភាព (Download)' : 'Download Full Banner' }}</span>
                  <span class="btn-sub-meta">PNG • 3798 × 1200 px • 425 KB</span>
                </div>
              </a>

              <div class="secondary-btns-row">
                <button 
                  type="button" 
                  class="btn-secondary-action" 
                  @click="openLightbox"
                  :title="lang === 'km' ? 'មើលពេញអេក្រង់' : 'View Fullscreen'"
                >
                  <Maximize2 size="15" />
                  <span>{{ lang === 'km' ? 'មើលធំពេញភ្នែក' : 'Fullscreen' }}</span>
                </button>

                <button 
                  type="button" 
                  class="btn-secondary-action" 
                  @click="copyDirectLink"
                  :title="lang === 'km' ? 'ចម្លងតំណភ្ជាប់' : 'Copy Direct Link'"
                >
                  <component :is="copied ? Check : Copy" size="15" />
                  <span>{{ copied ? (lang === 'km' ? 'បានចម្លង!' : 'Copied!') : (lang === 'km' ? 'ចម្លង Link' : 'Copy Link') }}</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Banner Preview Display with Hover Zoom Hint -->
          <div class="banner-preview-frame" @click="openLightbox" title="ចុចដើម្បីមើលពេញអេក្រង់ (Click to view full preview)">
            <img 
              src="/images/sponsor/P01@4x.png" 
              alt="ដៃគូសហការ និងឧបត្ថម្ភផ្លូវការ - Official Partners & Sponsors" 
              class="banner-preview-img"
              loading="eager"
            />
            <div class="zoom-hover-overlay">
              <div class="zoom-badge">
                <Eye size="15" />
                <span>{{ lang === 'km' ? 'ចុចដើម្បីពង្រីកមើលច្បាស់' : 'Click to inspect in lightbox' }}</span>
              </div>
            </div>
          </div>
        </section>

        <!-- 4. Strategic Partner Brands Directory (បញ្ជីដៃគូនីមួយៗ) -->
        <section class="partners-directory-section">
          <div class="section-heading-row">
            <div class="heading-text">
              <h2 class="sub-section-title">
                {{ lang === 'km' ? 'បញ្ជីដៃគូ និងសហគ្រាសឧបត្ថម្ភនីមួយៗ' : 'Featured Partner Brands & Sponsors' }}
              </h2>
              <p class="sub-section-lead">
                {{ lang === 'km' 
                  ? 'លោកអ្នកអាចមើលព័ត៌មានលម្អិត និងទាញយកឡូហ្គោរបស់ដៃគូនីមួយៗដាច់ដោយឡែកពីគ្នាបាននៅទីនេះ' 
                  : 'Explore individual strategic partners, their industry sectors, and download standalone logos directly.' 
                }}
              </p>
            </div>
            <div class="partner-counter-badge">
              <Award size="14" />
              <span>{{ partnerBrands.length }} {{ lang === 'km' ? 'ដៃគូផ្លូវការ' : 'Official Partners' }}</span>
            </div>
          </div>

          <div class="partners-cards-grid">
            <article 
              v-for="brand in partnerBrands" 
              :key="brand.id" 
              class="brand-item-card"
            >
              <!-- Brand Logo Box -->
              <div class="brand-logo-container">
                <img 
                  :src="'/images/sponsor/' + brand.imageFile" 
                  :alt="brand.nameEn" 
                  class="brand-logo-img" 
                  loading="lazy"
                />
              </div>

              <!-- Brand Meta -->
              <div class="brand-info-body">
                <div class="brand-category-tag">
                  <Briefcase size="12" />
                  <span>{{ lang === 'km' ? brand.categoryKm : brand.categoryEn }}</span>
                </div>
                <h3 class="brand-name-title">{{ lang === 'km' ? brand.nameKm : brand.nameEn }}</h3>
                <p class="brand-desc-text">
                  {{ lang === 'km' ? brand.descKm : brand.descEn }}
                </p>
              </div>

              <!-- Individual Download Button -->
              <div class="brand-card-footer">
                <a 
                  :href="'/images/sponsor/' + brand.imageFile" 
                  :download="brand.downloadFileName" 
                  class="btn-dl-individual"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download size="13" />
                  <span>{{ lang === 'km' ? 'ទាញយកឡូហ្គោ' : 'Download Logo' }}</span>
                </a>
              </div>
            </article>
          </div>
        </section>

        <!-- 5. Value Pillars of HDC Partnership (គុណតម្លៃនៃកិច្ចសហការ) -->
        <section class="partnership-pillars-section">
          <h2 class="sub-section-title text-center">
            {{ lang === 'km' ? 'គុណតម្លៃនៃកិច្ចសហការ និងការឧបត្ថម្ភ' : 'Value Pillars of HDC Partnership' }}
          </h2>
          <p class="sub-section-lead text-center">
            {{ lang === 'km' 
              ? 'ការរួមចំណែកពង្រឹងសសរស្ដម្ភគ្រួសារ និងបណ្តុះបណ្តាលសង្គមជាមួយមជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (HDC)' 
              : 'Creating shared social value, ethical business synergy, and lasting family wellness.' 
            }}
          </p>

          <div class="pillars-three-grid">
            <div class="pillar-feature-card">
              <div class="pillar-icon-box gold">
                <HeartHandshake size="22" />
              </div>
              <h3 class="pillar-title">{{ lang === 'km' ? 'ពង្រីកឥទ្ធិពលសង្គមវិជ្ជមាន' : 'Social Impact & Shared Value' }}</h3>
              <p class="pillar-desc">
                {{ lang === 'km' 
                  ? 'ចូលរួមចំណែកក្នុងកម្មវិធីសប្បុរសធម៌ ការបណ្តុះបណ្តាលសហគមន៍ និងការជួយគាំទ្រដល់គ្រួសារដែលត្រូវការជំនួយជាក់ស្តែង' 
                  : 'Actively contributing to community development, life-enriching education, and sustained positive social impact.' 
                }}
              </p>
            </div>

            <div class="pillar-feature-card">
              <div class="pillar-icon-box blue">
                <ShieldCheck size="22" />
              </div>
              <h3 class="pillar-title">{{ lang === 'km' ? 'បណ្តាញធុរកិច្ចប្រកបដោយគុណធម៌' : 'Ethical Business Network' }}</h3>
              <p class="pillar-desc">
                {{ lang === 'km' 
                  ? 'តភ្ជាប់ជាមួយសហគ្រិន និងស្ថាប័នដៃគូដែលមានទស្សនវិស័យវែងឆ្ងាយ ផ្ដោតលើសុខដុមរមនាក្នុងការងារ និងគ្រួសារ' 
                  : 'Fostering long-term strategic relationships with like-minded business leaders and visionary organizations.' 
                }}
              </p>
            </div>

            <div class="pillar-feature-card">
              <div class="pillar-icon-box green">
                <Building2 size="22" />
              </div>
              <h3 class="pillar-title">{{ lang === 'km' ? 'ការផ្សព្វផ្សាយម៉ាកសញ្ញាប្រកបដោយកិត្យានុភាព' : 'Prestigious Brand Exposure' }}</h3>
              <p class="pillar-desc">
                {{ lang === 'km' 
                  ? 'បង្ហាញវត្តមានម៉ាកសញ្ញានៅក្នុងគ្រប់កម្មវិធី ព្រឹត្តិការណ៍ជាតិ សិក្ខាសាលា និងវេទិកាផ្សព្វផ្សាយរបស់ HDC' 
                  : 'Showcasing corporate identity across HDC flagship seminars, media campaigns, and cultural forums.' 
                }}
              </p>
            </div>
          </div>
        </section>

        <!-- 6. Partnership Inquiry CTA Box -->
        <section class="partnership-cta-box">
          <div class="cta-inner-layout">
            <div class="cta-text-content">
              <div class="cta-badge">
                <Sparkles size="13" />
                <span>{{ lang === 'km' ? 'កិច្ចសហការថ្មី' : 'NEW PARTNERSHIPS' }}</span>
              </div>
              <h2 class="cta-title">
                {{ lang === 'km' ? 'ចាប់អារម្មណ៍ក្លាយជាដៃគូសហការ និងឧបត្ថម្ភផ្លូវការ?' : 'Interested in Becoming an Official Partner?' }}
              </h2>
              <p class="cta-desc">
                {{ lang === 'km' 
                  ? 'យើងខ្ញុំសូមស្វាគមន៍រាល់ការពិភាក្សាស្ដីពីកិច្ចសហការឧបត្ថម្ភ ការរៀបចំព្រឹត្តិការណ៍រួមគ្នា ឬកញ្ចប់គាំទ្រសកម្មភាពសង្គមផ្សេងៗ។' 
                  : 'We warmly welcome inquiries regarding corporate sponsorship packages, co-hosted workshops, and institutional partnerships.' 
                }}
              </p>
            </div>

            <div class="cta-actions-wrap">
              <button 
                type="button" 
                class="btn-cta-consultation-maroon"
                @click="openInquiryModal({ title: lang === 'km' ? 'ដាក់ពាក្យស្នើសុំប្រឹក្សា' : 'Apply for Consultation', type: 'consultation' })"
              >
                <Send size="15" />
                <span>{{ lang === 'km' ? 'ដាក់ពាក្យស្នើសុំប្រឹក្សាឥឡូវនេះ' : 'Apply for Consultation Now' }}</span>
              </button>
              <button 
                type="button" 
                class="btn-cta-inquire"
                @click="openInquiryModal({ title: lang === 'km' ? 'កិច្ចសហការ និងការឧបត្ថម្ភផ្លូវការ (Partnership Inquiry)' : 'Official Strategic Partnership Inquiry', type: 'partnership' })"
              >
                <Handshake size="16" />
                <span>{{ lang === 'km' ? 'ទំនាក់ទំនងស្នើសុំកិច្ចសហការ' : 'Send Partnership Inquiry' }}</span>
              </button>
              <a href="tel:012727226" class="btn-cta-phone">
                <Phone size="14" />
                <span>012 727 226</span>
              </a>
            </div>
          </div>
        </section>
      </article>

      <!-- 7. Lightbox Modal for Ultra-HD Image Inspection -->
      <transition name="fade">
        <div 
          v-if="isLightboxOpen" 
          class="lightbox-overlay" 
          @click.self="closeLightbox"
        >
          <div class="lightbox-modal">
            <div class="lightbox-topbar">
              <div class="lightbox-info">
                <span class="lightbox-title">{{ lang === 'km' ? 'ផ្ទាំងរូបភាពដៃគូសហការ និងឧបត្ថម្ភផ្លូវការ' : 'Official Partners & Sponsors Master Banner' }}</span>
                <span class="lightbox-meta">3798 × 1200 px • 4K PNG</span>
              </div>
              <div class="lightbox-btns">
                <a 
                  href="/images/sponsor/P01@4x.png" 
                  download="KouPrenGPret_Official_Partners_Sponsors_P01@4x.png" 
                  class="btn-lb-download"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download size="15" />
                  <span>{{ lang === 'km' ? 'ទាញយក' : 'Download' }}</span>
                </a>
                <button type="button" class="btn-lb-close" @click="closeLightbox" :title="lang === 'km' ? 'បិទ' : 'Close'">
                  <X size="20" />
                </button>
              </div>
            </div>

            <div class="lightbox-image-wrap">
              <img 
                src="/images/sponsor/P01@4x.png" 
                alt="ដៃគូសហការ និងឧបត្ថម្ភផ្លូវការ HDC" 
                class="lightbox-full-img"
              />
            </div>
          </div>
        </div>
      </transition>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { 
  Handshake, 
  Download, 
  Maximize2, 
  Copy, 
  Check, 
  Eye, 
  Sparkles, 
  Award, 
  Briefcase, 
  Building2, 
  HeartHandshake, 
  ShieldCheck, 
  Phone, 
  X,
  Send
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const isLightboxOpen = ref(false);
const copied = ref(false);

const openLightbox = () => {
  isLightboxOpen.value = true;
};

const closeLightbox = () => {
  isLightboxOpen.value = false;
};

const copyDirectLink = async () => {
  try {
    const directUrl = `${window.location.origin}/images/sponsor/P01@4x.png`;
    await navigator.clipboard.writeText(directUrl);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 2500);
  } catch {
    // Fallback if clipboard API is restricted
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 2500);
  }
};

// 11 Official Partner Brands matching the master banner
const partnerBrands = [
  {
    id: 1,
    nameKm: 'ដាវីត្រា (Davitra Group)',
    nameEn: 'Davitra Group',
    categoryKm: 'សហគ្រាសយុទ្ធសាស្ត្រ និងការវិនិយោគ',
    categoryEn: 'Strategic Enterprise & Investments',
    descKm: 'ដៃគូយុទ្ធសាស្ត្រស្នូលក្នុងការទ្រទ្រង់ និងអភិវឌ្ឍន៍ហេដ្ឋារចនាសម្ព័ន្ធមជ្ឈមណ្ឌល HDC',
    descEn: 'Principal strategic group fostering institutional development and community wellness infrastructure.',
    imageFile: 'image1.png',
    downloadFileName: 'Davitra_Group_Logo.png'
  },
  {
    id: 2,
    nameKm: 'ដាវីត្រា មេឌា (Davitra Media)',
    nameEn: 'Davitra Media',
    categoryKm: 'ប្រព័ន្ធផ្សព្វផ្សាយ និងផលិតកម្មច្នៃប្រឌិត',
    categoryEn: 'Media & Creative Productions',
    descKm: 'ដៃគូផ្សព្វផ្សាយព័ត៌មាន វីដេអូអប់រំ និងការផ្សាយកម្មវិធីគូព្រេងព្រឹទ្ធលើបណ្តាញសង្គម',
    descEn: 'Official digital media and production partner amplifying educational and family values.',
    imageFile: 'image2.png',
    downloadFileName: 'Davitra_Media_Logo.png'
  },
  {
    id: 3,
    nameKm: 'កំពត រីវើ អ៊ិន (Kampot River Inn)',
    nameEn: 'Kampot River Inn',
    categoryKm: 'បដិសណ្ឋារកិច្ច និងទេសចរណ៍សម្រាកលម្ហែ',
    categoryEn: 'Hospitality, Retreat & Eco-Tourism',
    descKm: 'រមណីយដ្ឋានលម្ហែកាយធម្មជាតិមាត់ព្រែក សម្រាប់កម្មវិធីបណ្តុះបណ្តាល និងដំណើរលម្ហែគ្រួសារ',
    descEn: 'Riverside retreat resort supporting couple relationship workshops and relaxation retreats.',
    imageFile: 'image3.png',
    downloadFileName: 'Kampot_River_Inn_Logo.png'
  },
  {
    id: 4,
    nameKm: 'អាភីធ័រ (Apitor)',
    nameEn: 'Apitor Robot & STEM',
    categoryKm: 'បច្ចេកវិទ្យារ៉ូបូត និងការអប់រំកុមារ',
    categoryEn: 'Educational Robotics & STEM',
    descKm: 'ឧបករណ៍អប់រំ STEM ទំនើប ជំរុញការគិតច្នៃប្រឌិត និងការកសាងទំនាក់ទំនងគ្រួសារតាមរយៈការរៀនរួមគ្នា',
    descEn: 'Innovative STEM robotics tools fostering parental bonding and creative children education.',
    imageFile: 'image4.png',
    downloadFileName: 'Apitor_Robot_Logo.png'
  },
  {
    id: 5,
    nameKm: 'គូព្រេងព្រឹទ្ធ (KouPrenGPret)',
    nameEn: 'KouPrenGPret',
    categoryKm: 'វេទិកាជីវិតអាពាហ៍ពិពាហ៍ និងគ្រួសារ',
    categoryEn: 'Marriage & Family Harmonious Movement',
    descKm: 'ចលនា និងកម្មវិធីគំរូនៃសេចក្តីស្រឡាញ់ ភាពស្មោះត្រង់ និងការកសាងគ្រួសាររឹងមាំយូរអង្វែង',
    descEn: 'Role-model movement honoring enduring love, lifelong fidelity, and harmonious couplehood.',
    imageFile: 'image5.png',
    downloadFileName: 'KouPrenGPret_Official_Logo.png'
  },
  {
    id: 6,
    nameKm: 'ឈូករ័ត្ន - ឡូតឹស ផន (LotusPond by Koh Slaket Studios)',
    nameEn: 'LotusPond by Koh Slaket Studios',
    categoryKm: 'ទីតាំងរៀបចំព្រឹត្តិការណ៍ និងសួនធម្មជាតិ',
    categoryEn: 'Event Sanctuary & Scenic Lakefront',
    descKm: 'ទីតាំងប្រារព្ធពិធីមង្គលការ សិក្ខាសាលាក្រៅផ្ទះ និងសួនធម្មជាតិដ៏ស្ងប់ស្ងាត់នៅកោះស្លាកែត',
    descEn: 'Picturesque waterfront garden sanctuary hosting couple celebrations, retreats, and open-air seminars.',
    imageFile: 'image6.png',
    downloadFileName: 'LotusPond_KohSlaket_Logo.png'
  },
  {
    id: 7,
    nameKm: 'ដឺ ស័រ កាហ្វេ (The Shore Café)',
    nameEn: 'The Shore Café',
    categoryKm: 'ភោជនីយដ្ឋាន និងហាងកាហ្វេមាត់ទឹក',
    categoryEn: 'Premium F&B, Riverside Café & Dining',
    descKm: 'កន្លែងជួបជុំទទួលទានភេសជ្ជៈ អាហារឆ្ងាញ់ៗ និងការជជែកពិភាក្សាស្ងប់ស្ងាត់ប្រកបដោយបរិយាកាសកក់ក្តៅ',
    descEn: 'Scenic riverside cafe and dining venue providing warm hospitality for participants and families.',
    imageFile: 'image7.png',
    downloadFileName: 'The_Shore_Cafe_Logo.png'
  },
  {
    id: 8,
    nameKm: 'វិទ្យាស្ថាន ដាវីត្រា (Davitra Institute)',
    nameEn: 'Davitra Institute',
    categoryKm: 'ការបណ្តុះបណ្តាល និងអភិវឌ្ឍន៍ធនធានមនុស្ស',
    categoryEn: 'Education, Leadership & Human Capital',
    descKm: 'ស្ថាប័នស្រាវជ្រាវ និងបណ្តុះបណ្តាលជំនាញភាពជាអ្នកដឹកនាំ ទំនាក់ទំនង និងចិត្តសាស្ត្រគ្រួសារ',
    descEn: 'Educational and leadership institute empowering individuals and professionals with life skills.',
    imageFile: 'image8.png',
    downloadFileName: 'Davitra_Institute_Logo.png'
  },
  {
    id: 9,
    nameKm: 'កោះស្លាកែត ស្ទូឌីយោ (Koh Slaket Studios)',
    nameEn: 'Koh Slaket Studios',
    categoryKm: 'ស្ទូឌីយោសិល្បៈ ភាពយន្ត និងការរៀបចំព្រឹត្តិការណ៍',
    categoryEn: 'Creative Studios, Arts & Film Production',
    descKm: 'ទីតាំងធំទូលាយសម្រាប់ការថតរូប ផលិតខ្សែភាពយន្ត និងរៀបចំព្រឹត្តិការណ៍វប្បធម៌ធំៗ',
    descEn: 'Flagship studio sanctuary featuring creative filming locations, historic buildings, and peaceful grounds.',
    imageFile: 'image9.png',
    downloadFileName: 'Koh_Slaket_Studios_Logo.png'
  },
  {
    id: 10,
    nameKm: 'ហ្សែលវី (ZÉLL-V Cellular Therapy)',
    nameEn: 'ZÉLL-V',
    categoryKm: 'សុខភាពកោសិកា ជីវភាព និងសុខុមាលភាព',
    categoryEn: 'Cellular Therapy, Health & Wellness',
    descKm: 'ការថែទាំសុខភាពកម្រិតកោសិកា ដើម្បីភាពក្មេងជាងវ័យ ថាមពលរឹងមាំ និងអាយុយឺនយូរសម្រាប់គូស្នេហ៍',
    descEn: 'Pioneering cellular wellness and vitality therapy for active, vibrant, and enduring family health.',
    imageFile: 'image10.png',
    downloadFileName: 'ZELL-V_Logo.png'
  },
  {
    id: 11,
    nameKm: 'លើថេក (LERTEK)',
    nameEn: 'LERTEK Technology Solutions',
    categoryKm: 'បច្ចេកវិទ្យាឌីជីថល និងដំណោះស្រាយព័ត៌មានវិទ្យា',
    categoryEn: 'Advanced Technology & Digital Engineering',
    descKm: 'ការអភិវឌ្ឍន៍ប្រព័ន្ធបច្ចេកវិទ្យា គេហទំព័រ និងហេដ្ឋារចនាសម្ព័ន្ធឌីជីថលឆ្លាតវៃសម្រាប់ HDC',
    descEn: 'Digital technology and smart software infrastructure partner empowering seamless web platforms.',
    imageFile: 'image11.png',
    downloadFileName: 'LERTEK_Logo.png'
  }
];
</script>

<style scoped>
/* Base Layout & Page Main Card */
.sponsors-main-card {
  padding: 32px 36px 48px;
  background: var(--bg-card, #ffffff);
  border-radius: 16px;
  border: 1px solid var(--border-color, #e5e7eb);
  box-shadow: 0 4px 20px -2px rgba(0, 0, 0, 0.05);
}

/* Breadcrumb Trail */
.breadcrumb-trail {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 0.85rem;
  color: var(--text-muted, #6b7280);
  margin-bottom: 24px;
}
.breadcrumb-trail a {
  color: var(--primary, #0f4c81);
  text-decoration: none;
  transition: color 0.15s ease;
}
.breadcrumb-trail a:hover {
  color: var(--accent-gold, #c59b27);
  text-decoration: underline;
}
.crumb-sep {
  color: #9ca3af;
}
.active-crumb {
  color: var(--text-main, #1f2937);
  font-weight: 600;
}

/* Page Header */
.page-header-section {
  margin-bottom: 32px;
}
.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  background: rgba(197, 155, 39, 0.12);
  color: #9e7514;
  border-radius: 9999px;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  margin-bottom: 12px;
}
.page-main-title {
  font-size: 1.85rem;
  font-weight: 800;
  color: var(--primary, #0f4c81);
  line-height: 1.4;
  margin: 0 0 10px;
  text-align: left !important;
}
.page-sub-title {
  font-size: 0.98rem;
  color: var(--text-muted, #4b5563);
  line-height: 1.95;
  margin: 0 0 18px;
  text-align: left !important;
}
.gold-divider {
  width: 60px;
  height: 4px;
  background: linear-gradient(90deg, #c59b27, #f3cf7a);
  border-radius: 2px;
}

/* Master Download Card */
.master-download-card {
  background: linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%);
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  padding: 28px;
  margin-bottom: 44px;
  box-shadow: 0 8px 24px -4px rgba(0, 0, 0, 0.04);
}
.master-card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 24px;
  margin-bottom: 22px;
  flex-wrap: wrap;
}
.header-left-col {
  flex: 1 1 360px;
}
.badge-pill-gold {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  background: #fef3c7;
  color: #92400e;
  font-size: 0.75rem;
  font-weight: 700;
  border-radius: 6px;
  margin-bottom: 8px;
}
.master-card-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #111827;
  margin: 0 0 8px;
  text-align: left !important;
}
.master-card-desc {
  font-size: 0.9rem;
  color: #4b5563;
  line-height: 1.9;
  margin: 0;
  text-align: left !important;
}

/* Actions Column */
.header-actions-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 260px;
}
.btn-primary-download {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 18px;
  background: linear-gradient(135deg, #0f4c81 0%, #1e3a8a 100%);
  color: #ffffff !important;
  text-decoration: none;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(15, 76, 129, 0.25);
  transition: all 0.2s ease;
}
.btn-primary-download:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(15, 76, 129, 0.35);
  background: linear-gradient(135deg, #135997 0%, #172554 100%);
}
.btn-primary-download .btn-icon {
  flex-shrink: 0;
}
.btn-text-wrap {
  display: flex;
  flex-direction: column;
  text-align: left !important;
}
.btn-main-label {
  font-size: 0.92rem;
  font-weight: 700;
  line-height: 1.25;
}
.btn-sub-meta {
  font-size: 0.73rem;
  opacity: 0.85;
  margin-top: 2px;
  font-weight: 400;
}
.secondary-btns-row {
  display: flex;
  gap: 8px;
}
.btn-secondary-action {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 12px;
  background: #ffffff;
  border: 1px solid #d1d5db;
  color: #374151;
  border-radius: 8px;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}
.btn-secondary-action:hover {
  background: #f9fafb;
  border-color: #9ca3af;
  color: #111827;
}

/* Banner Frame */
.banner-preview-frame {
  position: relative;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  overflow: hidden;
  cursor: pointer;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}
.banner-preview-frame:hover {
  border-color: #c59b27;
  box-shadow: 0 6px 20px rgba(197, 155, 39, 0.15);
}
.banner-preview-img {
  width: 100%;
  height: auto;
  display: block;
  border-radius: 8px;
  object-fit: contain;
  transition: transform 0.25s ease;
}
.banner-preview-frame:hover .banner-preview-img {
  transform: scale(1.01);
}
.zoom-hover-overlay {
  position: absolute;
  inset: 0;
  background: rgba(15, 76, 129, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.2s ease;
}
.banner-preview-frame:hover .zoom-hover-overlay {
  opacity: 1;
}
.zoom-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(17, 24, 39, 0.85);
  color: #ffffff;
  padding: 8px 16px;
  border-radius: 9999px;
  font-size: 0.84rem;
  font-weight: 600;
  backdrop-filter: blur(4px);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.2);
}

/* Strategic Partner Brands Directory Section */
.partners-directory-section {
  margin-bottom: 48px;
}
.section-heading-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}
.heading-text {
  flex: 1 1 300px;
}
.sub-section-title {
  font-size: 1.35rem;
  font-weight: 800;
  color: #111827;
  margin: 0 0 6px;
  text-align: left !important;
}
.sub-section-lead {
  font-size: 0.92rem;
  color: #6b7280;
  line-height: 1.85;
  margin: 0;
  text-align: left !important;
}
.partner-counter-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  background: rgba(15, 76, 129, 0.08);
  color: var(--primary, #0f4c81);
  font-size: 0.82rem;
  font-weight: 700;
  border-radius: 9999px;
}

/* Brands Cards Grid */
.partners-cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}
.brand-item-card {
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
  transition: all 0.2s ease;
}
.brand-item-card:hover {
  transform: translateY(-3px);
  border-color: #cbd5e1;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.07);
}
.brand-logo-container {
  height: 90px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  background: #f8fafc;
  border-radius: 8px;
  margin-bottom: 16px;
  border: 1px solid #f1f5f9;
}
.brand-logo-img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  transition: transform 0.2s ease;
}
.brand-item-card:hover .brand-logo-img {
  transform: scale(1.05);
}
.brand-info-body {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.brand-category-tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: #b45309;
  font-size: 0.74rem;
  font-weight: 700;
  margin-bottom: 6px;
  text-transform: uppercase;
  letter-spacing: 0.3px;
}
.brand-name-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: #111827;
  margin: 0 0 8px;
  line-height: 1.4;
  text-align: left !important;
}
.brand-desc-text {
  font-size: 0.85rem;
  color: #4b5563;
  line-height: 1.85;
  margin: 0 0 16px;
  text-align: left !important;
}
.brand-card-footer {
  margin-top: auto;
  border-top: 1px dashed #e2e8f0;
  padding-top: 12px;
}
.btn-dl-individual {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  padding: 7px 12px;
  background: #f1f5f9;
  color: #334155 !important;
  text-decoration: none;
  font-size: 0.8rem;
  font-weight: 600;
  border-radius: 6px;
  transition: all 0.15s ease;
}
.btn-dl-individual:hover {
  background: var(--primary, #0f4c81);
  color: #ffffff !important;
}

/* Partnership Pillars Section */
.partnership-pillars-section {
  background: #fafaf9;
  border: 1px solid #f5f5f4;
  border-radius: 14px;
  padding: 36px 28px;
  margin-bottom: 44px;
}
.text-center {
  text-align: center !important;
}
.pillars-three-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
  margin-top: 28px;
}
.pillar-feature-card {
  background: #ffffff;
  padding: 24px;
  border-radius: 10px;
  border: 1px solid #e7e5e4;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.02);
  text-align: left;
}
.pillar-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 14px;
}
.pillar-icon-box.gold {
  background: #fef3c7;
  color: #b45309;
}
.pillar-icon-box.blue {
  background: #e0f2fe;
  color: #0369a1;
}
.pillar-icon-box.green {
  background: #dcfce7;
  color: #15803d;
}
.pillar-title {
  font-size: 1rem;
  font-weight: 700;
  color: #1c1917;
  margin: 0 0 8px;
  text-align: left !important;
}
.pillar-desc {
  font-size: 0.86rem;
  color: #57534e;
  line-height: 1.9;
  margin: 0;
  text-align: left !important;
}

/* Partnership CTA Box */
.partnership-cta-box {
  background: linear-gradient(135deg, #0f4c81 0%, #092c4d 100%);
  color: #ffffff;
  border-radius: 14px;
  padding: 32px 36px;
  box-shadow: 0 10px 28px -6px rgba(15, 76, 129, 0.3);
}
.cta-inner-layout {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 28px;
  flex-wrap: wrap;
}
.cta-text-content {
  flex: 1 1 360px;
}
.cta-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  background: rgba(255, 255, 255, 0.15);
  color: #fde047;
  font-size: 0.74rem;
  font-weight: 700;
  border-radius: 9999px;
  margin-bottom: 10px;
  letter-spacing: 0.5px;
}
.cta-title {
  font-size: 1.35rem;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 8px;
  text-align: left !important;
}
.cta-desc {
  font-size: 0.92rem;
  color: #cbd5e1;
  line-height: 1.9;
  margin: 0;
  text-align: left !important;
}
.cta-actions-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
.btn-cta-consultation-maroon {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 22px;
  background: var(--accent-red, #a31d1d);
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-size: 0.92rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 4px 14px rgba(163, 29, 29, 0.4);
}
.btn-cta-consultation-maroon:hover {
  background: var(--accent-red-hover, #8b1818);
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(163, 29, 29, 0.5);
}
.btn-cta-inquire {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 22px;
  background: #c59b27;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-size: 0.92rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 4px 14px rgba(197, 155, 39, 0.35);
}
.btn-cta-inquire:hover {
  background: #d4a72c;
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(197, 155, 39, 0.45);
}
.btn-cta-phone {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 11px 18px;
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff !important;
  text-decoration: none;
  border-radius: 8px;
  font-size: 0.88rem;
  font-weight: 600;
  transition: background 0.15s ease;
  border: 1px solid rgba(255, 255, 255, 0.2);
}
.btn-cta-phone:hover {
  background: rgba(255, 255, 255, 0.22);
}

/* Lightbox Modal */
.lightbox-overlay {
  position: fixed;
  inset: 0;
  z-index: 99999;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}
.lightbox-modal {
  background: #111827;
  border: 1px solid #374151;
  border-radius: 14px;
  max-width: 1200px;
  width: 100%;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
}
.lightbox-topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 20px;
  border-bottom: 1px solid #1f2937;
  background: #0f172a;
}
.lightbox-info {
  display: flex;
  flex-direction: column;
}
.lightbox-title {
  color: #ffffff;
  font-size: 0.95rem;
  font-weight: 700;
}
.lightbox-meta {
  color: #94a3b8;
  font-size: 0.75rem;
}
.lightbox-btns {
  display: flex;
  align-items: center;
  gap: 10px;
}
.btn-lb-download {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  background: #0f4c81;
  color: #ffffff !important;
  text-decoration: none;
  font-size: 0.82rem;
  font-weight: 600;
  border-radius: 6px;
  transition: background 0.15s ease;
}
.btn-lb-download:hover {
  background: #135997;
}
.btn-lb-close {
  background: transparent;
  border: none;
  color: #9ca3af;
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.15s ease;
}
.btn-lb-close:hover {
  color: #ffffff;
}
.lightbox-image-wrap {
  padding: 20px;
  overflow: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #090d16;
}
.lightbox-full-img {
  max-width: 100%;
  max-height: 70vh;
  object-fit: contain;
  border-radius: 6px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4);
}

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .sponsors-main-card {
    padding: 20px 16px 36px;
  }
  .master-download-card {
    padding: 20px 16px;
  }
  .header-actions-col {
    width: 100%;
  }
  .partners-cards-grid {
    grid-template-columns: 1fr;
  }
  .cta-inner-layout {
    flex-direction: column;
    align-items: flex-start;
  }
  .cta-actions-wrap {
    width: 100%;
  }
  .btn-cta-inquire {
    width: 100%;
    justify-content: center;
  }
  .page-main-title {
    font-size: 1.45rem;
  }
}
</style>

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
          <span class="active-crumb">1. Micro Wedding</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="package-header-section">
          <div class="header-badge">
            <HeartHandshake size="14" />
            <span>{{ lang === 'km' ? 'កញ្ចប់អាពាហ៍ពិពាហ៍ និងការរៀបចំជីវិតគូ' : 'MARRIAGE ADVENTURE & WEDDING' }}</span>
          </div>
          <h1 class="package-title">
            {{ lang === 'km' ? 'មង្គលការខ្នាតតូចបំផុត (Micro Wedding)' : 'Micro Wedding' }}
          </h1>
          <p class="package-subtitle">
            {{ lang === 'km' 
              ? 'មង្គលការខ្នាតតូចបំផុត (Micro Wedding): ពិធីមង្គលការដែលមានទំហំតូចខ្លាំង ជាទូទៅមានភ្ញៀវចូលរួមប្រហែលពី ១០ ទៅ ៥០ នាក់ ដោយអាស្រ័យលើចំណង់ចំណូលចិត្ត និងការសម្រេចចិត្តរបស់គូស្វាមីភរិយា។' 
              : 'Micro Wedding: A very small wedding, often with around 10–50 guests, depending on the couple’s preferences.' 
            }}
          </p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Key Philosophy & Purpose Card -->
        <section class="purpose-card">
          <div class="purpose-header">
            <Sparkles size="18" class="purpose-icon" />
            <h3>{{ lang === 'km' ? 'គោលបំណង (Purpose)' : 'Purpose & Mission' }}</h3>
          </div>
          <p class="purpose-desc">
            {{ lang === 'km' 
              ? 'ការបង្កើតអាពាហ៍ពិពាហ៍បែបផ្សងព្រេង គឺដើម្បី ជួយដល់ គូស្វាមីភរិយាថ្មី និងគូដែលត្រៀមរៀបការឱ្យមានចំណេះដឹង ជំនាញ និងផ្នត់គំនិតសម្រាប់ការរស់នៅជាគូប្រកបដោយការយល់ចិត្ត ការទទួលខុសត្រូវ សុខភាពល្អ និងស្ថិរភាពហិរញ្ញវត្ថុ។' 
              : 'The creation of the Marriage Adventure is to help newlyweds and couples preparing to get married have the knowledge, skills, and mindset for living together with empathy, responsibility, good health, and financial stability.' 
            }}
          </p>

          <blockquote class="golden-quote-box">
            <Quote size="22" class="quote-mark-icon" />
            <p class="quote-text">
              {{ lang === 'km'
                ? '«គូស្វាមីភរិយាដែលមានតម្លៃ មិនមែនកើតឡើងដោយសារពិធីមង្គលការធំទេ ប៉ុន្តែ កើតឡើងពីការ យល់ចិត្ត ការគោរព ការទទួលខុសត្រូវ សុខភាពល្អ និងការរួមគ្នាសាងអនាគត។»'
                : '"A valuable couple is not born from a big wedding, but from Understanding, Respect, Responsibility, Good Health, and Building the Future Together."'
              }}
            </p>
          </blockquote>
        </section>

        <!-- 4. Expected Results Roadmap (Redesigned & Polished) -->
        <section class="results-roadmap-card">
          <div class="roadmap-header">
            <div class="roadmap-badge">
              <Compass size="15" />
              <span>{{ lang === 'km' ? 'ផែនទីយល់ដឹង' : 'KNOWLEDGE ROADMAP' }}</span>
            </div>
            <h4>{{ lang === 'km' ? 'លទ្ធផលរំពឹងទុក (Expected Results)' : 'Expected Learning Outcomes' }}</h4>
            <p class="roadmap-subtitle">
              {{ lang === 'km' 
                ? 'បន្ទាប់ពីបញ្ចប់វគ្គនេះ គូស្វាមីភរិយានឹងយល់ដឹងស៊ីជម្រៅតាម ៦ ជំហានគ្រឹះ៖' 
                : 'After completing this course, couples will master the 6 foundational pillars:' 
              }}
            </p>
          </div>

          <!-- 6-Pillar Connected Grid -->
          <div class="pillars-grid">
            <div class="pillar-step-card">
              <div class="step-badge">01</div>
              <div class="pillar-icon-box icon-blue">
                <MessageSquareHeart size="22" />
              </div>
              <h5 class="pillar-title">{{ lang === 'km' ? 'ទំនាក់ទំនង' : 'Communication' }}</h5>
              <span class="pillar-sub">{{ lang === 'km' ? 'ការប្រាស្រ័យទាក់ទង' : 'Empathy & Dialogue' }}</span>
            </div>

            <div class="pillar-step-card">
              <div class="step-badge">02</div>
              <div class="pillar-icon-box icon-amber">
                <Home size="22" />
              </div>
              <h5 class="pillar-title">{{ lang === 'km' ? 'តួនាទីគ្រួសារ' : 'Family Roles' }}</h5>
              <span class="pillar-sub">{{ lang === 'km' ? 'ការបែងចែកភារកិច្ច' : 'Shared Responsibility' }}</span>
            </div>

            <div class="pillar-step-card">
              <div class="step-badge">03</div>
              <div class="pillar-icon-box icon-purple">
                <FileText size="22" />
              </div>
              <h5 class="pillar-title">{{ lang === 'km' ? 'ពិធីការ' : 'Protocol' }}</h5>
              <span class="pillar-sub">{{ lang === 'km' ? 'ទំនៀមទម្លាប់ & កិច្ចព្រមព្រៀង' : 'Rules & Boundaries' }}</span>
            </div>

            <div class="pillar-step-card">
              <div class="step-badge">04</div>
              <div class="pillar-icon-box icon-emerald">
                <Activity size="22" />
              </div>
              <h5 class="pillar-title">{{ lang === 'km' ? 'សុខភាពរាងកាយ' : 'Physical Health' }}</h5>
              <span class="pillar-sub">{{ lang === 'km' ? 'ថាមពល & សុខុមាលភាព' : 'Wellness & Fitness' }}</span>
            </div>

            <div class="pillar-step-card">
              <div class="step-badge">05</div>
              <div class="pillar-icon-box icon-rose">
                <Smile size="22" />
              </div>
              <h5 class="pillar-title">{{ lang === 'km' ? 'សុខភាពផ្លូវចិត្ត' : 'Mental Health' }}</h5>
              <span class="pillar-sub">{{ lang === 'km' ? 'ភាពស្ងប់ & ការលើកទឹកចិត្ត' : 'Emotional Safety' }}</span>
            </div>

            <div class="pillar-step-card highlight">
              <div class="step-badge badge-gold">06</div>
              <div class="pillar-icon-box icon-gold">
                <Coins size="22" />
              </div>
              <h5 class="pillar-title">{{ lang === 'km' ? 'ហិរញ្ញវត្ថុ' : 'Finance' }}</h5>
              <span class="pillar-sub">{{ lang === 'km' ? 'ស្ថិរភាព & ផែនការរួម' : 'Wealth & Growth' }}</span>
            </div>
          </div>

          <!-- Bottom Outcome Banner -->
          <div class="roadmap-outcome-banner">
            <div class="outcome-icon-circle">
              <CheckCircle2 size="22" />
            </div>
            <div class="outcome-text-content">
              <strong>
                {{ lang === 'km' 
                  ? 'ដើម្បីរៀបចំជីវិតគ្រួសារឱ្យមានស្ថិរភាព ចីរភាព ព្រមទាំងភាពសុខដុមរមនា' 
                  : 'To organize family life for lasting stability, sustainability, and complete harmony' 
                }}
              </strong>
              <p>
                {{ lang === 'km' 
                  ? 'ការកសាងគ្រួសាររឹងមាំ ចាប់ផ្តើមពីការរៀបចំគ្រឹះដ៏ត្រឹមត្រូវ មុន និងក្រោយថ្ងៃមង្គលការ' 
                  : 'A resilient marriage starts with solid foundations before and throughout the wedding journey' 
                }}
              </p>
            </div>
          </div>
        </section>

        <!-- 5. Course Modules & Curriculum -->
        <section class="modules-section">
          <div class="section-badge-header">
            <BookOpen size="18" />
            <h3>{{ lang === 'km' ? 'មាតិកាសិក្សា និងវគ្គបណ្តុះបណ្តាល (Learning Content)' : 'Learning Curriculum & Modules' }}</h3>
          </div>

          <!-- Module 1 -->
          <div class="module-card">
            <div class="module-card-header">
              <div class="module-tag">Module 01</div>
              <h4>{{ lang === 'km' ? '១. គ្រឹះ សសរស្តម្ភ និងសញ្ញាគ្រោះថ្នាក់' : '1. Foundations, Pillars, and Danger Signs' }}</h4>
              <p class="module-sub">{{ lang === 'km' ? 'មូលដ្ឋានគ្រឹះនៃជីវិតគូស្វាមីភរិយា' : 'The Foundations of Married Life' }}</p>
            </div>

            <div class="module-body">
              <h5>{{ lang === 'km' ? 'មាតិកាសិក្សា (Learning Content)៖' : 'Learning Content:' }}</h5>
              <ul class="curriculum-list">
                <li><Check size="15" class="chk-icon" /> {{ lang === 'km' ? 'អត្ថន័យនៃការរស់នៅជាគូស្វាមីភរិយា' : 'The Meaning of Living as a Married Couple' }}</li>
                <li><Check size="15" class="chk-icon" /> {{ lang === 'km' ? 'សសរស្តម្ភសំខាន់ៗនៃគ្រួសាររឹងមាំ' : 'The Key Pillars of a Strong Family' }}</li>
                <li><Check size="15" class="chk-icon" /> {{ lang === 'km' ? 'ការគោរព និងការទុកចិត្តគ្នា' : 'Respect and Trust' }}</li>
                <li><Check size="15" class="chk-icon" /> {{ lang === 'km' ? 'ការប្រាស្រ័យទាក់ទងប្រកបដោយប្រសិទ្ធភាព' : 'Effective Communication' }}</li>
                <li><Check size="15" class="chk-icon" /> {{ lang === 'km' ? 'ការដោះស្រាយជម្លោះក្នុងគ្រួសារ' : 'Resolving Family Conflicts' }}</li>
                <li><Check size="15" class="chk-icon" /> {{ lang === 'km' ? 'ការកំណត់តម្លៃ និងគោលដៅរួមរបស់គ្រួសារ' : 'Defining Family Values and Common Goals' }}</li>
                <li><Check size="15" class="chk-icon" /> {{ lang === 'km' ? 'សញ្ញាគ្រោះថ្នាក់ (Red Flags) ដែលគូស្វាមីភរិយាត្រូវយល់ដឹង និងដោះស្រាយឱ្យបានទាន់ពេល' : 'Red Flags that Married Couples Should Understand and Address Early' }}</li>
              </ul>

              <div class="presenter-banner">
                <Users size="16" class="pres-icon" />
                <div>
                  <strong>{{ lang === 'km' ? 'អ្នកបណ្តុះបណ្តាល (Presenters)៖' : 'Presenters:' }}</strong>
                  <span>
                    {{ lang === 'km'
                      ? 'លោក ពេជ្រ ចិត្រា (ស្ថាបនិក និងអគ្គនាយក) និង អ្នកស្រី ច័ន្ទ ដាវី (ស្ថាបនិក និងអគ្គនាយិកា)'
                      : 'Mr. Pich Chetra, Founder & CEO, and Ms. Chan Davy, Founder & CEO'
                    }}
                  </span>
                </div>
              </div>

              <div class="activities-box">
                <h6>{{ lang === 'km' ? 'សកម្មភាពអនុវត្ត (Activities)៖' : 'Hands-on Activities:' }}</h6>
                <div class="activity-chips">
                  <span class="act-chip">💬 {{ lang === 'km' ? 'Couple Discussion' : 'Couple Discussion' }}</span>
                  <span class="act-chip">📊 {{ lang === 'km' ? 'ការវាយតម្លៃទំនាក់ទំនង' : 'Relationship Assessment' }}</span>
                  <span class="act-chip">🔍 {{ lang === 'km' ? 'ករណីសិក្សា ៖ «តើគូស្វាមីភរិយាគួរធ្វើដូចម្តេចនៅពេលមានជម្លោះ?»' : 'Case Study: "What Should Married Couples Do When They Have a Conflict?"' }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Module 2 -->
          <div class="module-card">
            <div class="module-card-header">
              <div class="module-tag">Module 02</div>
              <h4>{{ lang === 'km' ? '២. ការងារផ្ទះ – ប្តី និងប្រពន្ធ' : '2. Housework – Husband and Wife' }}</h4>
              <p class="module-sub">{{ lang === 'km' ? 'ការបែងចែកទំនួលខុសត្រូវក្នុងគ្រួសារ' : 'Sharing Responsibilities in the Family' }}</p>
            </div>

            <div class="module-body">
              <h5>{{ lang === 'km' ? 'មាតិកាសិក្សា (Learning Content)៖' : 'Learning Content:' }}</h5>
              <ul class="curriculum-list">
                <li><Check size="15" class="chk-icon" /> {{ lang === 'km' ? 'តួនាទី និងទំនួលខុសត្រូវរបស់ស្វាមី' : 'Roles and Responsibilities of the Husband' }}</li>
                <li><Check size="15" class="chk-icon" /> {{ lang === 'km' ? 'តួនាទី និងទំនួលខុសត្រូវរបស់ភរិយា' : 'Roles and Responsibilities of the Wife' }}</li>
                <li><Check size="15" class="chk-icon" /> {{ lang === 'km' ? 'ការបែងចែកការងារផ្ទះដោយយុត្តិធម៌' : 'Fair Sharing of Housework' }}</li>
                <li><Check size="15" class="chk-icon" /> {{ lang === 'km' ? 'ការគ្រប់គ្រងពេលវេលា' : 'Time Management' }}</li>
                <li><Check size="15" class="chk-icon" /> {{ lang === 'km' ? 'ការមើលថែកូន និងគ្រួសារ' : 'Child and Family Care' }}</li>
              </ul>
            </div>
          </div>
        </section>

        <!-- 6. Traditional Khmer Wedding Costume Photo Gallery -->
        <section class="costume-gallery-section">
          <div class="section-badge-header">
            <Camera size="18" />
            <div>
              <h3>{{ lang === 'km' ? 'កម្រងរូបភាពសម្លៀកបំពាក់ប្រពៃណីខ្មែរ (Traditional Khmer Costume)' : 'Khmer Traditional Costume Gallery' }}</h3>
              <p class="section-desc-sub">{{ lang === 'km' ? 'ភាពប្រណីត ស្រស់ស្អាត និងស័ក្តិសមឥតខ្ចោះសម្រាប់ពិធីមង្គលការបែបប្រពៃណី និង Micro Wedding' : 'Exquisite traditional Khmer wedding costumes curated for meaningful & intimate wedding ceremonies.' }}</p>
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

        <!-- 7. Package Inclusions & Pricing Summary -->
        <section class="inclusions-card">
          <div class="inclusions-header">
            <HeartHandshake size="20" class="inc-icon" />
            <div>
              <h4>{{ lang === 'km' ? 'សេវាកម្ម និងអត្ថប្រយោជន៍ក្នុងកញ្ចប់' : 'Package Inclusions & Highlights' }}</h4>
              <span class="price-tag-badge">$2,999 - $5,999</span>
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
              <h4>{{ lang === 'km' ? 'ចាប់អារម្មណ៍កញ្ចប់ Micro Wedding & Marriage Adventure?' : 'Planning Your Micro Wedding & Marriage Journey?' }}</h4>
              <p>{{ lang === 'km' ? 'ចុះឈ្មោះដើម្បីទទួលបានការប្រឹក្សារៀបចំពិធី កាលវិភាគលម្អិត និងវគ្គបណ្តុះបណ្តាល' : 'Schedule a consultation session with our wedding & family life planners' }}</p>
            </div>
            <button @click="openInquiryModal({ title: pkg.name + ' (' + pkg.price + ')', type: 'package' })" class="cta-enroll-btn">
              <Send size="16" />
              <span>{{ lang === 'km' ? 'កក់កញ្ចប់ឥឡូវនេះ' : 'Book Package' }}</span>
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
                  :alt="`Khmer Traditional Costume Photo ${currentIdx + 1}`" 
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
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { 
  HeartHandshake, 
  Send, 
  Sparkles, 
  Quote, 
  Compass, 
  MessageSquareHeart,
  Home,
  FileText,
  Activity,
  Smile,
  Coins,
  CheckCircle2, 
  BookOpen, 
  Check, 
  Users, 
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

const { t, lang, openInquiryModal } = useLanguage();

const pkg = computed(() => {
  return t.value.packages.list.find(p => p.id === 'micro-wedding') || t.value.packages.list[0];
});

const galleryImages = [
  { src: costumeDsc },
  { src: costumeRetouch },
  { src: costume2115 },
  { src: costume7294 }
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

.package-title {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
  line-height: 1.35;
}

.package-subtitle {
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

/* Purpose Card */
.purpose-card {
  background: #fbfcfe;
  border: 1px solid #e2e8f0;
  border-radius: var(--radius-md);
  padding: 24px;
  margin-top: 24px;
  margin-bottom: 24px;
}

.purpose-header {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--primary-blue);
  margin-bottom: 12px;
}

.purpose-header h3 {
  font-size: 1.15rem;
  font-weight: 700;
  margin: 0;
}

.purpose-icon {
  color: var(--accent-gold);
}

.purpose-desc {
  font-size: 0.95rem;
  line-height: 1.8;
  color: #334155;
  margin: 0 0 16px 0;
}

.golden-quote-box {
  position: relative;
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.12) 0%, rgba(212, 175, 55, 0.04) 100%);
  border-left: 4px solid #d4af37;
  border-radius: 0 12px 12px 0;
  padding: 18px 22px 18px 24px;
  margin: 0;
}

.quote-mark-icon {
  color: #d4af37;
  opacity: 0.6;
  margin-bottom: 6px;
}

.quote-text {
  font-size: 0.98rem;
  font-weight: 700;
  line-height: 1.75;
  color: #002d5c;
  margin: 0;
}

/* Results Roadmap Card (Redesigned) */
.results-roadmap-card {
  background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 26px 24px 24px;
  margin-bottom: 30px;
  box-shadow: 0 4px 20px rgba(0, 45, 92, 0.04);
}

.roadmap-header {
  margin-bottom: 22px;
}

.roadmap-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #eff6ff;
  color: #0284c7;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.5px;
  padding: 3px 10px;
  border-radius: 20px;
  margin-bottom: 8px;
}

.roadmap-header h4 {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
}

.roadmap-subtitle {
  font-size: 0.9rem;
  color: #64748b;
  margin: 0;
}

/* 6-Pillars Grid */
.pillars-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 12px;
  margin-bottom: 22px;
}

.pillar-step-card {
  position: relative;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 20px 10px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.pillar-step-card:hover {
  transform: translateY(-4px);
  border-color: #93c5fd;
  box-shadow: 0 8px 20px rgba(8, 59, 102, 0.08);
}

.pillar-step-card.highlight {
  border-color: #fde047;
  background: linear-gradient(180deg, #fffef5 0%, #ffffff 100%);
}

.step-badge {
  position: absolute;
  top: -9px;
  background: #0f172a;
  color: #ffffff;
  font-size: 0.68rem;
  font-weight: 800;
  padding: 1px 8px;
  border-radius: 10px;
  letter-spacing: 0.5px;
}

.badge-gold {
  background: #d4af37;
  color: #ffffff;
}

.pillar-icon-box {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 4px;
  margin-bottom: 10px;
  transition: transform 0.2s ease;
}

.pillar-step-card:hover .pillar-icon-box {
  transform: scale(1.08);
}

.icon-blue { background: #eff6ff; color: #2563eb; }
.icon-amber { background: #fffbeb; color: #d97706; }
.icon-purple { background: #faf5ff; color: #9333ea; }
.icon-emerald { background: #ecfdf5; color: #059669; }
.icon-rose { background: #fff1f2; color: #e11d48; }
.icon-gold { background: #fefce8; color: #ca8a04; }

.pillar-title {
  font-size: 0.88rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 3px 0;
  line-height: 1.35;
}

.pillar-sub {
  font-size: 0.72rem;
  color: #64748b;
  line-height: 1.3;
}

/* Outcome Banner */
.roadmap-outcome-banner {
  display: flex;
  align-items: center;
  gap: 16px;
  background: linear-gradient(135deg, #ecfdf5 0%, #f0fdf4 100%);
  border: 1px solid #a7f3d0;
  padding: 16px 20px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(16, 185, 129, 0.05);
}

.outcome-icon-circle {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #10b981;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 3px 10px rgba(16, 185, 129, 0.3);
}

.outcome-text-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.outcome-text-content strong {
  font-size: 0.95rem;
  color: #065f46;
  font-weight: 700;
  line-height: 1.4;
}

.outcome-text-content p {
  font-size: 0.82rem;
  color: #047857;
  margin: 0;
  opacity: 0.9;
}

/* Modules Section */
.modules-section {
  margin-bottom: 30px;
}

.section-badge-header {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  color: var(--primary-blue);
  margin-bottom: 20px;
}

.section-badge-header h3 {
  font-size: 1.2rem;
  font-weight: 700;
  margin: 0;
}

.section-desc-sub {
  font-size: 0.88rem;
  color: #64748b;
  margin: 4px 0 0 0;
}

.module-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: var(--radius-md);
  overflow: hidden;
  margin-bottom: 20px;
  box-shadow: 0 2px 10px rgba(0, 45, 92, 0.04);
}

.module-card-header {
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  padding: 16px 22px;
}

.module-tag {
  display: inline-block;
  background: var(--primary-blue);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 4px;
  margin-bottom: 6px;
}

.module-card-header h4 {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
}

.module-sub {
  font-size: 0.85rem;
  color: #64748b;
  margin: 0;
}

.module-body {
  padding: 22px;
}

.module-body h5 {
  font-size: 0.92rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0 0 12px 0;
}

.curriculum-list {
  list-style: none;
  padding: 0;
  margin: 0 0 18px 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.curriculum-list li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 0.9rem;
  color: #334155;
  line-height: 1.6;
}

.chk-icon {
  color: #10b981;
  margin-top: 4px;
  flex-shrink: 0;
}

.presenter-banner {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #fffbeb;
  border: 1px solid #fef3c7;
  border-radius: 8px;
  padding: 12px 16px;
  font-size: 0.88rem;
  color: #92400e;
  margin-bottom: 18px;
}

.pres-icon {
  color: #d97706;
  flex-shrink: 0;
}

.activities-box h6 {
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 8px 0;
}

.activity-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.act-chip {
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.82rem;
  font-weight: 600;
  color: #334155;
}

/* Costume Gallery Section */
.costume-gallery-section {
  margin-top: 30px;
  margin-bottom: 30px;
}

.gallery-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  margin-top: 14px;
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

/* Inclusions Card */
.inclusions-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: var(--radius-md);
  padding: 24px;
}

.inclusions-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 16px;
}

.inclusions-header > div {
  display: flex;
  align-items: center;
  gap: 12px;
}

.inclusions-header h4 {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
}

.inc-icon {
  color: var(--primary-blue);
}

.price-tag-badge {
  background: var(--accent-red);
  color: #ffffff;
  font-weight: 800;
  font-size: 0.85rem;
  padding: 4px 12px;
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
  padding: 12px 16px;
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
  font-size: 0.8rem;
  font-weight: bold;
  flex-shrink: 0;
}

.pfeat-item p {
  font-size: 0.88rem;
  color: #334155;
  margin: 0;
}

.package-cta-box {
  padding: 20px 24px;
  background: #eff6ff;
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
  margin-bottom: 4px;
}

.package-cta-box p {
  font-size: 0.85rem;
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
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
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

@media (max-width: 992px) {
  .pillars-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
  }
}

@media (max-width: 768px) {
  .package-main-card {
    padding: 20px 16px 28px;
  }
  .pillars-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
  .roadmap-outcome-banner {
    flex-direction: column;
    text-align: center;
    gap: 10px;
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

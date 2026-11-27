<template>
  <div class="container page-layout-grid">
    <!-- Left Sidebar (Desktop Navigation) -->
    <LeftSidebar />

    <!-- Main Content Area -->
    <main class="main-content-pane">
      <article class="content-box training-main-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? 'បណ្តុះបណ្តាលសាធារណជន' : 'Public Training & Resources' }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="training-header-section">
          <div class="header-badge">
            <GraduationCap size="15" />
            <span>{{ lang === 'km' ? 'គោលដៅទី ៤ នៃ HDC' : 'HDC CORE GOAL 04' }}</span>
          </div>
          <h1 class="training-title">{{ t.publicTraining.workshops.title }}</h1>
          <p class="training-subtitle">{{ t.publicTraining.workshops.subtitle }}</p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Measurable Impact Quick Stats Strip -->
        <section class="impact-stats-strip">
          <div 
            v-for="(st, idx) in t.publicTraining.measurableImpact.stats" 
            :key="idx" 
            class="stat-strip-item"
          >
            <div class="stat-icon-wrap">
              <component :is="getStatIcon(st.icon)" size="20" />
            </div>
            <div class="stat-text-wrap">
              <span class="stat-number">{{ st.number }}</span>
              <span class="stat-label">{{ st.label }}</span>
            </div>
          </div>
        </section>

        <!-- 3.5. Harmony Training Program (Special Featured Section) -->
        <section v-if="t.publicTraining?.harmonyProgram" class="harmony-program-section">
          <div class="harmony-hero-card">
            <div class="harmony-hero-badge">
              <Sparkles size="14" />
              <span>{{ t.publicTraining.harmonyProgram.badge }}</span>
            </div>
            <h2 class="harmony-main-title">{{ t.publicTraining.harmonyProgram.title }}</h2>
            <div class="harmony-eng-title" v-if="t.publicTraining.harmonyProgram.englishTitle && lang === 'km'">
              {{ t.publicTraining.harmonyProgram.englishTitle }}
            </div>
            <blockquote class="harmony-slogan-quote">
              <span class="quote-mark">“</span>
              {{ lang === 'km' ? t.publicTraining.harmonyProgram.slogan : t.publicTraining.harmonyProgram.englishSlogan }}
              <span class="quote-mark">”</span>
            </blockquote>

            <!-- Poster Banner with Lightbox Preview -->
            <div class="harmony-poster-wrapper">
              <div class="harmony-poster-container" @click="showPosterModal = true" role="button" tabindex="0" :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពធំ' : 'Click to view full poster'">
                <img 
                  :src="harmonyPosterImg" 
                  :alt="lang === 'km' ? 'កម្មវិធីបណ្តុះបណ្តាល សុខដុមរមនា HDC' : 'Harmony Training Program HDC'" 
                  class="harmony-poster-img"
                  loading="lazy"
                />
                <div class="poster-zoom-overlay">
                  <div class="poster-zoom-pill">
                    <Sparkles size="15" />
                    <span>{{ lang === 'km' ? 'ចុចដើម្បីមើលផ្ទាំងរូបភាពពេញ' : 'Click to View Full Poster' }}</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="harmony-intro-box">
              <h3 class="harmony-headline">{{ t.publicTraining.harmonyProgram.introHeadline }}</h3>
              <p class="harmony-question">{{ t.publicTraining.harmonyProgram.introQuestion }}</p>
              <p class="harmony-philosophy">
                <Heart size="18" class="phil-icon" />
                <span>{{ t.publicTraining.harmonyProgram.introPhilosophy }}</span>
              </p>
            </div>
          </div>

          <!-- 3 Stages Grid -->
          <div class="harmony-stages-grid">
            <div 
              v-for="stage in t.publicTraining.harmonyProgram.stages" 
              :key="stage.id" 
              class="harmony-stage-card"
              :class="`stage-card-${stage.id}`"
            >
              <div class="stage-card-top">
                <span class="stage-badge-pill" :style="{ backgroundColor: stage.accentColor }">{{ stage.badge }}</span>
                <span class="stage-num-tag">{{ stage.number }}</span>
              </div>

              <h4 class="stage-card-title">{{ stage.title }}</h4>
              <div class="stage-card-eng" v-if="stage.englishTitle && lang === 'km'">{{ stage.englishTitle }}</div>
              <p class="stage-card-sub">{{ stage.subtitle }}</p>

              <div class="stage-target-box">
                <Compass size="14" class="target-ico" />
                <span>{{ stage.targetAudience }}</span>
              </div>

              <ul class="stage-points-list">
                <li v-for="(point, ptIdx) in stage.points" :key="ptIdx">
                  <CheckCircle2 size="15" class="pt-check-ico" :style="{ color: stage.accentColor }" />
                  <span>{{ point }}</span>
                </li>
              </ul>

              <div class="stage-card-footer">
                <button 
                  type="button" 
                  class="stage-select-btn"
                  @click="openInquiryModal({ title: `${stage.title} (${stage.englishTitle || stage.id})`, type: 'harmony-program' })"
                >
                  <span>{{ lang === 'km' ? 'ជ្រើសរើសវគ្គនេះ' : 'Choose This Program' }}</span>
                  <ArrowRight size="14" />
                </button>
              </div>
            </div>
          </div>

          <!-- Harmony Bottom Callout -->
          <div class="harmony-bottom-callout">
            <div class="callout-text">
              <strong>{{ t.publicTraining.harmonyProgram.callToAction }}</strong>
              <p>{{ t.publicTraining.harmonyProgram.chooseStageText }}</p>
            </div>
            <button 
              type="button" 
              class="harmony-cta-btn"
              @click="openInquiryModal({ title: lang === 'km' ? 'កម្មវិធីបណ្តុះបណ្តាល សុខដុមរមនា' : 'Harmony Training Program', type: 'harmony-program' })"
            >
              <Send size="14" />
              <span>{{ lang === 'km' ? 'ប្រឹក្សាយោបល់ និងចុះឈ្មោះ' : 'Consult & Enroll' }}</span>
            </button>
          </div>
        </section>

        <!-- 4. Workshop Schedules Section -->
        <section class="training-section-block">
          <div class="section-title-wrap">
            <Calendar size="20" class="title-icon gold-accent" />
            <div>
              <h2 class="block-title">{{ lang === 'km' ? 'កាលវិភាគសិក្ខាសាលាខាងមុខ' : 'Upcoming Workshop Calendar' }}</h2>
              <span class="block-sub">{{ lang === 'km' ? 'ជ្រើសរើសវគ្គសិក្សាដែលត្រូវនឹងតម្រូវការរបស់លោកអ្នក' : 'Select a workshop tailored to your growth journey' }}</span>
            </div>
          </div>

          <!-- Category Filter Tabs -->
          <div class="filter-tabs-row">
            <button 
              v-for="cat in t.publicTraining.workshops.categories" 
              :key="cat.id" 
              type="button"
              class="filter-tab-btn"
              :class="{ active: selectedCategory === cat.id }"
              @click="selectedCategory = cat.id"
            >
              {{ cat.name }}
            </button>
          </div>

          <!-- Workshops Cards Grid -->
          <div class="workshops-list-grid">
            <div 
              v-for="ws in filteredWorkshops" 
              :key="ws.id" 
              class="workshop-card"
            >
              <div class="ws-card-header">
                <span class="ws-cat-pill" :class="`pill-${ws.category}`">
                  {{ getCategoryName(ws.category) }}
                </span>
                <span class="ws-seats-badge">
                  <UserCheck size="13" />
                  {{ ws.seats }}
                </span>
              </div>

              <h3 class="ws-title">{{ ws.title }}</h3>
              <div class="ws-sub-title" v-if="lang === 'km' && ws.englishTitle">{{ ws.englishTitle }}</div>

              <div class="ws-meta-details">
                <div class="meta-row">
                  <Calendar size="14" class="meta-ico" />
                  <span><strong>{{ lang === 'km' ? 'កាលបរិច្ឆេទ៖' : 'Date:' }}</strong> {{ ws.date }}</span>
                </div>
                <div class="meta-row">
                  <Clock size="14" class="meta-ico" />
                  <span><strong>{{ lang === 'km' ? 'ពេលវេលា៖' : 'Time:' }}</strong> {{ ws.time }}</span>
                </div>
                <div class="meta-row">
                  <MapPin size="14" class="meta-ico" />
                  <span><strong>{{ lang === 'km' ? 'ទីតាំង៖' : 'Venue:' }}</strong> {{ ws.location }}</span>
                </div>
                <div class="meta-row">
                  <GraduationCap size="14" class="meta-ico" />
                  <span><strong>{{ lang === 'km' ? 'វាគ្មិនដឹកនាំ៖' : 'Instructor:' }}</strong> {{ ws.instructor }}</span>
                </div>
              </div>

              <!-- Workshop Highlights Bullet Points -->
              <div class="ws-highlights-box">
                <span class="hl-heading">{{ lang === 'km' ? 'ខ្លឹមសារមេរៀនសំខាន់ៗ៖' : 'Core Learning Topics:' }}</span>
                <ul class="hl-list">
                  <li v-for="(point, pIdx) in ws.highlights" :key="pIdx">
                    <CheckCircle2 size="13" class="check-ico" />
                    <span>{{ point }}</span>
                  </li>
                </ul>
              </div>

              <div class="ws-card-footer">
                <div class="ws-fee-badge">{{ ws.fee }}</div>
                <button 
                  type="button" 
                  class="ws-register-btn"
                  @click="openInquiryModal({ title: ws.title, type: 'workshop' })"
                >
                  <Send size="14" />
                  <span>{{ lang === 'km' ? 'ចុះឈ្មោះចូលរៀន' : 'Register Now' }}</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <!-- 5. Learning Resources & Materials Section -->
        <section class="training-section-block materials-section">
          <div class="section-title-wrap">
            <BookOpen size="20" class="title-icon crimson-accent" />
            <div>
              <h2 class="block-title">{{ t.publicTraining.learningMaterials.title }}</h2>
              <span class="block-sub">{{ t.publicTraining.learningMaterials.subtitle }}</span>
            </div>
          </div>

          <div class="materials-grid">
            <div 
              v-for="mat in t.publicTraining.learningMaterials.items" 
              :key="mat.id" 
              class="material-card"
            >
              <div class="mat-card-top">
                <div class="mat-icon-box" :style="{ color: mat.badgeColor }">
                  <FileText size="26" />
                </div>
                <div class="mat-badges">
                  <span class="mat-format-tag">{{ mat.format }}</span>
                  <span class="mat-size-tag">{{ mat.size }}</span>
                </div>
              </div>

              <h4 class="mat-title">{{ mat.title }}</h4>
              <p class="mat-desc">{{ mat.desc }}</p>

              <div class="mat-card-action">
                <button 
                  type="button" 
                  class="mat-download-btn"
                  @click="downloadResource(mat)"
                >
                  <Download size="14" />
                  <span>{{ lang === 'km' ? 'ទាញយកឯកសារ (Download)' : 'Download Free' }}</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <!-- 6. Strategic Partnerships & Public Trust -->
        <section class="training-section-block trust-section">
          <div class="section-title-wrap">
            <ShieldCheck size="20" class="title-icon green-accent" />
            <div>
              <h2 class="block-title">{{ t.publicTraining.partnerships.title }}</h2>
              <span class="block-sub">{{ t.publicTraining.partnerships.subtitle }}</span>
            </div>
          </div>

          <div class="partners-grid">
            <div 
              v-for="(partner, pIdx) in t.publicTraining.partnerships.list" 
              :key="pIdx" 
              class="partner-box"
            >
              <Award size="20" class="partner-ico" />
              <div class="partner-text">
                <strong>{{ partner.name }}</strong>
                <span>{{ partner.type }}</span>
              </div>
            </div>
          </div>
        </section>

        <!-- 7. Registration Assistance Call to Action -->
        <div class="training-cta-banner">
          <div class="cta-inner-text">
            <span class="cta-tag">{{ lang === 'km' ? 'ការបណ្តុះបណ្តាលសាធារណៈ' : 'PUBLIC EDUCATION' }}</span>
            <h3 class="cta-title">
              {{ lang === 'km' ? 'ចង់រៀបចំវគ្គបណ្តុះបណ្តាលពិសេសសម្រាប់ស្ថាប័ន ឬក្រុមហ៊ុនរបស់អ្នក?' : 'Looking for custom workshops for your institution or company?' }}
            </h3>
            <p class="cta-desc">
              {{ lang === 'km' 
                ? 'ក្រុមអ្នកជំនាញ HDC អាចរៀបចំវគ្គសិក្ខាសាលាផ្ទាល់ខ្លួនសម្រាប់ក្រុមការងារ ស្ថាប័នរដ្ឋ និងសហគ្រាសឯកជន។' 
                : 'HDC certified trainers design tailored masterclasses for organizations, corporate teams, and communities.' }}
            </p>
          </div>
          <button 
            type="button" 
            class="cta-register-action-btn"
            @click="openInquiryModal({ title: lang === 'km' ? 'ស្នើសុំការបណ្តុះបណ្តាលស្ថាប័ន' : 'Institutional Workshop Inquiry', type: 'custom-training' })"
          >
            <Send size="15" />
            <span>{{ lang === 'km' ? 'ទាក់ទងរៀបចំវគ្គ' : 'Inquire Now' }}</span>
          </button>
        </div>

      </article>
    </main>

    <!-- Right Sidebar -->
    <RightSidebar />

    <!-- Poster Lightbox Modal -->
    <Teleport to="body">
      <div 
        v-if="showPosterModal" 
        class="poster-modal-backdrop" 
        @click.self="showPosterModal = false"
      >
        <div class="poster-modal-card">
          <button 
            type="button" 
            class="poster-modal-close" 
            @click="showPosterModal = false"
            aria-label="Close"
          >
            <X size="20" />
          </button>
          <div class="poster-modal-header">
            <h4>{{ lang === 'km' ? 'កម្មវិធីបណ្តុះបណ្តាល សុខដុមរមនា' : 'HARMONY TRAINING PROGRAM' }}</h4>
            <span class="poster-modal-sub">{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (HDC)' : 'KouPrenGPret Harmony Development Center' }}</span>
          </div>
          <div class="poster-modal-body">
            <img 
              :src="harmonyPosterImg" 
              :alt="lang === 'km' ? 'ផ្ទាំងរូបភាព កម្មវិធីបណ្តុះបណ្តាល សុខដុមរមនា' : 'Harmony Training Program Poster'"
              class="poster-modal-img" 
            />
          </div>
          <div class="poster-modal-footer">
            <button 
              type="button" 
              class="poster-enroll-btn"
              @click="showPosterModal = false; openInquiryModal({ title: lang === 'km' ? 'កម្មវិធីបណ្តុះបណ្តាល សុខដុមរមនា' : 'Harmony Training Program', type: 'harmony-program' })"
            >
              <Send size="14" />
              <span>{{ lang === 'km' ? 'ចុះឈ្មោះចូលរួមវគ្គបណ្តុះបណ្តាល' : 'Register for Program' }}</span>
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { 
  GraduationCap, 
  Calendar, 
  Clock, 
  MapPin, 
  UserCheck, 
  CheckCircle2, 
  Send, 
  BookOpen, 
  FileText, 
  Download, 
  ShieldCheck, 
  Users, 
  HeartHandshake, 
  CalendarCheck, 
  Award,
  Sparkles,
  Heart,
  Compass,
  ArrowRight,
  X
} from 'lucide-vue-next';
import harmonyPosterImg from '../../assets/images/harmony-training-program.webp';

const { t, lang, openInquiryModal } = useLanguage();

const selectedCategory = ref('all');
const showPosterModal = ref(false);

const filteredWorkshops = computed(() => {
  const list = t.value?.publicTraining?.workshops?.list || [];
  if (selectedCategory.value === 'all') return list;
  return list.filter(w => w.category === selectedCategory.value);
});

const getCategoryName = (catId) => {
  const cat = t.value?.publicTraining?.workshops?.categories?.find(c => c.id === catId);
  return cat ? cat.name : catId;
};

const getStatIcon = (iconName) => {
  if (iconName === 'Users') return Users;
  if (iconName === 'HeartHandshake') return HeartHandshake;
  if (iconName === 'CalendarCheck') return CalendarCheck;
  if (iconName === 'ShieldCheck') return ShieldCheck;
  return Award;
};

const downloadResource = (mat) => {
  alert(lang.value === 'km' 
    ? `ឯកសារ «${mat.title}» ត្រូវបានទាញយកដោយជោគជ័យ! សូមអរគុណដែលបានប្រើប្រាស់ធនធាន HDC។` 
    : `Resource "${mat.title}" download initiated successfully! Thank you for using HDC resources.`
  );
};
</script>

<style scoped>
.training-main-card {
  background: #ffffff;
  border-radius: var(--radius-lg, 12px);
  padding: 24px;
  box-shadow: 0 4px 20px rgba(22, 38, 70, 0.06);
}

.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.88rem;
  color: var(--text-muted);
  margin-bottom: 18px;
}

.crumb-sep {
  color: #cbd5e1;
}

.active-crumb {
  color: var(--hdc-navy);
  font-weight: 600;
}

/* Header Section */
.training-header-section {
  text-align: center;
  margin-bottom: 24px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(189, 147, 80, 0.12);
  color: var(--hdc-gold);
  border: 1px solid rgba(189, 147, 80, 0.35);
  font-size: 0.8rem;
  font-weight: 700;
  padding: 5px 14px;
  border-radius: 9999px;
  text-transform: uppercase;
  margin-bottom: 12px;
}

.training-title {
  font-family: var(--font-khmer-title);
  font-size: 1.85rem;
  color: var(--hdc-navy);
  font-weight: 700;
  line-height: 1.35;
  margin-bottom: 8px;
}

.training-subtitle {
  font-size: 1rem;
  color: var(--text-secondary);
  max-width: 720px;
  margin: 0 auto 16px;
  line-height: 1.6;
}

.gold-divider {
  width: 60px;
  height: 3px;
  background: var(--hdc-gold);
  margin: 0 auto;
  border-radius: 2px;
}

/* Impact Stats Strip */
.impact-stats-strip {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  background: var(--hdc-rice-paper, #F7F3EC);
  border-radius: 12px;
  padding: 18px 16px;
  margin-bottom: 30px;
  border: 1px solid rgba(189, 147, 80, 0.25);
}

.stat-strip-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.stat-icon-wrap {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: #ffffff;
  color: var(--hdc-gold);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(22, 38, 70, 0.08);
  flex-shrink: 0;
}

.stat-text-wrap {
  display: flex;
  flex-direction: column;
}

.stat-number {
  font-family: var(--font-heading);
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--hdc-navy);
  line-height: 1.15;
}

.stat-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-secondary);
  line-height: 1.3;
}

/* Harmony Program Featured Section */
.harmony-program-section {
  margin-bottom: 38px;
  background: #ffffff;
  border: 1px solid rgba(189, 147, 80, 0.35);
  border-radius: 16px;
  padding: 26px 22px;
  box-shadow: 0 4px 20px rgba(22, 38, 70, 0.06);
  position: relative;
  overflow: hidden;
}

.harmony-hero-card {
  text-align: center;
  margin-bottom: 24px;
}

.harmony-hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(189, 147, 80, 0.15);
  color: var(--hdc-crimson, #9E1B32);
  border: 1px solid rgba(189, 147, 80, 0.4);
  font-size: 0.78rem;
  font-weight: 700;
  padding: 4px 14px;
  border-radius: 9999px;
  letter-spacing: 0.5px;
  margin-bottom: 10px;
}

.harmony-main-title {
  font-family: var(--font-khmer-title);
  font-size: 1.7rem;
  font-weight: 700;
  color: var(--hdc-navy);
  margin-bottom: 4px;
}

.harmony-eng-title {
  font-size: 0.85rem;
  letter-spacing: 1.5px;
  font-weight: 700;
  color: var(--hdc-gold);
  margin-bottom: 12px;
}

.harmony-slogan-quote {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--hdc-navy);
  background: var(--hdc-rice-paper, #F7F3EC);
  border-left: 4px solid var(--hdc-gold);
  border-right: 4px solid var(--hdc-gold);
  padding: 10px 18px;
  border-radius: 8px;
  margin: 12px auto 16px;
  display: inline-block;
  max-width: 760px;
}

.quote-mark {
  color: var(--hdc-gold);
  font-size: 1.3rem;
  font-weight: bold;
}

/* Harmony Poster Banner */
.harmony-poster-wrapper {
  margin: 18px auto 26px;
  max-width: 520px;
}

.harmony-poster-container {
  position: relative;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 8px 28px rgba(22, 38, 70, 0.14);
  border: 2px solid rgba(189, 147, 80, 0.4);
  cursor: pointer;
  background: #ffffff;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.harmony-poster-container:hover {
  transform: translateY(-4px);
  box-shadow: 0 14px 34px rgba(22, 38, 70, 0.22);
  border-color: var(--hdc-gold);
}

.harmony-poster-img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
}

.poster-zoom-overlay {
  position: absolute;
  inset: 0;
  background: rgba(14, 25, 47, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.2s ease;
  backdrop-filter: blur(2px);
}

.harmony-poster-container:hover .poster-zoom-overlay {
  opacity: 1;
}

.poster-zoom-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #ffffff;
  color: var(--hdc-navy);
  font-weight: 700;
  font-size: 0.88rem;
  padding: 10px 18px;
  border-radius: 9999px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.25);
  transform: translateY(6px);
  transition: transform 0.2s ease;
}

.harmony-poster-container:hover .poster-zoom-pill {
  transform: translateY(0);
}

/* Poster Modal Lightbox */
.poster-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(10, 18, 34, 0.82);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  backdrop-filter: blur(4px);
}

.poster-modal-card {
  background: #ffffff;
  border-radius: 16px;
  max-width: 620px;
  width: 100%;
  max-height: 92vh;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
  border: 1px solid rgba(189, 147, 80, 0.5);
  animation: posterModalPop 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes posterModalPop {
  from {
    opacity: 0;
    transform: scale(0.94) translateY(12px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.poster-modal-close {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.85);
  color: var(--hdc-navy);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  transition: background 0.2s, transform 0.2s;
}

.poster-modal-close:hover {
  background: var(--hdc-crimson);
  color: #ffffff;
  transform: rotate(90deg);
}

.poster-modal-header {
  padding: 16px 20px;
  background: var(--hdc-rice-paper, #F7F3EC);
  border-bottom: 1px solid #ebd9c2;
  text-align: center;
}

.poster-modal-header h4 {
  font-family: var(--font-khmer-title);
  font-size: 1.25rem;
  color: var(--hdc-navy);
  margin-bottom: 2px;
}

.poster-modal-sub {
  font-size: 0.82rem;
  color: var(--hdc-crimson);
  font-weight: 600;
}

.poster-modal-body {
  padding: 16px;
  overflow-y: auto;
  display: flex;
  justify-content: center;
  background: #0f172a;
}

.poster-modal-img {
  max-width: 100%;
  max-height: 64vh;
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.4);
}

.poster-modal-footer {
  padding: 14px 20px;
  background: #ffffff;
  border-top: 1px solid #e2e8f0;
  display: flex;
  justify-content: center;
}

.poster-enroll-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--hdc-navy);
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 10px 24px;
  font-size: 0.92rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.poster-enroll-btn:hover {
  background: var(--hdc-crimson);
  transform: translateY(-1px);
}

.harmony-intro-box {
  max-width: 720px;
  margin: 0 auto;
  text-align: center;
}

.harmony-headline {
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--hdc-crimson);
  margin-bottom: 6px;
}

.harmony-question {
  font-size: 0.92rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 10px;
}

.harmony-philosophy {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--hdc-navy);
  background: #f0f6fa;
  padding: 8px 16px;
  border-radius: 8px;
  border: 1px solid #dce8f0;
}

.phil-icon {
  color: var(--hdc-crimson);
  flex-shrink: 0;
}

/* 3 Stages Grid */
.harmony-stages-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.harmony-stage-card {
  background: #faf8f5;
  border: 1px solid #e7dfd3;
  border-radius: 12px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  position: relative;
}

.harmony-stage-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 22px rgba(22, 38, 70, 0.08);
  border-color: var(--hdc-gold);
  background: #ffffff;
}

.stage-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.stage-badge-pill {
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 9999px;
}

.stage-num-tag {
  font-family: var(--font-heading);
  font-size: 1.15rem;
  font-weight: 800;
  color: #94a3b8;
}

.stage-card-title {
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--hdc-navy);
  line-height: 1.35;
  margin-bottom: 3px;
}

.stage-card-eng {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--hdc-gold);
  letter-spacing: 0.5px;
  margin-bottom: 6px;
}

.stage-card-sub {
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--hdc-crimson);
  line-height: 1.4;
  margin-bottom: 12px;
}

.stage-target-box {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  background: #ffffff;
  border: 1px solid #ebd9c2;
  border-radius: 8px;
  padding: 8px 10px;
  font-size: 0.8rem;
  color: var(--text-secondary);
  line-height: 1.45;
  margin-bottom: 14px;
}

.target-ico {
  color: var(--hdc-gold);
  flex-shrink: 0;
  margin-top: 2px;
}

.stage-points-list {
  list-style: none;
  padding: 0;
  margin: 0 0 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.stage-points-list li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.84rem;
  color: var(--text-secondary);
  line-height: 1.45;
}

.pt-check-ico {
  flex-shrink: 0;
  margin-top: 2px;
}

.stage-card-footer {
  margin-top: auto;
  padding-top: 8px;
}

.stage-select-btn {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: var(--hdc-navy);
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 9px 14px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.stage-select-btn:hover {
  background: var(--hdc-crimson);
  transform: translateY(-1px);
}

/* Bottom Callout */
.harmony-bottom-callout {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  background: var(--hdc-rice-paper, #F7F3EC);
  border: 1px dashed rgba(189, 147, 80, 0.6);
  border-radius: 10px;
  padding: 14px 18px;
}

.callout-text strong {
  display: block;
  font-family: var(--font-khmer-title);
  color: var(--hdc-navy);
  font-size: 0.98rem;
  margin-bottom: 2px;
}

.callout-text p {
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin: 0;
}

.harmony-cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--hdc-gold);
  color: var(--hdc-navy);
  font-weight: 700;
  font-size: 0.88rem;
  padding: 8px 18px;
  border-radius: 8px;
  cursor: pointer;
  border: none;
  flex-shrink: 0;
  transition: all 0.2s ease;
}

.harmony-cta-btn:hover {
  background: #ffffff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

/* Section Block */
.training-section-block {
  margin-bottom: 34px;
}

.section-title-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid #f1ece1;
}

.title-icon {
  flex-shrink: 0;
}

.title-icon.gold-accent {
  color: var(--hdc-gold);
}

.title-icon.crimson-accent {
  color: var(--hdc-crimson);
}

.title-icon.green-accent {
  color: var(--hdc-green);
}

.block-title {
  font-family: var(--font-khmer-title);
  font-size: 1.35rem;
  color: var(--hdc-navy);
  font-weight: 700;
  margin-bottom: 2px;
}

.block-sub {
  font-size: 0.88rem;
  color: var(--text-muted);
}

/* Filter Tabs */
.filter-tabs-row {
  display: flex;
  gap: 10px;
  margin-bottom: 18px;
  overflow-x: auto;
  padding-bottom: 4px;
}

.filter-tab-btn {
  padding: 7px 16px;
  border-radius: 9999px;
  background: #ffffff;
  border: 1px solid #e2dcd2;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.filter-tab-btn:hover {
  border-color: var(--hdc-gold);
  color: var(--hdc-navy);
}

.filter-tab-btn.active {
  background: var(--hdc-navy);
  color: #ffffff;
  border-color: var(--hdc-navy);
}

/* Workshops Grid */
.workshops-list-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 18px;
}

.workshop-card {
  background: #ffffff;
  border: 1px solid #e8e2d8;
  border-radius: 12px;
  padding: 20px;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  box-shadow: 0 2px 10px rgba(22, 38, 70, 0.04);
}

.workshop-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(22, 38, 70, 0.09);
  border-color: var(--hdc-gold);
}

.ws-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.ws-cat-pill {
  font-size: 0.76rem;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 6px;
  text-transform: uppercase;
}

.pill-couples {
  background: rgba(129, 24, 47, 0.1);
  color: var(--hdc-crimson);
}

.pill-careers {
  background: rgba(22, 38, 70, 0.1);
  color: var(--hdc-navy);
}

.pill-families {
  background: rgba(18, 85, 53, 0.1);
  color: var(--hdc-green);
}

.ws-seats-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.78rem;
  color: var(--hdc-gold);
  font-weight: 600;
  background: rgba(189, 147, 80, 0.1);
  padding: 3px 8px;
  border-radius: 4px;
}

.ws-title {
  font-family: var(--font-khmer-title);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--hdc-navy);
  margin-bottom: 4px;
  line-height: 1.4;
}

.ws-sub-title {
  font-size: 0.88rem;
  color: var(--text-muted);
  font-style: italic;
  margin-bottom: 14px;
}

.ws-meta-details {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px 16px;
  background: #fbf9f5;
  border-radius: 8px;
  padding: 12px 14px;
  margin-bottom: 14px;
  font-size: 0.88rem;
  color: var(--text-secondary);
}

.meta-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.meta-ico {
  color: var(--hdc-gold);
  flex-shrink: 0;
}

.ws-highlights-box {
  margin-bottom: 16px;
}

.hl-heading {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--hdc-navy);
  display: block;
  margin-bottom: 6px;
}

.hl-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.hl-list li {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.88rem;
  color: var(--text-secondary);
}

.check-ico {
  color: var(--hdc-green);
  flex-shrink: 0;
}

.ws-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 14px;
  border-top: 1px dashed #e8e2d8;
}

.ws-fee-badge {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--hdc-green);
  background: rgba(18, 85, 53, 0.08);
  padding: 4px 10px;
  border-radius: 6px;
}

.ws-register-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--hdc-crimson);
  color: #ffffff;
  font-weight: 700;
  font-size: 0.88rem;
  padding: 8px 18px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(129, 24, 47, 0.25);
}

.ws-register-btn:hover {
  background: #9e1f3a;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(129, 24, 47, 0.35);
}

/* Materials Grid */
.materials-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.material-card {
  background: #ffffff;
  border: 1px solid #e8e2d8;
  border-radius: 12px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.material-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(22, 38, 70, 0.08);
  border-color: var(--hdc-gold);
}

.mat-card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 12px;
}

.mat-icon-box {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  background: var(--hdc-rice-paper, #F7F3EC);
  display: flex;
  align-items: center;
  justify-content: center;
}

.mat-badges {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}

.mat-format-tag {
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--hdc-navy);
  background: #eef2f6;
  padding: 2px 8px;
  border-radius: 4px;
}

.mat-size-tag {
  font-size: 0.72rem;
  color: var(--text-muted);
}

.mat-title {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--hdc-navy);
  margin-bottom: 6px;
  line-height: 1.4;
}

.mat-desc {
  font-size: 0.86rem;
  color: var(--text-secondary);
  line-height: 1.5;
  margin-bottom: 14px;
  flex: 1;
}

.mat-card-action {
  margin-top: auto;
}

.mat-download-btn {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background: var(--hdc-rice-paper, #F7F3EC);
  color: var(--hdc-navy);
  border: 1px solid rgba(189, 147, 80, 0.35);
  font-size: 0.85rem;
  font-weight: 600;
  padding: 8px 14px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.mat-download-btn:hover {
  background: var(--hdc-gold);
  color: #ffffff;
  border-color: var(--hdc-gold);
}

/* Partners Grid */
.partners-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.partner-box {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #fbf9f5;
  border: 1px solid #ede7dc;
  border-radius: 10px;
  padding: 12px 14px;
}

.partner-ico {
  color: var(--hdc-gold);
  flex-shrink: 0;
}

.partner-text {
  display: flex;
  flex-direction: column;
}

.partner-text strong {
  font-size: 0.92rem;
  color: var(--hdc-navy);
}

.partner-text span {
  font-size: 0.78rem;
  color: var(--text-muted);
}

/* CTA Banner */
.training-cta-banner {
  background: linear-gradient(135deg, var(--hdc-navy) 0%, #0e192f 100%);
  border-radius: 12px;
  padding: 24px;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-top: 10px;
}

.cta-tag {
  display: inline-block;
  background: var(--hdc-crimson);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 4px;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}

.cta-title {
  font-family: var(--font-khmer-title);
  font-size: 1.25rem;
  font-weight: 700;
  color: #fce990 !important;
  margin-bottom: 6px;
  line-height: 1.35;
}

.cta-desc {
  font-size: 0.88rem;
  color: #f8fafc !important;
  max-width: 580px;
  line-height: 1.5;
}

.cta-register-action-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--hdc-gold);
  color: var(--hdc-navy);
  font-weight: 700;
  font-size: 0.92rem;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  flex-shrink: 0;
  transition: all 0.2s ease;
  box-shadow: 0 4px 12px rgba(189, 147, 80, 0.3);
}

.cta-register-action-btn:hover {
  background: #ffffff;
  transform: translateY(-2px);
}

@media (max-width: 900px) {
  .harmony-stages-grid {
    grid-template-columns: 1fr;
  }
  .harmony-bottom-callout {
    flex-direction: column;
    align-items: flex-start;
  }
  .impact-stats-strip {
    grid-template-columns: repeat(2, 1fr);
  }
  .ws-meta-details {
    grid-template-columns: 1fr;
  }
  .materials-grid {
    grid-template-columns: 1fr;
  }
  .partners-grid {
    grid-template-columns: 1fr;
  }
  .training-cta-banner {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 600px) {
  .impact-stats-strip {
    grid-template-columns: 1fr;
  }
  .training-main-card {
    padding: 16px;
  }
  .ws-card-footer {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
  }
  .ws-register-btn {
    justify-content: center;
  }
}
</style>

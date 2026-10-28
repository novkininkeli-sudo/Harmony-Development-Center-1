<template>
  <div class="home-page">
    <!-- Main 3-Column Beltei Grid Layout -->
    <div class="container">
      <div class="page-layout-grid">
        <!-- Left Sidebar (A to J Menu & President widget) -->
        <LeftSidebar />

        <!-- Center Main Content -->
        <main class="main-center-content">
          <!-- Official KouPrenGPret Brand Identity & Impact Banner -->
          <section class="content-box brand-identity-showcase-card">
            <div class="brand-identity-inner">
              <div class="brand-identity-top-row">
                <div class="brand-royal-badge">
                  <Sparkles size="13" class="gold-sparkle" />
                  <span>{{ lang === 'km' ? 'អត្តសញ្ញាណម៉ាកសញ្ញាផ្លូវការ' : 'OFFICIAL BRAND IDENTITY' }}</span>
                </div>
                <div class="brand-tagline-capsule">
                  <span class="capsule-pulse-dot"></span>
                  <span class="tagline-lbl">{{ lang === 'km' ? 'ស្លោកខ្លី៖' : 'Short Tagline:' }}</span>
                  <strong class="tagline-val">Couple • Career • Family</strong>
                </div>
              </div>

              <div class="brand-hero-block">
                <div class="brand-hero-emblem-wrap">
                  <img src="/images/logo.png" alt="KouPrenGPret Emblem" class="brand-mini-emblem" />
                </div>
                <div class="brand-hero-info">
                  <div class="brand-name-group">
                    <h2 class="brand-name-text">KouPrenGPret</h2>
                    <span class="brand-khmer-sub">«គូព្រេងព្រឹទ្ធ»</span>
                  </div>
                  <span class="brand-pillars-subtitle">
                    {{ lang === 'km' ? 'ស្វាមីភរិយា • អាជីព • គ្រួសារ' : 'The Three Enduring Pillars of Life Harmony' }}
                  </span>
                </div>
                <router-link to="/overview/logo" class="brand-explore-btn">
                  <span>{{ lang === 'km' ? 'អត្ថន័យឡូហ្គោ' : 'Logo Meaning' }}</span>
                  <ArrowRight size="13" />
                </router-link>
              </div>

              <!-- Brand Impact Statement Box -->
              <div class="brand-impact-statement-box">
                <div class="impact-statement-tag">
                  <Award size="13" class="impact-gold-ico" />
                  <span>{{ lang === 'km' ? 'សេចក្តីថ្លែងការណ៍ផលប៉ះពាល់ម៉ាកសញ្ញា (Brand Impact Statement)' : 'Brand Impact Statement' }}</span>
                </div>
                <blockquote class="impact-quote-english">
                  “Strong Couples, Thriving Careers, Prosperous Families, and Harmonious Communities.”
                </blockquote>
                <p class="impact-quote-khmer">
                  « ស្វាមីភរិយារឹងមាំ អាជីពរីកចម្រើន គ្រួសាររុងរឿង និងសហគមន៍មានសុខដុមរមនា »
                </p>
              </div>
            </div>
          </section>

          <!-- HDC Overview Statement Spotlight -->
          <section class="content-box hdc-overview-definition-card">
            <div class="overview-def-inner">
              <div class="overview-def-badge">
                <Sparkles size="14" />
                <span>{{ lang === 'km' ? 'សេចក្តីសង្ខេបអំពី HDC' : 'OVERVIEW OF HDC' }}</span>
              </div>
              <p class="overview-def-text">
                “{{ t.overview.definition }}”
              </p>
            </div>
          </section>

          <!-- HDC Strategic Foundation: Vision & Institutional Motto Spotlight -->
          <section class="content-box hdc-vision-motto-spotlight">
            <div class="vm-spotlight-inner">
              <!-- Top Bar Badge & Quick Link -->
              <div class="vm-top-bar">
                <div class="vm-badge-group">
                  <div class="vm-header-badge">
                    <Compass size="14" />
                    <span>{{ lang === 'km' ? 'ទស្សនវិស័យ & បាវចនាស្ថាប័ន' : 'VISION & INSTITUTIONAL MOTTOS' }}</span>
                  </div>
                  <span class="vm-status-pill">HDC STRATEGIC HORIZON</span>
                </div>
                <router-link to="/overview/vmg" class="vm-header-link">
                  <span>{{ lang === 'km' ? 'ស្វែងយល់លម្អិតអំពី VMG' : 'Explore VMG' }}</span>
                  <ArrowRight size="13" />
                </router-link>
              </div>

              <!-- Content Grid: 1. Vision Spotlight Box, 2. Mottos Dual Cards -->
              <div class="vm-content-grid">
                <!-- 1. Vision Box -->
                <div class="vm-vision-card">
                  <div class="vm-card-subhead">
                    <div class="vm-icon-bubble">
                      <Eye size="16" />
                    </div>
                    <h4>{{ lang === 'km' ? 'ទស្សនវិស័យ (Vision)' : 'Our Vision' }}</h4>
                  </div>
                  <blockquote class="vm-vision-quote">
                    “{{ t.overview?.vmg?.vision || (lang === 'km' ? 'ក្លាយជាមជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនាដំបូងគេ និងឈានមុខគេនៅប្រទេសកម្ពុជា ដែលឧទ្ទិសដល់ការលើកកម្ពស់ភាពសុខដុមរមនាសម្រាប់មនុស្សជាតិ។' : 'To become the first and leading Harmony Development Center in Cambodia, dedicated to promoting harmony for humanity.') }}”
                  </blockquote>
                  <div class="vm-vision-chips">
                    <span class="vm-chip">
                      <CheckCircle2 size="13" class="vm-chip-ico" />
                      <span>{{ lang === 'km' ? 'មជ្ឈមណ្ឌលដំបូងគេ និងឈានមុខគេនៅកម្ពុជា' : 'First & Leading Center in Cambodia' }}</span>
                    </span>
                    <span class="vm-chip">
                      <CheckCircle2 size="13" class="vm-chip-ico" />
                      <span>{{ lang === 'km' ? 'ឧទ្ទិសដល់ការលើកកម្ពស់ភាពសុខដុមរមនាសម្រាប់មនុស្សជាតិ' : 'Dedicated to Promoting Harmony for Humanity' }}</span>
                    </span>
                  </div>
                </div>

                <!-- 2. Mottos Dual Cards -->
                <div class="vm-mottos-card">
                  <div class="vm-card-subhead">
                    <div class="vm-icon-bubble gold-bubble">
                      <Award size="16" />
                    </div>
                    <h4>{{ lang === 'km' ? 'បាវចនាស្ថាប័ន (Institutional Mottos)' : 'Institutional Mottos' }}</h4>
                  </div>
                  
                  <div class="vm-motto-cards-wrap">
                    <!-- Motto 01 -->
                    <div class="vm-single-motto-pill">
                      <span class="vm-motto-index">០១</span>
                      <div class="vm-motto-details">
                        <strong class="vm-motto-kh">«រៀនជាមួយគ្នា រីកចម្រើនជាមួយគ្នា ដឹកនាំជាមួយគ្នា»</strong>
                        <span class="vm-motto-en">Let us learn together. Let us grow together. Let us lead together</span>
                      </div>
                    </div>

                    <!-- Motto 02 -->
                    <div class="vm-single-motto-pill">
                      <span class="vm-motto-index">០២</span>
                      <div class="vm-motto-details">
                        <strong class="vm-motto-kh">«រីកចម្រើនជាមួយគ្នាប្រកបដោយភាពសុខដុមរមនា»</strong>
                        <span class="vm-motto-en">Grow together in harmony</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- 1. President Welcome Spotlight -->
          <section class="content-box president-welcome-card">
            <div class="president-welcome-flex">
              <div class="pres-welcome-text">
            
                <h3 class="pres-welcome-title">{{ t.overview.presidentMessage.title }}</h3>
                <p class="pres-welcome-body">{{ t.overview.presidentMessage.content }}</p>
                <div class="pres-quote-box">
                  <em>{{ t.overview.presidentMessage.quote }}</em>
                </div>
              </div>
            </div>
          </section>

          <!-- 2. HDC 5 Core Goals & Public Trust Spotlight (គោលដៅសំខាន់ៗទាំង ៥ របស់ HDC) -->
          <section class="content-box goals-spotlight-box">
            <div class="section-title-box">
             
              <h2 class="section-main-title">{{ t.publicTraining.coreGoals.title }}</h2>
              <p class="section-sub-title">{{ t.publicTraining.coreGoals.subtitle }}</p>
            </div>

            <!-- 5 Goals Cards Grid -->
            <div class="core-goals-cards-grid">
              <router-link 
                v-for="goal in t.publicTraining.coreGoals.list" 
                :key="goal.id"
                :to="goal.route"
                class="core-goal-card"
                :class="`goal-card-${goal.id}`"
              >
                <div class="goal-card-header">
                  <span class="goal-num-badge" :style="{ background: goal.color }">{{ goal.number }}</span>
                  <span class="goal-badge-tag">{{ goal.badge }}</span>
                </div>
                <h3 class="goal-card-name">{{ goal.title }}</h3>
                <span class="goal-card-eng" v-if="lang === 'km'">{{ goal.englishTitle }}</span>
                <p class="goal-card-desc">{{ goal.desc }}</p>
                
                <div class="goal-highlights-list">
                  <span v-for="(hl, hIdx) in goal.highlights" :key="hIdx" class="goal-hl-chip">
                    ✦ {{ hl }}
                  </span>
                </div>

                <div class="goal-card-action">
                  <span>{{ lang === 'km' ? 'ស្វែងយល់បន្ថែម' : 'Learn More' }}</span>
                  <ArrowRight size="13" />
                </div>
              </router-link>
            </div>

            <!-- Measurable Positive Impact Counter Strip (ផលប៉ះពាល់វិជ្ជមានដែលអាចវាស់វែងបាន) -->
            <div class="measurable-impact-container">
              <div class="impact-header-strip">
                <div class="impact-badge">
                  <ShieldCheck size="15" />
                  <span>{{ t.publicTraining.measurableImpact.badge }}</span>
                </div>
                <h3 class="impact-main-heading">{{ t.publicTraining.measurableImpact.title }}</h3>
                <p class="impact-sub-heading">{{ t.publicTraining.measurableImpact.subtitle }}</p>
              </div>

              <div class="impact-stats-grid">
                <div 
                  v-for="(stat, sIdx) in t.publicTraining.measurableImpact.stats" 
                  :key="sIdx" 
                  class="impact-stat-card"
                >
                  <div class="impact-icon-circle">
                    <component :is="getStatIcon(stat.icon)" size="22" />
                  </div>
                  <span class="impact-big-number">{{ stat.number }}</span>
                  <strong class="impact-stat-title">{{ stat.label }}</strong>
                  <span class="impact-stat-sub">{{ stat.sub }}</span>
                </div>
              </div>
            </div>
          </section>

          <!-- 3. Section B: 3 Main Pillars with 3 Sub-Pillars -->
          <section class="content-box">
            <div class="section-title-box">
              <h2 class="section-main-title">{{ t.pillars.title }}</h2>
              <p class="section-sub-title">{{ t.pillars.subtitle }}</p>
            </div>
            
            <div class="pillars-showcase-list">
              <article 
                v-for="pillar in t.pillars.list" 
                :key="pillar.id" 
                :class="['pillar-showcase-card', `pillar-theme-${pillar.id}`]"
              >
                <!-- Image with subtle overlay and number badge -->
                <div class="pillar-showcase-media">
                  <img :src="getPillarImage(pillar.id)" :alt="pillar.titleKhmer" class="pillar-showcase-img" />
                  <div class="pillar-showcase-badge">
                    <span class="badge-num">{{ pillar.number }}</span>
                  </div>
                </div>

                <!-- Content Area -->
                <div class="pillar-showcase-body">
                  <div class="pillar-showcase-head">
                    <div class="pillar-title-wrap">
                      <div class="pillar-icon-box">
                        <component :is="getPillarIcon(pillar.id)" size="18" />
                      </div>
                      <div>
                        <h3 class="pillar-main-name">{{ lang === 'km' ? pillar.titleKhmer : pillar.titleEng }}</h3>
                        <span class="pillar-sub-name">{{ lang === 'km' ? pillar.titleEng : pillar.titleKhmer }}</span>
                      </div>
                    </div>

                    <router-link :to="getPillarRoute(pillar.id)" class="pillar-detail-btn">
                      <span>{{ lang === 'km' ? 'ព័ត៌មានលម្អិត' : 'Learn More' }}</span>
                      <ArrowRight size="14" />
                    </router-link>
                  </div>

                  <p class="pillar-summary-text">{{ pillar.tagline || pillar.philosophy }}</p>

                  <!-- 3 Core Focuses per Pillar -->
                  <div class="pillar-features-box">
                    <div class="features-grid-items">
                      <div 
                        v-for="(sub, idx) in (pillar.coreSubPillars || [])" 
                        :key="idx" 
                        class="feature-bullet-item"
                        :title="sub.desc"
                      >
                        <CheckCircle2 size="15" class="bullet-check-ico" />
                        <span class="feature-text"><strong>{{ sub.title }}</strong>: {{ sub.desc }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </section>

          <!-- 4. Section C: Public Training & Learning Materials Spotlight (Goal 4) -->
          <section class="content-box public-training-showcase-box">
            <div class="section-title-box">
              <div class="goals-badge-pill gold-style">
                <GraduationCap size="14" />
                <span>{{ lang === 'km' ? 'បណ្តុះបណ្តាលសាធារណជន' : 'PUBLIC EDUCATION & WORKSHOPS' }}</span>
              </div>
              <h2 class="section-main-title">{{ t.publicTraining.workshops.title }}</h2>
              <p class="section-sub-title">{{ t.publicTraining.workshops.subtitle }}</p>
            </div>

            <!-- Workshop Calendar Preview Grid -->
            <div class="home-workshops-grid">
              <div 
                v-for="ws in t.publicTraining.workshops.list.slice(0, 2)" 
                :key="ws.id" 
                class="home-ws-card"
              >
                <div class="home-ws-top">
                  <span class="home-ws-cat" :class="`cat-${ws.category}`">
                    {{ ws.category === 'couples' ? (lang === 'km' ? 'ជីវិតគូ' : 'Couples') : ws.category === 'careers' ? (lang === 'km' ? 'អាជីព' : 'Careers') : (lang === 'km' ? 'គ្រួសារ' : 'Families') }}
                  </span>
                  <span class="home-ws-seats"><UserCheck size="12" /> {{ ws.seats }}</span>
                </div>
                <h4 class="home-ws-title">{{ ws.title }}</h4>
                <div class="home-ws-meta">
                  <span>📅 {{ ws.date }}</span>
                  <span>📍 {{ ws.location }}</span>
                </div>
                <div class="home-ws-bottom">
                  <span class="home-ws-fee">{{ ws.fee }}</span>
                  <button 
                    type="button" 
                    @click="openInquiryModal({ title: ws.title, type: 'workshop' })"
                    class="home-ws-reg-btn"
                  >
                    <Send size="13" />
                    <span>{{ lang === 'km' ? 'ចុះឈ្មោះ' : 'Register' }}</span>
                  </button>
                </div>
              </div>
            </div>

            <!-- Free Learning Resources & Checklists Strip -->
            <div class="home-resources-strip">
              <div class="resources-strip-header">
                <div class="res-head-title">
                  <BookOpen size="18" style="color: var(--hdc-crimson);" />
                  <h4>{{ lang === 'km' ? 'ឯកសារ និងធនធានរៀនសូត្រឥតគិតថ្លៃ (Free Resources)' : 'Free Downloadable Handbooks & Toolkits' }}</h4>
                </div>
                <router-link to="/training" class="view-all-res-link">
                  <span>{{ lang === 'km' ? 'មើលធនធានទាំងអស់' : 'View All Resources' }}</span>
                  <ArrowRight size="13" />
                </router-link>
              </div>

              <div class="home-materials-grid">
                <div 
                  v-for="mat in t.publicTraining.learningMaterials.items.slice(0, 2)" 
                  :key="mat.id" 
                  class="home-mat-item"
                >
                  <FileText size="20" :style="{ color: mat.badgeColor }" class="mat-item-ico" />
                  <div class="home-mat-info">
                    <h5>{{ mat.title }}</h5>
                    <small>{{ mat.format }} • {{ mat.size }}</small>
                  </div>
                  <button 
                    type="button" 
                    @click="downloadResource(mat)" 
                    class="home-mat-dl-btn"
                    :title="lang === 'km' ? 'ទាញយកឯកសារ' : 'Download'"
                  >
                    <Download size="14" />
                    <span>{{ lang === 'km' ? 'ទាញយក' : 'Download' }}</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          <!-- 5. Section D: 5 Main Revenue Streams -->
          <section class="content-box">
            <div class="section-title-box">
              <h2 class="section-main-title">{{ t.revenue.title }}</h2>
              <p class="section-sub-title">{{ t.revenue.subtitle }}</p>
            </div>
            <div class="revenue-grid">
              <div v-for="rev in t.revenue.list" :key="rev.id" class="revenue-card">
                <div class="rev-icon-wrap">
                  <Sparkles size="20" />
                </div>
                <div class="rev-info">
                  <h4>{{ rev.title }}</h4>
                  <p>{{ rev.desc }}</p>
                  <button @click="openInquiryModal({ title: rev.title, type: rev.id })" class="rev-action-link">
                    <span>{{ rev.action }}</span>
                    <ArrowRight size="12" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          <!-- 6. Section G: Package Products Highlight -->
          <section class="content-box">
            <div class="section-title-box">
              <h2 class="section-main-title">{{ t.packages.title }}</h2>
              <p class="section-sub-title">{{ t.packages.subtitle }}</p>
            </div>
            <div class="packages-grid">
              <div v-for="pkg in t.packages.list" :key="pkg.id" class="pkg-card">
                <img :src="pkg.image" :alt="pkg.name" class="pkg-thumb" />
                <div class="pkg-content">
                  <span class="pkg-price">{{ pkg.price }}</span>
                  <h4>{{ pkg.name }}</h4>
                  <p>{{ pkg.desc }}</p>
                  <button @click="openInquiryModal({ title: pkg.name, type: pkg.id })" class="pkg-btn">
                    <span>{{ lang === 'km' ? 'កក់កញ្ចប់សេវា' : 'Book Package' }}</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          <!-- 7. Section F: Facilities Preview -->
          <section class="content-box">
            <div class="section-title-box">
              <h2 class="section-main-title">{{ t.facilities.title }}</h2>
              <p class="section-sub-title">{{ t.facilities.subtitle }}</p>
            </div>
            <div class="facilities-preview-grid">
              <div v-for="fac in t.facilities.list.slice(0, 4)" :key="fac.id" class="fac-preview-card">
                <img :src="fac.image" :alt="fac.name" class="fac-preview-img" />
                <div class="fac-preview-overlay">
                  <h5>{{ fac.name }}</h5>
                  <p>{{ fac.desc }}</p>
                </div>
              </div>
            </div>
            <div style="text-align: center; margin-top: 16px;">
              <router-link to="/facilities" class="btn-view-all-fac">
                <span>{{ lang === 'km' ? 'ទស្សនាហេដ្ឋារចនាសម្ព័ន្ធទាំង ៨ របស់ HDC' : 'View All 8 HDC Facilities' }}</span>
                <ArrowRight size="14" />
              </router-link>
            </div>
          </section>

          <!-- 8. Section D: HDC Merchandise Store Showcase -->
          <section class="content-box">
            <div class="section-title-box">
              <h2 class="section-main-title">{{ t.merchandise.title }}</h2>
              <p class="section-sub-title">{{ t.merchandise.subtitle }}</p>
            </div>
            <div class="merch-showcase-grid">
              <router-link 
                v-for="item in t.merchandise.items" 
                :key="item.id" 
                to="/merchandise"
                class="merch-card"
                :title="item.name"
              >
                <div class="merch-card-img-wrap">
                  <img :src="item.image" :alt="item.name" class="merch-img" loading="lazy" />
                  <span class="merch-name-tag">{{ item.name }}</span>
                </div>
              </router-link>
            </div>
            <div style="text-align: center; margin-top: 18px;">
              <router-link to="/merchandise" class="btn-view-all-fac">
                <span>{{ lang === 'km' ? 'ទស្សនាទំនិញ និងសម្ភារ HDC ទាំងអស់ (' + t.merchandise.items.length + ' មុខ)' : 'View All HDC Merchandise (' + t.merchandise.items.length + ' items)' }}</span>
                <ArrowRight size="14" />
              </router-link>
            </div>
          </section>
        </main>

        <!-- Right Sidebar (Events & Announcements) -->
        <RightSidebar />
      </div>
    </div>
  </div>
</template>

<script setup>
import { useLanguage } from '../composables/useLanguage';
import LeftSidebar from '../components/layout/LeftSidebar.vue';
import RightSidebar from '../components/layout/RightSidebar.vue';
import { 
  Award, 
  ArrowRight, 
  CalendarCheck, 
  Quote, 
  CheckCircle2, 
  Sparkles, 
  ShoppingBag,
  HeartHandshake,
  Briefcase,
  Home as HomeIcon,
  GraduationCap,
  ShieldCheck,
  Users,
  FileText,
  Download,
  BookOpen,
  UserCheck,
  Send,
  Compass,
  Eye
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const getPillarRoute = (id) => {
  if (id === 'couples') return '/pillars/priceless-couples';
  if (id === 'careers') return '/pillars/great-careers';
  if (id === 'families') return '/pillars/wonderful-families';
  return '/pillars';
};

const getPillarIcon = (id) => {
  if (id === 'couples') return HeartHandshake;
  if (id === 'careers') return Briefcase;
  if (id === 'families') return HomeIcon;
  return Sparkles;
};

const getPillarImage = (id) => {
  if (id === 'couples') return '/images/image1.webp';
  if (id === 'careers') return '/images/image2.webp';
  if (id === 'families') return '/images/image3.webp';
  return '/images/image1.webp';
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
/* Official KouPrenGPret Brand Identity Showcase Card */
.brand-identity-showcase-card {
  background: linear-gradient(135deg, #162646 0%, #0d1a33 100%);
  color: #ffffff;
  border-radius: 14px;
  padding: 22px 24px;
  margin-bottom: 18px;
  border: 1px solid rgba(229, 169, 27, 0.28);
  box-shadow: 0 8px 24px rgba(13, 26, 51, 0.18);
  position: relative;
  overflow: hidden;
}
.brand-identity-inner {
  position: relative;
  z-index: 1;
}
.brand-identity-top-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.brand-royal-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(229, 169, 27, 0.15);
  border: 1px solid rgba(229, 169, 27, 0.4);
  color: #ffea79;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.6px;
}
.brand-tagline-capsule {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.16);
  padding: 4px 12px;
  border-radius: 999px;
}
.capsule-pulse-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #ffea79;
  box-shadow: 0 0 8px #ffea79;
}
.tagline-lbl {
  font-size: 0.72rem;
  color: #cbd5e1;
}
.tagline-val {
  font-family: var(--font-eng-title);
  font-size: 0.84rem;
  color: #ffea79;
  letter-spacing: 0.5px;
}
.brand-hero-block {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}
.brand-hero-emblem-wrap {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #ffffff;
  padding: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  flex-shrink: 0;
}
.brand-mini-emblem {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 50%;
}
.brand-hero-info {
  flex: 1;
  min-width: 200px;
}
.brand-name-group {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-wrap: wrap;
}
.brand-name-text {
  font-family: var(--font-eng-title);
  font-size: 1.55rem;
  font-weight: 800;
  color: #ffffff;
  margin: 0;
  letter-spacing: 0.5px;
}
.brand-khmer-sub {
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  font-weight: 700;
  color: #ffea79;
}
.brand-pillars-subtitle {
  display: block;
  font-size: 0.82rem;
  color: #cbd5e1;
  margin-top: 2px;
}
.brand-explore-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(229, 169, 27, 0.16);
  border: 1px solid rgba(229, 169, 27, 0.35);
  color: #ffea79;
  text-decoration: none;
  font-size: 0.82rem;
  font-weight: 700;
  padding: 6px 14px;
  border-radius: 6px;
  transition: all 0.2s ease;
}
.brand-explore-btn:hover {
  background: #e5a91b;
  color: #162646;
  border-color: #e5a91b;
}
.brand-impact-statement-box {
  background: rgba(0, 0, 0, 0.2);
  border: 1px dashed rgba(229, 169, 27, 0.35);
  border-radius: 10px;
  padding: 14px 18px;
  text-align: center;
}
.impact-statement-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #ffea79;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  margin-bottom: 6px;
}
.impact-gold-ico {
  color: #ffd700;
}
.impact-quote-english {
  font-family: var(--font-eng-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: #ffffff;
  line-height: 1.5;
  margin: 0 0 4px 0;
  letter-spacing: 0.3px;
}
.impact-quote-khmer {
  font-family: var(--font-khmer-title);
  font-size: 1rem;
  font-weight: 600;
  color: #ffea79;
  line-height: 1.6;
  margin: 0;
}

/* HDC Overview Definition Card */
.hdc-overview-definition-card {
  background: #f8fafc;
  border-radius: 12px;
  border: none;
  padding: 18px 22px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
  margin-bottom: 16px;
}
.overview-def-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #e0edfa;
  color: var(--primary-blue);
  padding: 3px 10px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  border: none;
}
.overview-def-text {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--primary-blue);
  line-height: 1.75;
  margin: 10px 0 0 0;
}

/* HDC Strategic Foundation: Vision & Institutional Motto Spotlight */
.hdc-vision-motto-spotlight {
  background: linear-gradient(135deg, #f8fafc 0%, #f0f7ff 100%);
  border-radius: 12px;
  border: 1px solid rgba(2, 132, 199, 0.15);
  padding: 20px 22px;
  margin-bottom: 20px;
  box-shadow: 0 4px 18px rgba(0, 45, 92, 0.04);
  transition: all var(--transition-fast);
}

.hdc-vision-motto-spotlight:hover {
  box-shadow: 0 8px 24px rgba(0, 45, 92, 0.08);
}

.vm-top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px dashed rgba(2, 132, 199, 0.2);
}

.vm-badge-group {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.vm-header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--primary-blue);
  color: #ffd700;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.5px;
}

.vm-status-pill {
  font-size: 0.72rem;
  color: #64748b;
  font-weight: 700;
  letter-spacing: 0.5px;
  background: #ffffff;
  padding: 3px 8px;
  border-radius: 4px;
  border: 1px solid #e2e8f0;
}

.vm-header-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--primary-blue);
  font-size: 0.82rem;
  font-weight: 700;
  text-decoration: none;
  transition: all var(--transition-fast);
}

.vm-header-link:hover {
  color: var(--accent-red);
  transform: translateX(2px);
}

.vm-content-grid {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 16px;
}

.vm-vision-card,
.vm-mottos-card {
  background: #ffffff;
  border-radius: 10px;
  padding: 16px 18px;
  border: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.02);
}

.vm-card-subhead {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.vm-icon-bubble {
  width: 28px;
  height: 28px;
  border-radius: 7px;
  background: #e0f2fe;
  color: #0284c7;
  display: flex;
  align-items: center;
  justify-content: center;
}

.vm-icon-bubble.gold-bubble {
  background: #fef3c7;
  color: #b45309;
}

.vm-card-subhead h4 {
  font-family: var(--font-khmer-title);
  color: var(--primary-blue);
  font-size: 0.95rem;
  font-weight: 700;
  margin: 0;
}

.vm-vision-quote {
  font-family: var(--font-khmer-title);
  color: #1e293b;
  font-size: 0.96rem;
  line-height: 1.7;
  font-weight: 600;
  margin: 0 0 12px 0;
  padding-left: 10px;
  border-left: 3px solid var(--accent-gold);
}

.vm-vision-chips {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: auto;
}

.vm-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.78rem;
  color: #475569;
  background: #f8fafc;
  padding: 4px 8px;
  border-radius: 5px;
  border: 1px solid #edf2f7;
}

.vm-chip-ico {
  color: #0284c7;
  flex-shrink: 0;
}

.vm-motto-cards-wrap {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: auto;
}

.vm-single-motto-pill {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  background: #f8fafc;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  transition: all var(--transition-fast);
}

.vm-single-motto-pill:hover {
  background: #f0fdf4;
  border-color: #86efac;
  transform: translateX(2px);
}

.vm-motto-index {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--accent-gold);
  color: var(--primary-blue);
  font-size: 0.72rem;
  font-weight: 800;
  flex-shrink: 0;
  margin-top: 1px;
}

.vm-motto-details {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.vm-motto-kh {
  font-family: var(--font-khmer-title);
  color: var(--primary-blue);
  font-size: 0.88rem;
  line-height: 1.45;
}

.vm-motto-en {
  font-family: var(--font-eng-title);
  color: #64748b;
  font-size: 0.76rem;
  font-style: italic;
  line-height: 1.35;
}

@media (max-width: 900px) {
  .vm-content-grid {
    grid-template-columns: 1fr;
  }
}

/* President Welcome Card */
.president-welcome-card {
  border-left: none;
}

.president-welcome-flex {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}

.pres-welcome-img {
  width: 220px;
  height: auto;
  aspect-ratio: 3 / 4;
  object-fit: contain;
  object-position: center;
  background: #ffffff;
  border-radius: 12px;
  border: none;
  box-shadow: 0 8px 24px rgba(0, 45, 92, 0.15);
  flex-shrink: 0;
}

.section-tag {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--accent-red);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.pres-welcome-title {
  color: var(--primary-blue);
  font-size: var(--font-size-section-title);
  line-height: var(--line-height-title);
  margin: 4px 0 8px;
}

.pres-welcome-body {
  font-size: var(--font-size-body);
  color: #334155;
  line-height: var(--line-height-body);
  text-align: left;
  text-indent: 0;
}

.pres-quote-box {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #f8fafc;
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  margin-top: 12px;
  color: var(--primary-blue);
  font-size: var(--font-size-quote);
  line-height: var(--line-height-quote);
}

.quote-icon {
  color: var(--accent-gold);
  flex-shrink: 0;
}

/* 3 Pillars Modern Showcase */
.pillars-showcase-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.pillar-showcase-card {
  display: grid;
  grid-template-columns: 190px 1fr;
  background: #ffffff;
  border-radius: var(--radius-md, 10px);
  border: 1px solid #e2e8f0;
  overflow: hidden;
  box-shadow: 0 3px 12px rgba(15, 23, 42, 0.05);
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.pillar-showcase-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0, 45, 92, 0.09);
  border-color: #cbd5e1;
}

.pillar-showcase-media {
  position: relative;
  overflow: hidden;
  background: #0f172a;
  min-height: 160px;
}

.pillar-showcase-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
  opacity: 0.95;
}

.pillar-showcase-card:hover .pillar-showcase-img {
  transform: scale(1.05);
  opacity: 1;
}

.pillar-showcase-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: linear-gradient(135deg, var(--primary-blue) 0%, var(--primary-dark) 100%);
  color: var(--accent-gold);
  font-weight: 800;
  font-size: 0.82rem;
  padding: 3px 9px;
  border-radius: 4px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  letter-spacing: 0.5px;
}

.pillar-showcase-body {
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
}

.pillar-showcase-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.pillar-title-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
}

.pillar-icon-box {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.pillar-theme-couples .pillar-icon-box {
  background: #fff1f2;
  color: #e11d48;
}

.pillar-theme-careers .pillar-icon-box {
  background: #f0fdf4;
  color: #0d9488;
}

.pillar-theme-families .pillar-icon-box {
  background: #fffbeb;
  color: #d97706;
}

.pillar-main-name {
  color: var(--primary-blue);
  font-size: 1.12rem;
  font-weight: 700;
  line-height: 1.35;
  margin: 0;
}

.pillar-sub-name {
  display: block;
  font-size: 0.8rem;
  font-weight: 600;
  color: #64748b;
  margin-top: 1px;
}

.pillar-detail-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f1f5f9;
  color: var(--primary-blue);
  font-size: 0.84rem;
  font-weight: 600;
  padding: 6px 14px;
  border-radius: 6px;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.pillar-detail-btn:hover {
  background: var(--primary-blue);
  color: #ffffff;
}

.pillar-summary-text {
  font-size: 0.92rem;
  color: #334155;
  line-height: 1.7;
  margin: 0;
}

.pillar-features-box {
  background: #f8fafc;
  padding: 8px 12px;
  border-radius: 6px;
  border: 1px solid #f1f5f9;
}

.features-grid-items {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 6px 14px;
}

.feature-bullet-item {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  font-size: 0.84rem;
  color: #1e293b;
  line-height: 1.5;
}

.bullet-check-ico {
  color: #16a34a;
  flex-shrink: 0;
  margin-top: 2px;
}

@media (max-width: 900px) {
  .pillar-showcase-card {
    grid-template-columns: 1fr;
  }
  
  .pillar-showcase-media {
    height: 160px;
    min-height: 160px;
  }
  
  .features-grid-items {
    grid-template-columns: 1fr;
  }
}

/* Revenue Streams */
.revenue-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.revenue-card {
  display: flex;
  gap: 12px;
  padding: 14px;
  border: none;
  border-radius: var(--radius-sm);
  background: #f8fafc;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);
  transition: all 0.2s ease;
}

.revenue-card:hover {
  background: #fff;
  box-shadow: 0 6px 18px rgba(0, 45, 92, 0.08);
  transform: translateY(-2px);
}

.rev-icon-wrap {
  width: 40px;
  height: 40px;
  background: var(--primary-blue);
  color: var(--accent-gold);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.rev-info h4 {
  font-size: 0.98rem;
  color: var(--primary-blue);
  margin-bottom: 4px;
}

.rev-info p {
  font-size: 0.88rem;
  color: #475569;
  line-height: 1.5;
  margin-bottom: 6px;
}

.rev-action-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--accent-red);
  font-size: 0.86rem;
  font-weight: 700;
}

.rev-action-link:hover {
  text-decoration: underline;
}

/* Packages Grid */
.packages-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.pkg-card {
  border: none;
  border-radius: var(--radius-sm);
  overflow: hidden;
  background: #fff;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);
}

.pkg-thumb {
  height: 110px;
  width: 100%;
  object-fit: cover;
}

.pkg-content {
  padding: 12px;
}

.pkg-price {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--accent-red);
  display: block;
}

.pkg-content h4 {
  font-size: 0.95rem;
  color: var(--primary-blue);
  margin: 3px 0 5px;
}

.pkg-content p {
  font-size: 0.84rem;
  color: #64748b;
  margin-bottom: 10px;
  line-height: 1.45;
}

.pkg-btn {
  width: 100%;
  background: var(--primary-blue);
  color: #fff;
  font-size: 0.86rem;
  font-weight: 600;
  padding: 7px;
  border-radius: 3px;
  transition: background 0.2s ease;
}

.pkg-btn:hover {
  background: var(--accent-gold);
  color: var(--primary-dark);
}

/* Facilities Preview */
.facilities-preview-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.fac-preview-card {
  position: relative;
  height: 130px;
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.fac-preview-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.fac-preview-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(0deg, rgba(4, 36, 66, 0.95) 0%, rgba(4, 36, 66, 0.3) 100%);
  color: #fff;
  padding: 8px 12px;
}

.fac-preview-overlay h5 {
  font-size: 0.92rem;
  color: var(--text-gold);
}

.fac-preview-overlay p {
  font-size: 0.8rem;
  color: #cbd5e1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.btn-view-all-fac {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--primary-blue);
  color: #fff;
  font-size: 0.9rem;
  font-weight: 600;
  padding: 9px 20px;
  border-radius: var(--radius-sm);
  border: none;
  box-shadow: 0 2px 8px rgba(8, 59, 102, 0.2);
}

.btn-view-all-fac:hover {
  background: var(--accent-gold);
  color: var(--primary-dark);
}

/* Merchandise Showcase */
.merch-showcase-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.merch-card {
  position: relative;
  border: 1px solid #e2e8f0;
  border-radius: var(--radius-sm);
  overflow: hidden;
  background: #fff;
  box-shadow: 0 2px 10px rgba(0, 45, 92, 0.04);
  text-decoration: none;
  display: flex;
  flex-direction: column;
  transition: all var(--transition-fast);
}

.merch-card:hover {
  transform: translateY(-3px);
  border-color: var(--accent-gold);
  box-shadow: 0 8px 20px rgba(8, 59, 102, 0.1);
}

.merch-card-img-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  background: #f8fafc;
}

.merch-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease;
}

.merch-card:hover .merch-img {
  transform: scale(1.05);
}

.merch-name-tag {
  position: absolute;
  top: 8px;
  left: 8px;
  max-width: calc(100% - 16px);
  background: rgba(8, 59, 102, 0.88);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  color: #ffffff;
  font-size: 0.65rem;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 4px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  z-index: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  pointer-events: none;
}

/* =========================================================
   HDC 5 Core Goals Spotlight & Brand Identity Styling
   ========================================================= */
.goals-spotlight-box {
  background: #ffffff;
  border-radius: var(--radius-lg, 14px);
  padding: 24px;
  box-shadow: 0 4px 20px rgba(22, 38, 70, 0.05);
  margin-bottom: 20px;
}

.goals-badge-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(189, 147, 80, 0.12);
  color: var(--hdc-gold);
  border: 1px solid rgba(189, 147, 80, 0.35);
  font-size: 0.78rem;
  font-weight: 700;
  padding: 4px 14px;
  border-radius: 9999px;
  text-transform: uppercase;
  margin-bottom: 8px;
}

.goals-badge-pill.gold-style {
  background: rgba(18, 85, 53, 0.08);
  color: var(--hdc-green);
  border-color: rgba(18, 85, 53, 0.3);
}

.core-goals-cards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-top: 18px;
}

@media (max-width: 900px) {
  .core-goals-cards-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .core-goals-cards-grid {
    grid-template-columns: 1fr;
  }
}

.core-goal-card {
  background: #ffffff;
  border: 1px solid #e8e2d8;
  border-radius: 12px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  transition: all 0.25s ease;
  text-decoration: none;
  box-shadow: 0 2px 8px rgba(22, 38, 70, 0.04);
}

.core-goal-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(22, 38, 70, 0.1);
  border-color: var(--hdc-gold);
}

.goal-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.goal-num-badge {
  color: #ffffff;
  font-family: var(--font-heading);
  font-weight: 800;
  font-size: 0.85rem;
  padding: 3px 9px;
  border-radius: 6px;
}

.goal-badge-tag {
  font-size: 0.72rem;
  color: var(--text-muted);
  font-weight: 600;
}

.goal-card-name {
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--hdc-navy);
  margin-bottom: 3px;
  line-height: 1.35;
}

.goal-card-eng {
  font-size: 0.78rem;
  color: var(--text-muted);
  font-style: italic;
  margin-bottom: 8px;
}

.goal-card-desc {
  font-size: 0.86rem;
  color: var(--text-secondary);
  line-height: 1.55;
  margin-bottom: 12px;
  flex: 1;
}

.goal-highlights-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-bottom: 14px;
  background: #fbf9f5;
  padding: 10px;
  border-radius: 8px;
}

.goal-hl-chip {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--hdc-navy);
}

.goal-card-action {
  margin-top: auto;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--hdc-navy);
  transition: color 0.2s ease;
}

.core-goal-card:hover .goal-card-action {
  color: var(--hdc-gold);
}

/* Measurable Impact Container */
.measurable-impact-container {
  background: linear-gradient(135deg, var(--hdc-navy) 0%, #0e192f 100%);
  border-radius: 14px;
  padding: 24px;
  margin-top: 24px;
  color: #ffffff;
  border: 1px solid rgba(189, 147, 80, 0.4);
}

.impact-header-strip {
  text-align: center;
  margin-bottom: 20px;
}

.impact-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(189, 147, 80, 0.2);
  color: var(--hdc-gold);
  border: 1px solid rgba(189, 147, 80, 0.5);
  font-size: 0.76rem;
  font-weight: 700;
  padding: 4px 14px;
  border-radius: 9999px;
  margin-bottom: 8px;
  text-transform: uppercase;
}

.impact-main-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.4rem;
  color: #ffffff;
  font-weight: 700;
  margin-bottom: 6px;
}

.impact-sub-heading {
  font-size: 0.88rem;
  color: #cbd5e1;
  max-width: 650px;
  margin: 0 auto;
}

.impact-stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
}

@media (max-width: 900px) {
  .impact-stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 500px) {
  .impact-stats-grid {
    grid-template-columns: 1fr;
  }
}

.impact-stat-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  padding: 16px 12px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: all 0.2s ease;
}

.impact-stat-card:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: var(--hdc-gold);
  transform: translateY(-2px);
}

.impact-icon-circle {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(189, 147, 80, 0.15);
  color: var(--hdc-gold);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
}

.impact-big-number {
  font-family: var(--font-heading);
  font-size: 1.6rem;
  font-weight: 800;
  color: var(--hdc-gold);
  line-height: 1.1;
  margin-bottom: 4px;
}

.impact-stat-title {
  font-size: 0.88rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 4px;
}

.impact-stat-sub {
  font-size: 0.74rem;
  color: #94a3b8;
  line-height: 1.35;
}

/* Public Training Spotlight on Home */
.public-training-showcase-box {
  background: #ffffff;
  border-radius: var(--radius-lg, 14px);
  padding: 24px;
  margin-bottom: 20px;
}

.home-workshops-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 22px;
}

@media (max-width: 768px) {
  .home-workshops-grid {
    grid-template-columns: 1fr;
  }
}

.home-ws-card {
  background: #ffffff;
  border: 1px solid #e8e2d8;
  border-radius: 10px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(22, 38, 70, 0.04);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.home-ws-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.home-ws-cat {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 4px;
  text-transform: uppercase;
}

.cat-couples {
  background: rgba(129, 24, 47, 0.1);
  color: var(--hdc-crimson);
}

.cat-careers {
  background: rgba(22, 38, 70, 0.1);
  color: var(--hdc-navy);
}

.cat-families {
  background: rgba(18, 85, 53, 0.1);
  color: var(--hdc-green);
}

.home-ws-seats {
  font-size: 0.76rem;
  color: var(--hdc-gold);
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.home-ws-title {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--hdc-navy);
  margin-bottom: 8px;
  line-height: 1.35;
}

.home-ws-meta {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 0.82rem;
  color: var(--text-secondary);
  background: #fbf9f5;
  padding: 8px 10px;
  border-radius: 6px;
  margin-bottom: 12px;
}

.home-ws-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.home-ws-fee {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--hdc-green);
}

.home-ws-reg-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: var(--hdc-crimson);
  color: #ffffff;
  font-size: 0.82rem;
  font-weight: 700;
  padding: 6px 14px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.home-ws-reg-btn:hover {
  background: #9e1f3a;
}

/* Home Resources Strip */
.home-resources-strip {
  background: var(--hdc-rice-paper, #F7F3EC);
  border: 1px solid rgba(189, 147, 80, 0.25);
  border-radius: 10px;
  padding: 16px;
}

.resources-strip-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.res-head-title {
  display: flex;
  align-items: center;
  gap: 8px;
}

.res-head-title h4 {
  font-family: var(--font-khmer-title);
  font-size: 0.98rem;
  color: var(--hdc-navy);
}

.view-all-res-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--hdc-gold);
  text-decoration: none;
}

.view-all-res-link:hover {
  color: var(--hdc-navy);
}

.home-materials-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

@media (max-width: 650px) {
  .home-materials-grid {
    grid-template-columns: 1fr;
  }
}

.home-mat-item {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #ffffff;
  border: 1px solid #ede7dc;
  border-radius: 8px;
  padding: 10px 12px;
}

.mat-item-ico {
  flex-shrink: 0;
}

.home-mat-info {
  flex: 1;
  min-width: 0;
}

.home-mat-info h5 {
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--hdc-navy);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.home-mat-info small {
  font-size: 0.72rem;
  color: var(--text-muted);
}

.home-mat-dl-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: var(--hdc-rice-paper, #F7F3EC);
  border: 1px solid rgba(189, 147, 80, 0.4);
  color: var(--hdc-navy);
  font-size: 0.78rem;
  font-weight: 700;
  padding: 5px 10px;
  border-radius: 6px;
  cursor: pointer;
  flex-shrink: 0;
  transition: all 0.2s ease;
}

.home-mat-dl-btn:hover {
  background: var(--hdc-gold);
  color: #ffffff;
}

@media (max-width: 768px) {
  .hero-stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .president-welcome-flex {
    flex-direction: column;
    text-align: left;
  }
  .pres-welcome-text {
    text-align: left;
  }
  .pres-welcome-title {
    font-size: 1.1rem !important;
    line-height: 1.45 !important;
    text-align: left !important;
    margin: 6px 0 10px 0 !important;
  }
  .pres-welcome-body {
    font-size: 1.02rem !important;
    line-height: 1.85 !important;
    color: #334155 !important;
    text-align: left !important;
    text-indent: 0 !important;
    margin-bottom: 14px !important;
  }
  .pres-quote-box {
    font-size: 0.98rem !important;
    line-height: 1.7 !important;
    text-align: left !important;
    justify-content: flex-start !important;
    padding: 12px 14px !important;
  }
  .pres-quote-box em {
    font-size: 0.98rem !important;
    line-height: 1.7 !important;
    text-align: left !important;
  }
  .section-main-title {
    font-size: 1.15rem !important;
    line-height: 1.4 !important;
    text-align: left !important;
  }
  .section-sub-title {
    font-size: 0.92rem !important;
    line-height: 1.55 !important;
    text-align: left !important;
  }
  .pillars-grid-cards,
  .revenue-grid,
  .packages-grid,
  .facilities-preview-grid,
  .merch-showcase-grid {
    grid-template-columns: 1fr;
  }
}
</style>

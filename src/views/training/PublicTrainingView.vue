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
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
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
  Award 
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const selectedCategory = ref('all');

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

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
          <span class="active-crumb">{{ currentData.title }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="facility-header-section">
          <div class="header-badge">
            <HeartPulse size="14" />
            <span>{{ currentData.badge }}</span>
          </div>
          <h1 class="facility-title">{{ currentData.title }}</h1>
          <p class="facility-subtitle">{{ currentData.subtitle }}</p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Section 1: Vision and Concept -->
        <section class="wellness-vision-banner">
          <div class="vision-badge">
            <Sparkles size="15" class="sparkle-icon" />
            <span>{{ currentData.vision.title }}</span>
          </div>
          <p class="vision-text-primary">{{ currentData.vision.desc }}</p>
          <p v-if="lang === 'km' && currentData.vision.descEn" class="vision-text-sub">
            {{ currentData.vision.descEn }}
          </p>
          <p v-else-if="lang === 'en' && currentData.vision.descKh" class="vision-text-sub khmer-font">
            {{ currentData.vision.descKh }}
          </p>
        </section>

        <!-- 4. Section 2: The 8 Pillars of Wellness -->
        <section class="content-block">
          <div class="section-heading-wrap">
            <div class="section-num-pill">02</div>
            <h2 class="section-block-title">{{ currentData.pillars.title }}</h2>
          </div>

          <div class="pillars-grid">
            <div 
              v-for="item in currentData.pillars.items" 
              :key="item.num" 
              class="pillar-card"
            >
              <div class="pillar-card-header">
                <span class="pillar-index">{{ item.num }}</span>
                <div class="pillar-icon-wrap">
                  <component :is="getPillarIcon(item.num)" size="18" />
                </div>
              </div>
              <h3 class="pillar-card-title">{{ item.title }}</h3>
              <p v-if="item.titleEn && lang === 'km'" class="pillar-card-sub">{{ item.titleEn }}</p>
              <p v-else-if="item.titleKh && lang === 'en'" class="pillar-card-sub">{{ item.titleKh }}</p>
              <p class="pillar-card-desc">{{ item.desc }}</p>
            </div>
          </div>
        </section>

        <!-- 5. Section 3: Summary Table / Matrix -->
        <section class="content-block">
          <div class="section-heading-wrap">
            <div class="section-num-pill">03</div>
            <div class="heading-text-group">
              <h2 class="section-block-title">{{ currentData.table.title }}</h2>
              <span class="table-tag">HDC Matrix</span>
            </div>
          </div>

          <div class="table-wrapper">
            <table class="wellness-table">
              <thead>
                <tr>
                  <th class="th-no">{{ currentData.table.headers[0] }}</th>
                  <th class="th-pillar">{{ currentData.table.headers[1] }}</th>
                  <th class="th-focus">{{ currentData.table.headers[2] }}</th>
                  <th class="th-practice">{{ currentData.table.headers[3] }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in currentData.table.rows" :key="row.no">
                  <td class="td-no">{{ row.no }}</td>
                  <td class="td-pillar"><strong>{{ row.pillar }}</strong></td>
                  <td class="td-focus">{{ row.focus }}</td>
                  <td class="td-practice">
                    <span class="practice-pill">{{ row.practice }}</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- 6. Section 4: Expected Outcomes -->
        <section class="content-block">
          <div class="section-heading-wrap">
            <div class="section-num-pill">04</div>
            <h2 class="section-block-title">{{ currentData.outcomes.title }}</h2>
          </div>
          <p class="outcomes-intro">{{ currentData.outcomes.subtitle }}</p>

          <div class="outcomes-grid">
            <div 
              v-for="(out, oIdx) in currentData.outcomes.items" 
              :key="oIdx" 
              class="outcome-card"
            >
              <div class="outcome-icon-bubble">
                <CheckCircle2 size="18" class="outcome-check-icon" />
              </div>
              <div class="outcome-content">
                <h4 class="outcome-name">{{ out.title }}</h4>
                <p class="outcome-detail">{{ out.desc }}</p>
              </div>
            </div>
          </div>
        </section>

        <!-- 7. Section 5: HDC Wellness Philosophy -->
        <section class="philosophy-section">
          <div class="philo-header">
            <div class="philo-tag">
              <Compass size="15" />
              <span>{{ currentData.philosophy.title }}</span>
            </div>
            <h2 class="philo-tagline">{{ currentData.philosophy.tagline }}</h2>
            <h3 class="philo-tagline-kh">{{ currentData.philosophy.taglineKh }}</h3>
          </div>

          <!-- 5 Pillars Chain -->
          <div class="philo-pillars-chain">
            <div 
              v-for="(pill, pIdx) in currentData.philosophy.pillars" 
              :key="pIdx" 
              class="chain-item"
            >
              <div class="chain-step-num">{{ pIdx + 1 }}</div>
              <span class="chain-step-text">{{ pill }}</span>
            </div>
          </div>

          <div class="philo-badge-bar">
            <span>{{ currentData.philosophy.mottoBadge }}</span>
            <span class="center-pill">{{ currentData.philosophy.centerName }}</span>
          </div>

          <!-- Key Message -->
          <div class="key-message-card">
            <div class="msg-header">
              <Quote size="22" class="quote-icon" />
              <h4 class="msg-title">{{ currentData.philosophy.keyMessageTitle }}</h4>
            </div>
            <blockquote class="msg-body">
              {{ currentData.philosophy.message }}
            </blockquote>
            <blockquote v-if="lang === 'km' && currentData.philosophy.messageEn" class="msg-body-secondary">
              {{ currentData.philosophy.messageEn }}
            </blockquote>
            <blockquote v-else-if="lang === 'en' && currentData.philosophy.messageKh" class="msg-body-secondary khmer-font">
              {{ currentData.philosophy.messageKh }}
            </blockquote>
          </div>
        </section>

        <!-- 8. Physical Wellness Facilities at HDC (Swimming Pool, Gym, Massage) -->
        <section class="facilities-subpages-section">
          <div class="sub-header-bar">
            <h3 class="hub-title">{{ currentData.facilitiesHub.title }}</h3>
            <p class="hub-subtitle">{{ currentData.facilitiesHub.subtitle }}</p>
          </div>

          <div class="wellness-cards-grid">
            <!-- 1. Swimming Pool -->
            <div class="facility-hub-card">
              <div class="card-thumb-wrap">
                <img :src="poolThumb" alt="Swimming Pool" class="card-thumb-img" />
                <div class="status-badge live">
                  <CheckCircle2 size="12" />
                  <span>{{ lang === 'km' ? 'បើកដំណើរការ' : 'Active' }}</span>
                </div>
              </div>
              <div class="card-body">
                <span class="hub-tag">{{ lang === 'km' ? '១. អាងហែលទឹក' : '1. Swimming Pool' }}</span>
                <h4 class="card-title">{{ lang === 'km' ? 'អាងហែលទឹក (Swimming Pool)' : 'Swimming Pool' }}</h4>
                <p class="card-desc">
                  {{ lang === 'km' 
                    ? 'អាងហែលទឹកខ្យល់អាកាសបរិសុទ្ធស្តង់ដារប្រណីត ទឹកថ្លាឈ្វេង ក្រោមម្លប់ឈើត្រឈឹងត្រឈៃ។' 
                    : 'Olympic-style freshwater outdoor swimming pool nestled in lush tropical greenery.' }}
                </p>
                <div class="card-actions">
                  <router-link to="/facilities/wellness/swimming-pool" class="hub-btn primary">
                    <span>{{ lang === 'km' ? 'ចូលមើលទំព័រ' : 'View Page' }}</span>
                    <ArrowRight size="14" />
                  </router-link>
                  <button @click="openInquiryModal({ title: 'Swimming Pool (Wellness)', type: 'facilities' })" class="hub-btn outline">
                    <span>{{ lang === 'km' ? 'កក់សេវា' : 'Inquire' }}</span>
                  </button>
                </div>
              </div>
            </div>

            <!-- 2. Gym -->
            <div class="facility-hub-card">
              <div class="card-thumb-wrap">
                <img :src="gymThumb" alt="Fitness Gym" class="card-thumb-img" />
                <div class="status-badge live">
                  <CheckCircle2 size="12" />
                  <span>{{ lang === 'km' ? 'បើកដំណើរការ' : 'Active' }}</span>
                </div>
              </div>
              <div class="card-body">
                <span class="hub-tag">{{ lang === 'km' ? '២. ក្លឹបហាត់ប្រាណ' : '2. Fitness Gym' }}</span>
                <h4 class="card-title">{{ lang === 'km' ? 'ក្លឹបហាត់ប្រាណ (Gym)' : 'Fitness Gym' }}</h4>
                <p class="card-desc">
                  {{ lang === 'km' 
                    ? 'មជ្ឈមណ្ឌលហាត់ប្រាណបំពាក់ម៉ាស៊ីនទំនើប Cardio & Strength បរិយាកាសកញ្ចក់មើលឃើញអាងហែលទឹក។' 
                    : 'Fitness gym with modern cardio & strength equipment overlooking the pool.' }}
                </p>
                <div class="card-actions">
                  <router-link to="/facilities/wellness/gym" class="hub-btn primary">
                    <span>{{ lang === 'km' ? 'ចូលមើលទំព័រ' : 'View Page' }}</span>
                    <ArrowRight size="14" />
                  </router-link>
                  <button @click="openInquiryModal({ title: 'Gym (Wellness)', type: 'facilities' })" class="hub-btn outline">
                    <span>{{ lang === 'km' ? 'កក់សេវា' : 'Inquire' }}</span>
                  </button>
                </div>
              </div>
            </div>

            <!-- 3. Massage -->
            <div class="facility-hub-card">
              <div class="card-thumb-wrap">
                <img :src="massageThumb" alt="Massage & Spa" class="card-thumb-img" />
                <div class="status-badge live">
                  <CheckCircle2 size="12" />
                  <span>{{ lang === 'km' ? 'បើកដំណើរការ' : 'Active' }}</span>
                </div>
              </div>
              <div class="card-body">
                <span class="hub-tag">{{ lang === 'km' ? '៣. ម៉ាស្សា និងស្ប៉ា' : '3. Massage & Spa' }}</span>
                <h4 class="card-title">{{ lang === 'km' ? 'ម៉ាស្សា (Massage)' : 'Massage & Spa' }}</h4>
                <p class="card-desc">
                  {{ lang === 'km' 
                    ? 'ការថែទាំបំប៉នរាងកាយ បន្ធូរអារម្មណ៍តានតឹង តាមក្បួនម៉ាស្សាប្រពៃណីខ្មែរ និងប្រេងរុក្ខជាតិធម្មជាតិ។' 
                    : 'Traditional Khmer body massage and restorative aromatherapy therapies.' }}
                </p>
                <div class="card-actions">
                  <router-link to="/facilities/wellness/massage" class="hub-btn primary">
                    <span>{{ lang === 'km' ? 'ចូលមើលទំព័រ' : 'View Page' }}</span>
                    <ArrowRight size="14" />
                  </router-link>
                  <button @click="openInquiryModal({ title: 'Massage (Wellness)', type: 'facilities' })" class="hub-btn outline">
                    <span>{{ lang === 'km' ? 'កក់សេវា' : 'Inquire' }}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 9. Footer Back Link -->
        <footer class="wellness-footer-bar">
          <router-link to="/facilities" class="back-link">
            &larr; {{ lang === 'km' ? 'ត្រឡប់ទៅហេដ្ឋារចនាសម្ព័ន្ធទាំងអស់' : 'Back to All Facilities' }}
          </router-link>
          <button @click="openInquiryModal({ title: 'HDC Wellness Center', type: 'facilities' })" class="footer-cta-btn">
            <Sparkles size="14" />
            <span>{{ lang === 'km' ? 'ទាក់ទងកក់ទីតាំងសុខុមាលភាព' : 'Book Wellness Services' }}</span>
          </button>
        </footer>
      </article>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { wellnessData } from '../../data/wellness.js';
import { 
  HeartPulse, Sparkles, Activity, CheckCircle2, 
  ArrowRight, Brain, Smile, Users, Heart, 
  Briefcase, Home, Trees, Compass, Quote 
} from 'lucide-vue-next';

import poolThumb from '../../assets/images/swimm/select Swimming pool1.webp';
import gymThumb from '../../assets/images/wellness/gym.webp';
import massageThumb from '../../assets/images/wellness/massage.webp';

const { t, lang, openInquiryModal } = useLanguage();

const currentData = computed(() => {
  return wellnessData[lang.value] || wellnessData.km;
});

const getPillarIcon = (num) => {
  switch (num) {
    case '01': return Activity;
    case '02': return Brain;
    case '03': return Smile;
    case '04': return Users;
    case '05': return Heart;
    case '06': return Briefcase;
    case '07': return Home;
    case '08': return Trees;
    default: return CheckCircle2;
  }
};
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
  color: #64748b;
  margin-bottom: 18px;
  flex-wrap: wrap;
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
  color: #cbd5e1;
}

.active-crumb {
  color: var(--accent-red);
  font-weight: 600;
}

.facility-header-section {
  margin-bottom: 24px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f0fdf4;
  color: #15803d;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 10px;
}

.facility-title {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 8px 0;
  line-height: 1.4;
}

.facility-subtitle {
  font-size: 0.95rem;
  color: #64748b;
  margin: 0 0 16px 0;
  line-height: 1.5;
}

.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}

/* 1. Vision Banner */
.wellness-vision-banner {
  background: linear-gradient(135deg, #064e3b 0%, #065f46 50%, #042f2e 100%);
  border-radius: 14px;
  padding: 26px 28px;
  color: #ffffff;
  margin: 24px 0 32px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 6px 20px rgba(6, 78, 59, 0.18);
  border-left: 5px solid var(--accent-gold);
}

.vision-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(212, 175, 55, 0.22);
  border: 1px solid rgba(212, 175, 55, 0.45);
  color: #f7d779;
  padding: 4px 12px;
  border-radius: 9999px;
  font-size: 0.76rem;
  font-weight: 700;
  margin-bottom: 14px;
}

.sparkle-icon {
  color: var(--accent-gold);
}

.wellness-vision-banner p {
  color: #f8fafc !important;
}

.vision-text-primary {
  font-size: 1.05rem;
  line-height: 1.85;
  font-weight: 500;
  margin: 0 0 10px 0;
  color: #f8fafc !important;
}

.vision-text-sub {
  font-size: 0.92rem;
  line-height: 1.65;
  color: #d1fae5 !important;
  font-style: italic;
  margin: 0;
  border-top: 1px dashed rgba(255, 255, 255, 0.2);
  padding-top: 10px;
}

/* Content Blocks */
.content-block {
  margin-bottom: 34px;
}

.section-heading-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
}

.section-num-pill {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: #f0fdf4;
  color: #15803d;
  font-weight: 800;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #bbf7d0;
}

.heading-text-group {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.section-block-title {
  font-family: var(--font-khmer-title);
  font-size: 1.18rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
}

.table-tag {
  font-size: 0.72rem;
  font-weight: 700;
  color: #065f46;
  background: #d1fae5;
  padding: 3px 10px;
  border-radius: 9999px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

/* 2. Pillars Grid */
.pillars-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
}

.pillar-card {
  padding: 22px;
  background: #f8fafc;
  border-radius: 12px;
  border: 1px solid #edf2f7;
  transition: all var(--transition-fast);
  display: flex;
  flex-direction: column;
}

.pillar-card:hover {
  background: #f0fdf4;
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(6, 95, 70, 0.08);
  border-color: #bbf7d0;
}

.pillar-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.pillar-index {
  font-size: 1.3rem;
  font-weight: 800;
  color: var(--accent-gold);
  line-height: 1;
}

.pillar-icon-wrap {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: #e6f7ec;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #15803d;
}

.pillar-card-title {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
  line-height: 1.4;
}

.pillar-card-sub {
  font-size: 0.82rem;
  color: #64748b;
  margin: 0 0 10px 0;
  font-weight: 600;
}

.pillar-card-desc {
  font-size: 0.92rem;
  color: var(--text-secondary);
  line-height: 1.65;
  margin: 0;
}

/* 3. Table / Matrix */
.table-wrapper {
  overflow-x: auto;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  background: #ffffff;
}

.wellness-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.88rem;
  text-align: left;
}

.wellness-table th {
  background: #064e3b;
  color: #ffffff;
  padding: 12px 14px;
  font-weight: 600;
  font-size: 0.84rem;
  letter-spacing: 0.3px;
}

.wellness-table td {
  padding: 12px 14px;
  border-bottom: 1px solid #f1f5f9;
  color: #334155;
  line-height: 1.55;
}

.wellness-table tr:last-child td {
  border-bottom: none;
}

.wellness-table tr:hover td {
  background: #f8fafc;
}

.th-no, .td-no {
  width: 50px;
  text-align: center;
  font-weight: 700;
  color: #64748b;
}

.th-pillar, .td-pillar {
  width: 25%;
  color: var(--primary-blue);
}

.th-focus, .td-focus {
  width: 37%;
}

.th-practice, .td-practice {
  width: 33%;
}

.practice-pill {
  display: inline-block;
  background: #ecfdf5;
  color: #065f46;
  border: 1px solid #a7f3d0;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.82rem;
  line-height: 1.45;
}

/* 4. Outcomes */
.outcomes-intro {
  font-size: 0.95rem;
  color: #475569;
  margin: 0 0 16px 0;
  font-weight: 600;
}

.outcomes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
}

.outcome-card {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  transition: all var(--transition-fast);
}

.outcome-card:hover {
  background: #edf5fe;
  border-color: #cbd5e1;
}

.outcome-icon-bubble {
  margin-top: 2px;
  color: #10b981;
  flex-shrink: 0;
}

.outcome-name {
  font-family: var(--font-khmer-title);
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
}

.outcome-detail {
  font-size: 0.86rem;
  color: #64748b;
  line-height: 1.5;
  margin: 0;
}

/* 5. Philosophy */
.philosophy-section {
  background: linear-gradient(135deg, #093c66 0%, #032038 100%);
  border-radius: 14px;
  padding: 28px;
  color: #ffffff;
  margin: 36px 0 34px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 6px 24px rgba(9, 60, 102, 0.2);
  border: 1px solid rgba(212, 175, 55, 0.3);
}

.philo-header {
  text-align: center;
  margin-bottom: 22px;
}

.philo-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(212, 175, 55, 0.18);
  border: 1px solid rgba(212, 175, 55, 0.45);
  color: #f7d779;
  padding: 4px 14px;
  border-radius: 9999px;
  font-size: 0.76rem;
  font-weight: 700;
  margin-bottom: 12px;
}

.philo-tagline {
  font-size: 1.4rem;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: 1px;
  margin: 0 0 6px 0;
}

.philo-tagline-kh {
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  color: #f7d779;
  margin: 0;
}

.philo-pillars-chain {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
  margin: 22px 0 20px;
}

.chain-item {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  padding: 8px 16px;
  border-radius: 9999px;
  backdrop-filter: blur(4px);
}

.chain-step-num {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--accent-gold);
  color: #032038;
  font-weight: 800;
  font-size: 0.74rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.chain-step-text {
  font-size: 0.88rem;
  font-weight: 600;
  color: #f8fafc;
}

.philo-badge-bar {
  text-align: center;
  margin-bottom: 24px;
  font-size: 0.88rem;
  color: #cbd5e1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}

.center-pill {
  background: rgba(212, 175, 55, 0.25);
  color: #f7d779;
  padding: 2px 10px;
  border-radius: 6px;
  font-weight: 700;
  font-size: 0.82rem;
}

/* Key Message Card */
.key-message-card {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(212, 175, 55, 0.35);
  border-radius: 12px;
  padding: 22px 24px;
}

.msg-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.quote-icon {
  color: var(--accent-gold);
}

.msg-title {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: #f7d779;
  margin: 0;
}

.msg-body {
  font-size: 1rem;
  line-height: 1.8;
  color: #ffffff;
  margin: 0 0 10px 0;
  font-weight: 500;
}

.msg-body-secondary {
  font-size: 0.9rem;
  line-height: 1.65;
  color: #cbd5e1;
  margin: 0;
  font-style: italic;
  border-top: 1px dashed rgba(255, 255, 255, 0.15);
  padding-top: 10px;
}

/* 6. Facilities Subpages Grid */
.facilities-subpages-section {
  margin: 36px 0 28px;
}

.sub-header-bar {
  margin-bottom: 18px;
}

.hub-title {
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
}

.hub-subtitle {
  font-size: 0.88rem;
  color: #64748b;
  margin: 0;
}

.wellness-cards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.facility-hub-card {
  background: #ffffff;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  display: flex;
  flex-direction: column;
  transition: all var(--transition-fast);
}

.facility-hub-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0, 45, 92, 0.1);
  border-color: #cbd5e1;
}

.card-thumb-wrap {
  position: relative;
  width: 100%;
  height: 140px;
  overflow: hidden;
  background: #f1f5f9;
}

.card-thumb-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.facility-hub-card:hover .card-thumb-img {
  transform: scale(1.05);
}

.status-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(16, 185, 129, 0.95);
  color: #ffffff;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.card-body {
  padding: 16px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.hub-tag {
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--primary-blue);
  background: #f0f7ff;
  padding: 2px 8px;
  border-radius: 4px;
  display: inline-block;
  margin-bottom: 8px;
}

.card-title {
  font-family: var(--font-khmer-title);
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
  line-height: 1.35;
}

.card-desc {
  font-size: 0.84rem;
  color: var(--text-secondary);
  line-height: 1.55;
  margin: 0 0 14px 0;
  flex: 1;
}

.card-actions {
  display: flex;
  gap: 8px;
}

.hub-btn {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 7px 10px;
  border-radius: 6px;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  transition: all var(--transition-fast);
}

.hub-btn.primary {
  background: var(--primary-blue);
  color: #ffffff;
  border: none;
}

.hub-btn.primary:hover {
  background: var(--primary-blue-hover);
}

.hub-btn.outline {
  background: #ffffff;
  color: var(--primary-blue);
  border: 1px solid #cbd5e1;
}

.hub-btn.outline:hover {
  background: #f8fafc;
  border-color: var(--primary-blue);
}

/* Footer Action Bar */
.wellness-footer-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 24px;
  padding-top: 18px;
  border-top: 1px solid #e2e8f0;
  flex-wrap: wrap;
  gap: 12px;
}

.back-link {
  color: var(--primary-blue);
  text-decoration: none;
  font-weight: 600;
  font-size: 0.88rem;
}

.back-link:hover {
  text-decoration: underline;
}

.footer-cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: linear-gradient(135deg, #093c66 0%, #032038 100%);
  color: #ffffff;
  border: 1px solid rgba(212, 175, 55, 0.4);
  padding: 8px 18px;
  border-radius: 6px;
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.footer-cta-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(9, 60, 102, 0.15);
}

@media (max-width: 900px) {
  .wellness-cards-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .facility-main-card {
    padding: 20px 16px;
  }

  .pillars-grid {
    grid-template-columns: 1fr;
  }

  .philo-pillars-chain {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>

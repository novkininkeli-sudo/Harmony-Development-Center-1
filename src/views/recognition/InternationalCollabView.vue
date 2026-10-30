<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box core-main-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/recognition">{{ t.recognition.title }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? '២. ' : '2. ' }}{{ currentData.title }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="core-header-section">
          <div class="header-badge">
            <Globe size="14" />
            <span>{{ currentData.badge }}</span>
          </div>
          <h1 class="core-title">{{ currentData.title }}</h1>
          <p class="core-subtitle">{{ currentData.subtitle }}</p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Vision Banner -->
        <section class="vision-banner">
          <div class="vision-badge">
            <Compass size="16" class="vision-icon" />
            <span>{{ currentData.vision.title }}</span>
          </div>
          <p class="vision-lead">{{ currentData.vision.desc }}</p>
          <p v-if="lang === 'km' && currentData.vision.descEn" class="vision-sub-en">
            {{ currentData.vision.descEn }}
          </p>
        </section>

        <!-- 4. Section 1: Eight Main Ideas -->
        <section class="content-block">
          <div class="section-heading-wrap">
            <div class="section-num-pill">01</div>
            <h2 class="section-block-title">{{ currentData.eightMainIdeas.title }}</h2>
          </div>

          <div class="ideas-grid">
            <div 
              v-for="item in currentData.eightMainIdeas.items" 
              :key="item.number" 
              class="idea-card"
            >
              <div class="idea-card-header">
                <span class="idea-num">{{ item.number }}</span>
                <div class="idea-icon-wrap">
                  <component :is="getIdeaIcon(item.number)" size="18" />
                </div>
              </div>
              <h3 class="idea-title">{{ item.title }}</h3>
              <p v-if="item.titleEn && lang === 'km'" class="idea-title-sub">{{ item.titleEn }}</p>
              <ul class="idea-points">
                <li v-for="(point, pIdx) in item.points" :key="pIdx">
                  <span class="bullet-dot">•</span>
                  <span>{{ point }}</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <!-- 5. Section 2: Five Strategic Priorities -->
        <section class="content-block">
          <div class="section-heading-wrap">
            <div class="section-num-pill">02</div>
            <h2 class="section-block-title">{{ currentData.strategicPriorities.title }}</h2>
          </div>

          <div class="priorities-grid">
            <div 
              v-for="p in currentData.strategicPriorities.items" 
              :key="p.num" 
              class="priority-card"
            >
              <div class="priority-num">{{ p.num }}</div>
              <div class="priority-body">
                <h3 class="priority-title">{{ p.title }}</h3>
                <p class="priority-desc">{{ p.desc }}</p>
              </div>
            </div>
          </div>
        </section>

        <!-- 6. Section 3: Potential International Partner Countries -->
        <section class="content-block">
          <div class="section-heading-wrap">
            <div class="section-num-pill">03</div>
            <h2 class="section-block-title">{{ currentData.partnerCountries.title }}</h2>
          </div>

          <div class="countries-grid">
            <div 
              v-for="(c, cIdx) in currentData.partnerCountries.items" 
              :key="cIdx" 
              class="country-card"
            >
              <div class="country-flag-wrap">{{ c.flag }}</div>
              <div class="country-content">
                <h3 class="country-name">{{ c.country }}</h3>
                <p class="country-focus">{{ c.focus }}</p>
              </div>
            </div>
          </div>
        </section>

        <!-- 7. Section 4: Key Performance Indicators (KPIs) Table -->
        <section class="content-block">
          <div class="section-heading-wrap">
            <div class="section-num-pill">04</div>
            <div class="heading-text-group">
              <h2 class="section-block-title">{{ currentData.kpi.title }}</h2>
              <span class="kpi-tag-planning">Proposed Annual Targets</span>
            </div>
          </div>

          <div class="kpi-note-banner">
            <Info size="16" class="note-icon" />
            <span>{{ currentData.kpi.note }}</span>
          </div>

          <div class="kpi-table-container">
            <table class="kpi-table">
              <thead>
                <tr>
                  <th class="th-no">{{ currentData.kpi.headers[0] }}</th>
                  <th class="th-area">{{ currentData.kpi.headers[1] }}</th>
                  <th class="th-metric">{{ currentData.kpi.headers[2] }}</th>
                  <th class="th-target">{{ currentData.kpi.headers[3] }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in currentData.kpi.rows" :key="row.no">
                  <td class="td-no">{{ row.no }}</td>
                  <td class="td-area"><strong>{{ row.area }}</strong></td>
                  <td class="td-metric">{{ row.metric }}</td>
                  <td class="td-target">
                    <span class="target-badge">{{ row.target }}</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- 8. Section 5: HDC International Collaboration Motto -->
        <section class="content-block">
          <div class="section-heading-wrap">
            <div class="section-num-pill">05</div>
            <h2 class="section-block-title">{{ currentData.motto.title }}</h2>
          </div>

          <div class="motto-grid">
            <div 
              v-for="(m, mIdx) in currentData.motto.items" 
              :key="mIdx" 
              class="motto-card"
            >
              <Quote size="24" class="motto-quote-icon" />
              <div class="motto-texts">
                <p class="motto-primary">"{{ lang === 'km' ? m.kh : m.en }}"</p>
                <p class="motto-secondary">"{{ lang === 'km' ? m.en : m.kh }}"</p>
              </div>
            </div>
          </div>
        </section>

        <!-- 9. Section 6: Expected Outcomes -->
        <section class="content-block">
          <div class="section-heading-wrap">
            <div class="section-num-pill">06</div>
            <h2 class="section-block-title">{{ currentData.outcomes.title }}</h2>
          </div>

          <div class="outcomes-list">
            <div 
              v-for="(outcome, oIdx) in currentData.outcomes.items" 
              :key="oIdx" 
              class="outcome-item"
            >
              <div class="outcome-icon-wrap">
                <CheckCircle2 size="18" class="outcome-check" />
              </div>
              <div class="outcome-text">
                <h3 class="outcome-title">{{ outcome.title }}</h3>
                <p class="outcome-desc">{{ outcome.desc }}</p>
              </div>
            </div>
          </div>
        </section>

        <!-- 10. Strategic Recommendation for HDC -->
        <section class="recommendation-box">
          <div class="rec-header">
            <div class="rec-badge">
              <Sparkles size="15" />
              <span>{{ currentData.recommendation.title }}</span>
            </div>
            <h3 class="rec-dept-title">{{ currentData.recommendation.dept }}</h3>
          </div>
          <p class="rec-desc">{{ currentData.recommendation.desc }}</p>
          <p v-if="lang === 'km' && currentData.recommendation.descEn" class="rec-desc-en">
            {{ currentData.recommendation.descEn }}
          </p>
        </section>
      </article>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { 
  Globe, Compass, CheckCircle2, Award, 
  BookOpen, Users, HeartHandshake, Briefcase, 
  Share2, ShieldCheck, Cpu, Info, Quote, Sparkles 
} from 'lucide-vue-next';

const { t, lang } = useLanguage();

const currentData = computed(() => {
  return t.value.recognition?.international || {};
});

const getIdeaIcon = (number) => {
  switch (number) {
    case '01': return Award;
    case '02': return BookOpen;
    case '03': return Users;
    case '04': return HeartHandshake;
    case '05': return Briefcase;
    case '06': return Share2;
    case '07': return ShieldCheck;
    case '08': return Cpu;
    default: return CheckCircle2;
  }
};
</script>

<style scoped>
.core-main-card {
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

.core-header-section {
  margin-bottom: 24px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f0f7ff;
  color: var(--primary-blue);
  border: none;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 10px;
}

.core-title {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 8px 0;
  line-height: 1.4;
}

.core-subtitle {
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

/* Vision Banner */
.vision-banner {
  background: linear-gradient(135deg, #093c66 0%, #032038 100%);
  border-radius: 14px;
  padding: 26px 28px;
  color: #ffffff !important;
  margin: 24px 0 32px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 6px 20px rgba(9, 60, 102, 0.15);
  border-left: 5px solid var(--accent-gold);
}

.vision-banner p {
  color: #ffffff !important;
}

.vision-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(212, 175, 55, 0.18);
  border: 1px solid rgba(212, 175, 55, 0.4);
  color: #f7d779;
  padding: 4px 12px;
  border-radius: 9999px;
  font-size: 0.76rem;
  font-weight: 700;
  margin-bottom: 14px;
}

.vision-icon {
  color: var(--accent-gold);
}

.vision-lead {
  font-size: 1.25rem !important;
  line-height: 2.0 !important;
  font-weight: 500;
  margin: 0 0 10px 0;
  color: #ffffff !important;
  text-align: left !important;
  text-align-last: left !important;
}

.vision-sub-en {
  font-size: 1.05rem !important;
  line-height: 1.75 !important;
  color: #e2e8f0 !important;
  font-style: italic;
  margin: 0;
  border-top: 1px dashed rgba(255, 255, 255, 0.25);
  padding-top: 10px;
  text-align: left !important;
  text-align-last: left !important;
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
  background: #f0f7ff;
  color: var(--primary-blue);
  font-weight: 800;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #d0e3f8;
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

.kpi-tag-planning {
  font-size: 0.72rem;
  font-weight: 700;
  color: #0369a1;
  background: #e0f2fe;
  padding: 3px 10px;
  border-radius: 9999px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

/* 1. Eight Main Ideas Grid */
.ideas-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
}

.idea-card {
  padding: 22px;
  background: #f8fafc;
  border-radius: 12px;
  border: 1px solid #edf2f7;
  transition: all var(--transition-fast);
  display: flex;
  flex-direction: column;
}

.idea-card:hover {
  background: #edf5fe;
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(8, 59, 102, 0.08);
  border-color: #d0e3f8;
}

.idea-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.idea-num {
  font-size: 1.3rem;
  font-weight: 800;
  color: var(--accent-gold);
  line-height: 1;
}

.idea-icon-wrap {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: #e0edfa;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary-blue);
}

.idea-title {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
  line-height: 1.4;
}

.idea-title-sub {
  font-size: 0.82rem;
  color: #64748b;
  margin: 0 0 10px 0;
  font-weight: 600;
}

.idea-points {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.idea-points li {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.6;
  display: flex;
  gap: 6px;
  align-items: flex-start;
}

.bullet-dot {
  color: var(--accent-gold);
  font-weight: bold;
}

/* 2. Five Strategic Priorities Grid */
.priorities-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
}

.priority-card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 16px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.02);
  transition: all var(--transition-fast);
}

.priority-card:hover {
  border-color: #cbd5e1;
  box-shadow: 0 4px 12px rgba(8, 59, 102, 0.06);
}

.priority-num {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--primary-blue);
  color: #ffffff;
  font-weight: 700;
  font-size: 0.88rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.priority-body {
  flex: 1;
}

.priority-title {
  font-family: var(--font-khmer-title);
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
}

.priority-desc {
  font-size: 0.85rem;
  color: #64748b;
  line-height: 1.5;
  margin: 0;
}

/* 3. Potential Countries Grid */
.countries-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.country-card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 16px 18px;
  background: #f8fafc;
  border-radius: 10px;
  border: 1px solid #eef2f6;
  transition: all var(--transition-fast);
}

.country-card:hover {
  background: #edf5fe;
  border-color: #cfe2f8;
}

.country-flag-wrap {
  font-size: 1.8rem;
  line-height: 1;
}

.country-content {
  flex: 1;
}

.country-name {
  font-family: var(--font-khmer-title);
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
}

.country-focus {
  font-size: 0.86rem;
  color: #475569;
  line-height: 1.55;
  margin: 0;
}

/* 4. KPI Table */
.kpi-note-banner {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #fffbeb;
  border-left: 4px solid #f59e0b;
  padding: 10px 14px;
  border-radius: 6px;
  color: #92400e;
  font-size: 0.85rem;
  line-height: 1.5;
  margin-bottom: 14px;
}

.note-icon {
  flex-shrink: 0;
  color: #d97706;
}

.kpi-table-container {
  overflow-x: auto;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  background: #ffffff;
}

.kpi-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.88rem;
  text-align: left;
}

.kpi-table th {
  background: #093c66;
  color: #ffffff;
  padding: 12px 14px;
  font-weight: 600;
  font-size: 0.84rem;
  letter-spacing: 0.3px;
}

.kpi-table td {
  padding: 12px 14px;
  border-bottom: 1px solid #f1f5f9;
  color: #334155;
  line-height: 1.55;
}

.kpi-table tr:last-child td {
  border-bottom: none;
}

.kpi-table tr:hover td {
  background: #f8fafc;
}

.th-no, .td-no {
  width: 50px;
  text-align: center;
  font-weight: 700;
  color: #64748b;
}

.th-area, .td-area {
  width: 26%;
  color: var(--primary-blue);
}

.th-metric, .td-metric {
  width: 44%;
}

.th-target, .td-target {
  width: 25%;
}

.target-badge {
  display: inline-block;
  background: #ecfdf5;
  color: #065f46;
  border: 1px solid #a7f3d0;
  padding: 3px 9px;
  border-radius: 6px;
  font-weight: 700;
  font-size: 0.82rem;
}

/* 5. Motto Grid */
.motto-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.motto-card {
  background: linear-gradient(135deg, #f8fafc 0%, #edf5fe 100%);
  border: 1px solid #dbeafe;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  gap: 14px;
  align-items: flex-start;
}

.motto-quote-icon {
  color: var(--accent-gold);
  flex-shrink: 0;
  opacity: 0.8;
}

.motto-texts {
  flex: 1;
}

.motto-primary {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
  line-height: 1.5;
}

.motto-secondary {
  font-size: 0.86rem;
  color: #64748b;
  margin: 0;
  font-style: italic;
  line-height: 1.45;
}

/* 6. Expected Outcomes */
.outcomes-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.outcome-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 18px;
  background: #f8fafc;
  border-radius: 10px;
  border: 1px solid #edf2f7;
  transition: all var(--transition-fast);
}

.outcome-item:hover {
  background: #edf5fe;
  border-color: #cfe2f8;
}

.outcome-icon-wrap {
  margin-top: 2px;
  color: #10b981;
  flex-shrink: 0;
}

.outcome-text {
  flex: 1;
}

.outcome-title {
  font-family: var(--font-khmer-title);
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 3px 0;
}

.outcome-desc {
  font-size: 0.88rem;
  color: #475569;
  line-height: 1.55;
  margin: 0;
}

/* 7. Strategic Recommendation Box */
.recommendation-box {
  background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%);
  border: 1px solid #fcd34d;
  border-radius: 14px;
  padding: 24px 26px;
  margin-top: 36px;
  box-shadow: 0 4px 15px rgba(245, 158, 11, 0.08);
}

.rec-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f59e0b;
  color: #ffffff;
  padding: 3px 10px;
  border-radius: 9999px;
  font-size: 0.74rem;
  font-weight: 700;
  margin-bottom: 8px;
}

.rec-dept-title {
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  font-weight: 800;
  color: #78350f;
  margin: 0 0 10px 0;
  line-height: 1.45;
}

.rec-desc {
  font-size: 0.95rem;
  line-height: 1.8;
  color: #92400e;
  margin: 0 0 8px 0;
}

.rec-desc-en {
  font-size: 0.88rem;
  line-height: 1.6;
  color: #a16207;
  font-style: italic;
  margin: 0;
}

@media (max-width: 768px) {
  .core-main-card {
    padding: 20px 16px;
  }

  .ideas-grid,
  .countries-grid,
  .motto-grid {
    grid-template-columns: 1fr;
  }
}
</style>

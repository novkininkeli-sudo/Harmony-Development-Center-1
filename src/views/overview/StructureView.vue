<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box structure-main-card">
        <!-- 1. Page Header -->
        <header class="structure-page-header">
          <nav class="breadcrumb-trail" aria-label="Breadcrumb">
            <router-link to="/">{{ t.nav.home }}</router-link>
            <span class="crumb-sep">/</span>
            <router-link to="/overview">{{ t.overview.title }}</router-link>
            <span class="crumb-sep">/</span>
            <span class="active-crumb">{{ lang === 'km' ? '៦. ' : '6. ' }}{{ t.overview.structure.title }}</span>
          </nav>

          <div class="header-badge-row">
            <div class="header-badge">
              <Network size="14" />
              <span>{{ lang === 'km' ? 'ឋានានុក្រម និងរចនាសម្ព័ន្ធគ្រប់គ្រង' : 'GOVERNANCE & HIERARCHY' }}</span>
            </div>
          </div>
          <h1 class="structure-main-heading">{{ lang === 'km' ? '៦. ' : '6. ' }}{{ t.overview.structure.title }}</h1>
          <p class="structure-sub-heading">{{ lang === 'km' ? 'រចនាសម្ព័ន្ធដឹកនាំ គណៈគ្រប់គ្រង និងឋានានុក្រមស្ថាប័ន HDC' : 'Institutional Leadership & Governance Hierarchy' }}</p>
          <div class="structure-header-line"></div>
        </header>

        <!-- 2. Organizational Chart Tree Diagram -->
        <div class="org-tree-container">
          
          <!-- LEVEL 1: Board of Directors (Tier 1) -->
          <div class="tree-level-wrapper level-governance">
            <div class="governance-card board-card">
              <div class="card-top-accent gold-accent"></div>
              <div class="card-inner">
                <div class="card-top-meta">
                  <div class="level-badge gold-badge">
                    <Crown size="14" />
                    <span>{{ lang === 'km' ? 'កម្រិត ១ • ថ្នាក់ដឹកនាំជាន់ខ្ពស់' : 'TIER 1 • SUPREME GOVERNANCE' }}</span>
                  </div>
                  <span class="hierarchy-pill">{{ lang === 'km' ? 'ក្រុមប្រឹក្សាភិបាល' : 'GOVERNING BOARD' }}</span>
                </div>

                <div class="card-content-grid">
                  <div class="icon-avatar gold-avatar">
                    <Crown size="28" />
                  </div>
                  <div class="card-details">
                    <h3 class="role-title">{{ t.overview.structure.levels[0].role }}</h3>
                    <p class="role-desc">{{ t.overview.structure.levels[0].desc }}</p>

                    <div class="mandate-chips">
                      <span class="chip gold-chip">
                        <CheckCircle2 size="12" />
                        {{ lang === 'km' ? 'គោលនយោបាយស្ថាប័ន' : 'Institutional Policy' }}
                      </span>
                      <span class="chip gold-chip">
                        <CheckCircle2 size="12" />
                        {{ lang === 'km' ? 'ចក្ខុវិស័យយុទ្ធសាស្ត្រ' : 'Strategic Vision' }}
                      </span>
                      <span class="chip gold-chip">
                        <CheckCircle2 size="12" />
                        {{ lang === 'km' ? 'ការគ្រប់គ្រងហានិភ័យ & ហិរញ្ញវត្ថុ' : 'Risk & Wealth Oversight' }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- CONNECTOR 1: Vertical Stem (Tier 1 -> Tier 2) -->
          <div class="tree-connector-stem">
            <div class="connector-line"></div>
            <div class="connector-node">
              <div class="node-dot"></div>
            </div>
          </div>

          <!-- LEVEL 2: Executive Committee (Tier 2) -->
          <div class="tree-level-wrapper level-executive">
            <div class="governance-card exec-card">
              <div class="card-top-accent blue-accent"></div>
              <div class="card-inner">
                <div class="card-top-meta">
                  <div class="level-badge blue-badge">
                    <Users size="14" />
                    <span>{{ lang === 'km' ? 'កម្រិត ២ • គណៈគ្រប់គ្រងប្រតិបត្តិការ' : 'TIER 2 • EXECUTIVE MANAGEMENT' }}</span>
                  </div>
                  <span class="hierarchy-pill blue-pill">{{ lang === 'km' ? 'គណៈនាយកប្រតិបត្តិ' : 'EXECUTIVE COMMITTEE' }}</span>
                </div>

                <div class="card-content-grid">
                  <div class="icon-avatar blue-avatar">
                    <Users size="28" />
                  </div>
                  <div class="card-details">
                    <h3 class="role-title">{{ t.overview.structure.levels[1].role }}</h3>
                    <p class="role-desc">{{ t.overview.structure.levels[1].desc }}</p>

                    <div class="mandate-chips">
                      <span class="chip blue-chip">
                        <CheckCircle2 size="12" />
                        {{ lang === 'km' ? 'ការដឹកនាំប្រតិបត្តិការប្រចាំថ្ងៃ' : 'Daily Operational Steering' }}
                      </span>
                      <span class="chip blue-chip">
                        <CheckCircle2 size="12" />
                        {{ lang === 'km' ? 'សម្របសម្រួលផ្នែកជំនាញទាំង ៣' : 'Cross-Functional Coordination' }}
                      </span>
                      <span class="chip blue-chip">
                        <CheckCircle2 size="12" />
                        {{ lang === 'km' ? 'ការធានាគុណភាព & ស្តង់ដារ' : 'Quality & Service Standards' }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- CONNECTOR 2: Tree Fork Branching (Tier 2 -> Tier 3) -->
          <div class="tree-branch-container">
            <div class="branch-top-stem"></div>
            <div class="branch-horizontal-bar">
              <div class="branch-leg leg-left"></div>
              <div class="branch-leg leg-center"></div>
              <div class="branch-leg leg-right"></div>
            </div>
          </div>

          <!-- LEVEL 3: 3 Core Operational Divisions (Tier 3 - 3 Column Grid) -->
          <div class="divisions-wrapper">
            <div class="divisions-intro-header">
              <div class="div-pill-title">
                <GitFork size="16" />
                <span>{{ lang === 'km' ? 'ផ្នែកជំនាញ និងប្រតិបត្តិការស្នូលទាំង ៣ (3 Core Operational Divisions)' : '3 CORE OPERATIONAL DIVISIONS' }}</span>
              </div>
            </div>

            <div class="divisions-cards-grid">
              
              <!-- Division 01: Counselling & Matchmaking -->
              <div class="division-box">
                <div class="div-card-top">
                  <div class="div-index-group">
                    <span class="div-large-num text-red">01</span>
                    <div class="div-title-block">
                      <span class="div-badge-label bg-red-soft text-red-dark">
                        {{ lang === 'km' ? 'ចិត្តវិទ្យា & ផ្គូផ្គង' : 'Counselling & Match' }}
                      </span>
                      <span class="div-tier-sub">DIV-01</span>
                    </div>
                  </div>
                  <div class="div-icon-box bg-red-soft text-red">
                    <HeartHandshake size="22" />
                  </div>
                </div>

                <div class="div-heading-group">
                  <h4 class="div-name">{{ lang === 'km' ? 'ផ្នែកប្រឹក្សាយោបល់ និងផ្គូផ្គង' : 'Counselling & Matchmaking' }}</h4>
                  <span class="div-en-sub">Counselling & Life Partner Matching</span>
                  <p class="div-desc-text">{{ t.overview.structure.levels[2].desc }}</p>
                </div>

                <div class="div-features-box">
                  <div class="div-feat-row">
                    <CheckCircle2 size="14" class="feat-icon text-red" />
                    <span>{{ lang === 'km' ? 'សេវាប្រឹក្សាផ្លូវចិត្ត និងគ្រួសារ' : 'Mental & Family Counselling' }}</span>
                  </div>
                  <div class="div-feat-row">
                    <CheckCircle2 size="14" class="feat-icon text-red" />
                    <span>{{ lang === 'km' ? 'កម្មវិធីផ្គូផ្គងគូជីវិត «គូព្រេងព្រឹទ្ធ»' : 'Priceless Matchmaking' }}</span>
                  </div>
                  <div class="div-feat-row">
                    <CheckCircle2 size="14" class="feat-icon text-red" />
                    <span>{{ lang === 'km' ? 'វគ្គត្រៀមខ្លួនមុនអាពាហ៍ពិពាហ៍' : 'Pre-Marital Preparation' }}</span>
                  </div>
                </div>
              </div>

              <!-- Division 02: Training & Workshops -->
              <div class="division-box">
                <div class="div-card-top">
                  <div class="div-index-group">
                    <span class="div-large-num text-gold">02</span>
                    <div class="div-title-block">
                      <span class="div-badge-label bg-gold-soft text-gold-dark">
                        {{ lang === 'km' ? 'បណ្តុះបណ្តាល & សិក្ខាសាលា' : 'Training & Workshops' }}
                      </span>
                      <span class="div-tier-sub">DIV-02</span>
                    </div>
                  </div>
                  <div class="div-icon-box bg-gold-soft text-gold">
                    <GraduationCap size="22" />
                  </div>
                </div>

                <div class="div-heading-group">
                  <h4 class="div-name">{{ lang === 'km' ? 'ផ្នែកបណ្តុះបណ្តាល និងសិក្ខាសាលា' : 'Training & Capacity Building' }}</h4>
                  <span class="div-en-sub">Capacity Building & Executive Coaching</span>
                  <p class="div-desc-text">{{ t.overview.structure.levels[3].desc }}</p>
                </div>

                <div class="div-features-box">
                  <div class="div-feat-row">
                    <CheckCircle2 size="14" class="feat-icon text-gold" />
                    <span>{{ lang === 'km' ? 'សាលាបង្រៀនភាពជាឪពុកម្តាយ' : 'Parenting Masterclasses' }}</span>
                  </div>
                  <div class="div-feat-row">
                    <CheckCircle2 size="14" class="feat-icon text-gold" />
                    <span>{{ lang === 'km' ? 'ការតម្រង់ទិសអាជីព & ផែនទីជីវិត' : 'Career Roadmapping' }}</span>
                  </div>
                  <div class="div-feat-row">
                    <CheckCircle2 size="14" class="feat-icon text-gold" />
                    <span>{{ lang === 'km' ? 'ភាពជាអ្នកដឹកនាំ & ជំនាញទន់' : 'Leadership & Soft Skills' }}</span>
                  </div>
                </div>
              </div>

              <!-- Division 03: Facilities & Studios -->
              <div class="division-box">
                <div class="div-card-top">
                  <div class="div-index-group">
                    <span class="div-large-num text-blue">03</span>
                    <div class="div-title-block">
                      <span class="div-badge-label bg-blue-soft text-blue-dark">
                        {{ lang === 'km' ? 'ហេដ្ឋារចនាសម្ព័ន្ធ & បរិក្ខារ' : 'Facilities & Studios' }}
                      </span>
                      <span class="div-tier-sub">DIV-03</span>
                    </div>
                  </div>
                  <div class="div-icon-box bg-blue-soft text-blue">
                    <Building2 size="22" />
                  </div>
                </div>

                <div class="div-heading-group">
                  <h4 class="div-name">{{ lang === 'km' ? 'ផ្នែកគ្រប់គ្រងបរិក្ខារ និងស្ទូឌីយោ' : 'Facilities & Studio Management' }}</h4>
                  <span class="div-en-sub">Infrastructure, Studio & Hospitality</span>
                  <p class="div-desc-text">{{ t.overview.structure.levels[4].desc }}</p>
                </div>

                <div class="div-features-box">
                  <div class="div-feat-row">
                    <CheckCircle2 size="14" class="feat-icon text-blue" />
                    <span>{{ lang === 'km' ? 'កោះស្លាកែត ស្ទូឌីយោផលិតមាតិកា 4K' : 'Koh Slaket 4K Studios' }}</span>
                  </div>
                  <div class="div-feat-row">
                    <CheckCircle2 size="14" class="feat-icon text-blue" />
                    <span>{{ lang === 'km' ? 'អាងហែលទឹក & ក្លឹបហាត់ប្រាណ' : 'Swimming Pool & Fitness' }}</span>
                  </div>
                  <div class="div-feat-row">
                    <CheckCircle2 size="14" class="feat-icon text-blue" />
                    <span>{{ lang === 'km' ? 'ភោជនីយដ្ឋាន & កន្លែងស្នាក់នៅ' : 'Accommodation & Dining' }}</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          <!-- 4. Institutional Governance Assurance Bar -->
          <div class="governance-assurance-card">
            <div class="assurance-item">
              <div class="assurance-icon-box">
                <ShieldCheck size="22" />
              </div>
              <div class="assurance-text">
                <h5>{{ lang === 'km' ? 'តម្លាភាព និងគណនេយ្យភាពស្ថាប័ន' : 'Institutional Integrity & Governance' }}</h5>
                <p>{{ lang === 'km' ? 'រាល់ការសម្រេចចិត្តត្រូវបានផ្ទៀងផ្ទាត់យ៉ាងម៉ឺងម៉ាត់ស្របតាមក្រមសីលធម៌វិជ្ជាជីវៈកម្រិតខ្ពស់បំផុត។' : 'All decisions strictly align with professional ethics, transparent governance, and client privacy.' }}</p>
              </div>
            </div>

            <div class="assurance-divider"></div>

            <div class="assurance-item">
              <div class="assurance-icon-box">
                <Network size="22" />
              </div>
              <div class="assurance-text">
                <h5>{{ lang === 'km' ? 'ប្រសិទ្ធភាព និងចីរភាពប្រតិបត្តិការ' : 'Operational Agility & Excellence' }}</h5>
                <p>{{ lang === 'km' ? 'ការតភ្ជាប់យ៉ាងស្អិតរមួតរវាងគ្រប់ផ្នែកជំនាញ ដើម្បីផ្តល់ជូនសេវាកម្មដ៏ល្អឥតខ្ចោះជូនអតិថិជន។' : 'Seamless cross-functional synergy ensuring client success and long-term sustainable impact.' }}</p>
              </div>
            </div>
          </div>

        </div>
      </article>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { 
  Network, 
  Crown, 
  Users, 
  HeartHandshake, 
  GraduationCap, 
  Building2, 
  GitFork, 
  ShieldCheck, 
  CheckCircle2 
} from 'lucide-vue-next';

const { t, lang } = useLanguage();
</script>

<style scoped>
.structure-main-card {
  padding: 30px 34px 44px;
  background: #ffffff;
  border-radius: var(--radius-md);
  box-shadow: 0 4px 20px rgba(0, 45, 92, 0.04);
}

/* Page Header */
.structure-page-header {
  margin-bottom: 26px;
}

.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: #64748b;
  margin-bottom: 14px;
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

.header-badge-row {
  margin-bottom: 8px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f0f7ff;
  color: var(--primary-blue);
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.5px;
}

.structure-main-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  line-height: 1.4;
  margin: 0 0 4px 0;
}

.structure-sub-heading {
  font-size: 0.92rem;
  color: #64748b;
  margin: 0 0 14px 0;
  font-weight: 500;
}

.structure-header-line {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}

/* Org Tree Layout */
.org-tree-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 10px;
}

/* Tier 1 & 2 Wrapper */
.tree-level-wrapper {
  width: 100%;
  max-width: 660px;
}

.governance-card {
  position: relative;
  background: #ffffff;
  border-radius: 14px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 3px 14px rgba(8, 59, 102, 0.05);
  overflow: hidden;
  transition: all 0.25s ease;
}

.governance-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(8, 59, 102, 0.09);
}

.card-top-accent {
  height: 4px;
  width: 100%;
}

.gold-accent {
  background: linear-gradient(90deg, #d4af37 0%, #fef08a 50%, #d4af37 100%);
}

.blue-accent {
  background: linear-gradient(90deg, var(--primary-blue) 0%, #38bdf8 100%);
}

.card-inner {
  padding: 20px 24px;
}

.card-top-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.level-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  border-radius: 4px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.03em;
}

.gold-badge {
  background: #fef3c7;
  color: #92400e;
}

.blue-badge {
  background: #e0edfa;
  color: var(--primary-blue);
}

.hierarchy-pill {
  font-size: 0.75rem;
  font-weight: 700;
  color: #94a3b8;
  letter-spacing: 0.04em;
}

.blue-pill {
  color: var(--primary-blue);
}

.card-content-grid {
  display: flex;
  align-items: flex-start;
  gap: 18px;
}

.icon-avatar {
  width: 52px;
  height: 52px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.gold-avatar {
  background: linear-gradient(135deg, #fef3c7, #fde68a);
  color: #b45309;
}

.blue-avatar {
  background: linear-gradient(135deg, #e0edfa, #bae6fd);
  color: var(--primary-blue);
}

.card-details {
  flex: 1;
}

.role-title {
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
  line-height: 1.35;
}

.role-desc {
  font-size: 0.92rem;
  color: #475569;
  line-height: 1.6;
  margin: 0 0 12px 0;
}

.mandate-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 6px;
}

.gold-chip {
  background: #fef9c3;
  color: #854d0e;
}

.blue-chip {
  background: #e0edfa;
  color: var(--primary-blue);
}

/* Stems and Branches */
.tree-connector-stem {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 26px;
}

.connector-line {
  width: 2px;
  height: 100%;
  background: #cbd5e1;
}

.connector-node {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ffffff;
  border: 2px solid var(--primary-blue);
  margin-top: -4px;
}

.tree-branch-container {
  width: 100%;
  max-width: 720px;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  margin-bottom: 8px;
}

.branch-top-stem {
  width: 2px;
  height: 22px;
  background: #cbd5e1;
}

.branch-horizontal-bar {
  width: 68%;
  height: 2px;
  background: #cbd5e1;
  position: relative;
}

.branch-leg {
  position: absolute;
  top: 0;
  width: 2px;
  height: 18px;
  background: #cbd5e1;
}

.leg-left {
  left: 0;
}

.leg-center {
  left: 50%;
  transform: translateX(-50%);
}

.leg-right {
  right: 0;
}

/* Divisions Section */
.divisions-wrapper {
  width: 100%;
  margin-top: 6px;
}

.divisions-intro-header {
  display: flex;
  justify-content: center;
  margin-bottom: 16px;
}

.div-pill-title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--primary-blue);
  background: #eff6ff;
  border: 1px solid #dbeafe;
  padding: 6px 16px;
  border-radius: 20px;
  letter-spacing: 0.02em;
}

.divisions-cards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

/* Clean, Balanced Division Box */
.division-box {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 22px 18px;
  display: flex;
  flex-direction: column;
  transition: all 0.25s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
}

.division-box:hover {
  transform: translateY(-3px);
  border-color: #cbd5e1;
  box-shadow: 0 8px 24px rgba(8, 59, 102, 0.08);
}

.div-card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 14px;
}

.div-index-group {
  display: flex;
  align-items: center;
  gap: 10px;
}

.div-large-num {
  font-size: 1.45rem;
  font-weight: 800;
  line-height: 1;
  font-family: var(--font-eng-title);
}

.div-title-block {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.div-badge-label {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 4px;
  letter-spacing: 0.02em;
}

.div-tier-sub {
  font-size: 0.68rem;
  font-weight: 700;
  color: #94a3b8;
  letter-spacing: 0.05em;
}

.div-icon-box {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

/* Theme Colors */
.text-red {
  color: #b91c1c;
}
.text-red-dark {
  color: #991b1b;
}
.bg-red-soft {
  background: #fee2e2;
}

.text-gold {
  color: #b45309;
}
.text-gold-dark {
  color: #92400e;
}
.bg-gold-soft {
  background: #fef3c7;
}

.text-blue {
  color: var(--primary-blue);
}
.text-blue-dark {
  color: #032b4d;
}
.bg-blue-soft {
  background: #e0edfa;
}

/* Headings and Descriptions */
.div-heading-group {
  margin-bottom: 14px;
  flex: 1;
}

.div-name {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--primary-blue);
  line-height: 1.45;
  margin: 0 0 4px 0;
}

.div-en-sub {
  display: block;
  font-size: 0.78rem;
  font-weight: 600;
  color: #64748b;
  margin-bottom: 8px;
  letter-spacing: 0.02em;
}

.div-desc-text {
  font-size: 0.88rem;
  color: #475569;
  line-height: 1.6;
  margin: 0;
}

/* Feature List (Services) */
.div-features-box {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 14px;
  border-top: 1px solid #f1f5f9;
  background: #f8fafc;
  margin: 0 -18px -22px;
  padding: 14px 18px 18px;
  border-bottom-left-radius: 14px;
  border-bottom-right-radius: 14px;
}

.div-feat-row {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.82rem;
  color: #334155;
  line-height: 1.45;
  font-weight: 500;
}

.feat-icon {
  flex-shrink: 0;
  margin-top: 2px;
}

/* Bottom Governance Assurance Card */
.governance-assurance-card {
  margin-top: 24px;
  width: 100%;
  padding: 22px 28px;
  background: #f8fafc;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  border: 1px solid #e2e8f0;
}

.assurance-item {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  flex: 1;
}

.assurance-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: #e0edfa;
  color: var(--primary-blue);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.assurance-text h5 {
  font-family: var(--font-khmer-title);
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
}

.assurance-text p {
  font-size: 0.85rem;
  color: #64748b;
  margin: 0;
  line-height: 1.55;
}

.assurance-divider {
  width: 1px;
  height: 48px;
  background: #cbd5e1;
  flex-shrink: 0;
}

/* Responsive */
@media (max-width: 900px) {
  .divisions-cards-grid {
    grid-template-columns: 1fr;
  }

  .tree-branch-container {
    display: none;
  }

  .governance-assurance-card {
    flex-direction: column;
    align-items: flex-start;
    gap: 18px;
  }

  .assurance-divider {
    display: none;
  }
}
</style>

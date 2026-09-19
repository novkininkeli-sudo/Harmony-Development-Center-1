<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box structure-main-card">
        <!-- Page Header -->
        <header class="structure-page-header">
          <div class="structure-title-group">
            <h1 class="structure-main-heading">{{ lang === 'km' ? '៦. ' : '6. ' }}{{ t.overview.structure.title }}</h1>
            <p class="structure-sub-heading">{{ lang === 'km' ? 'រចនាសម្ព័ន្ធដឹកនាំ គណៈគ្រប់គ្រង និងឋានានុក្រមស្ថាប័ន HDC' : 'Institutional Leadership & Governance Hierarchy' }}</p>
          </div>
          <div class="structure-header-line"></div>
        </header>

        <!-- Governance Hierarchy Stack -->
        <div class="governance-stack">
          
          <!-- Level 1: Board of Directors -->
          <div class="gov-card level-1">
            <div class="gov-card-icon icon-crown">
              <Crown size="24" />
            </div>
            <div class="gov-card-content">
              <div class="gov-meta-row">
                <span class="gov-pill pill-gold">{{ lang === 'km' ? 'ថ្នាក់ដឹកនាំជាន់ខ្ពស់ • ក្រុមប្រឹក្សាភិបាល' : 'LEVEL 1 • GOVERNANCE' }}</span>
              </div>
              <h3 class="gov-role">{{ t.overview.structure.levels[0].role }}</h3>
              <p class="gov-summary">{{ t.overview.structure.levels[0].desc }}</p>
            </div>
          </div>

          <!-- Flow Arrow / Connector -->
          <div class="gov-flow-divider">
            <div class="flow-line"></div>
          </div>

          <!-- Level 2: Executive Committee -->
          <div class="gov-card level-2">
            <div class="gov-card-icon icon-exec">
              <Users size="24" />
            </div>
            <div class="gov-card-content">
              <div class="gov-meta-row">
                <span class="gov-pill pill-blue">{{ lang === 'km' ? 'គណៈគ្រប់គ្រងប្រតិបត្តិការ' : 'LEVEL 2 • EXECUTIVE COMMITTEE' }}</span>
              </div>
              <h3 class="gov-role">{{ t.overview.structure.levels[1].role }}</h3>
              <p class="gov-summary">{{ t.overview.structure.levels[1].desc }}</p>
            </div>
          </div>

          <!-- Flow Arrow / Connector -->
          <div class="gov-flow-divider">
            <div class="flow-line"></div>
          </div>

          <!-- Level 3: Department Divisions (Full width stacked cards) -->
          <div class="gov-dept-wrapper">
            <div class="dept-lead-header">
              <GitFork size="16" />
              <span>{{ lang === 'km' ? 'ផ្នែកជំនាញ និងប្រតិបត្តិការស្នូលទាំង ៣' : 'CORE OPERATIONAL DIVISIONS' }}</span>
            </div>

            <div class="dept-vertical-stack">
              <!-- Division 1 -->
              <div class="gov-card dept-item">
                <div class="gov-card-icon icon-counsel">
                  <HeartHandshake size="22" />
                </div>
                <div class="gov-card-content">
                  <div class="gov-meta-row">
                    <span class="dept-num-tag">01</span>
                    <span class="dept-badge-tag counsel-tag">{{ lang === 'km' ? 'ចិត្តវិទ្យា & ផ្គូផ្គង' : 'Psychology & Matchmaking' }}</span>
                  </div>
                  <h4 class="dept-role">{{ t.overview.structure.levels[2].role }}</h4>
                  <p class="gov-summary">{{ t.overview.structure.levels[2].desc }}</p>
                </div>
              </div>

              <!-- Division 2 -->
              <div class="gov-card dept-item">
                <div class="gov-card-icon icon-train">
                  <GraduationCap size="22" />
                </div>
                <div class="gov-card-content">
                  <div class="gov-meta-row">
                    <span class="dept-num-tag">02</span>
                    <span class="dept-badge-tag train-tag">{{ lang === 'km' ? 'បណ្តុះបណ្តាល & សិក្ខាសាលា' : 'Training & Workshops' }}</span>
                  </div>
                  <h4 class="dept-role">{{ t.overview.structure.levels[3].role }}</h4>
                  <p class="gov-summary">{{ t.overview.structure.levels[3].desc }}</p>
                </div>
              </div>

              <!-- Division 3 -->
              <div class="gov-card dept-item">
                <div class="gov-card-icon icon-fac">
                  <Building2 size="22" />
                </div>
                <div class="gov-card-content">
                  <div class="gov-meta-row">
                    <span class="dept-num-tag">03</span>
                    <span class="dept-badge-tag fac-tag">{{ lang === 'km' ? 'ហេដ្ឋារចនាសម្ព័ន្ធ & ស្ទូឌីយោ' : 'Facilities & Studios' }}</span>
                  </div>
                  <h4 class="dept-role">{{ t.overview.structure.levels[4].role }}</h4>
                  <p class="gov-summary">{{ t.overview.structure.levels[4].desc }}</p>
                </div>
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
import { GitFork, Crown, Users, HeartHandshake, GraduationCap, Building2 } from 'lucide-vue-next';

const { t, lang } = useLanguage();
</script>

<style scoped>
.structure-main-card {
  padding: 30px 34px 40px;
  background: #ffffff;
  border-radius: var(--radius-md);
  box-shadow: 0 4px 20px rgba(0, 45, 92, 0.04);
}

.structure-page-header {
  margin-bottom: 24px;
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
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.2) 80%, transparent 100%);
  width: 100%;
}

/* Governance Stack */
.governance-stack {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.gov-card {
  display: flex;
  align-items: flex-start;
  gap: 18px;
  padding: 18px 22px;
  border-radius: 12px;
  background: #f8fafc;
  transition: all 0.2s ease;
  border: none;
}

.gov-card:hover {
  background: #edf5fe;
  transform: translateY(-1px);
  box-shadow: 0 4px 14px rgba(8, 59, 102, 0.06);
}

.gov-card.level-1 {
  background: #f0f7ff;
}

.gov-card.level-2 {
  background: #f8fafc;
}

.gov-card-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.icon-crown {
  background: #fef3c7;
  color: #b45309;
}

.icon-exec {
  background: #e0edfa;
  color: var(--primary-blue);
}

.icon-counsel {
  background: #fee2e2;
  color: #dc2626;
}

.icon-train {
  background: #fef3c7;
  color: #d97706;
}

.icon-fac {
  background: #e0e7ff;
  color: #4f46e5;
}

.gov-card-content {
  flex: 1;
}

.gov-meta-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}

.gov-pill {
  font-size: 0.76rem;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 4px;
  letter-spacing: 0.02em;
}

.pill-gold {
  background: #fef3c7;
  color: #92400e;
}

.pill-blue {
  background: #e0edfa;
  color: var(--primary-blue);
}

.dept-num-tag {
  font-size: 0.75rem;
  font-weight: 800;
  color: #64748b;
  background: #e2e8f0;
  padding: 2px 8px;
  border-radius: 4px;
}

.dept-badge-tag {
  font-size: 0.75rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 4px;
}

.counsel-tag {
  background: #fee2e2;
  color: #dc2626;
}

.train-tag {
  background: #fef3c7;
  color: #d97706;
}

.fac-tag {
  background: #e0e7ff;
  color: #4f46e5;
}

.gov-role {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
  line-height: 1.4;
}

.dept-role {
  font-size: 1rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
  line-height: 1.4;
}

.gov-summary {
  font-size: 0.92rem;
  color: #475569;
  line-height: 1.65;
  margin: 0;
}

/* Connector Divider */
.gov-flow-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 16px;
}

.flow-line {
  width: 2px;
  height: 100%;
  background: #cbd5e1;
}

/* Department Wrapper */
.gov-dept-wrapper {
  margin-top: 6px;
}

.dept-lead-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--primary-blue);
  padding: 6px 12px;
  margin-bottom: 12px;
}

.dept-vertical-stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dept-item {
  padding: 16px 20px;
}
</style>

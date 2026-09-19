<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box vmg-main-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/overview">{{ t.overview.title }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">៣. {{ t.overview.vmg.title }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="vmg-header-section">
          <div class="header-badge">
            <Compass size="14" />
            <span>{{ lang === 'km' ? 'ចក្ខុវិស័យ បេសកកម្ម និងគោលដៅ' : 'VISION, MISSION & GOALS' }}</span>
          </div>
          <h1 class="vmg-title">{{ lang === 'km' ? '៣. ចក្ខុវិស័យ បេសកកម្ម និងគោលដៅ' : '3. Vision, Mission, and Goals (VMG)' }}</h1>
          <p class="vmg-subtitle">{{ lang === 'km' ? 'ត្រីវិស័យដឹកនាំ និងទិសដៅយុទ្ធសាស្ត្រសម្រាប់ការរីកចម្រើនប្រកបដោយចីរភាព' : 'Strategic Compass Guiding Our Commitment to Human Development and Excellence' }}</p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. VMG 3 Big Cards -->
        <div class="vmg-cards-grid">
          <!-- Vision -->
          <div class="vmg-card-detail v-card">
            <div class="vmg-top-row">
              <div class="vmg-icon"><Eye size="24" /></div>
              <div class="vmg-label-group">
                <h3>{{ lang === 'km' ? 'ចក្ខុវិស័យ (Vision)' : 'Our Vision' }}</h3>
                <span class="vmg-badge-tag">{{ lang === 'km' ? 'ទិសដៅវែងឆ្ងាយ' : 'Long-term Aspiration' }}</span>
              </div>
            </div>
            <p class="vmg-body">{{ t.overview.vmg.vision }}</p>
          </div>

          <!-- Mission -->
          <div class="vmg-card-detail m-card">
            <div class="vmg-top-row">
              <div class="vmg-icon"><Rocket size="24" /></div>
              <div class="vmg-label-group">
                <h3>{{ lang === 'km' ? 'បេសកកម្ម (Mission)' : 'Our Mission' }}</h3>
                <span class="vmg-badge-tag">{{ lang === 'km' ? 'ការប្តេជ្ញាជាក់ស្តែង' : 'Action Commitment' }}</span>
              </div>
            </div>
            <p class="vmg-body">{{ t.overview.vmg.mission }}</p>
          </div>

          <!-- Goal -->
          <div class="vmg-card-detail g-card">
            <div class="vmg-top-row">
              <div class="vmg-icon"><Flag size="24" /></div>
              <div class="vmg-label-group">
                <h3>{{ lang === 'km' ? 'គោលដៅយុទ្ធសាស្ត្រ (Goal)' : 'Strategic Goal' }}</h3>
                <span class="vmg-badge-tag">{{ lang === 'km' ? 'លទ្ធផលរំពឹងទុក' : 'Measurable Impact' }}</span>
              </div>
            </div>
            <p class="vmg-body">{{ t.overview.vmg.goal }}</p>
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
import { Eye, Rocket, Flag, Compass } from 'lucide-vue-next';

const { t, lang } = useLanguage();
</script>

<style scoped>
.vmg-main-card {
  padding: 30px 34px 38px;
  background: #ffffff;
  border-radius: var(--radius-md);
  border: 1px solid #e2e8f0;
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

.vmg-header-section {
  margin-bottom: 26px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f0f7ff;
  color: var(--primary-blue);
  border: 1px solid #bae6fd;
  padding: 3px 10px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}

.vmg-title {
  font-family: var(--font-khmer-title);
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
  line-height: 1.35;
}

.vmg-subtitle {
  font-size: 0.9rem;
  color: #64748b;
  margin: 0 0 14px 0;
  line-height: 1.5;
}

.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}

.vmg-cards-grid {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.vmg-card-detail {
  padding: 22px 24px;
  border-radius: 10px;
  border: 1px solid #e2e8f0;
  background: #ffffff;
  transition: all 0.25s ease;
  position: relative;
  overflow: hidden;
}

.vmg-card-detail::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 4px;
}

.v-card::before { background: #0284c7; }
.m-card::before { background: #d97706; }
.g-card::before { background: #16a34a; }

.vmg-card-detail:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(8, 59, 102, 0.08);
}

.vmg-top-row {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 12px;
}

.vmg-label-group h3 {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
}

.vmg-badge-tag {
  font-size: 0.72rem;
  font-weight: 600;
  color: #64748b;
  background: #f1f5f9;
  padding: 2px 8px;
  border-radius: 4px;
}

.vmg-icon {
  width: 46px;
  height: 46px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.v-card .vmg-icon { background: #e0f2fe; color: #0284c7; }
.m-card .vmg-icon { background: #fef3c7; color: #d97706; }
.g-card .vmg-icon { background: #dcfce7; color: #16a34a; }

.vmg-body {
  font-size: 0.94rem;
  line-height: 1.85;
  color: #334155;
  margin: 0;
}
</style>


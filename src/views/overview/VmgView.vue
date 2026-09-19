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
          <span class="active-crumb">{{ lang === 'km' ? '៣. ' : '3. ' }}{{ t.overview.vmg.title }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="vmg-header-section">
          <h1 class="vmg-title">{{ lang === 'km' ? '៣. ចក្ខុវិស័យ បេសកកម្ម និងគោលដៅ' : '3. Vision, Mission & Goals (VMG)' }}</h1>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. The 3 VMG Main Strategic Pillars -->
        <div class="vmg-showcase-container">
          
          <!-- PILLAR 1: VISION (ចក្ខុវិស័យ) -->
          <section class="vmg-pillar-card vmg-theme-vision">
            <div class="vmg-pillar-header">
              <div class="vmg-header-left">
                <div class="vmg-icon-circle">
                  <Eye size="24" />
                </div>
                <h2 class="vmg-card-heading">{{ lang === 'km' ? 'ចក្ខុវិស័យ' : 'Our Vision' }}</h2>
              </div>
              <div class="vmg-pillar-num">01</div>
            </div>

            <!-- Vision Statement Quote Box -->
            <div class="vmg-statement-box">
              <p class="statement-main-text">“{{ t.overview.vmg.vision }}”</p>
            </div>
          </section>

          <!-- PILLAR 2: MISSION (បេសកកម្ម) -->
          <section class="vmg-pillar-card vmg-theme-mission">
            <div class="vmg-pillar-header">
              <div class="vmg-header-left">
                <div class="vmg-icon-circle">
                  <Rocket size="24" />
                </div>
                <h2 class="vmg-card-heading">{{ lang === 'km' ? 'បេសកកម្ម' : 'Our Mission' }}</h2>
              </div>
              <div class="vmg-pillar-num">02</div>
            </div>

            <!-- Mission Statement Quote Box -->
            <div class="vmg-statement-box">
              <p class="statement-main-text">“{{ t.overview.vmg.mission }}”</p>
            </div>
          </section>

          <!-- PILLAR 3: STRATEGIC GOALS (គោលដៅ) -->
          <section class="vmg-pillar-card vmg-theme-goal">
            <div class="vmg-pillar-header">
              <div class="vmg-header-left">
                <div class="vmg-icon-circle">
                  <Flag size="24" />
                </div>
                <h2 class="vmg-card-heading">{{ lang === 'km' ? 'គោលដៅ' : 'Our Goal' }}</h2>
              </div>
              <div class="vmg-pillar-num">03</div>
            </div>

            <!-- Goal Statement Quote Box -->
            <div class="vmg-statement-box">
              <p class="statement-main-text">“{{ t.overview.vmg.goal }}”</p>
            </div>
          </section>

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
import { Eye, Rocket, Flag } from 'lucide-vue-next';

const { t, lang } = useLanguage();
</script>

<style scoped>
.vmg-main-card {
  padding: 30px 34px 40px;
  background: #ffffff;
  border-radius: var(--radius-md);
  border: none;
  box-shadow: 0 4px 20px rgba(0, 45, 92, 0.06);
}

.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.82rem;
  color: #64748b;
  margin-bottom: 20px;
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

/* Header Section */
.vmg-header-section {
  margin-bottom: 24px;
}

.vmg-title {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 800;
  color: var(--primary-blue);
  margin: 0 0 14px 0;
  line-height: 1.35;
}

.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}


/* Showcase Container */
.vmg-showcase-container {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 28px;
}

/* Base Pillar Card */
.vmg-pillar-card {
  border-radius: 12px;
  padding: 24px 26px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  box-shadow: 0 3px 14px rgba(15, 23, 42, 0.05);
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
  position: relative;
  overflow: hidden;
}

.vmg-pillar-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 28px rgba(0, 45, 92, 0.09);
}

/* Theme Top Border Accents */
.vmg-pillar-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
}

.vmg-theme-vision::before {
  background: linear-gradient(90deg, #0284c7 0%, #38bdf8 100%);
}

.vmg-theme-mission::before {
  background: linear-gradient(90deg, #d97706 0%, #fbbf24 100%);
}

.vmg-theme-goal::before {
  background: linear-gradient(90deg, #16a34a 0%, #4ade80 100%);
}

/* Header */
.vmg-pillar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.vmg-header-left {
  display: flex;
  align-items: center;
  gap: 14px;
}

.vmg-icon-circle {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.vmg-theme-vision .vmg-icon-circle {
  background: #e0f2fe;
  color: #0284c7;
}

.vmg-theme-mission .vmg-icon-circle {
  background: #fef3c7;
  color: #d97706;
}

.vmg-theme-goal .vmg-icon-circle {
  background: #dcfce7;
  color: #16a34a;
}


.vmg-card-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
}

.vmg-pillar-num {
  font-family: var(--font-khmer-title);
  font-size: 1.5rem;
  font-weight: 800;
  color: #cbd5e1;
  letter-spacing: 1px;
}

/* Statement Box */
.vmg-statement-box {
  background: #f8fafc;
  padding: 18px 22px;
  border-radius: 8px;
  border-left: 3px solid;
  margin-bottom: 0;
}

.vmg-theme-vision .vmg-statement-box {
  background: #f0f9ff;
  border-left-color: #0284c7;
}

.vmg-theme-mission .vmg-statement-box {
  background: #fffbeb;
  border-left-color: #d97706;
}

.vmg-theme-goal .vmg-statement-box {
  background: #f0fdf4;
  border-left-color: #16a34a;
}

.statement-main-text {
  font-size: 1.05rem;
  font-weight: 600;
  color: #1e293b;
  line-height: 1.85;
  margin: 0;
}
</style>

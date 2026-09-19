<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box purpose-main-card">
        
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/overview">{{ t.overview.title }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? '២. ' : '2. ' }}{{ t.overview.purpose.title }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="purpose-header">
          <div class="header-badge">
            <Target size="14" />
            <span>{{ lang === 'km' ? 'គោលបំណងយុទ្ធសាស្ត្រ HDC' : 'HDC STRATEGIC PURPOSE' }}</span>
          </div>
          <h1 class="purpose-title">{{ t.overview.purpose.title }}</h1>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Official Mission & Brand Intro Box (Clean & Full Width) -->
        <div class="purpose-intro-card">
          <div class="intro-header-row">
            <div class="intro-icon-wrap">
              <Award size="20" class="intro-icon" />
            </div>
            <h2 class="intro-heading">{{ lang === 'km' ? 'បេសកកម្ម និងប្រភពដើម' : 'Our Foundation & Mission' }}</h2>
          </div>
          <p class="intro-text">{{ t.overview.purpose.intro }}</p>
        </div>

        <!-- 4. Three Core Pillars Section Header -->
        <div class="pillars-section-header">
          <div class="header-title-wrap">
            <span class="title-bar"></span>
            <h2 class="section-title-text">{{ lang === 'km' ? 'សសរស្តម្ភគន្លឹះទាំង ៣ របស់មជ្ឈមណ្ឌល' : 'Our Center Focuses on Three Key Pillars' }}</h2>
          </div>
        </div>

        <!-- 5. Three Key Pillars Cards (Clean Institutional Style) -->
        <div class="purpose-pillars-grid">
          <div 
            v-for="(pillar, idx) in t.overview.purpose.pillars" 
            :key="pillar.id || idx" 
            class="inst-purpose-card"
          >
            <!-- Card Header -->
            <div class="inst-card-header">
              <div class="inst-header-left">
                <div class="inst-icon-badge">
                  <component :is="getPillarIcon(idx)" size="18" />
                </div>
                <div class="inst-title-wrap">
                  <span class="inst-obj-label">{{ lang === 'km' ? `សសរស្តម្ភទី ០${idx + 1}` : `PILLAR 0${idx + 1}` }}</span>
                  <h3 class="inst-card-title">{{ pillar.title }}</h3>
                </div>
              </div>
              <div class="inst-num-badge">0{{ idx + 1 }}</div>
            </div>

            <!-- Card Body: Bullet Points -->
            <div class="inst-card-body">
              <ul class="pillar-points-list">
                <li v-for="(pt, pidx) in pillar.points" :key="pidx" class="pillar-point-item">
                  <CheckCircle2 size="16" class="point-check-icon" />
                  <span class="point-text">{{ pt }}</span>
                </li>
              </ul>
            </div>

            <!-- Card Footer -->
            <div class="inst-card-footer">
              <div class="inst-tag-pill">
                <ShieldCheck size="13" class="inst-tag-icon" />
                <span>{{ pillar.tag }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 6. Official Slogan Highlight Banner -->
        <div class="purpose-slogan-banner">
          <div class="slogan-icon-wrap">
            <Quote size="24" />
          </div>
          <div class="slogan-text-block">
            <span class="slogan-label">{{ lang === 'km' ? 'បាវចនា (Slogan)' : 'Our Slogan' }}</span>
            <p class="slogan-quote">“{{ t.overview.purpose.slogan }}”</p>
          </div>
        </div>

        <!-- 7. Action CTA Box -->
        <div class="purpose-cta-bar">
          <div class="cta-text-group">
            <h4>{{ lang === 'km' ? 'ស្វែងយល់ពីកម្មវិធី និងកញ្ចប់សេវាកម្មរបស់យើង' : 'Discover Our Programs & Service Packages' }}</h4>
            <p>{{ lang === 'km' ? 'ចូលរួមវគ្គបណ្តុះបណ្តាល អាពាហ៍ពិពាហ៍ និងការអភិវឌ្ឍសមត្ថភាព' : 'Join our transformative training courses, matchmaking, and family coaching.' }}</p>
          </div>
          <router-link to="/packages" class="cta-button">
            <span>{{ lang === 'km' ? 'មើលកញ្ចប់សេវាកម្ម' : 'Explore Packages' }}</span>
            <ArrowRight size="15" />
          </router-link>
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
  Target, 
  ShieldCheck, 
  HeartHandshake, 
  Briefcase, 
  Home, 
  CheckCircle2, 
  ArrowRight,
  Award,
  Quote
} from 'lucide-vue-next';

const { t, lang } = useLanguage();

const getPillarIcon = (idx) => {
  if (idx === 0) return HeartHandshake;
  if (idx === 1) return Briefcase;
  return Home;
};
</script>

<style scoped>
/* Main Container Card */
.purpose-main-card {
  padding: 30px 34px 38px;
  background: #ffffff;
  border-radius: var(--radius-md);
  border: none;
  box-shadow: 0 2px 12px rgba(0, 45, 92, 0.05);
}

/* 1. Breadcrumb Trail */
.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: #64748b;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.breadcrumb-trail a {
  color: var(--primary-blue);
  font-weight: 600;
  text-decoration: none;
  transition: color 0.15s ease;
}

.breadcrumb-trail a:hover {
  color: var(--accent-red);
}

.crumb-sep {
  color: #cbd5e1;
}

.active-crumb {
  color: var(--accent-red);
  font-weight: 600;
}

/* 2. Header Section */
.purpose-header {
  margin-bottom: 22px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f0f7ff;
  color: var(--primary-blue);
  border: 1px solid #dbeafe;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 0.76rem;
  font-weight: 700;
  margin-bottom: 10px;
}

.purpose-title {
  font-family: var(--font-khmer-title);
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 12px 0;
  line-height: 1.4;
}

.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}

/* 3. Official Mission & Brand Intro Box (Full Width & Clean) */
.purpose-intro-card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-left: 4px solid var(--primary-blue);
  border-radius: 8px;
  padding: 18px 20px;
  margin-bottom: 26px;
}

.intro-header-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.intro-icon-wrap {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  background: #e0edfa;
  color: var(--primary-blue);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.intro-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
  line-height: 1.35;
}

.intro-text {
  font-size: 0.95rem;
  line-height: 1.85;
  color: #334155;
  margin: 0;
  font-family: var(--font-body);
  text-align: left;
}

/* 4. Pillars Section Header */
.pillars-section-header {
  margin-bottom: 16px;
}

.header-title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}

.title-bar {
  width: 4px;
  height: 18px;
  background: var(--accent-gold);
  border-radius: 2px;
}

.section-title-text {
  font-family: var(--font-khmer-title);
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--primary-dark);
  margin: 0;
  line-height: 1.35;
}

/* 5. Three Key Pillars Cards */
.purpose-pillars-grid {
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin-bottom: 26px;
}

.inst-purpose-card {
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 45, 92, 0.04);
  transition: all 0.2s ease;
}

.inst-purpose-card:hover {
  border-color: var(--accent-gold);
  box-shadow: 0 4px 16px rgba(0, 45, 92, 0.08);
}

/* Card Header */
.inst-card-header {
  background: #063158;
  padding: 10px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #ffffff;
}

.inst-header-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.inst-icon-badge {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  background: rgba(229, 169, 27, 0.2);
  color: #ffea79;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.inst-title-wrap {
  display: flex;
  flex-direction: column;
}

.inst-obj-label {
  font-size: 0.68rem;
  font-weight: 700;
  color: #ffea79;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.inst-card-title {
  font-family: var(--font-khmer-title);
  font-size: 0.98rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
  line-height: 1.35;
}

.inst-num-badge {
  font-size: 0.85rem;
  font-weight: 800;
  color: #cbd5e1;
  background: rgba(255, 255, 255, 0.1);
  padding: 2px 8px;
  border-radius: 4px;
}

/* Card Body */
.inst-card-body {
  padding: 14px 18px;
  flex: 1;
}

.pillar-points-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 0;
  padding: 0;
}

.pillar-point-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.point-check-icon {
  color: #16a34a;
  flex-shrink: 0;
  margin-top: 3px;
}

.point-text {
  font-size: 0.92rem;
  color: #334155;
  line-height: 1.75;
  font-family: var(--font-body);
}

/* Card Footer */
.inst-card-footer {
  padding: 8px 18px;
  background: #f8fafc;
  border-top: 1px solid #f1f5f9;
}

.inst-tag-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  padding: 2px 10px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 600;
  color: #475569;
}

.inst-tag-icon {
  color: var(--primary-blue);
}

/* 6. Slogan Banner */
.purpose-slogan-banner {
  display: flex;
  align-items: center;
  gap: 14px;
  background: #fffdf5;
  border: 1px solid #fef3c7;
  border-left: 4px solid var(--accent-gold);
  border-radius: 8px;
  padding: 16px 18px;
  margin-bottom: 24px;
}

.slogan-icon-wrap {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #063158;
  color: #ffea79;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.slogan-text-block {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.slogan-label {
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
  color: #b8860b;
}

.slogan-quote {
  font-family: var(--font-khmer-title);
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--primary-blue);
  line-height: 1.5;
  margin: 0;
  font-style: italic;
}

/* 7. Action CTA Bar */
.purpose-cta-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  background: #063158;
  padding: 16px 20px;
  border-radius: 8px;
  color: #ffffff;
  flex-wrap: wrap;
}

.cta-text-group h4 {
  color: #ffea79;
  font-size: 0.92rem;
  font-weight: 700;
  margin: 0 0 4px 0;
}

.cta-text-group p {
  color: #cbd5e1;
  font-size: 0.8rem;
  margin: 0;
}

.cta-button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--accent-red);
  color: #ffffff;
  font-size: 0.82rem;
  font-weight: 700;
  padding: 7px 16px;
  border-radius: 6px;
  text-decoration: none;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.cta-button:hover {
  background: var(--accent-red-hover);
}

@media (max-width: 800px) {
  .purpose-main-card {
    padding: 16px 14px 24px;
  }
  .purpose-title {
    font-size: 1.15rem;
    line-height: 1.35;
  }
  .intro-text {
    font-size: 0.92rem;
    line-height: 1.78;
  }
  .purpose-cta-bar {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>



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
          <span class="active-crumb">២. {{ t.overview.purpose.title }}</span>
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

        <!-- 3. Official Mission & Brand Intro Box -->
        <div class="purpose-intro-card">
          <div class="intro-crest-wrap">
            <Award size="28" class="intro-crest-icon" />
          </div>
          <div class="intro-content">
            <h3 class="intro-heading">{{ lang === 'km' ? 'បេសកកម្ម និងប្រភពដើម' : 'Our Foundation & Mission' }}</h3>
            <p class="intro-text">{{ t.overview.purpose.intro }}</p>
          </div>
        </div>

        <!-- 4. Three Core Pillars Header -->
        <div class="pillars-section-title">
          <div class="pillars-badge">
            <Sparkles size="16" />
            <span>{{ lang === 'km' ? 'សសរស្តម្ភគន្លឹះទាំង ៣ របស់មជ្ឈមណ្ឌល' : 'Our Center Focuses on Three Key Pillars' }}</span>
          </div>
        </div>

        <!-- 5. Three Key Pillars (Institutional Navy & Gold Cards) -->
        <div class="purpose-pillars-grid">
          <div 
            v-for="(pillar, idx) in t.overview.purpose.pillars" 
            :key="pillar.id || idx" 
            class="inst-purpose-card"
          >
            <!-- Card Header: Navy + Gold -->
            <div class="inst-card-header">
              <div class="inst-header-left">
                <div class="inst-icon-badge">
                  <component :is="getPillarIcon(idx)" size="20" />
                </div>
                <div class="inst-title-wrap">
                  <span class="inst-obj-label">{{ lang === 'km' ? `សសរស្តម្ភទី ០${idx + 1}` : `PILLAR 0${idx + 1}` }}</span>
                  <h3 class="inst-card-title">{{ pillar.title }}</h3>
                </div>
              </div>
              <span class="inst-watermark-num">0{{ idx + 1 }}</span>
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
            <Quote size="28" />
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
            <ArrowRight size="16" />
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
  Sparkles, 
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
  border: 1px solid #e2e8f0;
  box-shadow: 0 2px 12px rgba(0, 45, 92, 0.06);
}

/* 1. Breadcrumb Trail */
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
  border: 1px solid #bae6fd;
  padding: 3px 10px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}

.purpose-title {
  font-family: var(--font-khmer-title);
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 12px 0;
  line-height: 1.35;
}

.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}

/* 3. Official Mission & Brand Intro Box */
.purpose-intro-card {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 18px 22px;
  background: #f8fafc;
  border-left: 4px solid var(--primary-blue);
  border-radius: 0 8px 8px 0;
  border-top: 1px solid #e2e8f0;
  border-right: 1px solid #e2e8f0;
  border-bottom: 1px solid #e2e8f0;
  margin-bottom: 26px;
}

.intro-crest-wrap {
  width: 44px;
  height: 44px;
  border-radius: 8px;
  background: #e0edfa;
  color: var(--primary-blue);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.intro-content {
  flex: 1;
}

.intro-heading {
  font-family: var(--font-khmer-title);
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
}

.intro-text {
  font-size: 0.92rem;
  line-height: 1.8;
  color: #334155;
  margin: 0;
  font-family: var(--font-body);
}

/* 4. Pillars Section Header */
.pillars-section-title {
  margin-bottom: 18px;
}

.pillars-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #083b66 0%, #042442 100%);
  color: #ffea79;
  padding: 6px 14px;
  border-radius: 6px;
  font-size: 0.88rem;
  font-weight: 700;
  border: 1px solid rgba(229, 169, 27, 0.4);
}

/* 5. Three Key Pillars Cards */
.purpose-pillars-grid {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 28px;
}

.inst-purpose-card {
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border: 1px solid #dbeafe;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(8, 59, 102, 0.05);
  transition: all 0.28s ease;
}

.inst-purpose-card:hover {
  transform: translateY(-2px);
  border-color: #e5a91b;
  box-shadow: 0 8px 24px rgba(8, 59, 102, 0.12), 0 0 0 1px #e5a91b;
}

/* Card Header */
.inst-card-header {
  background: linear-gradient(135deg, #083b66 0%, #042442 100%);
  padding: 14px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 2px solid #e5a91b;
  position: relative;
  overflow: hidden;
}

.inst-header-left {
  display: flex;
  align-items: center;
  gap: 12px;
  z-index: 1;
}

.inst-icon-badge {
  width: 38px;
  height: 38px;
  border-radius: 8px;
  background: rgba(229, 169, 27, 0.18);
  border: 1px solid rgba(229, 169, 27, 0.4);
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
  letter-spacing: 0.8px;
  color: #e5a91b;
  text-transform: uppercase;
  margin-bottom: 2px;
}

.inst-card-title {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
  line-height: 1.35;
}

.inst-watermark-num {
  font-size: 2rem;
  font-weight: 900;
  color: rgba(255, 255, 255, 0.08);
  font-family: var(--font-eng-title);
  line-height: 1;
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  user-select: none;
}

/* Card Body */
.inst-card-body {
  padding: 18px 22px;
  flex: 1;
}

.pillar-points-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0;
  padding: 0;
}

.pillar-point-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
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
  padding: 10px 22px 12px;
  background: #f8fafc;
  border-top: 1px solid #f1f5f9;
}

.inst-tag-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  padding: 3px 12px;
  border-radius: 9999px;
  font-size: 0.76rem;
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
  gap: 18px;
  background: linear-gradient(135deg, #fffdf5 0%, #fef8e7 100%);
  border: 1.5px solid #d4af37;
  border-radius: 10px;
  padding: 20px 24px;
  margin-bottom: 26px;
  box-shadow: 0 4px 14px rgba(212, 175, 55, 0.12);
}

.slogan-icon-wrap {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, #083b66 0%, #042442 100%);
  color: #ffea79;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
}

.slogan-text-block {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.slogan-label {
  font-size: 0.74rem;
  font-weight: 800;
  text-transform: uppercase;
  color: #b8860b;
  letter-spacing: 0.8px;
}

.slogan-quote {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--primary-blue);
  line-height: 1.6;
  margin: 0;
  font-style: italic;
}

/* 7. Action CTA Bar */
.purpose-cta-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  background: linear-gradient(135deg, #083b66 0%, #042442 100%);
  padding: 18px 24px;
  border-radius: 8px;
  border: 1px solid rgba(229, 169, 27, 0.35);
  box-shadow: 0 4px 14px rgba(0, 45, 92, 0.12);
  flex-wrap: wrap;
}

.cta-text-group h4 {
  color: #ffea79;
  font-size: 0.96rem;
  font-weight: 700;
  margin: 0 0 4px 0;
}

.cta-text-group p {
  color: #e2e8f0;
  font-size: 0.82rem;
  margin: 0;
}

.cta-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #e5a91b;
  color: #042442;
  font-size: 0.84rem;
  font-weight: 700;
  padding: 8px 18px;
  border-radius: 6px;
  text-decoration: none;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.cta-button:hover {
  background: #ffd056;
  transform: translateX(2px);
  box-shadow: 0 2px 10px rgba(229, 169, 27, 0.4);
}

@media (max-width: 768px) {
  .purpose-cta-bar {
    flex-direction: column;
    align-items: flex-start;
  }
  .purpose-slogan-banner {
    flex-direction: column;
    text-align: center;
  }
}
</style>



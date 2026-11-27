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
          <span class="active-crumb">{{ lang === 'km' ? '០៣. ' : '03. ' }}{{ t.overview.purpose.title }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="purpose-header">
          <div class="header-badge">
            <Target size="14" />
            <span>{{ lang === 'km' ? 'គោលបំណងយុទ្ធសាស្ត្រស្ថាប័ន' : 'STRATEGIC PURPOSE' }}</span>
          </div>
          <h1 class="purpose-title">{{ lang === 'km' ? '០៣. ' : '03. ' }}{{ t.overview.purpose.title }}</h1>
          <p class="purpose-subtitle">{{ t.overview.purpose.subtitle }}</p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Foundation Narrative Hero Box -->
        <section class="purpose-hero-box">
          <h2 class="hero-main-heading">{{ t.overview.purpose.intro1 }}</h2>
          
          <div class="hero-quote-card">
            <Quote size="20" class="hero-quote-ico" />
            <p>{{ t.overview.purpose.intro2 }}</p>
          </div>

          <div class="hero-environment-box">
            <p>{{ t.overview.purpose.intro3 }}</p>
          </div>
        </section>

        <!-- 4. The 6 Core Objectives Header -->
        <div class="section-title-wrap">
          <Sparkles size="18" class="title-ico" />
          <h2 class="section-heading">{{ t.overview.purpose.objectivesTitle }}</h2>
        </div>

        <!-- 5. Grid of 6 Core Objectives -->
        <div class="objectives-cards-grid">
          <div 
            v-for="(obj, idx) in t.overview.purpose.objectives" 
            :key="idx" 
            class="objective-card"
          >
            <div class="card-top-row">
              <span class="card-index">{{ obj.number }}</span>
              <div class="card-icon-wrap">
                <component :is="getObjectiveIcon(idx)" size="18" />
              </div>
            </div>
            <h3 class="card-title">{{ obj.title }}</h3>
            <p class="card-desc">{{ obj.desc }}</p>
          </div>
        </div>

        <!-- 6. Our Belief Section (Ripple Effect & Holistic Integration) -->
        <section class="belief-section-box">
          <div class="belief-header">
            <HeartHandshake size="20" class="belief-icon" />
            <h2 class="belief-title">{{ t.overview.purpose.belief.title }}</h2>
          </div>

          <!-- Ripple Chain Cards -->
          <div class="ripple-chain-grid">
            <div 
              v-for="(point, rIdx) in t.overview.purpose.belief.ripplePoints" 
              :key="rIdx" 
              class="ripple-card"
            >
              <div class="ripple-indicator">
                <CheckCircle2 size="16" class="ripple-check" />
                <span class="ripple-num">0{{ rIdx + 1 }}</span>
              </div>
              <p class="ripple-text">{{ point }}</p>
            </div>
          </div>

          <!-- Holistic Dimension View -->
          <div class="holistic-view-card">
            <p class="holistic-primary">{{ t.overview.purpose.belief.holistic1 }}</p>
            <div class="holistic-chips-row">
              <span class="holistic-chip">{{ lang === 'km' ? 'គូស្នេហ៍ (Couple)' : 'Couple' }}</span>
              <span class="chip-sep">•</span>
              <span class="holistic-chip">{{ lang === 'km' ? 'អាជីព (Career)' : 'Career' }}</span>
              <span class="chip-sep">•</span>
              <span class="holistic-chip">{{ lang === 'km' ? 'គ្រួសារ (Family)' : 'Family' }}</span>
            </div>
            <p class="holistic-secondary">{{ t.overview.purpose.belief.holistic2 }}</p>
          </div>
        </section>

        <!-- 7. Final Grand Purpose Banner -->
        <section class="purpose-grand-banner">
          <div class="banner-badge">{{ t.overview.purpose.closing.badge }}</div>
          <h2 class="banner-title">{{ t.overview.purpose.closing.title }}</h2>
          
          <div class="statement-lines-wrap">
            <div 
              v-for="(line, lIdx) in t.overview.purpose.closing.statementLines" 
              :key="lIdx" 
              class="statement-line"
            >
              <span class="line-bullet">•</span>
              <span>{{ line }}</span>
            </div>
          </div>

          <div class="banner-footer-row">
            <div class="slogan-block">
              <span class="slogan-badge">{{ lang === 'km' ? 'ពាក្យស្លោកស្ថាប័ន' : 'SLOGAN' }}</span>
              <h3 class="slogan-content">{{ t.overview.purpose.closing.slogan }}</h3>
            </div>
            <button 
              @click="openInquiryModal({ title: t.overview.purpose.title, type: 'purpose' })" 
              class="banner-cta-button"
            >
              <Send size="15" />
              <span>{{ lang === 'km' ? 'ទាក់ទងមក HDC' : 'Connect with HDC' }}</span>
            </button>
          </div>
        </section>

      </article>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { 
  Target, 
  Sparkles, 
  UserCheck, 
  HeartHandshake, 
  Home as HomeIcon, 
  Briefcase, 
  Award, 
  Users, 
  Quote, 
  CheckCircle2, 
  Send 
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const getObjectiveIcon = (index) => {
  const icons = [
    UserCheck,      // 1. Empower Individuals
    HeartHandshake, // 2. Strengthen Relationships
    HomeIcon,       // 3. Strengthen Couples & Families
    Briefcase,      // 4. Career & Life Development
    Award,          // 5. Sustainable Transformation
    Users           // 6. Harmonious Society
  ];
  return icons[index % icons.length];
};
</script>

<style scoped>
.purpose-main-card {
  padding: 30px 34px 44px;
  background: #ffffff;
  border-radius: var(--radius-md);
  border: none;
  box-shadow: 0 4px 20px rgba(0, 45, 92, 0.04);
}

/* Breadcrumb */
.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.82rem;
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

/* Header */
.purpose-header {
  margin-bottom: 24px;
}
.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f0f7ff;
  color: var(--primary-blue);
  padding: 3px 10px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
  border: none;
}
.purpose-title {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
  line-height: 1.35;
}
.purpose-subtitle {
  font-size: 0.95rem;
  color: #64748b;
  margin: 0 0 14px 0;
  line-height: 1.5;
  font-weight: 600;
}
.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}

/* Hero Narrative Box */
.purpose-hero-box {
  background: #f8fafc;
  border-radius: 14px;
  padding: 24px 26px;
  margin-bottom: 28px;
  border: none;
}
.hero-main-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.12rem;
  font-weight: 700;
  color: var(--primary-blue);
  line-height: 1.6;
  margin: 0 0 16px 0;
}
.hero-quote-card {
  background: #ffffff;
  padding: 16px 20px;
  border-radius: 10px;
  border: none;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
  display: flex;
  gap: 12px;
  align-items: flex-start;
  margin-bottom: 16px;
}
.hero-quote-ico {
  color: var(--accent-gold);
  flex-shrink: 0;
  margin-top: 3px;
}
.hero-quote-card p {
  font-size: 0.95rem;
  color: #334155;
  line-height: 1.75;
  margin: 0;
  font-weight: 600;
  font-style: normal;
}
.hero-environment-box {
  background: #edf5fe;
  padding: 14px 18px;
  border-radius: 8px;
  border: none;
}
.hero-environment-box p {
  font-size: 0.92rem;
  color: var(--primary-blue);
  line-height: 1.7;
  margin: 0;
  font-weight: 500;
}

/* Section Title */
.section-title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}
.title-ico {
  color: #0284c7;
}
.section-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
}

/* Objectives Grid */
.objectives-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 30px;
}
.objective-card {
  background: #f8fafc;
  border-radius: 12px;
  border: none;
  padding: 22px 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
  transition: all var(--transition-fast);
  display: flex;
  flex-direction: column;
}
.objective-card:hover {
  background: #edf5fe;
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(8, 59, 102, 0.08);
}
.card-top-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}
.card-index {
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--accent-gold);
  line-height: 1;
}
.card-icon-wrap {
  width: 36px;
  height: 36px;
  border-radius: 9px;
  background: #e0edfa;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary-blue);
  transition: all var(--transition-fast);
}
.objective-card:hover .card-icon-wrap {
  background: var(--primary-blue);
  color: #ffffff;
}
.card-title {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 8px 0;
  line-height: 1.4;
}
.card-desc {
  font-size: 0.9rem;
  color: #475569;
  line-height: 1.65;
  margin: 0;
}

/* Belief Section */
.belief-section-box {
  background: #f8fafc;
  border-radius: 14px;
  padding: 24px 26px;
  border: none;
  margin-bottom: 30px;
}
.belief-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}
.belief-icon {
  color: #0284c7;
}
.belief-title {
  font-family: var(--font-khmer-title);
  font-size: 1.18rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
}

/* Ripple Grid */
.ripple-chain-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 18px;
}
.ripple-card {
  background: #ffffff;
  border-radius: 10px;
  border: none;
  padding: 16px 18px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.02);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.ripple-indicator {
  display: flex;
  align-items: center;
  gap: 6px;
}
.ripple-check {
  color: #16a34a;
}
.ripple-num {
  font-size: 0.78rem;
  font-weight: 800;
  color: var(--accent-gold);
}
.ripple-text {
  font-size: 0.88rem;
  color: #334155;
  line-height: 1.6;
  margin: 0;
}

/* Holistic View Card */
.holistic-view-card {
  background: #eff6ff;
  border-radius: 10px;
  padding: 18px 22px;
  border: none;
  text-align: center;
}
.holistic-primary {
  font-size: 0.95rem;
  color: var(--primary-blue);
  line-height: 1.7;
  margin: 0 0 12px 0;
  font-weight: 600;
}
.holistic-chips-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: #ffffff;
  padding: 6px 18px;
  border-radius: 20px;
  margin-bottom: 12px;
  border: none;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.03);
}
.holistic-chip {
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--primary-blue);
}
.chip-sep {
  color: var(--accent-gold);
  font-weight: 800;
}
.holistic-secondary {
  font-size: 0.9rem;
  color: #475569;
  line-height: 1.6;
  margin: 0;
}

/* Grand Purpose Banner */
.purpose-grand-banner {
  background: linear-gradient(135deg, var(--primary-blue) 0%, #062645 100%);
  border-radius: 16px;
  border: none;
  padding: 30px 32px;
  color: #ffffff;
  box-shadow: 0 6px 22px rgba(8, 59, 102, 0.14);
}
.banner-badge {
  display: inline-block;
  background: rgba(212, 175, 55, 0.2);
  color: #fce990 !important;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.6px;
  margin-bottom: 10px;
  border: none;
}
.banner-title {
  font-family: var(--font-khmer-title);
  font-size: 1.35rem;
  font-weight: 800;
  color: #ffffff !important;
  margin: 0 0 14px 0;
  line-height: 1.35;
}
.statement-lines-wrap {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 24px;
}
.statement-line {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1rem;
  font-weight: 600;
  color: #f8fafc !important;
  line-height: 1.7 !important;
}
.line-bullet {
  color: #fce990 !important;
  font-size: 1.2rem;
}
.banner-footer-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  padding-top: 18px;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}
.slogan-badge {
  font-size: 0.72rem;
  font-weight: 700;
  color: #fce990 !important;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  display: block;
  margin-bottom: 4px;
}
.slogan-content {
  font-size: 1.05rem;
  font-weight: 700;
  color: #ffffff !important;
  margin: 0;
  line-height: 1.5;
}
.banner-cta-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--accent-gold);
  color: var(--primary-dark);
  border: none;
  padding: 10px 22px;
  border-radius: var(--radius-sm);
  font-size: 0.88rem;
  font-weight: 700;
  cursor: pointer;
  transition: all var(--transition-fast);
}
.banner-cta-button:hover {
  background: #ffffff;
  transform: translateY(-1px);
}

@media (max-width: 900px) {
  .objectives-cards-grid {
    grid-template-columns: 1fr;
  }
  .ripple-chain-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .purpose-main-card {
    padding: 20px 16px 30px;
  }
  .purpose-hero-box {
    padding: 18px 16px;
  }
  .objective-card {
    padding: 18px 16px;
  }
  .purpose-grand-banner {
    padding: 22px 18px;
  }
  .purpose-grand-banner .banner-title,
  .purpose-grand-banner .slogan-content {
    color: #ffffff !important;
  }
  .purpose-grand-banner .slogan-badge,
  .purpose-grand-banner .banner-badge {
    color: #fce990 !important;
  }
  .banner-footer-row {
    flex-direction: column;
    align-items: flex-start;
  }
  .banner-cta-button {
    width: 100%;
    justify-content: center;
  }
}
</style>

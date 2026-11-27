<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box csr-reading-card">
        
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/overview">{{ t.overview.title }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? '០៥. ' : '05. ' }}{{ t.overview.csr.title }}</span>
        </nav>

        <!-- 2. Editorial Header Section -->
        <header class="csr-editorial-header">
          <div class="editorial-badge">
            <HeartHandshake size="15" class="badge-ico" />
            <span>{{ t.overview.csr.badge }}</span>
          </div>
          <h1 class="csr-main-title">{{ lang === 'km' ? '០៥. ' : '05. ' }}{{ t.overview.csr.title }}</h1>
          <p class="csr-main-subtitle">{{ t.overview.csr.subtitle }}</p>
          <div class="gold-accent-rule"></div>
        </header>

        <!-- 3. Section I: Philosophy & Foundational Commitment (Reading Paragraphs) -->
        <section class="reading-section philosophy-section">
          <h2 class="reading-heading-2">
            <BookOpen size="19" class="heading-ico" />
            <span>{{ t.overview.csr.introTitle || (lang === 'km' ? 'ទស្សនវិជ្ជា និងគោលការណ៍គ្រឹះនៃការទទួលខុសត្រូវសង្គម' : 'Philosophy & Foundational Principles of Social Responsibility') }}</span>
          </h2>

          <div class="reading-paragraph-stack">
            <p 
              v-for="(para, pIdx) in (t.overview.csr.introParagraphs || [t.overview.csr.pledge])" 
              :key="'intro-' + pIdx" 
              class="reading-body-para"
              :class="{ 'lead-body-para': pIdx === 0 }"
            >
              {{ para }}
            </p>
          </div>

          <!-- Editorial Pull Quote -->
          <blockquote class="reading-pull-quote">
            <div class="quote-mark-icon-wrap">
              <Quote size="30" class="quote-mark-icon" />
            </div>
            <div class="quote-text-content">
              <p class="quote-statement">{{ t.overview.csr.quote }}</p>
              <cite class="quote-author-tag">{{ t.overview.csr.quoteAuthor || (lang === 'km' ? 'ទស្សនវិស័យទំនួលខុសត្រូវសង្គម • មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (HDC)' : 'CSR Philosophy • KouPrenGPret Harmony Development Center (HDC)') }}</cite>
            </div>
          </blockquote>

          <!-- Institutional Pledge Narrative Callout -->
          <div class="pledge-narrative-panel">
            <div class="pledge-inner-content">
              <span class="pledge-lead-badge">{{ lang === 'km' ? 'ការប្តេជ្ញាចិត្តស្ថាប័ន' : 'INSTITUTIONAL PLEDGE' }}</span>
              <p class="pledge-narrative-text">{{ t.overview.csr.pledge }}</p>
            </div>
          </div>
        </section>

        <!-- 4. Section II: Four Strategic Dimensions of CSR Action (Reading Chapters) -->
        <section class="reading-section initiatives-section">
          <div class="section-title-banner">
            <div class="section-title-line">
              <Sparkles size="20" class="heading-ico gold-ico" />
              <h2 class="reading-heading-2">{{ t.overview.csr.pillarsTitle }}</h2>
            </div>
            <p v-if="t.overview.csr.pillarsIntro" class="reading-section-lead-para">
              {{ t.overview.csr.pillarsIntro }}
            </p>
          </div>

          <!-- Chronological / Thematic Chapters -->
          <div class="initiatives-reading-stream">
            <article 
              v-for="(item, idx) in csrItems" 
              :key="item.number" 
              class="initiative-article-chapter"
            >
              <!-- Chapter Top: Number, Icon, Title & Category Tag -->
              <div class="chapter-top-bar">
                <div class="chapter-meta-left">
                  <div class="chapter-number-pill" :class="'theme-color-' + (idx % 4)">
                    <span class="chapter-num-text">{{ item.number }}</span>
                    <component :is="item.icon" size="16" class="chapter-num-icon" />
                  </div>
                  <div class="chapter-title-block">
                    <h3 class="chapter-heading">{{ item.title }}</h3>
                    <span class="chapter-tag">{{ item.tag }}</span>
                  </div>
                </div>
              </div>

              <!-- Chapter Lead Sentence -->
              <p v-if="item.lead" class="chapter-lead-sentence">
                {{ item.lead }}
              </p>

              <!-- Chapter Prose Reading Paragraphs -->
              <div class="chapter-text-stream">
                <p 
                  v-for="(paraText, paraIdx) in (item.paragraphs || [item.desc])" 
                  :key="paraIdx" 
                  class="reading-body-para"
                >
                  {{ paraText }}
                </p>
              </div>

              <!-- Concrete Actions & Commitments Focus Box -->
              <div v-if="item.highlights && item.highlights.length" class="chapter-focus-box">
                <div class="focus-box-header">
                  <CheckCircle2 size="16" class="focus-ico" />
                  <h4 class="focus-box-title">
                    {{ item.highlightsTitle || (lang === 'km' ? 'សកម្មភាព និងការអនុវត្តជាក់ស្តែងរួមមាន៖' : 'Key Strategic Actions & Commitments:') }}
                  </h4>
                </div>
                <ul class="focus-items-list">
                  <li v-for="(highlight, hIdx) in item.highlights" :key="hIdx" class="focus-item">
                    <span class="focus-bullet-point">✦</span>
                    <span class="focus-text">{{ highlight }}</span>
                  </li>
                </ul>
              </div>

              <!-- Ornamental Chapter Divider -->
              <div v-if="idx < csrItems.length - 1" class="chapter-ornament-divider">
                <div class="divider-line"></div>
                <div class="divider-gem">♦</div>
                <div class="divider-line"></div>
              </div>
            </article>
          </div>
        </section>

        <!-- 5. Section III: Measurable Social Impact & Real-World Outcomes -->
        <section class="reading-section impact-summary-section">
          <div class="section-title-banner">
            <div class="section-title-line">
              <Award size="20" class="heading-ico gold-ico" />
              <h2 class="reading-heading-2">
                {{ t.overview.csr.impactTitle || (lang === 'km' ? 'សមិទ្ធផល និងឥទ្ធិពលជាក់ស្តែងចំពោះសង្គម' : 'Measurable Social Impact & Real-World Outcomes') }}
              </h2>
            </div>
            <p v-if="t.overview.csr.impactIntro" class="reading-body-para impact-intro-para">
              {{ t.overview.csr.impactIntro }}
            </p>
          </div>

          <!-- Dignified Reading Metrics Cards -->
          <div class="reading-impact-grid">
            <div 
              v-for="(stat, sIdx) in t.overview.csr.stats" 
              :key="sIdx" 
              class="impact-metric-cell"
            >
              <div class="metric-accent-stripe"></div>
              <div class="metric-cell-body">
                <span class="metric-primary-val">{{ stat.value }}</span>
                <p class="metric-caption-text">{{ stat.label }}</p>
              </div>
            </div>
          </div>
        </section>

        <!-- 6. Section IV: Conclusion & Institutional Partnership -->
        <section class="reading-section conclusion-section">
          <h2 class="reading-heading-2">
            <Compass size="19" class="heading-ico" />
            <span>{{ t.overview.csr.conclusionTitle || (lang === 'km' ? 'ការប្តេជ្ញាចិត្ត និងការកសាងភាពជាដៃគូដើម្បីសង្គមសុខដុមរមនា' : 'Commitment to a Sustainable Future & Strategic Partnerships') }}</span>
          </h2>

          <div class="reading-paragraph-stack">
            <p 
              v-for="(cPara, cIdx) in (t.overview.csr.conclusionParagraphs || [])" 
              :key="'conc-' + cIdx" 
              class="reading-body-para"
            >
              {{ cPara }}
            </p>
          </div>

          <!-- Partnership Callout Card -->
          <div class="csr-partnership-cta">
            <div class="cta-inner-text">
              <div class="cta-badge">
                <HeartHandshake size="13" />
                <span>{{ lang === 'km' ? 'កិច្ចសហការដើម្បីសង្គមជាតិ' : 'COMMUNITY COLLABORATION' }}</span>
              </div>
              <h3 class="cta-heading">{{ t.overview.csr.cta?.title || (lang === 'km' ? 'ចូលរួមចំណែកជាមួយ HDC ក្នុងការកសាងសង្គមសុខដុមរមនា' : 'Partner with HDC to Build Lasting Social Harmony') }}</h3>
              <p class="cta-summary">{{ t.overview.csr.cta?.desc || (lang === 'km' ? 'យើងស្វាគមន៍កិច្ចសហការជាមួយអង្គការ ស្ថាប័នរដ្ឋ ឯកជន និងសប្បុរសជននានា ដើម្បីបុព្វហេតុសង្គម' : 'We welcome partnerships with organizations, public institutions, and benefactors dedicated to community welfare') }}</p>
            </div>
            <div class="cta-action-area">
              <button 
                type="button"
                @click="openInquiryModal({ title: t.overview.csr.title, type: 'csr' })" 
                class="cta-connect-btn"
              >
                <Send size="16" />
                <span>{{ t.overview.csr.cta?.btnText || (lang === 'km' ? 'ទាក់ទងសហការ CSR' : 'Contact for CSR Collaboration') }}</span>
              </button>
            </div>
          </div>
        </section>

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
import { 
  HeartHandshake, 
  Users, 
  GraduationCap, 
  Sparkles, 
  Leaf, 
  Quote, 
  CheckCircle2, 
  BookOpen, 
  Award, 
  Compass, 
  Send 
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const icons = [Users, GraduationCap, Sparkles, Leaf];

const csrItems = computed(() => {
  const initiatives = t.value.overview?.csr?.initiatives || [];
  return initiatives.map((item, index) => ({
    ...item,
    icon: icons[index % icons.length]
  }));
});
</script>

<style scoped>
/* ==========================================================================
   Article Container & Breadcrumbs
   ========================================================================== */
.csr-reading-card {
  padding: 34px 42px 48px;
  background: #ffffff;
  border-radius: var(--radius-md);
  box-shadow: 0 4px 20px rgba(8, 59, 102, 0.05);
  border: none;
}

.breadcrumb-trail {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 0.84rem;
  color: var(--text-muted);
  margin-bottom: 22px;
}

.breadcrumb-trail a {
  color: var(--primary-blue);
  text-decoration: none;
  font-weight: 500;
  transition: color var(--transition-fast);
}

.breadcrumb-trail a:hover {
  color: var(--accent-gold);
}

.crumb-sep {
  color: #cbd5e1;
}

.active-crumb {
  color: #475569;
  font-weight: 600;
}

/* ==========================================================================
   Editorial Header
   ========================================================================== */
.csr-editorial-header {
  margin-bottom: 28px;
}

.editorial-badge {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: rgba(8, 59, 102, 0.07);
  color: var(--primary-blue);
  padding: 5px 14px;
  border-radius: 20px;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 12px;
}

.badge-ico {
  color: var(--accent-gold);
}

.csr-main-title {
  font-family: var(--font-khmer-title);
  font-size: 1.65rem;
  font-weight: 700;
  color: var(--primary-blue);
  line-height: 1.38;
  margin: 0 0 10px 0;
  letter-spacing: -0.2px;
}

.csr-main-subtitle {
  font-size: 1rem;
  color: #64748b;
  margin: 0 0 16px 0;
  line-height: 1.65;
  font-weight: 450;
  max-width: 860px;
}

.gold-accent-rule {
  width: 56px;
  height: 3px;
  background: linear-gradient(90deg, var(--accent-gold) 0%, rgba(229, 169, 27, 0.3) 100%);
  border-radius: 2px;
}

/* ==========================================================================
   Reading Paragraphs & General Typography
   ========================================================================== */
.reading-section {
  margin-bottom: 38px;
}

.reading-heading-2 {
  font-family: var(--font-khmer-title);
  font-size: 1.28rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 18px 0;
  display: flex;
  align-items: center;
  gap: 10px;
  line-height: 1.45;
}

.heading-ico {
  color: var(--primary-blue);
  flex-shrink: 0;
}

.heading-ico.gold-ico {
  color: var(--accent-gold);
}

.reading-paragraph-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.reading-body-para {
  margin: 0;
  color: #334155;
  font-size: 1.02rem;
  line-height: 1.9;
  font-family: var(--font-body);
  font-weight: 400;
  text-align: left;
  overflow-wrap: break-word;
}

.lead-body-para {
  font-size: 1.06rem;
  color: #1e293b;
  font-weight: 500;
  line-height: 1.92;
}

.reading-section-lead-para {
  font-size: 1.02rem;
  color: #475569;
  line-height: 1.85;
  margin: 8px 0 0 0;
}

/* ==========================================================================
   Editorial Pull Quote
   ========================================================================== */
.reading-pull-quote {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  background: linear-gradient(135deg, rgba(8, 59, 102, 0.03) 0%, rgba(229, 169, 27, 0.06) 100%);
  border-left: 4px solid var(--accent-gold);
  border-radius: 0 12px 12px 0;
  padding: 24px 28px;
  margin: 24px 0 20px 0;
}

.quote-mark-icon-wrap {
  color: var(--accent-gold);
  flex-shrink: 0;
  margin-top: 2px;
}

.quote-text-content {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.quote-statement {
  font-family: var(--font-khmer-title);
  font-size: 1.12rem;
  font-weight: 700;
  color: var(--primary-blue);
  line-height: 1.65;
  margin: 0;
  font-style: italic;
}

.quote-author-tag {
  font-size: 0.84rem;
  color: #64748b;
  font-weight: 600;
  font-style: normal;
  letter-spacing: 0.3px;
}

/* ==========================================================================
   Pledge Narrative Panel
   ========================================================================== */
.pledge-narrative-panel {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 18px 22px;
  margin-top: 18px;
}

.pledge-inner-content {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.pledge-lead-badge {
  display: inline-block;
  font-size: 0.74rem;
  font-weight: 800;
  color: var(--accent-gold);
  letter-spacing: 0.8px;
  text-transform: uppercase;
}

.pledge-narrative-text {
  font-size: 0.98rem;
  color: #334155;
  line-height: 1.82;
  margin: 0;
}

/* ==========================================================================
   Section II: Thematic Initiatives Chapters
   ========================================================================== */
.initiatives-section {
  padding-top: 10px;
}

.section-title-banner {
  margin-bottom: 24px;
}

.section-title-line {
  display: flex;
  align-items: center;
  gap: 10px;
}

.initiatives-reading-stream {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.initiative-article-chapter {
  background: #ffffff;
  border: 1px solid #edf2f7;
  border-radius: 12px;
  padding: 24px 28px 26px;
  transition: box-shadow var(--transition-fast), border-color var(--transition-fast);
}

.initiative-article-chapter:hover {
  border-color: rgba(8, 59, 102, 0.2);
  box-shadow: 0 4px 16px rgba(8, 59, 102, 0.04);
}

.chapter-top-bar {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 14px;
}

.chapter-meta-left {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.chapter-number-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 8px;
  font-weight: 800;
  font-size: 0.95rem;
  font-family: var(--font-khmer-title);
}

.theme-color-0 {
  background: rgba(2, 132, 199, 0.12);
  color: #0284c7;
}

.theme-color-1 {
  background: rgba(212, 160, 23, 0.15);
  color: #b45309;
}

.theme-color-2 {
  background: rgba(147, 51, 234, 0.12);
  color: #9333ea;
}

.theme-color-3 {
  background: rgba(16, 185, 129, 0.12);
  color: #059669;
}

.chapter-title-block {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.chapter-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.18rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
  line-height: 1.4;
}

.chapter-tag {
  display: inline-block;
  background: #f1f5f9;
  color: #475569;
  padding: 3px 9px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.3px;
}

.chapter-lead-sentence {
  font-size: 1.02rem;
  font-weight: 600;
  color: #1e293b;
  margin: 0 0 14px 0;
  line-height: 1.65;
  font-style: italic;
  padding-left: 12px;
  border-left: 3px solid rgba(8, 59, 102, 0.2);
}

.chapter-text-stream {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 20px;
}

/* Concrete Highlights / Focus Box */
.chapter-focus-box {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 16px 20px;
}

.focus-box-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.focus-ico {
  color: #0284c7;
  flex-shrink: 0;
}

.focus-box-title {
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
}

.focus-items-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.focus-item {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  font-size: 0.94rem;
  color: #334155;
  line-height: 1.65;
}

.focus-bullet-point {
  color: var(--accent-gold);
  font-size: 0.75rem;
  margin-top: 3px;
  flex-shrink: 0;
}

.focus-text {
  flex: 1;
}

/* Chapter Ornament Divider */
.chapter-ornament-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-top: 26px;
  opacity: 0.45;
}

.divider-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, #94a3b8, transparent);
}

.divider-gem {
  color: var(--accent-gold);
  font-size: 0.75rem;
}

/* ==========================================================================
   Section III: Measurable Social Impact
   ========================================================================== */
.impact-summary-section {
  padding-top: 10px;
}

.impact-intro-para {
  margin-top: 8px;
}

.reading-impact-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-top: 20px;
}

.impact-metric-cell {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
}

.impact-metric-cell:hover {
  transform: translateY(-2px);
  border-color: rgba(8, 59, 102, 0.25);
  box-shadow: 0 6px 18px rgba(8, 59, 102, 0.08);
}

.metric-accent-stripe {
  height: 4px;
  background: linear-gradient(90deg, var(--primary-blue), var(--accent-gold));
}

.metric-cell-body {
  padding: 18px 16px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 8px;
}

.metric-primary-val {
  font-size: 1.7rem;
  font-weight: 800;
  color: var(--accent-gold);
  font-family: var(--font-khmer-title);
  line-height: 1.1;
  letter-spacing: -0.5px;
}

.metric-caption-text {
  font-size: 0.84rem;
  color: #475569;
  line-height: 1.45;
  margin: 0;
  font-weight: 500;
}

/* ==========================================================================
   Section IV: Conclusion & Partnership CTA
   ========================================================================== */
.conclusion-section {
  padding-top: 10px;
}

.csr-partnership-cta {
  background: linear-gradient(135deg, var(--primary-blue) 0%, #062b4e 100%);
  border-radius: 14px;
  padding: 28px 32px;
  margin-top: 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
  box-shadow: 0 6px 24px rgba(8, 59, 102, 0.15);
}

.cta-inner-text {
  flex: 1;
  min-width: 280px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cta-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(229, 169, 27, 0.22);
  color: #fce990 !important;
  border: 1px solid rgba(229, 169, 27, 0.45);
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.6px;
  width: fit-content;
}

.cta-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.35rem;
  font-weight: 700;
  color: #ffffff !important;
  margin: 0;
  line-height: 1.45;
}

.cta-summary,
.csr-partnership-cta p {
  font-size: 1.02rem !important;
  color: #f8fafc !important;
  line-height: 1.75 !important;
  margin: 0;
  font-weight: 400;
  opacity: 1 !important;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}

.cta-action-area {
  flex-shrink: 0;
}

.cta-connect-btn {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  background: var(--accent-gold);
  color: #062b4e !important;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 0.96rem;
  font-weight: 700;
  border: none;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(229, 169, 27, 0.4);
  transition: all var(--transition-fast);
  white-space: nowrap;
}

.cta-connect-btn:hover {
  background: #ffffff;
  color: #062b4e !important;
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(255, 255, 255, 0.35);
}

/* ==========================================================================
   Responsive Adaptations
   ========================================================================== */
@media (max-width: 992px) {
  .csr-reading-card {
    padding: 26px 28px 38px;
  }

  .reading-impact-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .csr-reading-card {
    padding: 20px 18px 30px;
  }

  .csr-main-title {
    font-size: 1.4rem;
  }

  .reading-heading-2 {
    font-size: 1.15rem;
  }

  .reading-body-para {
    font-size: 0.98rem;
    line-height: 1.82;
  }

  .reading-pull-quote {
    flex-direction: column;
    padding: 18px;
    gap: 12px;
  }

  .quote-statement {
    font-size: 1.02rem;
  }

  .chapter-top-bar {
    flex-direction: column;
    gap: 10px;
  }

  .initiative-article-chapter {
    padding: 18px 16px 20px;
  }

  .reading-impact-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .csr-partnership-cta {
    flex-direction: column;
    align-items: stretch;
    padding: 22px 18px !important;
    gap: 16px;
  }

  .csr-partnership-cta .cta-heading {
    font-size: 1.22rem !important;
    line-height: 1.45 !important;
  }

  .csr-partnership-cta .cta-summary,
  .csr-partnership-cta p {
    font-size: 0.98rem !important;
    line-height: 1.75 !important;
    color: #f8fafc !important;
  }

  .cta-connect-btn {
    width: 100%;
    justify-content: center;
    padding: 13px 20px;
    font-size: 0.98rem;
  }
}
</style>

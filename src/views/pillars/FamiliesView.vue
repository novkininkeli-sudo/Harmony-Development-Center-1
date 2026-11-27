<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box pillar-detail-page-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/pillars">{{ t.pillars.title }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ item.number }} — {{ item.tag }} ({{ lang === 'km' ? item.titleKhmer : item.titleEng }})</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="pillar-header-section">
          <div class="header-badge">
            <HomeIcon size="14" />
            <span>{{ lang === 'km' ? 'សសរស្តម្ភទី ០៣' : 'PILLAR 03' }}</span>
          </div>
          <h1 class="pillar-title">{{ item.number }} — {{ item.tag }} <span v-if="lang === 'km'">({{ item.titleKhmer }})</span></h1>
          <div class="pillar-tagline">{{ item.tagline }}</div>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Philosophy Quote Box -->
        <div class="philosophy-quote-box">
          <Quote size="22" class="quote-ico" />
          <p>“{{ item.philosophy }}”</p>
        </div>

        <!-- 4. Target Audience (HDC ជួយអ្នកដែលកំពុង៖) -->
        <section class="detail-section-block">
          <div class="section-title-wrap">
            <UserCheck size="18" class="title-ico" />
            <h3 class="section-title">{{ item.targetAudienceTitle }}</h3>
          </div>
          <ul class="audience-grid">
            <li v-for="(point, idx) in item.targetAudience" :key="idx" class="audience-item">
              <CheckCircle2 size="16" class="check-ico" />
              <span>{{ point }}</span>
            </li>
          </ul>
        </section>

        <!-- 4.5. Strategic Core Sub-Pillars (Child Upbringing, Warm Relationships, Financial Management) -->
        <section v-if="item.coreSubPillars?.length" class="detail-section-block">
          <div class="section-title-wrap">
            <Layers size="18" class="title-ico" />
            <h3 class="section-title">{{ lang === 'km' ? 'វិសាលភាពផ្តោតសំខាន់ទាំង ៣ យ៉ាងជាក់លាក់' : '3 Strategic Core Focus Areas' }}</h3>
          </div>
          <div class="subpillars-grid">
            <div v-for="(sub, sIdx) in item.coreSubPillars" :key="sIdx" class="subpillar-card">
              <div class="subpillar-header">
                <span class="subpillar-badge">0{{ sIdx + 1 }}</span>
                <h4 class="subpillar-title">{{ sub.title }}</h4>
              </div>
              <p class="subpillar-desc">{{ sub.desc }}</p>
              <ul class="subpillar-points">
                <li v-for="(pt, pIdx) in sub.items" :key="pIdx">
                  <CheckCircle2 size="13" class="pt-check" />
                  <span>{{ pt }}</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <!-- 5. OUR SUPPORT Programs -->
        <section class="detail-section-block">
          <div class="section-title-wrap">
            <Sparkles size="18" class="title-ico" />
            <h3 class="section-title">{{ item.supportTitle }}</h3>
          </div>
          <div class="support-chips-grid">
            <div v-for="(sup, idx) in item.supportItems" :key="idx" class="support-card">
              <span class="sup-index">0{{ idx + 1 }}</span>
              <span class="sup-name">{{ sup }}</span>
            </div>
          </div>
        </section>

        <!-- 6. Purpose Box -->
        <div class="purpose-highlight-box">
          <div class="purpose-title">{{ lang === 'km' ? 'គោលបំណងរបស់យើង៖' : 'OUR PURPOSE:' }}</div>
          <p class="purpose-statement">{{ item.purpose }}</p>
        </div>

        <!-- 7. Closing Quote & CTA -->
        <div class="pillar-cta-banner">
          <div class="cta-content">
            <span class="cta-lead">{{ lang === 'km' ? 'ពាក្យស្លោកគន្លឹះ' : 'CORE INSPIRATION' }}</span>
            <h3 class="cta-quote">“{{ item.quote }}”</h3>
            <p>{{ lang === 'km' ? 'ទាក់ទងមក HDC ថ្ងៃនេះ ដើម្បីទទួលបានការពិគ្រោះ និងការគាំទ្រដល់សុខុមាលភាពគ្រួសារ' : 'Connect with HDC today for family coaching, parenting education, and harmonious living programs' }}</p>
          </div>
          <button @click="openInquiryModal({ title: item.titleKhmer + ' (' + item.tag + ')', type: 'families' })" class="cta-btn">
            <Send size="15" />
            <span>{{ lang === 'km' ? 'ចុះឈ្មោះប្រឹក្សា' : 'Book Consultation' }}</span>
          </button>
        </div>

        <!-- Return Link to All Pillars -->
        <div class="return-all-wrap">
          <router-link to="/pillars" class="return-link">
            &larr; {{ lang === 'km' ? 'ត្រឡប់ទៅមើលសសរស្តម្ភទាំង ៣ ទាំងអស់' : 'Back to All 3 Core Pillars' }}
          </router-link>
        </div>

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
import { Home as HomeIcon, CheckCircle2, UserCheck, Sparkles, Send, Quote, Layers } from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const item = computed(() => {
  return t.value.pillars.list.find(p => p.id === 'families') || t.value.pillars.list[2];
});
</script>

<style scoped>
.pillar-detail-page-card {
  padding: 30px 34px 44px;
  background: #ffffff;
  border-radius: var(--radius-md);
  border: none;
  box-shadow: 0 4px 20px rgba(0, 45, 92, 0.04);
}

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

.pillar-header-section {
  margin-bottom: 24px;
}
.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #dbeafe;
  color: #1d4ed8;
  padding: 3px 10px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
  border: none;
}
.pillar-title {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
  line-height: 1.35;
}
.pillar-tagline {
  font-size: 1.05rem;
  font-weight: 700;
  color: #a31d1d;
  margin: 0 0 14px 0;
  line-height: 1.5;
}
.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}

.philosophy-quote-box {
  background: #f8fafc;
  padding: 20px 24px;
  border-radius: 12px;
  border: none;
  display: flex;
  gap: 14px;
  align-items: flex-start;
  margin-bottom: 28px;
}
.quote-ico {
  color: var(--accent-gold);
  flex-shrink: 0;
  margin-top: 2px;
}
.philosophy-quote-box p {
  font-size: 0.98rem;
  line-height: 1.8;
  color: #334155;
  margin: 0;
  font-style: italic;
  font-weight: 500;
}

.detail-section-block {
  margin-bottom: 28px;
}
.section-title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
}
.title-ico {
  color: #0284c7;
}
.section-title {
  font-family: var(--font-khmer-title);
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
}

.audience-grid {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px 18px;
}
.audience-item {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  font-size: 0.92rem;
  color: #475569;
  line-height: 1.55;
}
.check-ico {
  color: #16a34a;
  flex-shrink: 0;
  margin-top: 3px;
}

.support-chips-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px 14px;
}
.support-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  background: #f8fafc;
  border-radius: 8px;
  border: none;
  transition: all var(--transition-fast);
}
.support-card:hover {
  background: #edf5fe;
}
.sup-index {
  font-size: 0.85rem;
  font-weight: 800;
  color: var(--accent-gold);
}
.sup-name {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--primary-blue);
}

.purpose-highlight-box {
  background: #edf5fe;
  padding: 18px 22px;
  border-radius: 12px;
  border: none;
  margin-bottom: 28px;
}
.purpose-title {
  font-size: 0.82rem;
  font-weight: 800;
  color: var(--accent-gold);
  letter-spacing: 0.6px;
  margin-bottom: 6px;
  text-transform: uppercase;
}
.purpose-statement {
  font-size: 0.96rem;
  color: #1e293b;
  line-height: 1.7;
  margin: 0;
  font-weight: 500;
}

.pillar-cta-banner {
  padding: 24px 28px;
  background: linear-gradient(135deg, var(--primary-blue), #062645);
  border-radius: 14px;
  border: none;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #fff;
  flex-wrap: wrap;
  gap: 18px;
  margin-bottom: 24px;
  box-shadow: 0 4px 16px rgba(8, 59, 102, 0.12);
}
.cta-lead {
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--accent-gold);
  letter-spacing: 0.8px;
  text-transform: uppercase;
  display: block;
  margin-bottom: 4px;
}
.cta-quote {
  font-family: var(--font-khmer-title);
  font-size: 1.25rem;
  font-weight: 700;
  color: #ffffff !important;
  margin: 0 0 6px 0;
  line-height: 1.45;
}
.cta-content p,
.pillar-cta-banner p {
  font-size: 1rem !important;
  color: #f8fafc !important;
  margin: 0;
  line-height: 1.75 !important;
  opacity: 1 !important;
}
.cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  background: var(--accent-gold);
  color: #062b4e !important;
  border: none;
  border-radius: var(--radius-sm);
  font-weight: 700;
  font-size: 0.94rem;
  cursor: pointer;
  transition: all var(--transition-fast);
  white-space: nowrap;
}
.cta-btn:hover {
  background: #ffffff;
  color: #062b4e !important;
  transform: translateY(-1px);
}

.return-all-wrap {
  text-align: center;
  padding-top: 10px;
}
.return-link {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--primary-blue);
  text-decoration: none;
  transition: all var(--transition-fast);
}
.return-link:hover {
  color: var(--accent-gold);
}

.subpillars-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.subpillar-card {
  background: #ffffff;
  border: 1px solid rgba(22, 38, 70, 0.08);
  border-top: 3px solid var(--hdc-green);
  border-radius: var(--radius-sm);
  padding: 18px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.02);
}
.subpillar-header {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}
.subpillar-badge {
  font-family: var(--font-en-title);
  font-weight: 700;
  font-size: 0.75rem;
  background: var(--hdc-rice-paper);
  color: var(--hdc-green);
  padding: 2px 7px;
  border-radius: 4px;
  border: 1px solid rgba(18, 85, 53, 0.2);
  flex-shrink: 0;
}
.subpillar-title {
  font-family: var(--font-khmer-title);
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--hdc-navy);
  margin: 0;
  line-height: 1.4;
}
.subpillar-desc {
  font-size: 0.86rem;
  color: var(--text-muted);
  line-height: 1.6;
  margin: 0;
}
.subpillar-points {
  list-style: none;
  padding: 0;
  margin: 4px 0 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  border-top: 1px dashed rgba(22, 38, 70, 0.08);
  padding-top: 10px;
}
.subpillar-points li {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  font-size: 0.83rem;
  color: #334155;
  line-height: 1.45;
}
.pt-check {
  color: var(--hdc-green);
  flex-shrink: 0;
  margin-top: 2px;
}

@media (max-width: 768px) {
  .pillar-detail-page-card {
    padding: 20px 16px 30px;
  }
  .subpillars-grid {
    grid-template-columns: 1fr;
  }
  .audience-grid,
  .support-chips-grid {
    grid-template-columns: 1fr;
  }
  .pillar-cta-banner {
    flex-direction: column;
    align-items: flex-start;
  }
  .cta-btn {
    width: 100%;
    justify-content: center;
  }
}
</style>

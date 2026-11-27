<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box history-main-card">
        
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/overview">{{ t.overview.title }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? '០៧. ' : '07. ' }}{{ t.overview.history.title }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="history-page-header">
          <div class="header-badge">
            <History size="14" />
            <span>{{ lang === 'km' ? 'ប្រវត្តិ និងការកកើតស្ថាប័ន' : 'FOUNDING HISTORY & CAMPUSES' }}</span>
          </div>
          <h1 class="history-main-heading">{{ lang === 'km' ? '០៧. ' : '07. ' }}{{ t.overview.history.title }}</h1>
          <p class="history-sub-heading">{{ t.overview.history.subtitle }}</p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Origin & Vision Section -->
        <section class="origin-hero-box">
          <div class="section-title-wrap">
            <Compass size="18" class="title-ico" />
            <h2 class="section-heading">{{ t.overview.history.origin.title }}</h2>
          </div>
          <p class="origin-p1">{{ t.overview.history.origin.p1 }}</p>
          
          <div class="origin-quote-card">
            <Quote size="20" class="quote-ico" />
            <p>{{ t.overview.history.origin.p2 }}</p>
          </div>

          <p class="origin-p3">{{ t.overview.history.origin.p3 }}</p>
        </section>

        <!-- 4. From Experience to Institution (Evolution) -->
        <section class="evolution-box">
          <div class="section-title-wrap">
            <Sparkles size="18" class="title-ico" />
            <h2 class="section-heading">{{ t.overview.history.evolution.title }}</h2>
          </div>
          <div class="evolution-narrative">
            <p>{{ t.overview.history.evolution.p1 }}</p>
            <p>{{ t.overview.history.evolution.p2 }}</p>
            <div class="evolution-highlight-card">
              <p>{{ t.overview.history.evolution.p3 }}</p>
            </div>
          </div>
        </section>

        <!-- 5. Core Bedrock: Couple • Career • Family -->
        <section class="pillars-bedrock-box">
          <div class="section-title-wrap">
            <Layers size="18" class="title-ico" />
            <div>
              <h2 class="section-heading">{{ t.overview.history.pillarsSection.title }}</h2>
              <span class="section-sub-badge">{{ t.overview.history.pillarsSection.subtitle }}</span>
            </div>
          </div>
          <p class="bedrock-premise">{{ t.overview.history.pillarsSection.belief }}</p>

          <div class="bedrock-grid">
            <div 
              v-for="(pil, pIdx) in t.overview.history.pillarsSection.pillars" 
              :key="pIdx" 
              class="bedrock-card"
            >
              <div class="bedrock-top">
                <span class="bedrock-num">0{{ pIdx + 1 }}</span>
                <HeartHandshake v-if="pIdx === 0" size="20" class="bedrock-ico" />
                <Briefcase v-else-if="pIdx === 1" size="20" class="bedrock-ico" />
                <HomeIcon v-else size="20" class="bedrock-ico" />
              </div>
              <h3 class="bedrock-name">{{ pil.name }}</h3>
              <p class="bedrock-desc">{{ pil.desc }}</p>
            </div>
          </div>

          <div class="bedrock-conclusion">
            <p>{{ t.overview.history.pillarsSection.conclusion }}</p>
          </div>
        </section>

        <!-- 6. The 5 Core Services -->
        <section class="core-services-box">
          <div class="section-title-wrap">
            <ShieldCheck size="18" class="title-ico" />
            <div>
              <h2 class="section-heading">{{ t.overview.history.servicesSection.title }}</h2>
              <p class="services-intro-text">{{ t.overview.history.servicesSection.intro }}</p>
            </div>
          </div>

          <div class="services-stack-list">
            <div 
              v-for="svc in t.overview.history.servicesSection.services" 
              :key="svc.number" 
              class="service-stack-card"
            >
              <div class="svc-card-header">
                <div class="svc-title-group">
                  <span class="svc-index">{{ svc.number }}</span>
                  <div>
                    <h3 class="svc-title">{{ svc.titleKhmer }} <span class="svc-title-eng">({{ svc.titleEng }})</span></h3>
                    <span class="svc-lead">{{ svc.lead }}</span>
                  </div>
                </div>
              </div>

              <ul class="svc-items-grid">
                <li v-for="(item, iIdx) in svc.items" :key="iIdx" class="svc-item">
                  <CheckCircle2 size="15" class="item-check" />
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <!-- 7. Strategic Campuses / Locations -->
        <section class="locations-section-box">
          <div class="section-title-wrap">
            <MapPin size="18" class="title-ico" />
            <h2 class="section-heading">{{ lang === 'km' ? 'ទីតាំងយុទ្ធសាស្ត្ររបស់មជ្ឈមណ្ឌល' : 'Strategic Campuses & Facilities' }}</h2>
          </div>

          <div class="location-cards-grid">
            <div 
              v-for="(loc, lIdx) in t.overview.history.locations" 
              :key="lIdx" 
              class="loc-detail-card"
            >
              <div class="loc-card-header">
                <Building2 size="20" class="loc-ico" />
                <h4 class="loc-name">{{ loc.name }}</h4>
              </div>
              <p class="loc-desc">{{ loc.desc }}</p>
              <span class="loc-tag">📍 {{ loc.tag }}</span>
            </div>
          </div>
        </section>

        <!-- 8. Grand CTA Banner -->
        <section class="history-cta-banner">
          <div class="cta-text-group">
            <span class="cta-lead">HARMONY IN LIFE</span>
            <h3 class="cta-title">{{ lang === 'km' ? 'កសាងភាពសុខដុមរមនា • ផ្លាស់ប្តូរជីវិតឱ្យកាន់តែប្រសើរ' : 'Building Harmony. Transforming Lives.' }}</h3>
            <p>{{ lang === 'km' ? 'សូមទំនាក់ទំនងមកកាន់ HDC ដើម្បីស្វែងយល់បន្ថែមអំពីប្រវត្តិ និងដំណើរការសេវាកម្មរបស់យើង' : 'Connect with HDC today to explore our transformative programs, campuses, and services' }}</p>
          </div>
          <button @click="openInquiryModal({ title: t.overview.history.title, type: 'history' })" class="cta-action-btn">
            <Send size="15" />
            <span>{{ lang === 'km' ? 'ទាក់ទងមកយើងខ្ញុំ' : 'Connect with Us' }}</span>
          </button>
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
  History, 
  MapPin, 
  Building2, 
  Compass, 
  Sparkles, 
  Layers, 
  ShieldCheck, 
  CheckCircle2, 
  HeartHandshake, 
  Briefcase, 
  Home as HomeIcon, 
  Quote, 
  Send 
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();
</script>

<style scoped>
.history-main-card {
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
.history-page-header {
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
.history-main-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  line-height: 1.4;
  margin: 0 0 6px 0;
}
.history-sub-heading {
  font-size: 0.95rem;
  color: #64748b;
  margin: 0 0 14px 0;
  font-weight: 600;
}
.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}

/* Section Title Wrap */
.section-title-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}
.title-ico {
  color: #0284c7;
  flex-shrink: 0;
}
.section-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.18rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
  line-height: 1.4;
}
.section-sub-badge {
  display: inline-block;
  background: #e2e8f0;
  color: #475569;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 600;
  margin-top: 4px;
}

/* 3. Origin Hero Box */
.origin-hero-box {
  background: #f8fafc;
  border-radius: 14px;
  padding: 24px 26px;
  margin-bottom: 26px;
  border: none;
}
.origin-p1, .origin-p3 {
  font-size: 0.96rem;
  line-height: 1.8;
  color: #334155;
  margin: 0 0 16px 0;
}
.origin-quote-card {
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
.quote-ico {
  color: var(--accent-gold);
  flex-shrink: 0;
  margin-top: 3px;
}
.origin-quote-card p {
  font-size: 0.95rem;
  color: #1e293b;
  line-height: 1.75;
  margin: 0;
  font-weight: 500;
}

/* 4. Evolution Box */
.evolution-box {
  background: #edf5fe;
  border-radius: 14px;
  padding: 24px 26px;
  margin-bottom: 26px;
  border: none;
}
.evolution-narrative p {
  font-size: 0.96rem;
  line-height: 1.8;
  color: #1e293b;
  margin: 0 0 14px 0;
}
.evolution-highlight-card {
  background: #ffffff;
  padding: 14px 18px;
  border-radius: 10px;
  border: none;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.03);
}
.evolution-highlight-card p {
  font-size: 0.94rem;
  color: var(--primary-blue);
  line-height: 1.7;
  margin: 0;
  font-weight: 600;
}

/* 5. Bedrock Tri-Pillars */
.pillars-bedrock-box {
  background: #f8fafc;
  border-radius: 14px;
  padding: 24px 26px;
  margin-bottom: 26px;
  border: none;
}
.bedrock-premise {
  font-size: 0.94rem;
  color: #475569;
  margin: 0 0 16px 0;
  font-weight: 500;
}
.bedrock-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin-bottom: 18px;
}
.bedrock-card {
  background: #ffffff;
  border-radius: 10px;
  border: none;
  padding: 18px 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
  display: flex;
  flex-direction: column;
}
.bedrock-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}
.bedrock-num {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--accent-gold);
}
.bedrock-ico {
  color: var(--primary-blue);
}
.bedrock-name {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 8px 0;
}
.bedrock-desc {
  font-size: 0.88rem;
  color: #475569;
  line-height: 1.6;
  margin: 0;
}
.bedrock-conclusion {
  background: #eff6ff;
  border-radius: 10px;
  padding: 14px 18px;
  border: none;
}
.bedrock-conclusion p {
  font-size: 0.92rem;
  color: var(--primary-blue);
  line-height: 1.7;
  margin: 0;
  font-weight: 600;
}

/* 6. The 5 Core Services */
.core-services-box {
  background: #f8fafc;
  border-radius: 14px;
  padding: 24px 26px;
  margin-bottom: 26px;
  border: none;
}
.services-intro-text {
  font-size: 0.9rem;
  color: #64748b;
  margin: 4px 0 0 0;
  font-weight: 500;
}
.services-stack-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 18px;
}
.service-stack-card {
  background: #ffffff;
  border-radius: 12px;
  border: none;
  padding: 20px 22px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
  transition: all var(--transition-fast);
}
.service-stack-card:hover {
  background: #edf5fe;
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(8, 59, 102, 0.08);
}
.svc-card-header {
  margin-bottom: 12px;
}
.svc-title-group {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}
.svc-index {
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--accent-gold);
  line-height: 1;
}
.svc-title {
  font-family: var(--font-khmer-title);
  font-size: 1.08rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
  line-height: 1.4;
}
.svc-title-eng {
  font-size: 0.9rem;
  font-weight: 600;
  color: #64748b;
}
.svc-lead {
  font-size: 0.85rem;
  color: #475569;
  font-weight: 600;
  display: block;
}
.svc-items-grid {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px 16px;
  padding-top: 10px;
}
.svc-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.88rem;
  color: #334155;
  line-height: 1.5;
}
.item-check {
  color: #16a34a;
  flex-shrink: 0;
  margin-top: 3px;
}

/* 7. Locations */
.locations-section-box {
  background: #f8fafc;
  border-radius: 14px;
  padding: 24px 26px;
  margin-bottom: 26px;
  border: none;
}
.location-cards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin-top: 16px;
}
.loc-detail-card {
  padding: 18px 20px;
  background: #ffffff;
  border-radius: 12px;
  border: none;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
  transition: all var(--transition-fast);
  display: flex;
  flex-direction: column;
}
.loc-detail-card:hover {
  background: #edf5fe;
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(8, 59, 102, 0.08);
}
.loc-card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}
.loc-ico {
  color: var(--primary-blue);
  flex-shrink: 0;
}
.loc-name {
  font-family: var(--font-khmer-title);
  font-size: 0.96rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
}
.loc-desc {
  font-size: 0.86rem;
  color: #475569;
  line-height: 1.55;
  margin: 0 0 12px 0;
}
.loc-tag {
  margin-top: auto;
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--primary-blue);
  background: #f1f5f9;
  padding: 4px 8px;
  border-radius: 4px;
  display: inline-block;
  width: fit-content;
}

/* 8. CTA Banner */
.history-cta-banner {
  padding: 26px 30px;
  background: linear-gradient(135deg, var(--primary-blue), #062645);
  border-radius: 14px;
  border: none;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #fff;
  flex-wrap: wrap;
  gap: 18px;
  box-shadow: 0 4px 18px rgba(8, 59, 102, 0.12);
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
.cta-title {
  font-family: var(--font-khmer-title);
  font-size: 1.25rem;
  font-weight: 700;
  color: #ffffff !important;
  margin: 0 0 6px 0;
  line-height: 1.45;
}
.cta-text-group p,
.history-cta-banner p {
  font-size: 1rem !important;
  color: #f8fafc !important;
  margin: 0;
  line-height: 1.75 !important;
  opacity: 1 !important;
}
.cta-action-btn {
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
.cta-action-btn:hover {
  background: #ffffff;
  color: #062b4e !important;
  transform: translateY(-1px);
}

@media (max-width: 900px) {
  .bedrock-grid {
    grid-template-columns: 1fr;
  }
  .location-cards-grid {
    grid-template-columns: 1fr;
  }
  .svc-items-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .history-main-card {
    padding: 20px 16px 30px;
  }
  .history-cta-banner {
    flex-direction: column;
    align-items: flex-start;
  }
  .cta-action-btn {
    width: 100%;
    justify-content: center;
  }
}
</style>

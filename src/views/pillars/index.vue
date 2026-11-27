<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box pillars-main-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ t.pillars.title }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="pillars-header-section">
          <div class="header-badge">
            <Sparkles size="14" />
            <span>{{ lang === 'km' ? 'សសរស្តម្ភស្ថាប័ន' : 'CORE INSTITUTIONAL PILLARS' }}</span>
          </div>
          <h1 class="pillars-title">{{ t.pillars.title }}</h1>
          <p class="pillars-subtitle">{{ t.pillars.subtitle }}</p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Intro Philosophy Hero Box -->
        <section class="intro-hero-box">
          <!-- Featured Infographic Banner with Lightbox -->
          <div class="pillars-infographic-wrapper">
            <h2 class="pillars-infographic-title">
              {{ lang === 'km' ? 'គម្រូគ្រឹះ និងសសរស្តម្ភទាំង៥ សម្រាប់ការកសាងភាពសុខដុមរមនាគ្រួសារ' : 'The Foundational Models and 5 Pillars for Building Family Harmony' }}
            </h2>

            <!-- 5 Core Pillars List / Badges above image -->
            <div class="five-pillars-pills-list">
              <div 
                v-for="item in fivePillarsItems" 
                :key="item.num" 
                class="five-pillar-pill-item"
                :class="`accent-${item.accent}`"
              >
                <span class="five-pillar-pill-num">{{ item.num }}</span>
                <span class="five-pillar-pill-text">{{ item.label }}</span>
              </div>
            </div>

            <div 
              class="pillars-infographic-container" 
              @click="showPillarsModal = true" 
              role="button" 
              tabindex="0" 
              :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពពេញ' : 'Click to view full infographic'"
            >
              <img 
                :src="currentPillarsBanner" 
                :alt="lang === 'km' ? 'គម្រូគ្រឹះ និងសសរស្តម្ភទាំង៥ សម្រាប់ការកសាងភាពសុខដុមរមនាគ្រួសារ' : 'The Foundational Models and 5 Pillars for Building Family Harmony'" 
                class="pillars-infographic-img"
                loading="lazy"
              />
              <div class="pillars-zoom-overlay">
                <div class="pillars-zoom-pill">
                  <Sparkles size="15" />
                  <span>{{ lang === 'km' ? 'ចុចដើម្បីមើលផ្ទាំងរូបភាពពេញ' : 'Click to View Full Infographic' }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="intro-section-divider"></div>

          <h2 class="intro-heading">{{ t.pillars.introHeading }}</h2>
          <p class="intro-subtext">{{ t.pillars.introText1 }}</p>

          <!-- 3 Interconnected Pain Points / Realities -->
          <div class="intro-points-grid">
            <div class="intro-point-card">
              <div class="point-icon-wrap couple-accent">
                <HeartHandshake size="20" />
              </div>
              <p>{{ t.pillars.introPoints[0] }}</p>
            </div>
            <div class="intro-point-card">
              <div class="point-icon-wrap career-accent">
                <Briefcase size="20" />
              </div>
              <p>{{ t.pillars.introPoints[1] }}</p>
            </div>
            <div class="intro-point-card">
              <div class="point-icon-wrap family-accent">
                <HomeIcon size="20" />
              </div>
              <p>{{ t.pillars.introPoints[2] }}</p>
            </div>
          </div>

          <!-- Mission Narrative -->
          <div class="intro-mission-box">
            <p>{{ t.pillars.introMission }}</p>
          </div>
        </section>

        <!-- 4. The 3 Grand Pillar Cards -->
        <div class="pillars-cards-list">
          <section 
            v-for="item in t.pillars.list" 
            :key="item.id" 
            :id="item.id"
            class="pillar-grand-card"
          >
            <!-- Card Top Header -->
            <div class="pillar-card-top">
              <div class="pillar-identity">
                <span class="pillar-number">{{ item.number }}</span>
                <span class="pillar-tag-badge">{{ item.tag }}</span>
              </div>
              <div class="pillar-icon-wrap">
                <HeartHandshake v-if="item.id === 'couples'" size="22" />
                <Briefcase v-else-if="item.id === 'careers'" size="22" />
                <HomeIcon v-else size="22" />
              </div>
            </div>

            <!-- Title & Tagline -->
            <div class="pillar-heading-block">
              <h2 class="pillar-card-title">
                {{ item.number }} — {{ item.tag }}
                <span class="pillar-khmer-sub" v-if="lang === 'km'">({{ item.titleKhmer }})</span>
              </h2>
              <div class="pillar-tagline-text">{{ item.tagline }}</div>
            </div>

            <!-- Philosophy Statement -->
            <div class="pillar-philosophy-quote">
              <Quote size="18" class="quote-icon" />
              <p>“{{ item.philosophy }}”</p>
            </div>

            <!-- Target Audience Section -->
            <div class="pillar-audience-section">
              <h3 class="audience-section-title">
                <UserCheck size="16" class="section-ico" />
                <span>{{ item.targetAudienceTitle }}</span>
              </h3>
              <ul class="audience-checklist">
                <li v-for="(point, pIdx) in item.targetAudience" :key="pIdx">
                  <CheckCircle2 size="15" class="check-ico" />
                  <span>{{ point }}</span>
                </li>
              </ul>
            </div>

            <!-- Support Programs Row -->
            <div class="pillar-support-section">
              <h3 class="support-section-title">
                <Sparkles size="15" class="section-ico" />
                <span>{{ item.supportTitle }}</span>
              </h3>
              <div class="support-chips-wrap">
                <span v-for="(sup, sIdx) in item.supportItems" :key="sIdx" class="support-chip">
                  {{ sup }}
                </span>
              </div>
            </div>

            <!-- Purpose Box -->
            <div class="pillar-purpose-box">
              <div class="purpose-label">{{ lang === 'km' ? 'គោលបំណងរបស់យើង៖' : 'OUR PURPOSE:' }}</div>
              <p class="purpose-desc">{{ item.purpose }}</p>
            </div>

            <!-- Closing Quote & CTA -->
            <div class="pillar-card-footer">
              <div class="footer-quote-wrap">
                <span class="closing-quote-text">“{{ item.quote }}”</span>
              </div>
              <div class="footer-actions">
                <button 
                  @click="openInquiryModal({ title: item.titleKhmer + ' (' + item.tag + ')', type: item.id })" 
                  class="pillar-inquire-btn"
                >
                  <Send size="14" />
                  <span>{{ lang === 'km' ? 'ចុះឈ្មោះប្រឹក្សា' : 'Consult Now' }}</span>
                </button>
                <router-link :to="getPillarRoute(item.id)" class="pillar-detail-link">
                  <span>{{ lang === 'km' ? 'ព័ត៌មានលម្អិត' : 'View Page' }}</span>
                  <ArrowRight size="13" />
                </router-link>
              </div>
            </div>
          </section>
        </div>

        <!-- 5. Synthesis Banner: ONE LIFE. THREE DIMENSIONS. ONE HARMONY. -->
        <section class="synthesis-grand-banner">
          <div class="synthesis-header">
            <span class="synthesis-badge">{{ t.pillars.synthesis.badge }}</span>
            <h2 class="synthesis-title">{{ t.pillars.synthesis.title }}</h2>
            <p class="synthesis-sub">{{ t.pillars.synthesis.subtitle }}</p>
            <p class="synthesis-premise">{{ t.pillars.synthesis.p1 }}</p>
          </div>

          <!-- 3 Interlocking Dimension Cards -->
          <div class="synthesis-dimensions-grid">
            <div 
              v-for="(dim, dIdx) in t.pillars.synthesis.dimensions" 
              :key="dIdx" 
              class="dimension-card"
            >
              <div class="dim-top">
                <span class="dim-index">0{{ dIdx + 1 }}</span>
                <HeartHandshake v-if="dIdx === 0" size="18" class="dim-icon" />
                <Briefcase v-else-if="dIdx === 1" size="18" class="dim-icon" />
                <HomeIcon v-else size="18" class="dim-icon" />
              </div>
              <h3 class="dim-name">{{ dim.name }}</h3>
              <p class="dim-desc">{{ dim.desc }}</p>
            </div>
          </div>

          <!-- Synthesis Mission -->
          <div class="synthesis-mission">
            <p>{{ t.pillars.synthesis.mission }}</p>
          </div>

          <!-- 4 Action Callouts -->
          <div class="synthesis-callouts-grid">
            <div 
              v-for="(callout, cIdx) in t.pillars.synthesis.callouts" 
              :key="cIdx" 
              class="callout-pill"
            >
              <CheckCircle2 size="14" class="callout-icon" />
              <span>{{ callout }}</span>
            </div>
          </div>

          <!-- Synthesis Bottom CTA & Slogan -->
          <div class="synthesis-footer">
            <div class="slogan-wrap">
              <span class="slogan-lead">{{ t.pillars.synthesis.badge }}</span>
              <h3 class="slogan-text">{{ t.pillars.synthesis.slogan }}</h3>
            </div>
            <button 
              @click="openInquiryModal({ title: 'THREE CORE PILLARS OF A HARMONIOUS LIFE', type: 'pillars' })" 
              class="synthesis-cta-btn"
            >
              <Send size="15" />
              <span>{{ lang === 'km' ? 'ទាក់ទងមកយើងខ្ញុំ' : 'Connect with HDC' }}</span>
            </button>
          </div>
        </section>

      </article>
    </main>

    <RightSidebar />

    <!-- Infographic Lightbox Modal -->
    <Teleport to="body">
      <div 
        v-if="showPillarsModal" 
        class="pillars-modal-backdrop" 
        @click.self="showPillarsModal = false"
      >
        <div class="pillars-modal-card">
          <button 
            type="button" 
            class="pillars-modal-close" 
            @click="showPillarsModal = false"
            aria-label="Close"
          >
            <X size="20" />
          </button>
          <div class="pillars-modal-header">
            <h4>{{ lang === 'km' ? 'គម្រូគ្រឹះ និងសសរស្តម្ភទាំង៥ សម្រាប់ការកសាងភាពសុខដុមរមនាគ្រួសារ' : 'The Foundational Models and 5 Pillars for Building Family Harmony' }}</h4>
            <span class="pillars-modal-sub">{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា' : 'KouPrenGPret Harmony Development Center' }}</span>
          </div>
          <div class="pillars-modal-body">
            <img 
              :src="currentPillarsBanner" 
              :alt="lang === 'km' ? 'គម្រូគ្រឹះ និងសសរស្តម្ភទាំង៥ សម្រាប់ការកសាងភាពសុខដុមរមនាគ្រួសារ' : 'The Foundational Models and 5 Pillars for Building Family Harmony'"
              class="pillars-modal-img" 
            />
          </div>
          <div class="pillars-modal-footer">
            <button 
              type="button" 
              class="pillars-modal-action-btn"
              @click="showPillarsModal = false; openInquiryModal({ title: 'THREE CORE PILLARS OF A HARMONIOUS LIFE', type: 'pillars' })"
            >
              <Send size="14" />
              <span>{{ lang === 'km' ? 'ទាក់ទងមកយើងខ្ញុំ' : 'Connect with HDC' }}</span>
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { 
  HeartHandshake, 
  Briefcase, 
  Home as HomeIcon, 
  CheckCircle2, 
  Sparkles, 
  UserCheck, 
  Send, 
  ArrowRight,
  Quote,
  X
} from 'lucide-vue-next';
import pillarsBannerImgKm from '../../assets/images/five-pillars-harmony.webp';
import pillarsBannerImgEn from '../../assets/images/five-pillars-harmony-en.webp';

const { t, lang, openInquiryModal } = useLanguage();
const showPillarsModal = ref(false);
const currentPillarsBanner = computed(() => lang.value === 'km' ? pillarsBannerImgKm : pillarsBannerImgEn);

const fivePillarsItems = computed(() => {
  return lang.value === 'km' ? [
    { num: '១', label: 'ចក្ខុវិស័យ និងគោលដៅ', accent: 'p1' },
    { num: '២', label: 'ចំណេះដឹង និងជំនាញ', accent: 'p2' },
    { num: '៣', label: 'វិន័យ និងសុចរិតភាព', accent: 'p3' },
    { num: '៤', label: 'ការប្រាស្រ័យទាក់ទង និងការដោះស្រាយជម្លោះ', accent: 'p4' },
    { num: '៥', label: 'សុខុមាលភាព និងសុខដុមរមនា', accent: 'p5' }
  ] : [
    { num: '1', label: 'Vision and Goals', accent: 'p1' },
    { num: '2', label: 'Knowledge and Skills', accent: 'p2' },
    { num: '3', label: 'Discipline and Integrity', accent: 'p3' },
    { num: '4', label: 'Communication and Conflict Resolution', accent: 'p4' },
    { num: '5', label: 'Well-being and Harmony', accent: 'p5' }
  ];
});

const getPillarRoute = (id) => {
  if (id === 'couples') return '/pillars/priceless-couples';
  if (id === 'careers') return '/pillars/great-careers';
  if (id === 'families') return '/pillars/wonderful-families';
  return '/pillars';
};
</script>

<style scoped>
.pillars-main-card {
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

/* Header Section */
.pillars-header-section {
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
.pillars-title {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
  line-height: 1.35;
}
.pillars-subtitle {
  font-size: 0.95rem;
  color: #64748b;
  margin: 0 0 14px 0;
  line-height: 1.5;
  font-weight: 600;
  letter-spacing: 0.5px;
}
.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}

/* Intro Philosophy Hero Box */
.intro-hero-box {
  background: #f8fafc;
  border-radius: 14px;
  padding: 24px 26px;
  margin-bottom: 28px;
  border: none;
}
.intro-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 8px 0;
  line-height: 1.4;
}
.intro-subtext {
  font-size: 0.96rem;
  color: #475569;
  margin: 0 0 18px 0;
  font-weight: 500;
}
.intro-points-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin-bottom: 18px;
}
.intro-point-card {
  background: #ffffff;
  padding: 16px 18px;
  border-radius: 10px;
  border: none;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.point-icon-wrap {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.point-icon-wrap.couple-accent {
  background: #fee2e2;
  color: #dc2626;
}
.point-icon-wrap.career-accent {
  background: #fef3c7;
  color: #d97706;
}
.point-icon-wrap.family-accent {
  background: #dbeafe;
  color: #2563eb;
}
.intro-point-card p {
  font-size: 0.88rem;
  color: #334155;
  line-height: 1.6;
  margin: 0;
}
.intro-mission-box {
  background: #edf5fe;
  padding: 16px 20px;
  border-radius: 10px;
  border: none;
}
.intro-mission-box p {
  font-size: 0.92rem;
  color: var(--primary-blue);
  line-height: 1.75;
  margin: 0;
  font-weight: 500;
}

/* Intro Section Divider */
.intro-section-divider {
  height: 1px;
  background: linear-gradient(90deg, transparent 0%, rgba(212, 175, 55, 0.45) 50%, transparent 100%);
  margin: 26px 0 22px;
}

/* Featured Infographic Banner */
.pillars-infographic-wrapper {
  margin-top: 4px;
  margin-bottom: 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.pillars-infographic-title {
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--primary-blue);
  text-align: center;
  margin: 0 0 14px 0;
  line-height: 1.5;
  letter-spacing: 0.2px;
}

/* 5 Pillars Badges / List above image */
.five-pillars-pills-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 10px 12px;
  max-width: 780px;
  width: 100%;
  margin-bottom: 16px;
}

.five-pillar-pill-item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border-radius: 9999px;
  padding: 6px 15px 6px 7px;
  box-shadow: 0 3px 10px rgba(0, 45, 92, 0.08);
  transition: all 0.22s ease;
  border: 1px solid transparent;
}

.five-pillar-pill-item:hover {
  transform: translateY(-2px);
  filter: brightness(1.08);
  box-shadow: 0 6px 18px rgba(0, 45, 92, 0.16);
}

.five-pillar-pill-num {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.78rem;
  font-weight: 800;
  font-family: var(--font-khmer-title);
  flex-shrink: 0;
  background: #ffffff;
}

.five-pillar-pill-text {
  font-family: var(--font-khmer-title);
  font-size: 0.84rem;
  font-weight: 700;
  color: #ffffff;
  line-height: 1.35;
}

/* Official HDC Brand Logo Palette Fills (Crimson, Navy, Green) */
.five-pillar-pill-item.accent-p1 {
  background: linear-gradient(135deg, #991c37 0%, var(--hdc-crimson, #81182F) 100%);
  border-color: rgba(255, 255, 255, 0.3);
  box-shadow: 0 3px 10px rgba(129, 24, 47, 0.25);
}
.five-pillar-pill-item.accent-p1 .five-pillar-pill-num {
  color: var(--hdc-crimson, #81182F);
}

.five-pillar-pill-item.accent-p2 {
  background: linear-gradient(135deg, #1f3661 0%, var(--hdc-navy, #162646) 100%);
  border-color: rgba(255, 255, 255, 0.3);
  box-shadow: 0 3px 10px rgba(22, 38, 70, 0.25);
}
.five-pillar-pill-item.accent-p2 .five-pillar-pill-num {
  color: var(--hdc-navy, #162646);
}

.five-pillar-pill-item.accent-p3 {
  background: linear-gradient(135deg, #176b43 0%, var(--hdc-green, #125535) 100%);
  border-color: rgba(255, 255, 255, 0.3);
  box-shadow: 0 3px 10px rgba(18, 85, 53, 0.25);
}
.five-pillar-pill-item.accent-p3 .five-pillar-pill-num {
  color: var(--hdc-green, #125535);
}

.five-pillar-pill-item.accent-p4 {
  background: linear-gradient(135deg, #1f3661 0%, var(--hdc-navy, #162646) 100%);
  border-color: rgba(255, 255, 255, 0.3);
  box-shadow: 0 3px 10px rgba(22, 38, 70, 0.25);
}
.five-pillar-pill-item.accent-p4 .five-pillar-pill-num {
  color: var(--hdc-navy, #162646);
}

.five-pillar-pill-item.accent-p5 {
  background: linear-gradient(135deg, #991c37 0%, var(--hdc-crimson, #81182F) 100%);
  border-color: rgba(255, 255, 255, 0.3);
  box-shadow: 0 3px 10px rgba(129, 24, 47, 0.25);
}
.five-pillar-pill-item.accent-p5 .five-pillar-pill-num {
  color: var(--hdc-crimson, #81182F);
}

.pillars-infographic-container {
  position: relative;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 8px 26px rgba(0, 45, 92, 0.12);
  border: 2px solid rgba(212, 175, 55, 0.4);
  cursor: pointer;
  background: #ffffff;
  max-width: 780px;
  width: 100%;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.pillars-infographic-container:hover {
  transform: translateY(-3px);
  box-shadow: 0 14px 34px rgba(0, 45, 92, 0.2);
  border-color: #d4af37;
}

.pillars-infographic-img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
}

.pillars-zoom-overlay {
  position: absolute;
  inset: 0;
  background: rgba(14, 25, 47, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.2s ease;
  backdrop-filter: blur(2px);
}

.pillars-infographic-container:hover .pillars-zoom-overlay {
  opacity: 1;
}

.pillars-zoom-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #ffffff;
  color: var(--primary-blue);
  font-weight: 700;
  font-size: 0.88rem;
  padding: 9px 18px;
  border-radius: 9999px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.25);
  transform: translateY(6px);
  transition: transform 0.2s ease;
}

.pillars-infographic-container:hover .pillars-zoom-pill {
  transform: translateY(0);
}

.pillars-infographic-caption {
  margin-top: 8px;
  font-size: 0.82rem;
  color: #64748b;
  font-weight: 500;
  text-align: center;
}

/* Modal Lightbox for Pillars Infographic */
.pillars-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(10, 18, 34, 0.82);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  backdrop-filter: blur(4px);
}

.pillars-modal-card {
  background: #ffffff;
  border-radius: 16px;
  max-width: 820px;
  width: 100%;
  max-height: 92vh;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
  border: 1px solid rgba(212, 175, 55, 0.5);
  animation: pillarModalPop 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes pillarModalPop {
  from {
    opacity: 0;
    transform: scale(0.95) translateY(12px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.pillars-modal-close {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.9);
  color: var(--primary-blue);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  transition: background 0.2s, transform 0.2s;
}

.pillars-modal-close:hover {
  background: var(--accent-red);
  color: #ffffff;
  transform: rotate(90deg);
}

.pillars-modal-header {
  padding: 16px 20px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  text-align: center;
}

.pillars-modal-header h4 {
  font-family: var(--font-khmer-title);
  font-size: 1.25rem;
  color: var(--primary-blue);
  margin-bottom: 2px;
}

.pillars-modal-sub {
  font-size: 0.82rem;
  color: #d4af37;
  font-weight: 600;
}

.pillars-modal-body {
  padding: 16px;
  overflow-y: auto;
  display: flex;
  justify-content: center;
  background: #0f172a;
}

.pillars-modal-img {
  max-width: 100%;
  max-height: 65vh;
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.4);
}

.pillars-modal-footer {
  padding: 14px 20px;
  background: #ffffff;
  border-top: 1px solid #e2e8f0;
  display: flex;
  justify-content: center;
}

.pillars-modal-action-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--primary-blue);
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 10px 24px;
  font-size: 0.92rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.pillars-modal-action-btn:hover {
  background: var(--accent-red);
  transform: translateY(-1px);
}

/* 4. Grand Pillar Cards */
.pillars-cards-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 32px;
}
.pillar-grand-card {
  background: #f8fafc;
  border-radius: 14px;
  border: none;
  padding: 26px 28px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.02);
  transition: all var(--transition-fast);
  display: flex;
  flex-direction: column;
}
.pillar-grand-card:hover {
  background: #edf5fe;
  box-shadow: 0 6px 20px rgba(8, 59, 102, 0.08);
  transform: translateY(-2px);
}
.pillar-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}
.pillar-identity {
  display: flex;
  align-items: center;
  gap: 10px;
}
.pillar-number {
  font-size: 1.45rem;
  font-weight: 800;
  color: var(--accent-gold);
  line-height: 1;
}
.pillar-tag-badge {
  background: #e2e8f0;
  color: var(--primary-blue);
  padding: 3px 10px;
  border-radius: 5px;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.6px;
  border: none;
}
.pillar-icon-wrap {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: #e0edfa;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary-blue);
  transition: all var(--transition-fast);
}
.pillar-grand-card:hover .pillar-icon-wrap {
  background: var(--primary-blue);
  color: #ffffff;
}
.pillar-heading-block {
  margin-bottom: 14px;
}
.pillar-card-title {
  font-family: var(--font-khmer-title);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
  line-height: 1.35;
}
.pillar-khmer-sub {
  font-weight: 600;
  color: #64748b;
  font-size: 1.05rem;
}
.pillar-tagline-text {
  font-size: 0.98rem;
  font-weight: 700;
  color: #a31d1d;
  line-height: 1.5;
}
.pillar-philosophy-quote {
  background: #ffffff;
  padding: 14px 18px;
  border-radius: 10px;
  border: none;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.03);
  display: flex;
  gap: 12px;
  align-items: flex-start;
  margin-bottom: 18px;
}
.quote-icon {
  color: var(--accent-gold);
  flex-shrink: 0;
  margin-top: 3px;
}
.pillar-philosophy-quote p {
  font-size: 0.92rem;
  color: #334155;
  line-height: 1.7;
  margin: 0;
  font-style: italic;
}

/* Target Audience */
.pillar-audience-section {
  margin-bottom: 18px;
}
.audience-section-title,
.support-section-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 10px 0;
}
.section-ico {
  color: #0284c7;
  flex-shrink: 0;
}
.audience-checklist {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px 16px;
}
.audience-checklist li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.88rem;
  color: #475569;
  line-height: 1.5;
}
.check-ico {
  color: #16a34a;
  flex-shrink: 0;
  margin-top: 3px;
}

/* Support Chips */
.pillar-support-section {
  margin-bottom: 18px;
}
.support-chips-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.support-chip {
  display: inline-block;
  background: #ffffff;
  padding: 5px 12px;
  border-radius: 6px;
  border: none;
  font-size: 0.82rem;
  color: #334155;
  font-weight: 600;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04);
}
.pillar-grand-card:hover .support-chip {
  background: #ffffff;
  color: var(--primary-blue);
}

/* Purpose Box */
.pillar-purpose-box {
  background: #eff6ff;
  border-radius: 10px;
  padding: 12px 16px;
  border: none;
  margin-bottom: 18px;
}
.purpose-label {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--accent-gold);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 4px;
}
.purpose-desc {
  font-size: 0.9rem;
  color: #1e293b;
  line-height: 1.6;
  margin: 0;
  font-weight: 500;
}

/* Card Footer */
.pillar-card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  padding-top: 14px;
  border-top: none;
  margin-top: auto;
}
.footer-quote-wrap {
  flex: 1;
  min-width: 240px;
}
.closing-quote-text {
  font-size: 0.88rem;
  font-style: italic;
  font-weight: 600;
  color: #64748b;
}
.footer-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}
.pillar-inquire-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--primary-blue);
  color: #ffffff;
  border: none;
  padding: 8px 16px;
  border-radius: var(--radius-sm);
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
}
.pillar-inquire-btn:hover {
  background: var(--accent-gold);
  color: var(--primary-dark);
  transform: translateY(-1px);
}
.pillar-detail-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.84rem;
  font-weight: 600;
  color: #475569;
  text-decoration: none;
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
}
.pillar-detail-link:hover {
  color: var(--primary-blue);
  background: #e2e8f0;
}

/* 5. Synthesis Grand Banner */
.synthesis-grand-banner {
  background: linear-gradient(135deg, var(--primary-blue) 0%, #062645 100%);
  border-radius: 16px;
  border: none;
  padding: 32px 34px;
  color: #ffffff;
  box-shadow: 0 6px 24px rgba(8, 59, 102, 0.16);
}
.synthesis-header {
  text-align: center;
  max-width: 680px;
  margin: 0 auto 26px auto;
}
.synthesis-badge {
  display: inline-block;
  background: rgba(212, 175, 55, 0.18);
  color: var(--accent-gold);
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.8px;
  margin-bottom: 10px;
  border: none;
}
.synthesis-title {
  font-family: var(--font-khmer-title);
  font-size: 1.4rem;
  font-weight: 800;
  color: var(--accent-gold);
  margin: 0 0 6px 0;
  line-height: 1.35;
  letter-spacing: 0.5px;
}
.synthesis-sub {
  font-size: 1rem;
  font-weight: 600;
  color: #cbd5e1 !important;
  margin: 0 0 10px 0;
  letter-spacing: 0.5px;
}
.synthesis-premise {
  font-size: 0.95rem;
  color: #e2e8f0 !important;
  line-height: 1.6;
  margin: 0;
}

/* Dimensions Grid */
.synthesis-dimensions-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}
.dimension-card {
  background: rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  padding: 18px 20px;
  backdrop-filter: blur(8px);
  transition: all var(--transition-fast);
}
.dimension-card:hover {
  background: rgba(255, 255, 255, 0.14);
  transform: translateY(-2px);
}
.dim-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}
.dim-index {
  font-size: 1.1rem;
  font-weight: 800;
  color: var(--accent-gold) !important;
}
.dim-icon {
  color: #93c5fd !important;
}
.dim-name {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: #ffffff !important;
  margin: 0 0 6px 0;
}
.dim-desc {
  font-size: 0.88rem;
  color: #e2e8f0 !important;
  line-height: 1.55;
  margin: 0;
}

/* Synthesis Mission */
.synthesis-mission {
  background: rgba(255, 255, 255, 0.06);
  border-radius: 10px;
  padding: 16px 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  margin-bottom: 22px;
  text-align: center;
}
.synthesis-mission p {
  font-size: 0.95rem;
  color: #f1f5f9 !important;
  line-height: 1.7;
  margin: 0;
  font-weight: 500;
}

/* Action Callouts Grid */
.synthesis-callouts-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin-bottom: 28px;
}
.callout-pill {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.1);
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  font-size: 0.84rem;
  color: #ffffff !important;
  font-weight: 600;
}
.callout-pill span {
  color: #ffffff !important;
}
.callout-icon {
  color: var(--accent-gold) !important;
  flex-shrink: 0;
}

/* Force high contrast text inside dark synthesis banner */
.synthesis-grand-banner p,
.synthesis-grand-banner span:not(.dim-index):not(.dim-icon):not(.callout-icon):not(.slogan-lead):not(.synthesis-badge) {
  color: #ffffff !important;
}
.synthesis-grand-banner .dim-desc,
.synthesis-grand-banner .synthesis-premise {
  color: #f1f5f9 !important;
}
.synthesis-grand-banner .synthesis-sub {
  color: #cbd5e1 !important;
}

/* Synthesis Footer */
.synthesis-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  padding-top: 20px;
  border-top: none;
}
.slogan-lead {
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--accent-gold);
  letter-spacing: 0.8px;
  text-transform: uppercase;
  display: block;
  margin-bottom: 2px;
}
.slogan-text {
  font-size: 1.1rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
}
.synthesis-cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--accent-gold);
  color: var(--primary-dark);
  border: none;
  padding: 11px 22px;
  border-radius: var(--radius-sm);
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  transition: all var(--transition-fast);
}
.synthesis-cta-btn:hover {
  background: #ffffff;
  transform: translateY(-1px);
}

@media (max-width: 900px) {
  .intro-points-grid {
    grid-template-columns: 1fr;
  }
  .audience-checklist {
    grid-template-columns: 1fr;
  }
  .synthesis-dimensions-grid {
    grid-template-columns: 1fr;
  }
  .synthesis-callouts-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .pillars-main-card {
    padding: 20px 16px 30px;
  }
  .pillar-grand-card {
    padding: 18px 16px;
  }
  .synthesis-grand-banner {
    padding: 22px 18px;
  }
  .synthesis-callouts-grid {
    grid-template-columns: 1fr;
  }
  .pillar-card-footer {
    flex-direction: column;
    align-items: flex-start;
  }
  .footer-actions {
    width: 100%;
    justify-content: space-between;
  }
  .synthesis-footer {
    flex-direction: column;
    align-items: flex-start;
  }
  .synthesis-cta-btn {
    width: 100%;
    justify-content: center;
  }
}
</style>

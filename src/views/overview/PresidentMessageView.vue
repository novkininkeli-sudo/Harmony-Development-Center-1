<template>
  <div class="container page-layout-grid">
    <LeftSidebar />
    <main class="main-content-pane">
      <article class="content-box president-article-card">
        
        <!-- 1. Clean Page Header -->
        <header class="pres-page-header">
          <div class="pres-title-group">
            <h1 class="pres-main-heading">{{ t.overview.presidentMessage.title }}</h1>
            <p class="pres-sub-heading">{{ lang === 'km' ? "Message from President • Harmony Development Center" : 'Official Address from HDC Leadership' }}</p>
          </div>
          <div class="pres-header-line"></div>
        </header>

        <!-- 2. Clean Executive Profile Intro -->
        <div class="pres-profile-row">
          <div class="pres-photo-frame">
            <img :src="t.overview.presidentMessage.avatar" alt="President of HDC" class="pres-photo-img" />
          </div>
          
          <div class="pres-profile-info">
            <div class="pres-position-tag">{{ t.overview.presidentMessage.speaker }}</div>
            <h2 class="pres-org-name">{{ t.overview.presidentMessage.organization }}</h2>
            <p class="pres-welcome-quote">
              <Quote size="16" class="quote-mini-icon" />
              <span>{{ t.overview.presidentMessage.welcome }}</span>
            </p>
          </div>
        </div>

        <!-- 3. Clean Reading Paragraphs -->
        <div class="pres-text-content">
          <p v-for="(para, idx) in t.overview.presidentMessage.paragraphs" :key="idx" class="pres-body-para">
            {{ para }}
          </p>
        </div>

        <!-- 4. Four Pillars (Light, Clean 2x2 Grid) -->
        <div class="pres-pillars-section">
          <h3 class="pillars-title">
            <Sparkles size="16" class="pillars-icon" />
            <span>{{ lang === 'km' ? 'សសរស្តម្ភ និងចក្ខុវិស័យស្នូលទាំង ៤' : 'Four Core Foundational Pillars' }}</span>
          </h3>
          <div class="pillars-grid">
            <div v-for="(pillar, pidx) in t.overview.presidentMessage.pillars" :key="pidx" class="pillar-card">
              <CheckCircle2 size="18" class="pillar-check-icon" />
              <span class="pillar-label">{{ pillar }}</span>
            </div>
          </div>
        </div>

        <!-- 5. Visionary Conclusion Box -->
        <div class="pres-conclusion-card">
          <Quote size="24" class="conclusion-quote-icon" />
          <p class="conclusion-text">{{ t.overview.presidentMessage.conclusion }}</p>
        </div>

        <!-- 6. Formal Sign-off -->
        <footer class="pres-signoff-row">
          <div class="signoff-text">
            <p class="signoff-closing">{{ t.overview.presidentMessage.closing }}</p>
            <h4 class="signoff-name">{{ t.overview.presidentMessage.speaker }}</h4>
            <p class="signoff-org">{{ t.overview.presidentMessage.organization }}</p>
          </div>
          <div class="signoff-badge">
            <Award size="32" class="seal-icon" />
            <span class="seal-text">HDC OFFICIAL</span>
          </div>
        </footer>

      </article>
    </main>
    <RightSidebar />
  </div>
</template>

<script setup>
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { Award, Sparkles, CheckCircle2, Quote } from 'lucide-vue-next';

const { t, lang } = useLanguage();
</script>

<style scoped>
/* Main Card Shell - Clean & Spacious */
.president-article-card {
  padding: 32px 36px 40px;
  background: #ffffff;
  border-radius: var(--radius-md);
  box-shadow: 0 2px 12px rgba(0, 45, 92, 0.06);
  border: 1px solid #e2e8f0;
}

/* 1. Clean Page Header */
.pres-page-header {
  margin-bottom: 24px;
}

.pres-main-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  line-height: 1.4;
  margin: 0 0 4px 0;
}

.pres-sub-heading {
  font-size: 0.88rem;
  color: #64748b;
  margin: 0 0 14px 0;
  font-weight: 500;
}

.pres-header-line {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.2) 80%, transparent 100%);
  width: 100%;
}

/* 2. Clean Executive Profile Row (Light & Balanced) */
.pres-profile-row {
  display: flex;
  align-items: center;
  gap: 22px;
  padding: 16px 20px;
  background: #f8fafc;
  border: 1px solid #edf2f7;
  border-radius: 10px;
  margin-bottom: 24px;
}

.pres-photo-frame {
  width: 110px;
  height: 125px;
  flex-shrink: 0;
  border-radius: 8px;
  overflow: hidden;
  border: 2px solid #e5a91b;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
  background: #ffffff;
}

.pres-photo-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 15%;
  display: block;
}

.pres-profile-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}

.pres-position-tag {
  display: inline-block;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--primary-blue);
  background: #e0edfa;
  padding: 2px 10px;
  border-radius: 4px;
  width: fit-content;
}

.pres-org-name {
  font-size: 0.96rem;
  font-weight: 600;
  color: #334155;
  margin: 0;
}

.pres-welcome-quote {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin: 6px 0 0 0;
  font-size: 0.92rem;
  color: #0f3d6c;
  line-height: 1.5;
  font-style: italic;
}

.quote-mini-icon {
  color: #d4af37;
  flex-shrink: 0;
  margin-top: 3px;
}

/* 3. Clean Reading Paragraphs */
.pres-text-content {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 24px;
}

.pres-body-para {
  margin: 0;
  color: #334155;
  font-size: 1rem;
  line-height: 1.95;
  text-align: left;
  text-indent: 1.8rem;
  font-family: var(--font-body);
}

/* 4. Four Pillars (Light & Modern Cards) */
.pres-pillars-section {
  margin-bottom: 24px;
  padding: 18px 20px;
  background: #f0f7ff;
  border: 1px solid #d0e4f7;
  border-radius: 10px;
}

.pillars-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 12px 0;
}

.pillars-icon {
  color: #d97706;
}

.pillars-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.pillar-card {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  padding: 10px 14px;
  border-radius: 6px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
}

.pillar-check-icon {
  color: #16a34a;
  flex-shrink: 0;
}

.pillar-label {
  font-size: 0.88rem;
  font-weight: 600;
  color: #1e293b;
  line-height: 1.35;
}

/* 5. Visionary Conclusion Box (Warm & Soft) */
.pres-conclusion-card {
  display: flex;
  gap: 14px;
  background: #fffdfa;
  padding: 18px 22px;
  border-left: 4px solid #d4af37;
  border-radius: 0 8px 8px 0;
  border-top: 1px solid #fef3c7;
  border-bottom: 1px solid #fef3c7;
  border-right: 1px solid #fef3c7;
  margin-bottom: 24px;
}

.conclusion-quote-icon {
  color: #d4af37;
  flex-shrink: 0;
  margin-top: 2px;
}

.conclusion-text {
  margin: 0;
  color: #1e3a5f;
  font-size: 0.96rem;
  line-height: 1.9;
  font-style: italic;
  text-align: left;
}

/* 6. Formal Sign-off */
.pres-signoff-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  padding-top: 18px;
  border-top: 1px dashed #cbd5e1;
}

.signoff-text {
  display: flex;
  flex-direction: column;
}

.signoff-closing {
  font-size: 0.9rem;
  font-style: italic;
  color: #64748b;
  margin: 0 0 6px 0;
}

.signoff-name {
  font-family: var(--font-khmer-title);
  font-size: 1.1rem;
  color: var(--primary-blue);
  margin: 0 0 2px 0;
}

.signoff-org {
  font-size: 0.82rem;
  color: #64748b;
  margin: 0;
}

.signoff-badge {
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #94a3b8;
}

.seal-icon {
  color: #d4af37;
  margin-bottom: 2px;
}

.seal-text {
  font-size: 0.62rem;
  font-weight: 800;
  letter-spacing: 1px;
}

@media (max-width: 800px) {
  .pres-profile-row {
    flex-direction: column;
    text-align: center;
    align-items: center;
  }
  .pres-position-tag {
    margin: 0 auto;
  }
  .pres-welcome-quote {
    justify-content: center;
  }
  .pillars-grid {
    grid-template-columns: 1fr;
  }
  .pres-signoff-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
}
</style>


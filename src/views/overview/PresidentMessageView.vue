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
  box-shadow: 0 4px 20px rgba(0, 45, 92, 0.05);
  border: none;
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
  padding: 18px 22px;
  background: #f8fafc;
  border: none;
  border-radius: 12px;
  margin-bottom: 24px;
}

.pres-photo-frame {
  width: 110px;
  height: 125px;
  flex-shrink: 0;
  border-radius: 10px;
  overflow: hidden;
  border: none;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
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
  padding: 3px 10px;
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
  gap: 14px;
  margin-bottom: 24px;
}

.pres-body-para {
  margin: 0;
  color: var(--text-main);
  font-size: 0.98rem;
  line-height: 1.85;
  text-align: left;
  font-family: var(--font-body);
  font-weight: 400;
  overflow-wrap: break-word;
}

/* 4. Four Pillars (Light & Modern Cards) */
.pres-pillars-section {
  margin-bottom: 28px;
  padding: 20px 24px;
  background: #f0f7ff;
  border: none;
  border-radius: 12px;
}

.pillars-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 14px 0;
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
  border: none;
  padding: 11px 16px;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0, 45, 92, 0.05);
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
  border-left: none;
  border-radius: 0 10px 10px 0;
  border-top: none;
  border-bottom: none;
  border-right: none;
  box-shadow: 0 2px 10px rgba(212, 175, 55, 0.08);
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
/* 6. Formal Sign-off (Centered & Harmonious) */
.pres-signoff-row {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding-top: 24px;
  gap: 12px;
  margin-top: 8px;
  border-top: 1px dashed #e2e8f0;
}

.signoff-text {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.signoff-closing {
  font-size: 0.95rem;
  font-style: italic;
  color: #64748b;
  margin: 0 0 8px 0;
  text-align: center;
  font-family: var(--font-khmer-title);
  line-height: 1.5;
}

.signoff-name {
  font-family: var(--font-khmer-title);
  font-size: 1.18rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
  text-align: center;
}

.signoff-org {
  font-size: 0.88rem;
  color: #475569;
  margin: 0;
  text-align: center;
  font-family: var(--font-khmer-title);
  line-height: 1.4;
}

.signoff-badge {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #94a3b8;
  margin-top: 4px;
}

.seal-icon {
  color: #d4af37;
  margin-bottom: 2px;
}

.seal-text {
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 1px;
}

@media (max-width: 800px) {
  .president-article-card {
    padding: 16px 14px 24px;
  }
  .pres-main-heading {
    font-size: 1.18rem;
    line-height: 1.35;
  }
  .pres-sub-heading {
    font-size: 0.78rem;
    margin-bottom: 10px;
  }
  .pres-profile-row {
    flex-direction: column;
    text-align: center;
    align-items: center;
    padding: 14px 12px;
    gap: 12px;
  }
  .pres-photo-frame {
    width: 90px;
    height: 100px;
  }
  .pres-position-tag {
    margin: 0 auto;
    font-size: 0.76rem;
  }
  .pres-org-name {
    font-size: 0.88rem;
  }
  .pres-welcome-quote {
    justify-content: center;
    font-size: 0.85rem;
  }
  .pres-body-para {
    font-size: 0.92rem;
    line-height: 1.78;
    text-align: left;
  }
  .pillars-grid {
    grid-template-columns: 1fr;
  }
  .pres-signoff-row {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 12px;
  }
}
</style>


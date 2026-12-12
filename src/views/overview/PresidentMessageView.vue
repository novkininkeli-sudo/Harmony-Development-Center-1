<template>
  <div class="container page-layout-grid">
    <LeftSidebar />
    <main class="main-content-pane">
      <article class="content-box president-article-card">
        
        <!-- 1. Clean Page Header -->
        <header class="pres-page-header">
          <div class="pres-title-group">
            <h1 class="pres-main-heading">{{ lang === 'km' ? '០២. ' : '02. ' }}{{ t.overview.presidentMessage.title }}</h1>
           
          </div>
          <div class="pres-header-line"></div>
        </header>

        <!-- 2. Clean Executive Profile Intro -->
        <div class="pres-profile-row">
          <div class="pres-photo-frame">
            <img 
              :src="presidentAvatarSrc" 
              :alt="t.overview.presidentMessage.speaker || 'President of HDC'" 
              class="pres-photo-img" 
              @error="onPresidentImgError"
            />
          </div>
          
          <div class="pres-profile-info">
            <span class="pres-position-tag">{{ t.overview.presidentMessage.position || (lang === 'km' ? 'អគ្គនាយិកា' : 'President') }}</span>
            <h2 class="pres-speaker-name">{{ t.overview.presidentMessage.speaker }}</h2>
            <p class="pres-org-name">{{ t.overview.presidentMessage.organization }}</p>
            <div v-if="t.overview.presidentMessage.welcome" class="pres-welcome-quote">
               <Quote size="15" class="quote-mini-icon" />
               <span>{{ t.overview.presidentMessage.welcome }}</span>
            </div>
          </div>
        </div>

        <!-- 3. Clean Reading Paragraphs (Intro) -->
        <div class="pres-text-content">
          <p 
            v-for="(para, idx) in (t.overview.presidentMessage.introParagraphs || t.overview.presidentMessage.paragraphs)" 
            :key="'intro-' + idx" 
            class="pres-body-para"
          >
            {{ para }}
          </p>
        </div>

        <!-- 4. Foundational Pillars -->
        <div v-if="t.overview.presidentMessage.pillars?.length" class="pres-pillars-section">
          <h3 class="pillars-title">
            <Sparkles size="16" class="pillars-icon" />
            <span>{{ t.overview.presidentMessage.pillarsTitle || (lang === 'km' ? 'សសរស្តម្ភសំខាន់ៗនៃជីវិតដ៏មានអត្ថន័យចំនួន ៣' : '3 Main Pillars of a Meaningful Life') }}</span>
          </h3>
          <div class="pillars-grid">
            <div v-for="(pillar, pidx) in t.overview.presidentMessage.pillars" :key="pidx" class="pillar-card">
              <CheckCircle2 size="18" class="pillar-check-icon" />
              <span class="pillar-label">{{ pillar }}</span>
            </div>
          </div>
          <p v-if="t.overview.presidentMessage.pillarDesc" class="pillar-desc-text">
            {{ t.overview.presidentMessage.pillarDesc }}
          </p>
        </div>

        <!-- 5. Purpose & Impact Slogan Banner -->
        <div v-if="t.overview.presidentMessage.slogan" class="pres-purpose-callout">
          <p v-if="t.overview.presidentMessage.purposeIntro" class="purpose-intro-lead">
            {{ t.overview.presidentMessage.purposeIntro }}
          </p>
          <div class="purpose-slogan-box">
            <Quote size="22" class="purpose-quote-icon" />
            <p class="purpose-slogan-text">{{ t.overview.presidentMessage.slogan }}</p>
          </div>
        </div>

        <!-- 6. Secondary Body Paragraphs -->
        <div v-if="t.overview.presidentMessage.bodyParagraphs?.length" class="pres-text-content">
          <p 
            v-for="(para, idx) in t.overview.presidentMessage.bodyParagraphs" 
            :key="'body-' + idx" 
            class="pres-body-para"
          >
            {{ para }}
          </p>
        </div>

        <!-- 7. Visionary Conclusion Box -->
        <div v-if="t.overview.presidentMessage.conclusion" class="pres-conclusion-card">
          <p class="conclusion-text">{{ t.overview.presidentMessage.conclusion }}</p>
        </div>

        <!-- 8. Formal Sign-off -->
        <footer class="pres-signoff-row">
          <div class="signoff-box">
            <p v-if="t.overview.presidentMessage?.closing" class="signoff-closing">{{ t.overview.presidentMessage.closing }}</p>
            <h5 v-if="t.overview.presidentMessage?.signoffRole" class="signoff-role">{{ t.overview.presidentMessage.signoffRole }}</h5>
            <div class="signoff-signature-space"></div>
            <h4 class="signoff-name">{{ t.overview.presidentMessage.speaker }}</h4>
          </div>
        </footer>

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
import { Award, Sparkles, CheckCircle2, Quote } from 'lucide-vue-next';
import presidentImg from '../../assets/president.webp';

const { t, lang } = useLanguage();

const presidentAvatarSrc = computed(() => {
  return presidentImg;
});

function onPresidentImgError(e) {
  e.target.src = presidentImg;
}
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


.pres-header-line {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.2) 80%, transparent 100%);
  width: 100%;
}

/* 2. Clean Executive Profile Row (Full White Frame, Clean & Modern) */
.pres-profile-row {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  padding: 24px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 45, 92, 0.05);
  margin-bottom: 28px;
  text-align: center;
}

.pres-photo-frame {
  width: 100%;
  max-width: 520px;
  aspect-ratio: 407 / 567;
  max-height: 600px;
  height: auto;
  flex-shrink: 0;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  box-shadow: 0 6px 24px rgba(0, 45, 92, 0.08);
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.pres-photo-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  display: block;
}

.pres-profile-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  width: 100%;
  container-type: inline-size;
}

.pres-position-tag {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--primary-blue);
  background: #e0edfa;
  border: 1px solid rgba(8, 59, 102, 0.1);
  padding: 3px 12px;
  border-radius: 20px;
}

.pres-speaker-name {
  font-family: var(--font-khmer-title);
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 2px 0 0 0;
  line-height: 1.35;
  text-align: center;
}

.pres-org-name {
  font-size: 0.92rem;
  font-weight: 500;
  color: #64748b;
  margin: 0;
  text-align: center;
}

.pres-welcome-quote {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  max-width: 100%;
  margin-top: 8px;
  padding: 8px 14px;
  background: #ffffff;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  font-size: 0.86rem;
  font-size: clamp(0.76rem, 2.35cqi, 0.88rem);
  font-weight: 500;
  color: #0f3d6c;
  line-height: 1.5;
  text-align: center;
  white-space: nowrap;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.03);
}

.quote-mini-icon {
  color: #d4af37;
  flex-shrink: 0;
}

/* 3. Clean Reading Paragraphs */
.pres-text-content {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 28px;
}

.pres-body-para {
  margin: 0 0 16px 0;
  color: #1e293b;
  font-size: 1.02rem;
  line-height: 1.85;
  text-align: left;
  text-align-last: left;
  letter-spacing: normal;
  word-spacing: normal;
  text-indent: 0;
  font-family: var(--font-body);
  font-weight: 400;
  overflow-wrap: break-word;
  word-break: normal;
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
  grid-template-columns: repeat(3, 1fr);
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

.pillar-desc-text {
  margin: 16px 0 0 0;
  color: #334155;
  font-size: 1.02rem;
  line-height: 1.85;
  font-family: var(--font-body);
}

/* 5. Purpose & Slogan Callout */
.pres-purpose-callout {
  margin: 26px 0 30px 0;
}

.purpose-intro-lead {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem !important;
  font-weight: 700 !important;
  color: var(--primary-blue) !important;
  margin: 0 0 12px 0 !important;
  line-height: 1.6;
}

.purpose-slogan-box {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  background: linear-gradient(135deg, #fefdf9 0%, #f4f8fd 100%);
  border: 1.5px solid #d4af37;
  border-radius: 12px;
  padding: 20px 24px;
  text-align: center;
  box-shadow: 0 4px 18px rgba(212, 175, 55, 0.12);
}

.purpose-quote-icon {
  color: #d4af37;
  flex-shrink: 0;
}

.content-box p.purpose-slogan-text,
html[lang="km"] .content-box p.purpose-slogan-text,
html[lang="en"] .content-box p.purpose-slogan-text,
.purpose-slogan-text {
  margin: 0 !important;
  font-family: var(--font-khmer-title) !important;
  font-size: 1.22rem !important;
  font-weight: 700 !important;
  color: #0b3764 !important;
  line-height: 1.7 !important;
  letter-spacing: normal !important;
  text-align: center !important;
}

/* 6. Visionary Conclusion Box (Warm & Soft) */
.pres-conclusion-card {
  display: flex;
  gap: 14px;
  background: #fdfaf3;
  padding: 20px 24px;
  border-left: 4px solid #d4af37;
  border-radius: 0 12px 12px 0;
  border-top: none;
  border-bottom: none;
  border-right: none;
  box-shadow: 0 2px 12px rgba(212, 175, 55, 0.1);
  margin-bottom: 28px;
}

.conclusion-quote-icon {
  color: #d4af37;
  flex-shrink: 0;
  margin-top: 2px;
}

.conclusion-text {
  margin: 0;
  color: #1e3a5f;
  font-size: 0.95rem;
  line-height: 1.76;
  font-style: normal;
  text-align: left;
  text-align-last: left;
  letter-spacing: -0.015em;
  word-spacing: normal;
  hyphens: none;
  -webkit-hyphens: none;
}

/* 6. Formal Sign-off (Matching Cambodian Official Protocol) */
.pres-signoff-row {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding-top: 36px;
  margin-top: 16px;
  border-top: 1px dashed #e2e8f0;
}

.signoff-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: 100%;
}

.signoff-closing {
  font-size: 0.98rem;
  color: #334155;
  margin: 0 0 16px 0;
  text-align: center;
  font-family: var(--font-khmer-title);
  line-height: 1.6;
}

.signoff-role {
  font-family: var(--font-khmer-title);
  font-size: 1.08rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
  text-align: center;
  line-height: 1.5;
}

.signoff-signature-space {
  height: 64px;
}

.signoff-name {
  font-family: var(--font-khmer-title);
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--primary-blue);
  margin: 0;
  text-align: center;
}

@media (max-width: 800px) {
  .president-article-card {
    padding: 20px 12px 28px;
  }
  .pres-main-heading {
    font-size: 1.15rem;
    line-height: 1.4;
    text-align: left;
  }
  .pres-sub-heading {
    font-size: 0.88rem;
    margin-bottom: 12px;
    text-align: left;
  }
  .pres-profile-row {
    flex-direction: column;
    text-align: center;
    align-items: center;
    padding: 16px 14px 20px;
    gap: 14px;
  }
  .pres-photo-frame {
    width: 100%;
    max-width: 100%;
    height: auto;
    aspect-ratio: 407 / 567;
    max-height: 480px;
  }
  .pres-position-tag {
    font-size: 0.75rem;
    padding: 3px 12px;
  }
  .pres-speaker-name {
    font-size: 1.15rem;
  }
  .pres-org-name {
    font-size: 0.86rem;
  }
  .pres-welcome-quote {
    font-size: 0.82rem;
    padding: 6px 12px;
    white-space: normal;
  }
  .pres-body-para {
    font-size: 1.02rem;
    line-height: 1.85;
    text-align: left;
    text-align-last: left;
    letter-spacing: normal;
    word-spacing: normal;
    text-indent: 0;
    hyphens: none;
    -webkit-hyphens: none;
    margin-bottom: 14px;
  }
  .pillars-grid {
    grid-template-columns: 1fr;
  }
  .purpose-slogan-box {
    padding: 16px 18px;
    gap: 10px;
    flex-direction: column;
  }
  .content-box p.purpose-slogan-text,
  html[lang="km"] .content-box p.purpose-slogan-text,
  html[lang="en"] .content-box p.purpose-slogan-text,
  .purpose-slogan-text {
    font-size: 1.08rem !important;
    line-height: 1.65 !important;
  }
  .pres-signoff-row {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 12px;
  }
}
</style>


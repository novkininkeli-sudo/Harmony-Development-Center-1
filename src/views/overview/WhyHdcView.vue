<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box why-main-card">
        <!-- Page Header -->
        <header class="why-page-header">
          <nav class="breadcrumb-trail" aria-label="Breadcrumb" style="display: flex; gap: 8px; font-size: 0.8rem; margin-bottom: 12px;">
            <router-link to="/" style="color: var(--primary-blue); font-weight: 600;">{{ t.nav.home }}</router-link>
            <span class="crumb-sep" style="color: var(--text-muted);">/</span>
            <router-link to="/overview" style="color: var(--primary-blue); font-weight: 600;">{{ t.overview.title }}</router-link>
            <span class="crumb-sep" style="color: var(--text-muted);">/</span>
            <span class="active-crumb" style="color: var(--accent-red); font-weight: 600;">{{ pageNumber }}{{ pageTitle }}</span>
          </nav>

          <div class="why-title-group">
            <h1 class="why-main-heading">{{ pageNumber }}{{ pageTitle }}</h1>
            <p class="why-sub-heading">{{ pageSubtitle }}</p>
          </div>
          <div class="why-header-line"></div>
        </header>

        <div class="why-cards-grid" :class="{ 'is-single-card': (reasonsList?.length || 0) <= 1 }">
          <div v-for="(reason, idx) in reasonsList" :key="idx" class="why-detail-card">
            <div v-if="(reasonsList?.length || 0) > 1" class="why-card-top">
              <span class="why-index">0{{ idx + 1 }}</span>
              <div class="why-icon-wrap">
                <CheckCircle2 size="18" class="why-check" />
              </div>
            </div>
            <h4 v-if="reason.title">{{ reason.title }}</h4>

            <div class="why-paragraphs-wrapper">
              <p
                v-for="(para, pIdx) in getReasonParagraphs(reason)"
                :key="pIdx"
                class="why-body-para"
                :class="{
                  'lead-para': pIdx === 0,
                  'pillar-para': para.includes('Couple • Career • Family'),
                  'slogan-para': para.includes('Harmony in Life') || para.includes('ភាពសុខដុមរមនាក្នុងជីវិត')
                }"
              >
                {{ para }}
              </p>
            </div>
          </div>
        </div>

        <div class="why-cta-banner">
          <div class="cta-text">
            <h3>{{ lang === 'km' ? 'ត្រៀមខ្លួនរួចរាល់ក្នុងការផ្លាស់ប្តូរជីវិត?' : 'Ready to Transform Your Life?' }}</h3>
            <p>{{ lang === 'km' ? 'ទាក់ទងមកយើងខ្ញុំឥឡូវនេះ ដើម្បីទទួលបានការប្រឹក្សាដោយឥតគិតថ្លៃដំបូង' : 'Contact our team today for an initial consultation session' }}</p>
          </div>
          <router-link to="/contact" class="why-cta-button">
            {{ lang === 'km' ? 'ទាក់ទងមកយើង' : 'Contact Us' }}
          </router-link>
        </div>
      </article>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { CheckCircle2, HelpCircle } from 'lucide-vue-next';

const route = useRoute();
const { t, lang } = useLanguage();

const isWhyExistRoute = computed(() => {
  return route.path.includes('why-exist');
});

const pageNumber = computed(() => {
  return isWhyExistRoute.value ? (lang.value === 'km' ? '១០. ' : '10. ') : (lang.value === 'km' ? '០៩. ' : '09. ');
});

const pageTitle = computed(() => {
  if (isWhyExistRoute.value) {
    return lang.value === 'km' 
      ? 'ហេតុអ្វីបានជា KouPrenGPret និង Harmony Development Center កកើតឡើង?' 
      : 'Why Do KouPrenGPret and Harmony Development Center Exist?';
  }
  return lang.value === 'km'
    ? 'ហេតុអ្វីជ្រើសរើស KouPrenGPret?'
    : 'Why Choose KouPrenGPret?';
});

const pageSubtitle = computed(() => {
  if (isWhyExistRoute.value) {
    return lang.value === 'km'
      ? 'ការកសាងជីវិតដោយការយល់ដឹង និងសុខដុមរមនា (Couple • Career • Family)'
      : 'Building a Life of Understanding & Harmony across Couple • Career • Family';
  }
  return lang.value === 'km'
    ? 'ឧត្តមភាពប្រកួតប្រជែង និងមូលហេតុដែលអ្នកគួរជ្រើសរើស គូព្រេងព្រឹទ្ធ'
    : 'Competitive Advantages & Why You Should Choose KouPrenGPret';
});

const reasonsList = computed(() => {
  if (isWhyExistRoute.value) {
    return t.value.overview.whyHdc.reasons;
  }
  return (t.value.overview.whyHDC?.reasons || t.value.overview.whyHdc.reasons);
});

const getReasonParagraphs = (reason) => {
  if (reason?.paragraphs && Array.isArray(reason.paragraphs) && reason.paragraphs.length > 0) {
    return reason.paragraphs;
  }
  if (typeof reason?.desc === 'string') {
    return reason.desc.split('\n\n').map(p => p.trim()).filter(Boolean);
  }
  return [];
};
</script>

<style scoped>
.why-main-card {
  padding: 30px 34px 40px;
  background: #ffffff;
  border-radius: var(--radius-md);
  box-shadow: 0 4px 20px rgba(0, 45, 92, 0.04);
}

.why-page-header {
  margin-bottom: 24px;
}

.why-main-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  line-height: 1.4;
  margin: 0 0 4px 0;
}

.why-sub-heading {
  font-size: 0.92rem;
  color: #64748b;
  margin: 0 0 14px 0;
  font-weight: 500;
}

.why-header-line {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.2) 80%, transparent 100%);
  width: 100%;
}

.why-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.why-cards-grid.is-single-card {
  grid-template-columns: 1fr;
}

.why-detail-card {
  padding: 28px 32px;
  background: #f8fafc;
  border-radius: 14px;
  border: none;
  transition: all var(--transition-fast);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.02);
}

.why-cards-grid.is-single-card .why-detail-card {
  padding: 32px 36px;
  background: #f8fafc;
  border: none;
  box-shadow: 0 4px 18px rgba(8, 59, 102, 0.03);
}

.why-detail-card:hover {
  background: #f1f5f9;
  box-shadow: 0 8px 24px rgba(8, 59, 102, 0.06);
}

.why-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.why-index {
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--accent-gold);
}

.why-icon-wrap {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: #e0edfa;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary-blue);
}

.why-detail-card h4 {
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin-bottom: 16px;
  line-height: 1.45;
}

.why-paragraphs-wrapper {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.why-body-para {
  font-size: 0.98rem;
  color: #334155;
  line-height: 1.95;
  margin: 0;
  text-align: left;
  text-align-last: left;
  word-break: normal;
  overflow-wrap: break-word;
}

.why-body-para.lead-para {
  font-size: 1.04rem;
  font-weight: 500;
  color: #1e293b;
  line-height: 1.9;
}

.why-body-para.pillar-para {
  background: #edf2f7;
  padding: 14px 18px;
  border-radius: 10px;
  color: #0f172a;
  font-weight: 500;
}

.why-body-para.slogan-para {
  margin-top: 6px;
  padding: 18px 22px;
  background: linear-gradient(135deg, rgba(8, 59, 102, 0.05), rgba(212, 175, 55, 0.12));
  border-radius: 12px;
  font-weight: 600;
  color: var(--primary-blue);
  white-space: pre-line;
  line-height: 1.75;
}

.why-cta-banner {
  margin-top: 32px;
  padding: 24px 28px;
  background: linear-gradient(135deg, var(--primary-blue), #062645);
  border-radius: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #ffffff;
  flex-wrap: wrap;
  gap: 16px;
}

.cta-text h3 {
  font-family: var(--font-khmer-title);
  font-size: 1.25rem;
  margin-bottom: 6px;
  color: #ffffff !important;
  font-weight: 700;
  line-height: 1.45;
}

.cta-text p,
.why-cta-banner p {
  color: #f8fafc !important;
  font-size: 1rem !important;
  opacity: 1 !important;
  margin: 0;
  line-height: 1.75 !important;
}

.why-cta-button {
  padding: 12px 24px;
  background: var(--accent-gold);
  color: #062b4e !important;
  border-radius: var(--radius-sm);
  font-weight: 700;
  font-size: 0.9rem;
  text-decoration: none;
  transition: all var(--transition-fast);
}

.why-cta-button:hover {
  background: #ffffff;
  transform: translateY(-1px);
}

@media (max-width: 768px) {
  .why-main-card {
    padding: 20px 14px 28px;
    border-radius: 10px;
  }

  .why-cards-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .why-detail-card,
  .why-cards-grid.is-single-card .why-detail-card {
    padding: 18px 14px;
    border-radius: 10px;
  }

  .why-main-heading {
    font-size: 1.25rem;
    line-height: 1.4;
  }

  .why-sub-heading {
    font-size: 0.88rem;
    margin-bottom: 12px;
  }

  .why-detail-card h4 {
    font-size: 1.08rem;
    margin-bottom: 12px;
  }

  .why-body-para {
    font-size: 0.96rem;
    line-height: 1.78;
  }

  .why-body-para.lead-para {
    font-size: 1.02rem;
    line-height: 1.82;
  }

  .why-body-para.pillar-para {
    padding: 12px 14px;
    font-size: 0.92rem;
  }

  .why-body-para.slogan-para {
    padding: 14px 16px;
    font-size: 0.95rem;
  }

  .why-cta-banner {
    flex-direction: column;
    align-items: flex-start;
    padding: 20px 18px;
    gap: 14px;
  }

  .why-cta-button {
    width: 100%;
    text-align: center;
  }
}

@media (max-width: 480px) {
  .why-main-card {
    padding: 16px 8px 24px;
    border-radius: 8px;
    background: transparent;
    box-shadow: none;
  }

  .why-detail-card,
  .why-cards-grid.is-single-card .why-detail-card {
    padding: 16px 10px;
    border-radius: 8px;
    background: #ffffff;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);
  }

  .why-main-heading {
    font-size: 1.15rem;
  }

  .why-sub-heading {
    font-size: 0.82rem;
  }

  .why-body-para {
    font-size: 0.94rem;
    line-height: 1.75;
  }
}
</style>

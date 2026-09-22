<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box core-main-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/recognition">{{ t.recognition.title }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? '២. ' : '2. ' }}{{ t.recognition.international.title }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="core-header-section">
          <div class="header-badge">
            <Globe size="14" />
            <span>{{ lang === 'km' ? 'កិច្ចសហប្រតិបត្តិការអន្តរជាតិ' : 'INTERNATIONAL ALLIANCES' }}</span>
          </div>
          <h1 class="core-title">{{ lang === 'km' ? '២. ' : '2. ' }}{{ t.recognition.international.title }}</h1>
          <p class="core-subtitle">{{ lang === 'km' ? 'កិច្ចសហប្រតិបត្តិការអន្តរជាតិ និងការទទួលស្គាល់កម្រិតតំបន់' : 'International Alliances & Global Accreditation' }}</p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Intro description if present -->
        <p v-if="t.recognition.international.desc" class="collab-intro-text">{{ t.recognition.international.desc }}</p>

        <!-- 4. Partners Detailed Grid (Style like Why HDC) -->
        <div class="why-cards-grid">
          <div v-for="(item, idx) in partnersList" :key="idx" class="why-detail-card">
            <div class="why-card-top">
              <span class="why-index">{{ item.number || ('0' + (idx + 1)) }}</span>
              <div class="why-icon-wrap">
                <CheckCircle2 size="18" class="why-check" />
              </div>
            </div>
            <h4>{{ item.title }}</h4>
            <p>{{ item.desc }}</p>
          </div>
        </div>
      </article>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { Globe, CheckCircle2 } from 'lucide-vue-next';

const { t, lang } = useLanguage();

const partnersList = computed(() => {
  if (t.value.recognition?.international?.detailedPartners && t.value.recognition.international.detailedPartners.length) {
    return t.value.recognition.international.detailedPartners;
  }
  return (t.value.recognition?.international?.partners || []).map((p, idx) => ({
    number: '0' + (idx + 1),
    title: p,
    desc: lang.value === 'km'
      ? 'កិច្ចសហការស្រាវជ្រាវ ការអភិវឌ្ឍកម្មវិធីសិក្សា និងការផ្លាស់ប្តូរអ្នកជំនាញអន្តរជាតិ។'
      : 'Joint research, curriculum development, and international faculty exchanges.'
  }));
});
</script>

<style scoped>
.core-main-card {
  padding: 30px 34px 38px;
  background: #ffffff;
  border-radius: var(--radius-md);
  border: none;
  box-shadow: 0 2px 12px rgba(0, 45, 92, 0.06);
}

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
}

.crumb-sep {
  color: #cbd5e1;
}

.active-crumb {
  color: var(--accent-red);
  font-weight: 600;
}

.core-header-section {
  margin-bottom: 24px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f0f7ff;
  color: var(--primary-blue);
  border: none;
  padding: 3px 10px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}

.core-title {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
  line-height: 1.35;
}

.core-subtitle {
  font-size: 0.92rem;
  color: #64748b;
  margin: 0 0 14px 0;
  line-height: 1.5;
}

.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}

.collab-intro-text {
  font-size: 0.95rem;
  line-height: 1.8;
  color: var(--text-secondary);
  margin: 0 0 20px 0;
}

.why-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.why-detail-card {
  padding: 22px;
  background: #f8fafc;
  border-radius: 12px;
  border: none;
  transition: all var(--transition-fast);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
  display: flex;
  flex-direction: column;
}

.why-detail-card:hover {
  background: #edf5fe;
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(8, 59, 102, 0.08);
}

.why-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.why-index {
  font-size: 1.3rem;
  font-weight: 800;
  color: var(--accent-gold);
  line-height: 1;
}

.why-icon-wrap {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: #e0edfa;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary-blue);
}

.why-detail-card h4 {
  font-family: var(--font-khmer-title);
  font-size: 1.02rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin-bottom: 6px;
  line-height: 1.4;
}

.why-detail-card p {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.65;
  margin: 0;
}

@media (max-width: 768px) {
  .why-cards-grid {
    grid-template-columns: 1fr;
  }
}
</style>

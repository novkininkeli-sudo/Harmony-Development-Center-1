<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box core-main-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/overview">{{ t.overview.title }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? '៤. ' : '4. ' }}{{ t.overview.coreValues.title }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="core-header-section">
          <div class="header-badge">
            <HeartHandshake size="14" />
            <span>{{ lang === 'km' ? 'គុណតម្លៃគ្រឹះស្ថាប័ន' : 'CORE INSTITUTIONAL VALUES' }}</span>
          </div>
          <h1 class="core-title">{{ lang === 'km' ? '៤. គុណតម្លៃស្នូល' : '4. Core Values' }}</h1>
          <p class="core-subtitle">{{ lang === 'km' ? 'គុណតម្លៃគ្រឹះទាំង ៤ ដែលដឹកនាំសកម្មភាព ក្រមសីលធម៌ និងសេវាកម្មទាំងអស់' : 'Four Core Values Guiding All Actions, Professional Ethics, and Services' }}</p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Core Values Grid (Style like Why HDC) -->
        <div class="why-cards-grid">
          <div v-for="(val, idx) in t.overview.coreValues.values" :key="idx" class="why-detail-card">
            <div class="why-card-top">
              <span class="why-index">0{{ idx + 1 }}</span>
              <div class="why-icon-wrap">
                <CheckCircle2 size="18" class="why-check" />
              </div>
            </div>
            <h4>{{ val.title }}</h4>
            <p>{{ val.desc }}</p>
          </div>
        </div>
      </article>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { HeartHandshake, CheckCircle2 } from 'lucide-vue-next';

const { t, lang } = useLanguage();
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

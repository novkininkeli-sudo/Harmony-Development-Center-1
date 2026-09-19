<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box why-main-card">
        <!-- Page Header -->
        <header class="why-page-header">
          <div class="why-title-group">
            <h1 class="why-main-heading">{{ lang === 'km' ? '៧. ' : '7. ' }}{{ t.overview.whyHdc.title }}</h1>
            <p class="why-sub-heading">{{ lang === 'km' ? 'ឧត្តមភាព និងមូលហេតុដែលអ្នកគួរជ្រើសរើស HDC' : 'Competitive Advantages & Why You Should Choose HDC' }}</p>
          </div>
          <div class="why-header-line"></div>
        </header>

        <div class="why-cards-grid">
          <div v-for="(reason, idx) in t.overview.whyHdc.reasons" :key="idx" class="why-detail-card">
            <div class="why-card-top">
              <span class="why-index">0{{ idx + 1 }}</span>
              <div class="why-icon-wrap">
                <CheckCircle2 size="18" class="why-check" />
              </div>
            </div>
            <h4>{{ reason.title }}</h4>
            <p>{{ reason.desc }}</p>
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
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { CheckCircle2 } from 'lucide-vue-next';

const { t, lang } = useLanguage();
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

.why-detail-card {
  padding: 22px;
  background: #f8fafc;
  border-radius: 12px;
  border: none;
  transition: all var(--transition-fast);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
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

.why-cta-banner {
  margin-top: 28px;
  padding: 22px 26px;
  background: linear-gradient(135deg, var(--primary-blue), #062645);
  border-radius: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #fff;
  flex-wrap: wrap;
  gap: 16px;
}

.cta-text h3 {
  font-size: 1.1rem;
  margin-bottom: 4px;
  color: var(--accent-gold);
}

.cta-text p {
  font-size: 0.9rem;
  opacity: 0.9;
  margin: 0;
}

.why-cta-button {
  padding: 10px 22px;
  background: var(--accent-gold);
  color: var(--primary-dark);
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
  .why-cards-grid {
    grid-template-columns: 1fr;
  }
}
</style>

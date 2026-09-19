<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <div class="content-box">
        <div class="breadcrumb-trail">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span>/</span>
          <router-link to="/overview">{{ t.overview.title }}</router-link>
          <span>/</span>
          <span class="active-crumb">៧. {{ t.overview.whyHdc.title }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">៧. {{ t.overview.whyHdc.title }}</h1>
          <p class="section-sub-title">{{ lang === 'km' ? 'ឧត្តមភាព និងមូលហេតុដែលអ្នកគួរជ្រើសរើស HDC' : 'Competitive Advantages & Why You Should Choose HDC' }}</p>
        </div>
      </div>

      <section class="content-box">
        <div class="why-cards-grid">
          <div v-for="(reason, idx) in t.overview.whyHdc.reasons" :key="idx" class="why-detail-card">
            <div class="why-card-top">
              <span class="why-index">0{{ idx + 1 }}</span>
              <CheckCircle2 size="22" class="why-check" />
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
      </section>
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
.breadcrumb-trail {
  display: flex;
  gap: 8px;
  font-size: 0.8rem;
  color: var(--text-muted);
}
.breadcrumb-trail a {
  color: var(--primary-blue);
  font-weight: 600;
}
.active-crumb {
  color: var(--accent-red);
  font-weight: 600;
}
.why-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
}
.why-detail-card {
  padding: 22px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-color);
  transition: all var(--transition-fast);
}
.why-detail-card:hover {
  background: #ffffff;
  border-color: var(--accent-gold);
  box-shadow: var(--shadow-sm);
}
.why-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}
.why-index {
  font-size: 1.4rem;
  font-weight: 800;
  color: var(--accent-gold);
}
.why-check {
  color: var(--primary-blue);
}
.why-detail-card h4 {
  font-size: 1rem;
  color: var(--primary-blue);
  margin-bottom: 6px;
}
.why-detail-card p {
  font-size: 0.88rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin: 0;
}
.why-cta-banner {
  margin-top: 24px;
  padding: 22px 26px;
  background: linear-gradient(135deg, var(--primary-blue), #1e293b);
  border-radius: var(--radius-sm);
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
  font-size: 0.88rem;
  opacity: 0.9;
  margin: 0;
}
.why-cta-button {
  padding: 10px 20px;
  background: var(--accent-red);
  color: #fff;
  border-radius: var(--radius-sm);
  font-weight: 600;
  font-size: 0.88rem;
  text-decoration: none;
  transition: opacity var(--transition-fast);
}
.why-cta-button:hover {
  opacity: 0.9;
}

@media (max-width: 768px) {
  .why-cards-grid {
    grid-template-columns: 1fr;
  }
}
</style>

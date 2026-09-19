<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <div class="content-box">
        <div class="breadcrumb-trail">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span>/</span>
          <router-link to="/recognition">{{ t.recognition.title }}</router-link>
          <span>/</span>
          <span class="active-crumb">{{ lang === 'km' ? '១. ' : '1. ' }}{{ t.recognition.national.title }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">{{ lang === 'km' ? '១. ' : '1. ' }}{{ t.recognition.national.title }}</h1>
          <p class="section-sub-title">{{ lang === 'km' ? 'កិច្ចសហការ និងអនុស្សរណៈនៃការយោគយល់ (MoU) ជាមួយដៃគូថ្នាក់ជាតិ' : 'National Memorandums of Understanding (MoU) & Strategic Partnerships' }}</p>
        </div>
      </div>

      <section class="content-box">
        <div class="detail-header">
          <Building2 size="20" class="header-icon" />
          <h3>{{ lang === 'km' ? 'បណ្តាញស្ថាប័នដៃគូថ្នាក់ជាតិ' : 'National Partner Organizations' }}</h3>
        </div>
        <p class="collab-desc">{{ t.recognition.national.desc }}</p>

        <div class="partner-details-grid" style="margin-top: 20px;">
          <div v-for="(partner, idx) in t.recognition.national.partners" :key="idx" class="partner-detail-card">
            <div class="pbadge">0{{ idx + 1 }}</div>
            <div class="pbody">
              <h4>{{ partner }}</h4>
              <p>{{ lang === 'km' ? 'កិច្ចសហការលើការបណ្តុះបណ្តាល ការផ្លាស់ប្តូរបទពិសោធន៍ និងការផ្តល់ឱកាសការងារ។' : 'Collaboration on vocational training, knowledge exchange, and employment opportunities.' }}</p>
            </div>
          </div>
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
import { Building2 } from 'lucide-vue-next';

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
.collab-desc {
  font-size: 0.95rem;
  line-height: 1.8;
  color: var(--text-secondary);
}
.partner-details-grid {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.partner-detail-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
  border: none;
  transition: all var(--transition-fast);
}
.partner-detail-card:hover {
  background: #ffffff;
  border-color: var(--accent-gold);
  box-shadow: var(--shadow-sm);
}
.pbadge {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--primary-blue);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 0.9rem;
  flex-shrink: 0;
}
.pbody h4 {
  font-size: 0.95rem;
  color: var(--primary-blue);
  margin-bottom: 4px;
}
.pbody p {
  font-size: 0.85rem;
  color: var(--text-muted);
  margin: 0;
}
</style>

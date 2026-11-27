<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <div class="content-box">
        <div class="breadcrumb-trail">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span>/</span>
          <router-link to="/packages">{{ t.packages.title }}</router-link>
          <span>/</span>
          <span class="active-crumb">{{ lang === 'km' ? 'ផ្លាស់ប្ដូរជីវភាព' : 'Transforming Lives' }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">{{ pkg.name }}</h1>
          <p class="section-sub-title">{{ lang === 'km' ? 'វគ្គបណ្តុះបណ្តាលដកស្រង់ពិសោធន៍ជាក់ស្តែង ជួយរំដោះសក្តានុពល និងលុបបំបាត់របួសផ្លូវចិត្ត' : 'Intensive Personal Growth & Life-Transforming Experience' }}</p>
        </div>
      </div>

      <section class="content-box">
        <div class="package-hero">
          <img :src="pkg.image" :alt="pkg.name" class="phero-img" />
          <div class="phero-overlay">
            <span class="phero-price">{{ pkg.price }}</span>
            <h2>{{ pkg.name }}</h2>
            <p>{{ pkg.desc }}</p>
          </div>
        </div>

        <div class="package-detail-content">
          <div class="detail-header">
            <Sparkles size="20" class="header-icon" />
            <h3>{{ lang === 'km' ? 'សេវាកម្ម និងអត្ថប្រយោជន៍ក្នុងកញ្ចប់' : 'Package Inclusions & Highlights' }}</h3>
          </div>

          <div class="features-checklist-detail">
            <div v-for="(feat, idx) in pkg.features" :key="idx" class="pfeat-item">
              <div class="pfeat-num">{{ idx + 1 }}</div>
              <p>{{ feat }}</p>
            </div>
          </div>

          <div class="package-cta-box">
            <div>
              <h4>{{ lang === 'km' ? 'ត្រៀមខ្លួនផ្លាស់ប្តូរជីវិតជាវិជ្ជមាន?' : 'Ready to Transform Your Life?' }}</h4>
              <p>{{ lang === 'km' ? 'ចុះឈ្មោះដើម្បីទទួលបានការប្រឹក្សាបឋម និងការធ្វើតេស្តសក្តានុពល' : 'Register today for baseline assessment and intake interview' }}</p>
            </div>
            <button @click="openInquiryModal({ title: pkg.name + ' (' + pkg.price + ')', type: 'package' })" class="cta-enroll-btn">
              <Send size="16" />
              <span>{{ lang === 'km' ? 'ចុះឈ្មោះឥឡូវនេះ' : 'Enroll Now' }}</span>
            </button>
          </div>
        </div>
      </section>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { Sparkles, Send } from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const pkg = computed(() => {
  return t.value.packages.list.find(p => p.id === 'transforming-lives' || p.id === 'transforming-life') || t.value.packages.list[4] || t.value.packages.list[0];
});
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
.package-hero {
  position: relative;
  height: 280px;
  border-radius: var(--radius-sm);
  overflow: hidden;
  margin-bottom: 24px;
}
.phero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.phero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, rgba(10, 25, 47, 0.9) 0%, rgba(10, 25, 47, 0.3) 100%);
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  color: #fff;
}
.phero-price {
  align-self: flex-start;
  background: var(--accent-red);
  color: #fff;
  font-size: 0.85rem;
  font-weight: 800;
  padding: 4px 12px;
  border-radius: 4px;
  margin-bottom: 8px;
}
.phero-overlay h2 {
  font-size: 1.4rem;
  margin-bottom: 6px;
  color: #fff;
}
.phero-overlay p {
  font-size: 0.88rem;
  opacity: 0.9;
  margin: 0;
  line-height: 1.5;
}
.features-checklist-detail {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 14px;
}
.pfeat-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 18px;
  background: #f8fafc;
  border: none;
  border-radius: var(--radius-sm);
}
.pfeat-num {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--primary-blue);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.82rem;
  font-weight: bold;
  flex-shrink: 0;
}
.pfeat-item p {
  font-size: 0.88rem;
  color: var(--text-secondary);
  margin: 0;
}
.package-cta-box {
  margin-top: 24px;
  padding: 20px 24px;
  background: #eff6ff;
  border-radius: var(--radius-sm);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}
.package-cta-box h4 {
  font-size: 1rem;
  color: var(--primary-blue);
  margin-bottom: 4px;
}
.package-cta-box p {
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin: 0;
}
.cta-enroll-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: var(--accent-red);
  color: #fff;
  border: none;
  border-radius: var(--radius-sm);
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
}
</style>

<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <div class="content-box">
        <div class="breadcrumb-trail">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span>/</span>
          <router-link to="/revenue-streams">{{ t.revenue.title }}</router-link>
          <span>/</span>
          <span class="active-crumb">2. {{ currentStream.title }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">{{ currentStream.title }}</h1>
          <p class="section-sub-title">{{ lang === 'km' ? 'វេទិកាភ្ជាប់ទំនាក់ទំនងធុរកិច្ច សហគ្រិន និងអ្នកដឹកនាំឆ្នើម' : 'Elite Business Networking, Entrepreneur Clubs & Leadership Summits' }}</p>
        </div>
      </div>

      <section class="content-box">
        <div class="stream-detail-hero">
          <div class="stream-detail-icon">
            <Share2 size="36" />
          </div>
          <div class="stream-detail-text">
            <h3>{{ currentStream.title }}</h3>
            <p>{{ currentStream.desc }}</p>
          </div>
        </div>

        <div class="networking-perks-grid" style="margin-top: 24px;">
          <div class="nperk-card">
            <h4>{{ lang === 'km' ? '🤝 ក្លឹបសហគ្រិន និងអ្នកដឹកនាំ' : '🤝 Leaders & Entrepreneurs Club' }}</h4>
            <p>{{ lang === 'km' ? 'ជួបជុំសមាជិកប្រចាំខែ ដើម្បីចែករំលែកបទពិសោធន៍ និងស្វែងរកឱកាសវិនិយោគរួមគ្នា។' : 'Monthly high-level executive roundtables for strategic collaborations.' }}</p>
          </div>
          <div class="nperk-card">
            <h4>{{ lang === 'km' ? '☕ Business Coffee & Gala Dinner' : '☕ Business Coffee & Gala' }}</h4>
            <p>{{ lang === 'km' ? 'កម្មវិធីជួបជុំលក្ខណៈក្រៅផ្លូវការនៅ HDC Café និងកម្មវិធី Gala Dinner ប្រចាំឆ្នាំ។' : 'Informal networking mixers at HDC Café and prestigious annual gala dinners.' }}</p>
          </div>
          <div class="nperk-card">
            <h4>{{ lang === 'km' ? '🌐 បណ្តាញតភ្ជាប់ជាតិ-អន្តរជាតិ' : '🌐 Global & Regional Connections' }}</h4>
            <p>{{ lang === 'km' ? 'ឱកាសតភ្ជាប់ជាមួយវិនិយោគិន និងដៃគូពាណិជ្ជកម្មមកពីបណ្តាប្រទេសក្នុងតំបន់។' : 'Direct connections with international business delegations and investors.' }}</p>
          </div>
        </div>

        <div class="stream-booking-cta">
          <div class="cta-txt">
            <h4>{{ lang === 'km' ? 'ចូលរួមជាសមាជិកបណ្តាញ HDC Network' : 'Join HDC Business Network' }}</h4>
            <p>{{ lang === 'km' ? 'ទទួលបានសិទ្ធិចូលរួមព្រឹត្តិការណ៍ផ្តាច់មុខ និងការតភ្ជាប់ដៃគូពាណិជ្ជកម្ម' : 'Gain VIP access to exclusive events and executive roundtables' }}</p>
          </div>
          <button @click="openInquiryModal({ title: 'Networking (បណ្តាញទំនាក់ទំនង)', type: 'networking' })" class="booking-btn">
            <Send size="16" />
            <span>{{ currentStream.action }}</span>
          </button>
        </div>
      </section>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { Share2, Send } from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const currentStream = computed(() => {
  return t.value.revenue.list.find(s => s.id === 'networking') || t.value.revenue.list[1];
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
.stream-detail-hero {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 20px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
  border-left: 4px solid var(--primary-blue);
}
.stream-detail-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  background: #eff6ff;
  color: var(--primary-blue);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.stream-detail-text h3 {
  font-size: 1.15rem;
  color: var(--primary-blue);
  margin-bottom: 4px;
}
.stream-detail-text p {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin: 0;
}
.networking-perks-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.nperk-card {
  padding: 18px;
  background: #ffffff;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
}
.nperk-card h4 {
  font-size: 0.95rem;
  color: var(--primary-blue);
  margin-bottom: 6px;
}
.nperk-card p {
  font-size: 0.85rem;
  color: var(--text-secondary);
  line-height: 1.5;
  margin: 0;
}
.stream-booking-cta {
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
.cta-txt h4 {
  font-size: 1rem;
  color: var(--primary-blue);
  margin-bottom: 4px;
}
.cta-txt p {
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin: 0;
}
.booking-btn {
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

@media (max-width: 900px) {
  .networking-perks-grid {
    grid-template-columns: 1fr;
  }
}
</style>

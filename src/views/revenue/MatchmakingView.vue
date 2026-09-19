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
          <span class="active-crumb">5. {{ currentStream.title }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">{{ currentStream.title }}</h1>
          <p class="section-sub-title">{{ lang === 'km' ? 'សេវាកម្មផ្គូផ្គងដៃគូជីវិតប្រកបដោយទំនុកចិត្ត សុវត្ថិភាព និងការសម្ងាត់ខ្ពស់' : 'Verified, Confidential & Scientific Partner Matchmaking Services' }}</p>
        </div>
      </div>

      <section class="content-box">
        <div class="stream-detail-hero">
          <div class="stream-detail-icon">
            <Sparkles size="36" />
          </div>
          <div class="stream-detail-text">
            <h3>{{ currentStream.title }}</h3>
            <p>{{ currentStream.desc }}</p>
          </div>
        </div>

        <div class="matchmaking-steps-grid" style="margin-top: 24px;">
          <div class="mstep-card">
            <div class="mstep-num">1</div>
            <h4>{{ lang === 'km' ? 'ផ្ទៀងផ្ទាត់ព័ត៌មានពិត ១០០%' : '100% ID & Background Check' }}</h4>
            <p>{{ lang === 'km' ? 'ផ្ទៀងផ្ទាត់អត្តសញ្ញាណ ស្ថានភាពគ្រួសារ និងប្រវត្តិការងារយ៉ាងហ្មត់ចត់។' : 'Strict background and identity verification for safety.' }}</p>
          </div>
          <div class="mstep-card">
            <div class="mstep-num">2</div>
            <h4>{{ lang === 'km' ? 'វិភាគភាពត្រូវគ្នាតាមបែបវិទ្យាសាស្ត្រ' : 'Compatibility Profiling' }}</h4>
            <p>{{ lang === 'km' ? 'វាយតម្លៃចរិតលក្ខណៈ គោលដៅជីវិត និងគុណតម្លៃរួមគ្នា។' : 'In-depth personality, values and lifestyle assessment.' }}</p>
          </div>
          <div class="mstep-card">
            <div class="mstep-num">3</div>
            <h4>{{ lang === 'km' ? 'រៀបចំការជួបគ្នាជាលក្ខណៈ VIP' : 'Curated VIP Introductions' }}</h4>
            <p>{{ lang === 'km' ? 'រៀបចំកន្លែងជួបពិភាក្សាប្រកបដោយផាសុកភាពនៅ Koh Slaket ឬ HDC Café។' : 'Private and romantic first encounters in serene facilities.' }}</p>
          </div>
        </div>

        <div class="stream-booking-cta">
          <div class="cta-txt">
            <h4>{{ lang === 'km' ? 'ត្រៀមខ្លួនស្វែងរកដៃគូជីវិតដ៏មានតម្លៃ?' : 'Ready to Meet Your Ideal Life Partner?' }}</h4>
            <p>{{ lang === 'km' ? 'ចុះឈ្មោះដើម្បីឱ្យអ្នកជំនាញផ្គូផ្គង HDC ជួយលោកអ្នក' : 'Sign up confidentially and let HDC matchmakers assist you' }}</p>
          </div>
          <button @click="openInquiryModal({ title: 'Matchmaking (ការផ្គូផ្គងដៃគូ)', type: 'matchmaking' })" class="booking-btn">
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
import { Sparkles, Send } from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const currentStream = computed(() => {
  return t.value.revenue.list.find(s => s.id === 'matchmaking') || t.value.revenue.list[4];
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
.matchmaking-steps-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.mstep-card {
  padding: 18px;
  background: #ffffff;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  text-align: center;
}
.mstep-num {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--accent-gold);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  margin: 0 auto 10px;
}
.mstep-card h4 {
  font-size: 0.95rem;
  color: var(--primary-blue);
  margin-bottom: 6px;
}
.mstep-card p {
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
  .matchmaking-steps-grid {
    grid-template-columns: 1fr;
  }
}
</style>

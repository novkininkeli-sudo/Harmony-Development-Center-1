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
          <span class="active-crumb">3. {{ currentStream.title }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">{{ currentStream.title }}</h1>
          <p class="section-sub-title">{{ lang === 'km' ? 'សេវាកម្មជ្រើសរើស និងផ្គូផ្គងបុគ្គលិកឆ្នើមជូនស្ថាប័ន និងក្រុមហ៊ុន' : 'Headhunting, Executive Recruitment & Talent Placement Services' }}</p>
        </div>
      </div>

      <section class="content-box">
        <div class="stream-detail-hero">
          <div class="stream-detail-icon">
            <UserCheck size="36" />
          </div>
          <div class="stream-detail-text">
            <h3>{{ currentStream.title }}</h3>
            <p>{{ currentStream.desc }}</p>
          </div>
        </div>

        <div class="recruitment-flow-grid" style="margin-top: 24px;">
          <div class="rflow-card">
            <div class="step-num">1</div>
            <h4>{{ lang === 'km' ? 'កំណត់តម្រូវការ' : 'Talent Profiling' }}</h4>
            <p>{{ lang === 'km' ? 'វិភាគតម្រូវការជំនាញ និងវប្បធម៌ស្ថាប័នរបស់ក្រុមហ៊ុនដៃគូ។' : 'Analyze job specifications and organizational culture.' }}</p>
          </div>
          <div class="rflow-card">
            <div class="step-num">2</div>
            <h4>{{ lang === 'km' ? 'វាយតម្លៃសមត្ថភាព' : 'Assessment' }}</h4>
            <p>{{ lang === 'km' ? 'ធ្វើតេស្តជំនាញ និងចិត្តវិទ្យាការងារដោយអ្នកជំនាញ HDC។' : 'Comprehensive skills and behavioral psychology assessment.' }}</p>
          </div>
          <div class="rflow-card">
            <div class="step-num">3</div>
            <h4>{{ lang === 'km' ? 'ផ្គូផ្គង និងគាំទ្រ' : 'Placement & Onboarding' }}</h4>
            <p>{{ lang === 'km' ? 'ណែនាំបេក្ខជនឆ្នើម និងតាមដានប្រសិទ្ធភាពការងារក្រោយការជ្រើសរើស។' : 'Match top candidates and offer post-placement orientation.' }}</p>
          </div>
        </div>

        <div class="stream-booking-cta">
          <div class="cta-txt">
            <h4>{{ lang === 'km' ? 'ស្វែងរកបុគ្គលិកឆ្នើម ឬស្វែងរកការងារថ្មី?' : 'Looking for Top Talent or Your Next Dream Role?' }}</h4>
            <p>{{ lang === 'km' ? 'ទាក់ទងមកផ្នែកជ្រើសរើសបុគ្គលិក HDC ដើម្បីទទួលបានដំណោះស្រាយភ្លាមៗ' : 'Contact HDC Talent Acquisition team today' }}</p>
          </div>
          <button @click="openInquiryModal({ title: 'Recruitment (ជ្រើសរើសបុគ្គលិក)', type: 'recruitment' })" class="booking-btn">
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
import { UserCheck, Send } from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const currentStream = computed(() => {
  return t.value.revenue.list.find(s => s.id === 'recruitment') || t.value.revenue.list[2];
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
.recruitment-flow-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.rflow-card {
  padding: 18px;
  background: #ffffff;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  text-align: center;
}
.step-num {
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
.rflow-card h4 {
  font-size: 0.95rem;
  color: var(--primary-blue);
  margin-bottom: 6px;
}
.rflow-card p {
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
  .recruitment-flow-grid {
    grid-template-columns: 1fr;
  }
}
</style>

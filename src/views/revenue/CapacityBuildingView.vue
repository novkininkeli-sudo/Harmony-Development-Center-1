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
          <span class="active-crumb">4. {{ currentStream.title }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">{{ currentStream.title }}</h1>
          <p class="section-sub-title">{{ lang === 'km' ? 'វគ្គបណ្តុះបណ្តាល និងសិក្ខាសាលាកសាងសមត្ថភាពអ្នកដឹកនាំ និងធនធានមនុស្ស' : 'Executive Capacity Building, Leadership Workshops & Skill Acceleration' }}</p>
        </div>
      </div>

      <section class="content-box">
        <div class="stream-detail-hero">
          <div class="stream-detail-icon">
            <GraduationCap size="36" />
          </div>
          <div class="stream-detail-text">
            <h3>{{ currentStream.title }}</h3>
            <p>{{ currentStream.desc }}</p>
          </div>
        </div>

        <div class="courses-offered-grid" style="margin-top: 24px;">
          <div class="course-item-card">
            <span class="cbadge">{{ lang === 'km' ? 'វគ្គខ្លី' : 'Short Course' }}</span>
            <h4>{{ lang === 'km' ? 'ភាពជាអ្នកដឹកនាំ និងឥទ្ធិពលវិជ្ជមាន' : 'Positive Leadership & Influence' }}</h4>
            <p>{{ lang === 'km' ? 'អភិវឌ្ឍជំនាញទំនាក់ទំនង ការលើកទឹកចិត្តក្រុមការងារ និងការគ្រប់គ្រងវិបត្តិ។' : 'Master communication, team motivation, and crisis leadership.' }}</p>
          </div>
          <div class="course-item-card">
            <span class="cbadge">{{ lang === 'km' ? 'វគ្គឯកទេស' : 'Specialized' }}</span>
            <h4>{{ lang === 'km' ? 'សាលាបង្រៀនភាពជាឪពុកម្តាយ' : 'Parenting Masterclass Series' }}</h4>
            <p>{{ lang === 'km' ? 'វិធីសាស្ត្រចិញ្ចឹមកូនតាមបែបវិទ្យាសាស្ត្រ និងការកសាងគ្រួសារសុភមង្គល។' : 'Modern psychological parenting and strong family bonds.' }}</p>
          </div>
          <div class="course-item-card">
            <span class="cbadge">{{ lang === 'km' ? 'វគ្គពិសេស' : 'Executive' }}</span>
            <h4>{{ lang === 'km' ? 'សិល្បៈនៃការចរចា និងការលក់កម្រិតខ្ពស់' : 'Advanced Negotiation & Sales' }}</h4>
            <p>{{ lang === 'km' ? 'បច្ចេកទេសចរចាធុរកិច្ច និងការបិទការលក់ប្រកបដោយទំនុកចិត្តខ្ពស់។' : 'High-stakes business negotiation and sales mastery.' }}</p>
          </div>
        </div>

        <div class="stream-booking-cta">
          <div class="cta-txt">
            <h4>{{ lang === 'km' ? 'ចុះឈ្មោះវគ្គបណ្តុះបណ្តាលដែលលោកអ្នកចាប់អារម្មណ៍' : 'Enroll in Upcoming Training Programs' }}</h4>
            <p>{{ lang === 'km' ? 'ទទួលបានវិញ្ញាបនបត្របញ្ជាក់ការសិក្សាពីមជ្ឈមណ្ឌល HDC' : 'Earn accredited certificates upon program completion' }}</p>
          </div>
          <button @click="openInquiryModal({ title: 'Capacity Building (កសាងសមត្ថភាព)', type: 'capacity-building' })" class="booking-btn">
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
import { GraduationCap, Send } from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const currentStream = computed(() => {
  return t.value.revenue.list.find(s => s.id === 'capacity-building') || t.value.revenue.list[3];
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
.courses-offered-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.course-item-card {
  padding: 18px;
  background: #ffffff;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
}
.cbadge {
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--accent-gold);
  background: #fefce8;
  padding: 2px 8px;
  border-radius: 4px;
  display: inline-block;
  margin-bottom: 8px;
}
.course-item-card h4 {
  font-size: 0.95rem;
  color: var(--primary-blue);
  margin-bottom: 6px;
}
.course-item-card p {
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
  .courses-offered-grid {
    grid-template-columns: 1fr;
  }
}
</style>

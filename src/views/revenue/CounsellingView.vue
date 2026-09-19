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
          <span class="active-crumb">1. {{ currentStream.title }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">{{ currentStream.title }}</h1>
          <p class="section-sub-title">{{ lang === 'km' ? 'សេវាកម្មប្រឹក្សាយោបល់ផ្លូវចិត្ត គ្រួសារ និងអាពាហ៍ពិពាហ៍ប្រកបដោយវិជ្ជាជីវៈខ្ពស់' : 'Professional Mental Health, Pre-marital & Family Counselling Services' }}</p>
        </div>
      </div>

      <section class="content-box">
        <div class="stream-detail-hero">
          <div class="stream-detail-icon">
            <MessageSquareHeart size="36" />
          </div>
          <div class="stream-detail-text">
            <h3>{{ currentStream.title }}</h3>
            <p>{{ currentStream.desc }}</p>
          </div>
        </div>

        <div class="counselling-types-grid" style="margin-top: 24px;">
          <div class="ctype-card">
            <h4>{{ lang === 'km' ? '១. ការប្រឹក្សាផ្ទាល់ខ្លួន (Individual Therapy)' : '1. Individual Counselling' }}</h4>
            <p>{{ lang === 'km' ? 'ជួយដោះស្រាយបញ្ហាស្ត្រេស ការធ្លាក់ទឹកចិត្ត និងការស្វែងរកតុល្យភាពផ្លូវចិត្ត។' : 'Addressing stress, depression, anxiety, and finding inner peace.' }}</p>
          </div>
          <div class="ctype-card">
            <h4>{{ lang === 'km' ? '២. ការប្រឹក្សាគូស្នេហ៍ (Couples & Pre-Marital)' : '2. Couples Counselling' }}</h4>
            <p>{{ lang === 'km' ? 'ដោះស្រាយទំនាស់ បង្កើនការយោគយល់ និងការត្រៀមខ្លួនមុនរៀបការ។' : 'Resolving relationship conflicts and preparing for marriage.' }}</p>
          </div>
          <div class="ctype-card">
            <h4>{{ lang === 'km' ? '៣. ការប្រឹក្សាគ្រួសារ (Family Therapy)' : '3. Family Counselling' }}</h4>
            <p>{{ lang === 'km' ? 'ពង្រឹងចំណងមេត្រីភាពរវាងឪពុកម្តាយ និងកូនៗ និងការដោះស្រាយបញ្ហាគ្រួសារ។' : 'Strengthening family bonds and parenting mediation.' }}</p>
          </div>
        </div>

        <div class="stream-booking-cta">
          <div class="cta-txt">
            <h4>{{ lang === 'km' ? 'កក់ការប្រឹក្សាជាសម្ងាត់ ១០០%' : '100% Confidential Consultation' }}</h4>
            <p>{{ lang === 'km' ? 'ជួបពិភាក្សាជាមួយអ្នកជំនាញចិត្តវិទ្យាដែលមានបទពិសោធន៍ខ្ពស់' : 'Meet with certified psychologists and senior life counselors' }}</p>
          </div>
          <button @click="openInquiryModal({ title: 'Counselling (ការប្រឹក្សាយោបល់)', type: 'counselling' })" class="booking-btn">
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
import { MessageSquareHeart, Send } from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const currentStream = computed(() => {
  return t.value.revenue.list.find(s => s.id === 'counselling') || t.value.revenue.list[0];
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
.counselling-types-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.ctype-card {
  padding: 18px;
  background: #ffffff;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
}
.ctype-card h4 {
  font-size: 0.95rem;
  color: var(--primary-blue);
  margin-bottom: 6px;
}
.ctype-card p {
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
  .counselling-types-grid {
    grid-template-columns: 1fr;
  }
}
</style>

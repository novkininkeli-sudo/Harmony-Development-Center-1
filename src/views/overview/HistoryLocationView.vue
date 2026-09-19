<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box history-main-card">
        <!-- Page Header -->
        <header class="history-page-header">
          <div class="history-title-group">
            <h1 class="history-main-heading">{{ lang === 'km' ? '៥. ' : '5. ' }}{{ t.overview.history.title }}</h1>
            <p class="history-sub-heading">{{ lang === 'km' ? 'ប្រវត្តិបង្កើត និងទីតាំងយុទ្ធសាស្ត្ររបស់មជ្ឈមណ្ឌល HDC' : 'Establishment History & Strategic Locations of HDC' }}</p>
          </div>
          <div class="history-header-line"></div>
        </header>

        <div class="history-body-section">
          <div class="detail-header">
            <History size="20" class="header-icon" />
            <h3>{{ lang === 'km' ? 'ប្រវត្តិសង្ខេបនៃមជ្ឈមណ្ឌល' : 'Brief History of HDC' }}</h3>
          </div>
          <p class="history-content-text">{{ t.overview.history.content }}</p>
        </div>

        <div class="location-cards-grid">
          <div class="loc-detail-card">
            <div class="loc-card-header">
              <MapPin size="20" class="loc-ico" />
              <h4>{{ lang === 'km' ? 'ទីតាំងទី ១: កោះស្លាកែត' : 'Location 1: Koh Slaket' }}</h4>
            </div>
            <p>{{ lang === 'km' ? 'កោះស្លាកែត ស្ទូឌីយោ សាលប្រជុំធំ និងទីធ្លាធម្មជាតិសម្រាប់រៀបចំកម្មវិធី' : 'Koh Slaket Studios, Grand Meeting Hall, and open green space for events' }}</p>
            <span class="loc-tag">📍 Koh Slaket Studios & Meeting Hall</span>
          </div>

          <div class="loc-detail-card">
            <div class="loc-card-header">
              <Building2 size="20" class="loc-ico" />
              <h4>{{ lang === 'km' ? 'ទីតាំងទី ២: ផ្ទះល្វែងច័ន្ទ' : 'Location 2: Chann Flats' }}</h4>
            </div>
            <p>{{ lang === 'km' ? 'ផ្ទះល្វែងច័ន្ទ បន្ទប់ពិគ្រោះយោបល់ផ្ទាល់ខ្លួន និងកន្លែងស្នាក់នៅប្រកបដោយផាសុកភាព' : 'Chann Flats, private consultation suites, and comfortable accommodation' }}</p>
            <span class="loc-tag">📍 Chann Flats & Consultation Living</span>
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
import { History, MapPin, Building2 } from 'lucide-vue-next';

const { t, lang } = useLanguage();
</script>

<style scoped>
.history-main-card {
  padding: 30px 34px 40px;
  background: #ffffff;
  border-radius: var(--radius-md);
  box-shadow: 0 4px 20px rgba(0, 45, 92, 0.04);
}

.history-page-header {
  margin-bottom: 24px;
}

.history-main-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  line-height: 1.4;
  margin: 0 0 4px 0;
}

.history-sub-heading {
  font-size: 0.92rem;
  color: #64748b;
  margin: 0 0 14px 0;
  font-weight: 500;
}

.history-header-line {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.2) 80%, transparent 100%);
  width: 100%;
}

.history-body-section {
  margin-bottom: 24px;
}

.detail-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
  color: var(--primary-blue);
}

.detail-header h3 {
  font-size: 1.05rem;
  font-weight: 700;
  margin: 0;
}

.history-content-text {
  font-size: 1.04rem;
  line-height: 2.0;
  color: var(--text-main);
  text-align: justify;
  text-align-last: left;
  text-indent: 2rem;
}

.location-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-top: 20px;
}

.loc-detail-card {
  padding: 22px;
  background: #f8fafc;
  border-radius: 12px;
  border: none;
  transition: all var(--transition-fast);
}

.loc-detail-card:hover {
  background: #edf5fe;
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(8, 59, 102, 0.08);
}

.loc-card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.loc-ico {
  color: var(--primary-blue);
}

.loc-detail-card h4 {
  font-size: 1rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
}

.loc-detail-card p {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.65;
  margin-bottom: 14px;
}

.loc-tag {
  display: inline-block;
  font-size: 0.78rem;
  color: var(--primary-blue);
  background: #e0edfa;
  padding: 4px 10px;
  border-radius: 4px;
  font-weight: 600;
}

@media (max-width: 768px) {
  .location-cards-grid {
    grid-template-columns: 1fr;
  }
}
</style>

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
          <span class="active-crumb">៥. {{ t.overview.history.title }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">៥. {{ t.overview.history.title }}</h1>
          <p class="section-sub-title">{{ lang === 'km' ? 'ប្រវត្តិបង្កើត និងទីតាំងយុទ្ធសាស្ត្ររបស់មជ្ឈមណ្ឌល HDC' : 'Establishment History & Strategic Locations of HDC' }}</p>
        </div>
      </div>

      <section class="content-box">
        <div class="detail-header">
          <History size="20" class="header-icon" />
          <h3>{{ lang === 'km' ? 'ប្រវត្តិសង្ខេបនៃមជ្ឈមណ្ឌល' : 'Brief History of HDC' }}</h3>
        </div>
        <p class="history-content-text">{{ t.overview.history.content }}</p>

        <div class="location-cards-grid" style="margin-top: 24px;">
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
      </section>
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
.history-content-text {
  font-size: 0.95rem;
  line-height: 1.8;
  color: var(--text-secondary);
}
.location-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}
.loc-detail-card {
  padding: 20px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.loc-card-header {
  display: flex;
  align-items: center;
  gap: 10px;
}
.loc-card-header h4 {
  font-size: 0.95rem;
  color: var(--primary-blue);
  margin: 0;
}
.loc-ico {
  color: var(--accent-gold);
}
.loc-detail-card p {
  font-size: 0.85rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin: 0;
}
.loc-tag {
  font-size: 0.75rem;
  color: var(--text-muted);
  background: #ffffff;
  padding: 4px 8px;
  border-radius: 4px;
  border: 1px solid var(--border-color);
  align-self: flex-start;
}

@media (max-width: 768px) {
  .location-cards-grid {
    grid-template-columns: 1fr;
  }
}
</style>

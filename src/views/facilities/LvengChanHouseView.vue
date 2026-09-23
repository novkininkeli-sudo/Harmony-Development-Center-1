<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <div class="content-box">
        <div class="breadcrumb-trail">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span>/</span>
          <router-link to="/facilities">{{ t.facilities.title }}</router-link>
          <span>/</span>
          <span class="active-crumb">7. {{ lang === 'km' ? 'ផ្ទះល្វែងច័ន្ទ' : 'Lveng Chan House' }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">7. ផ្ទះល្វែងច័ន្ទ (Lveng Chan House)</h1>
          <p class="section-sub-title">{{ lang === 'km' ? 'ផ្ទះល្វែងច័ន្ទ វីឡាសហគមន៍ កន្លែងរស់នៅ និងពិគ្រោះយោបល់ប្រកបដោយភាពកក់ក្តៅ' : 'Lveng Chan House Community Living & Private Consultation Suites' }}</p>
        </div>
      </div>

      <section class="content-box">
        <div class="facility-hero">
          <img :src="facility.image" :alt="facility.name" class="fhero-img" />
          <div class="fhero-overlay">
            <span class="fhero-badge">Facility 07</span>
            <h2>{{ facility.nameKh }} ({{ facility.name }})</h2>
          </div>
        </div>

        <div class="facility-content-body">
          <p class="fac-lead-text">{{ facility.desc }}</p>
          
          <div class="amenities-box">
            <h4>{{ lang === 'km' ? 'លក្ខណៈពិសេស និងសេវាកម្ម៖' : 'Living Amenities & Community Features:' }}</h4>
            <ul class="amenities-list">
              <li>🏡 {{ lang === 'km' ? 'បរិវេណរស់នៅស្ងប់ស្ងាត់ មានសន្តិសុខ ២៤ ម៉ោង' : 'Peaceful gated community with 24/7 security' }}</li>
              <li>🛋️ {{ lang === 'km' ? 'បន្ទប់ពិគ្រោះយោបល់ផ្ទាល់ខ្លួន មានការសម្ងាត់ខ្ពស់' : 'Private consultation suites ensuring utmost confidentiality' }}</li>
              <li>🍳 {{ lang === 'km' ? 'ផ្ទះបាយ និងបន្ទប់ទទួលទានអាហាររួមសម្រាប់សមាជិក' : 'Shared kitchen & dining area for retreat participants' }}</li>
              <li>🌳 {{ lang === 'km' ? 'ទីធ្លាដើរហាត់ប្រាណ និងសួនលម្ហែកាយ' : 'Green walking paths and meditation gardens' }}</li>
            </ul>
          </div>

          <div class="fac-booking-card">
            <div>
              <h4>{{ lang === 'km' ? 'កក់ការស្នាក់នៅ ឬទស្សនាកន្លែងផ្ទាល់?' : 'Book Living Retreat or Schedule a Visit?' }}</h4>
              <p>{{ lang === 'km' ? 'សូមទំនាក់ទំនងផ្នែកទំនាក់ទំនងអតិថិជន ដើម្បីរៀបចំដំណើរកម្សាន្ត' : 'Contact client relations for property tours and retreat packages' }}</p>
            </div>
            <button @click="openInquiryModal({ title: 'ផ្ទះល្វែងច័ន្ទ (Chann Flats)', type: 'facility' })" class="book-now-btn">
              <Send size="16" />
              <span>{{ lang === 'km' ? 'ទាក់ទងកក់កន្លែង' : 'Book Stay' }}</span>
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
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { Send } from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const facility = computed(() => {
  return t.value.facilities.list.find(f => f.id === 7) || t.value.facilities.list[6];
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
.facility-hero {
  position: relative;
  height: 280px;
  border-radius: var(--radius-sm);
  overflow: hidden;
  margin-bottom: 20px;
}
.fhero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.fhero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, rgba(10, 25, 47, 0.85) 0%, transparent 60%);
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  color: #fff;
}
.fhero-badge {
  background: var(--accent-gold);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 800;
  padding: 4px 10px;
  border-radius: 4px;
  align-self: flex-start;
  margin-bottom: 8px;
}
.fhero-overlay h2 {
  font-size: 1.4rem;
  margin: 0;
}
.fac-lead-text {
  font-size: 0.95rem;
  line-height: 1.8;
  color: var(--text-secondary);
}
.amenities-box {
  margin: 20px 0;
  padding: 20px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
  border: none;
}
.amenities-box h4 {
  font-size: 0.95rem;
  color: var(--primary-blue);
  margin-bottom: 12px;
}
.amenities-list {
  list-style: none;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}
.amenities-list li {
  font-size: 0.88rem;
  color: var(--text-secondary);
}
.fac-booking-card {
  padding: 20px 24px;
  background: #eff6ff;
  border-radius: var(--radius-sm);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}
.fac-booking-card h4 {
  font-size: 1rem;
  color: var(--primary-blue);
  margin-bottom: 4px;
}
.fac-booking-card p {
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin: 0;
}
.book-now-btn {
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

@media (max-width: 768px) {
  .amenities-list {
    grid-template-columns: 1fr;
  }
}
</style>

<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <div class="content-box">
        <div class="breadcrumb-trail">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span>/</span>
          <router-link to="/kou-prengpret">{{ t.kouPrenGPret.title }}</router-link>
          <span>/</span>
          <span class="active-crumb">I. {{ t.kouPrenGPret.listTitle }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">I. {{ t.kouPrenGPret.listTitle }}</h1>
          <p class="section-sub-title">{{ lang === 'km' ? 'បញ្ជីរាយនាមសមាជិកជាន់ខ្ពស់ និងយុវវ័យគូព្រេងព្រឹទ្ធ' : 'Senior & Junior Kou PrenGPret Member Cohorts' }}</p>
        </div>
      </div>

      <section class="content-box">
        <!-- 1. Senior Kou PrenGPret -->
        <div class="roster-sub-section">
          <div class="roster-badge-title">
            <Award size="18" />
            <h3>1. Senior Kou PrenGPret (គូព្រេងព្រឹទ្ធ ជំនាន់រៀមច្បង)</h3>
          </div>
          <div class="roster-table-wrap">
            <table class="roster-table">
              <thead>
                <tr>
                  <th>{{ lang === 'km' ? 'ជំនាន់' : 'Cohort' }}</th>
                  <th>{{ lang === 'km' ? 'ចំនួនសមាជិក' : 'Members' }}</th>
                  <th>{{ lang === 'km' ? 'លក្ខណៈពិសេស' : 'Highlights' }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(sen, idx) in t.kouPrenGPret.senior" :key="idx">
                  <td class="cohort-name"><strong>{{ sen.name }}</strong></td>
                  <td><span class="count-tag">{{ sen.count }}</span></td>
                  <td class="highlight-cell">{{ sen.highlight }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- 2. Junior Kou PrenGPret -->
        <div class="roster-sub-section" style="margin-top: 30px;">
          <div class="roster-badge-title junior-badge">
            <Sparkles size="18" />
            <h3>2. Junior Kou PrenGPret (គូព្រេងព្រឹទ្ធ យុវវ័យ)</h3>
          </div>
          <div class="roster-table-wrap">
            <table class="roster-table">
              <thead>
                <tr>
                  <th>{{ lang === 'km' ? 'ជំនាន់' : 'Cohort' }}</th>
                  <th>{{ lang === 'km' ? 'ចំនួនសមាជិក' : 'Members' }}</th>
                  <th>{{ lang === 'km' ? 'លក្ខណៈពិសេស' : 'Highlights' }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(jun, idx) in t.kouPrenGPret.junior" :key="idx">
                  <td class="cohort-name"><strong>{{ jun.name }}</strong></td>
                  <td><span class="count-tag junior-tag">{{ jun.count }}</span></td>
                  <td class="highlight-cell">{{ jun.highlight }}</td>
                </tr>
              </tbody>
            </table>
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
import { Award, Sparkles } from 'lucide-vue-next';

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
.roster-badge-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
  color: var(--primary-blue);
}
.roster-badge-title h3 {
  font-size: 1.05rem;
  margin: 0;
}
.junior-badge {
  color: #0284c7;
}
.roster-table-wrap {
  overflow-x: auto;
}
.roster-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
}
.roster-table th {
  background: #f1f5f9;
  color: var(--primary-blue);
  font-weight: 700;
  text-align: left;
  padding: 12px 16px;
  border: 1px solid var(--border-color);
}
.roster-table td {
  padding: 12px 16px;
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
}
.cohort-name {
  color: var(--primary-blue);
}
.count-tag {
  background: #e0f2fe;
  color: #0369a1;
  padding: 4px 10px;
  border-radius: 4px;
  font-weight: 700;
  font-size: 0.82rem;
}
.junior-tag {
  background: #fef3c7;
  color: #b45309;
}
.highlight-cell {
  font-size: 0.85rem;
}
</style>

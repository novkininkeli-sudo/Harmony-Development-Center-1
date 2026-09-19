<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <div class="content-box">
        <div class="breadcrumb-trail">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span>/</span>
          <span class="active-crumb">H & I. {{ t.kouPrenGPret.title }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">{{ t.kouPrenGPret.title }}</h1>
          <p class="section-sub-title">{{ lang === 'km' ? 'សហគមន៍គំរូនៃគូជីវិត និងសកម្មភាពមនុស្សធម៌' : 'Exemplary Couple Network & Philanthropic Impact' }}</p>
        </div>
      </div>

      <!-- Quick Sub-navigation Cards -->
      <div class="content-box">
        <div class="sub-nav-grid">
          <router-link to="/kou-prengpret/activities" class="sub-nav-card">
            <Activity size="22" class="card-ico" />
            <div class="card-info">
              <strong>H. សកម្មភាពគូព្រេងព្រឹទ្ធ</strong>
              <small>Kou PrenGPret Activities</small>
            </div>
          </router-link>
          <router-link to="/kou-prengpret/members" class="sub-nav-card">
            <Users size="22" class="card-ico" />
            <div class="card-info">
              <strong>I. បញ្ជីរាយនាម Senior/Junior</strong>
              <small>Member Roster</small>
            </div>
          </router-link>
        </div>
      </div>

      <!-- Section H: Kou PrenGPret Activities -->
      <section id="activities" class="content-box">
        <div class="detail-header">
          <Activity size="20" class="header-icon" />
          <h3>H. {{ t.kouPrenGPret.activitiesTitle }}</h3>
          <router-link to="/kou-prengpret/activities" class="view-detail-link">
            <span>{{ lang === 'km' ? 'មើលទំព័រដាច់ដោយឡែក' : 'View Page' }} &rarr;</span>
          </router-link>
        </div>

        <div class="activities-grid-cards">
          <div v-for="act in t.kouPrenGPret.activities" :key="act.id" class="activity-card">
            <div class="act-icon-header">
              <UserPlus v-if="act.id === 1" size="24" />
              <BookOpenCheck v-else-if="act.id === 2" size="24" />
              <HeartHandshake v-else size="24" />
            </div>
            <h4>{{ act.title }}</h4>
            <p>{{ act.desc }}</p>
            <button @click="openInquiryModal({ title: act.title, type: 'kou-prengpret' })" class="btn-act-join">
              <span>{{ lang === 'km' ? 'ចូលរួមសកម្មភាព' : 'Join Activity' }}</span>
              <ArrowRight size="12" />
            </button>
          </div>
        </div>
      </section>

      <!-- Section I: List of Kou PrenGPret (Senior and Junior) -->
      <section id="members" class="content-box">
        <div class="detail-header">
          <Users size="20" class="header-icon" />
          <h3>I. {{ t.kouPrenGPret.listTitle }}</h3>
          <router-link to="/kou-prengpret/members" class="view-detail-link">
            <span>{{ lang === 'km' ? 'មើលទំព័រដាច់ដោយឡែក' : 'View Page' }} &rarr;</span>
          </router-link>
        </div>

        <!-- 1. Senior Kou PrenGPret -->
        <div class="roster-sub-section">
          <div class="roster-badge-title">
            <Award size="16" />
            <h4>1. Senior Kou PrenGPret (គូព្រេងព្រឹទ្ធ ជំនាន់រៀមច្បង)</h4>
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
        <div class="roster-sub-section" style="margin-top: 24px;">
          <div class="roster-badge-title junior-badge">
            <Sparkles size="16" />
            <h4>2. Junior Kou PrenGPret (គូព្រេងព្រឹទ្ធ យុវវ័យ)</h4>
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
import { Activity, Users, UserPlus, BookOpenCheck, HeartHandshake, Award, Sparkles, ArrowRight } from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();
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
.sub-nav-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}
.sub-nav-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  background: #f8fafc;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
}
.sub-nav-card:hover {
  background: #ffffff;
  border-color: var(--accent-gold);
  transform: translateY(-2px);
  box-shadow: var(--shadow-sm);
}
.sub-nav-card .card-ico {
  color: var(--accent-gold);
  flex-shrink: 0;
}
.sub-nav-card .card-info strong {
  font-size: 0.88rem;
  color: var(--primary-blue);
}
.sub-nav-card .card-info small {
  font-size: 0.75rem;
  color: var(--text-muted);
}
.view-detail-link {
  margin-left: auto;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--accent-gold);
  text-decoration: none;
}
.view-detail-link:hover {
  text-decoration: underline;
  color: var(--primary-blue);
}
.activities-grid-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.activity-card {
  padding: 20px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
}
.act-icon-header {
  color: var(--accent-gold);
  margin-bottom: 12px;
}
.activity-card h4 {
  font-size: 0.95rem;
  color: var(--primary-blue);
  margin-bottom: 8px;
}
.activity-card p {
  font-size: 0.85rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 16px;
  flex: 1;
}
.btn-act-join {
  display: flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: none;
  color: var(--accent-gold);
  font-weight: 700;
  font-size: 0.8rem;
  cursor: pointer;
  padding: 0;
}
.roster-badge-title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  color: var(--primary-blue);
}
.roster-badge-title h4 {
  font-size: 0.95rem;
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
  font-size: 0.88rem;
}
.roster-table th {
  background: #f1f5f9;
  color: var(--primary-blue);
  font-weight: 700;
  text-align: left;
  padding: 10px 14px;
  border: 1px solid var(--border-color);
}
.roster-table td {
  padding: 10px 14px;
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
}
.cohort-name {
  color: var(--primary-blue);
}
.count-tag {
  background: #e0f2fe;
  color: #0369a1;
  padding: 3px 8px;
  border-radius: 4px;
  font-weight: 700;
  font-size: 0.8rem;
}
.junior-tag {
  background: #fef3c7;
  color: #b45309;
}
.highlight-cell {
  font-size: 0.82rem;
}

@media (max-width: 900px) {
  .sub-nav-grid,
  .activities-grid-cards {
    grid-template-columns: 1fr;
  }
}
</style>

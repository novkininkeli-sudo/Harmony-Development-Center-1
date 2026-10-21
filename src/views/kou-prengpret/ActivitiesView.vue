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
          <span class="active-crumb">G. {{ t.kouPrenGPret.activitiesTitle }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">G. {{ t.kouPrenGPret.activitiesTitle }}</h1>
          <p class="section-sub-title">{{ lang === 'km' ? 'សកម្មភាពសង្គម សិក្ខាសាលា និងការជួបជុំសមាជិកគូព្រេងព្រឹទ្ធ' : 'Community Initiatives, Workshops & Couple Networking Gatherings' }}</p>
        </div>
      </div>

      <section class="content-box">
        <div class="detail-header">
          <Activity size="20" class="header-icon" />
          <h3>{{ lang === 'km' ? 'សកម្មភាពចម្បងៗទាំង ៣ នៃបណ្តាញគូព្រេងព្រឹទ្ធ' : '3 Core Activity Pillars of Kou PrenGPret Network' }}</h3>
        </div>

        <div class="activities-detailed-list">
          <div v-for="act in t.kouPrenGPret.activities" :key="act.id" :id="act.key || (act.id === 1 ? 'role-models' : act.id === 2 ? 'new-couples' : 'workshops')" class="activity-detail-card">
            <div class="act-badge-icon">
              <Award v-if="act.id === 1" size="26" />
              <UserPlus v-else-if="act.id === 2" size="26" />
              <BookOpenCheck v-else size="26" />
            </div>
            <div class="act-card-body">
              <h4>{{ act.title }}</h4>
              <p>{{ act.desc }}</p>
              <button @click="openInquiryModal({ title: act.title, type: 'kou-prengpret' })" class="join-act-btn">
                <Send size="14" />
                <span>{{ lang === 'km' ? 'ចុះឈ្មោះចូលរួមសកម្មភាពនេះ' : 'Join This Activity' }}</span>
              </button>
            </div>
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
import { Activity, Award, UserPlus, BookOpenCheck, Send } from 'lucide-vue-next';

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
.activities-detailed-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 14px;
}
.activity-detail-card {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  padding: 22px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
  border: none;
  scroll-margin-top: 80px;
  transition: all var(--transition-fast);
}
.activity-detail-card:hover {
  background: #ffffff;
  border-color: var(--accent-gold);
  box-shadow: var(--shadow-sm);
}
.act-badge-icon {
  width: 52px;
  height: 52px;
  border-radius: 12px;
  background: #eff6ff;
  color: var(--accent-gold);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.act-card-body h4 {
  font-size: 1.05rem;
  color: var(--primary-blue);
  margin-bottom: 8px;
}
.act-card-body p {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 14px;
}
.join-act-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: var(--primary-blue);
  color: #fff;
  border: none;
  border-radius: var(--radius-sm);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
}
.join-act-btn:hover {
  background: var(--accent-red);
}

@media (max-width: 768px) {
  .activity-detail-card {
    flex-direction: column;
  }
}
</style>

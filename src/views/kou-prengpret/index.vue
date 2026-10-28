<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <div class="content-box">
        <div class="breadcrumb-trail">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span>/</span>
          <span class="active-crumb">G. {{ t.kouPrenGPret.title }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">{{ t.kouPrenGPret.title }}</h1>
          <p class="section-sub-title">{{ lang === 'km' ? 'សហគមន៍គំរូនៃគូជីវិត និងសកម្មភាពមនុស្សធម៌' : 'Exemplary Couple Network & Philanthropic Impact' }}</p>
        </div>
      </div>

      <!-- Quick Sub-navigation Cards -->
      <div class="content-box">
        <div class="sub-nav-grid" style="grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));">
          <router-link to="/kou-prengpret/activities" class="sub-nav-card">
            <Award size="22" class="card-ico" />
            <div class="card-info">
              <strong>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធ Senior (៣៨ គូ)' : 'Senior KouPrenGPret (38 Couples)' }}</strong>
              <small>{{ lang === 'km' ? 'គូស្វាមីភរិយាគំរូរៀមច្បង' : 'Veteran Role Model Couples' }}</small>
            </div>
            <ArrowRight size="16" class="sub-nav-arr" />
          </router-link>
          <router-link to="/kou-prengpret/junior-couples" class="sub-nav-card">
            <Sparkles size="22" class="card-ico" />
            <div class="card-info">
              <strong>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធ Junior (១០ គូ)' : 'Junior KouPrenGPret (10 Couples)' }}</strong>
              <small>{{ lang === 'km' ? 'គូស្វាមីភរិយាគំរូ ជំនាន់ក្រោយ' : 'Junior Role Model Couples' }}</small>
            </div>
            <ArrowRight size="16" class="sub-nav-arr" />
          </router-link>
          <router-link to="/kou-prengpret/new-couples" class="sub-nav-card">
            <UserPlus size="22" class="card-ico" />
            <div class="card-info">
              <strong>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធថ្មីៗ (ចុះឈ្មោះ)' : 'New KouPrenGPret (Join)' }}</strong>
              <small>{{ lang === 'km' ? 'ការចុះឈ្មោះ និងការគាំទ្រ' : 'Registration & Mentorship' }}</small>
            </div>
            <ArrowRight size="16" class="sub-nav-arr" />
          </router-link>
        </div>
      </div>

      <!-- Section: Kou PrenGPret Activities 3 Pillars -->
      <section id="activities" class="content-box">
        <div class="detail-header">
          <Activity size="20" class="header-icon" />
          <h3>{{ t.kouPrenGPret.activitiesTitle }}</h3>
          <router-link to="/kou-prengpret/activities" class="view-detail-link">
            <span>{{ lang === 'km' ? 'មើលទំព័រលម្អិត' : 'View Full Page' }} &rarr;</span>
          </router-link>
        </div>

        <div class="activities-grid-cards">
          <div v-for="act in t.kouPrenGPret.activities" :key="act.id" class="activity-card">
            <div class="act-icon-header">
              <Award v-if="act.id === 1" size="24" />
              <UserPlus v-else-if="act.id === 2" size="24" />
              <BookOpenCheck v-else size="24" />
            </div>
            <h4>{{ act.title }}</h4>
            <p>{{ act.desc }}</p>
            <div class="act-card-actions">
              <router-link 
                :to="act.id === 1 ? '/kou-prengpret/activities' : act.id === 2 ? '/kou-prengpret/new-couples' : '/kou-prengpret/workshops'" 
                class="btn-act-join"
              >
                <span>{{ act.id === 1 ? (lang === 'km' ? 'មើលរូបទាំង ៣៨ គូ' : 'View 38 Couples') : (lang === 'km' ? 'ស្វែងយល់បន្ថែម' : 'Learn More') }}</span>
                <ArrowRight size="12" />
              </router-link>
            </div>
          </div>
        </div>
      </section>

      <!-- Section: Preview of 38 Senior Role Model Couples -->
      <section class="content-box">
        <div class="detail-header">
          <Award size="20" class="header-icon gold-ico" />
          <h3>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធគំរូផ្លូវការ (Official Role Models)' : 'Official Role Model Couples' }}</h3>
          <router-link to="/kou-prengpret/activities#role-models" class="view-detail-link">
            <span>{{ lang === 'km' ? 'មើលទាំងអស់ ៣៨ គូ' : 'View All 38 Couples' }} &rarr;</span>
          </router-link>
        </div>

        <p class="section-lead-p">
          {{ lang === 'km' 
            ? 'បណ្តាញគូស្វាមីភរិយាគំរូ ទាំង ៣៨ គូ ដែលទទួលបានការទទួលស្គាល់ និងផ្តល់ផ្លាកសញ្ញាកិត្តិយសផ្លូវការពីមជ្ឈមណ្ឌល HDC Center' 
            : '38 distinguished exemplary couples officially recognized and awarded honors by HDC Center' 
          }}
        </p>

        <!-- Preview Grid of First 6 Couples -->
        <div class="couples-preview-grid">
          <div 
            v-for="c in previewCouples" 
            :key="c.id" 
            class="couple-preview-card"
          >
            <div class="preview-img-wrap">
              <img 
                :src="getCouplePrimaryImage(c.number)" 
                :alt="c.husband"
                loading="lazy"
                class="preview-img"
              />
              <span class="preview-num-badge">{{ c.orderLabel }}</span>
              <span v-if="c.hasPin" class="preview-pin-badge">✔ Pin</span>
            </div>
            <div class="preview-info">
              <strong class="prev-name">{{ c.husband }} &amp; {{ c.wife }}</strong>
              <small class="prev-date">{{ c.date }}</small>
            </div>
          </div>
        </div>

        <div class="preview-bottom-cta">
          <router-link to="/kou-prengpret/activities#role-models" class="btn-full-roster">
            <Award size="16" />
            <span>{{ lang === 'km' ? 'ចូលមើលបញ្ជីរាយនាម និងរូបភាពទាំង ៣៨ គូ' : 'Browse Full Gallery & Roster (38 Couples)' }}</span>
            <ArrowRight size="14" />
          </router-link>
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
import { getCouplePrimaryImage } from '../../assets/images/kou-prengpret/index.js';
import { Activity, Award, UserPlus, BookOpenCheck, ArrowRight, Sparkles } from 'lucide-vue-next';

const { t, lang } = useLanguage();

const previewCouples = computed(() => {
  const list = t.value?.kouPrenGPret?.senior || [];
  return list.filter(c => !c.isFounder && c.number >= 1 && c.number <= 6);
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
.sub-nav-grid {
  display: grid;
  gap: 14px;
}
.sub-nav-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 20px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
  text-decoration: none;
  transition: all var(--transition-fast);
}
.sub-nav-card:hover {
  background: #ffffff;
  transform: translateY(-2px);
  box-shadow: var(--shadow-sm);
}
.sub-nav-card .card-ico {
  color: var(--accent-gold);
  flex-shrink: 0;
}
.sub-nav-card .card-info strong {
  display: block;
  font-size: 0.95rem;
  color: var(--primary-blue);
  margin-bottom: 2px;
}
.sub-nav-card .card-info small {
  font-size: 0.8rem;
  color: var(--text-muted);
}
.sub-nav-arr {
  margin-left: auto;
  color: var(--accent-gold);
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
.gold-ico {
  color: #d97706;
}
.section-lead-p {
  font-size: 0.88rem;
  color: var(--text-secondary);
  line-height: 1.55;
  margin-top: 6px;
  margin-bottom: 16px;
}
.activities-grid-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-top: 14px;
}
.activity-card {
  padding: 20px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
  display: flex;
  flex-direction: column;
  transition: all var(--transition-fast);
}
.activity-card:hover {
  background: #ffffff;
  box-shadow: var(--shadow-sm);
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
.act-card-actions {
  margin-top: auto;
}
.btn-act-join {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--primary-blue);
  font-weight: 700;
  font-size: 0.82rem;
  text-decoration: none;
  transition: color var(--transition-fast);
}
.btn-act-join:hover {
  color: var(--accent-red);
}

/* Couples Preview Grid */
.couples-preview-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 20px;
}
.couple-preview-card {
  background: #f8fafc;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  transition: all var(--transition-fast);
}
.couple-preview-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}
.preview-img-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  background: #0f172a;
}
.preview-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.preview-num-badge {
  position: absolute;
  top: 8px;
  left: 8px;
  padding: 2px 8px;
  background: rgba(15, 23, 42, 0.8);
  color: #fff;
  border-radius: 6px;
  font-size: 0.72rem;
  font-weight: 800;
}
.preview-pin-badge {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 2px 6px;
  background: #d97706;
  color: #fff;
  border-radius: 6px;
  font-size: 0.68rem;
  font-weight: 800;
}
.preview-info {
  padding: 10px 12px;
}
.prev-name {
  display: block;
  font-size: 0.86rem;
  color: var(--primary-blue);
  line-height: 1.35;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.prev-date {
  font-size: 0.75rem;
  color: var(--text-muted);
}
.preview-bottom-cta {
  text-align: center;
  padding-top: 10px;
}
.btn-full-roster {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 24px;
  background: var(--primary-blue);
  color: #fff;
  border-radius: 8px;
  font-size: 0.88rem;
  font-weight: 700;
  text-decoration: none;
  transition: all var(--transition-fast);
}
.btn-full-roster:hover {
  background: var(--accent-red);
  transform: translateY(-1px);
}

@media (max-width: 900px) {
  .activities-grid-cards,
  .couples-preview-grid {
    grid-template-columns: 1fr;
  }
}
</style>

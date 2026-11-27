<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <div class="content-box">
        <div class="breadcrumb-trail">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span>/</span>
          <router-link to="/events">{{ t.events.title }}</router-link>
          <span>/</span>
          <span class="active-crumb">{{ lang === 'km' ? '២. សេចក្តីជូនដំណឹង' : '2. Official Announcements' }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">{{ lang === 'km' ? '២. សេចក្តីជូនដំណឹង និងព័ត៌មានផ្លូវការ (Official Announcements)' : '2. Official Announcements & Press Releases' }}</h1>
          <p class="section-sub-title">{{ lang === 'km' ? 'សេចក្តីប្រកាសព័ត៌មាន សេចក្តីជូនដំណឹង និងព្រឹត្តិការណ៍ថ្មីៗរបស់ស្ថាប័ន' : 'Institutional Press Releases, Official Notices & Updates' }}</p>
        </div>
      </div>

      <section class="content-box">
        <div class="announcements-detailed-list">
          <div v-for="anno in t.events.announcements" :key="anno.id" class="anno-detail-card">
            <div class="anno-left-strip">
              <span class="anno-tag-category">{{ anno.category }}</span>
              <span class="anno-date-text">{{ anno.date }}</span>
            </div>
            <div class="anno-detail-body">
              <h3>{{ anno.title }}</h3>
              <p>{{ anno.desc }}</p>
            </div>
          </div>
        </div>
      </section>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';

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
.announcements-detailed-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.anno-detail-card {
  display: flex;
  gap: 20px;
  padding: 20px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
  border: none;
  border-left: 5px solid var(--accent-gold);
  transition: all var(--transition-fast);
}
.anno-detail-card:hover {
  background: #ffffff;
  box-shadow: var(--shadow-sm);
}
.anno-left-strip {
  min-width: 140px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.anno-tag-category {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--primary-blue);
  background: #e0f2fe;
  padding: 3px 8px;
  border-radius: 4px;
  align-self: flex-start;
}
.anno-date-text {
  font-size: 0.78rem;
  color: var(--text-muted);
}
.anno-detail-body h3 {
  font-size: 1.05rem;
  color: var(--primary-blue);
  margin-bottom: 8px;
}
.anno-detail-body p {
  font-size: 0.88rem;
  line-height: 1.6;
  color: var(--text-secondary);
  margin: 0;
}

@media (max-width: 768px) {
  .anno-detail-card {
    flex-direction: column;
    gap: 10px;
  }
}
</style>

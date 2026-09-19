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
          <span class="active-crumb">៦. {{ t.overview.structure.title }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">៦. {{ t.overview.structure.title }}</h1>
          <p class="section-sub-title">{{ lang === 'km' ? 'រចនាសម្ព័ន្ធដឹកនាំ និងការគ្រប់គ្រងស្ថាប័ន' : 'Institutional Leadership & Governance Hierarchy' }}</p>
        </div>
      </div>

      <section class="content-box">
        <div class="detail-header">
          <GitFork size="20" class="header-icon" />
          <h3>{{ lang === 'km' ? 'គណៈគ្រប់គ្រង និងថ្នាក់ដឹកនាំ' : 'Board & Management Structure' }}</h3>
        </div>

        <div class="structure-nodes-list">
          <div v-for="(item, idx) in t.overview.structure.levels" :key="idx" class="structure-node-card">
            <div class="node-badge-circle">{{ idx + 1 }}</div>
            <div class="node-body">
              <h4>{{ item.role }}</h4>
              <p>{{ item.desc }}</p>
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
import { GitFork } from 'lucide-vue-next';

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
.structure-nodes-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 10px;
}
.structure-node-card {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 18px 22px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
  border-left: 5px solid var(--primary-blue);
  border-top: 1px solid var(--border-color);
  border-right: 1px solid var(--border-color);
  border-bottom: 1px solid var(--border-color);
  transition: all var(--transition-fast);
}
.structure-node-card:hover {
  background: #ffffff;
  border-left-color: var(--accent-gold);
  box-shadow: var(--shadow-sm);
}
.node-badge-circle {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--primary-blue);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  font-weight: bold;
  flex-shrink: 0;
}
.node-body h4 {
  font-size: 1rem;
  color: var(--primary-blue);
  margin-bottom: 4px;
}
.node-body p {
  font-size: 0.88rem;
  color: var(--text-secondary);
  margin: 0;
}
</style>

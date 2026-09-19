<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <div class="content-box">
        <div class="breadcrumb-trail">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span>/</span>
          <span class="active-crumb">E. {{ t.recognition.title }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">{{ t.recognition.title }}</h1>
          <p class="section-sub-title">{{ t.recognition.subtitle }}</p>
        </div>
      </div>

      <!-- Quick Sub-navigation Cards -->
      <div class="content-box">
        <div class="sub-nav-grid">
          <router-link to="/recognition/national" class="sub-nav-card">
            <Building2 size="22" class="card-ico" />
            <div class="card-info">
              <strong>១. កិច្ចសហការថ្នាក់ជាតិ</strong>
              <small>National Collaboration</small>
            </div>
          </router-link>
          <router-link to="/recognition/international" class="sub-nav-card">
            <Globe2 size="22" class="card-ico" />
            <div class="card-info">
              <strong>២. កិច្ចសហការអន្តរជាតិ</strong>
              <small>International Collaboration</small>
            </div>
          </router-link>
        </div>
      </div>

      <!-- National Collaboration Section -->
      <section id="national" class="content-box">
        <div class="detail-header">
          <Award size="20" class="header-icon" />
          <h3>{{ t.recognition.national.title }}</h3>
          <router-link to="/recognition/national" class="view-detail-link">
            <span>{{ lang === 'km' ? 'មើលទំព័រដាច់ដោយឡែក' : 'View Page' }} &rarr;</span>
          </router-link>
        </div>
        <p class="section-desc">{{ t.recognition.national.desc }}</p>

        <div class="partners-badges-grid">
          <div v-for="(partner, idx) in t.recognition.national.partners" :key="idx" class="partner-card">
            <div class="partner-badge-icon">
              <CheckCircle size="18" />
            </div>
            <span>{{ partner }}</span>
          </div>
        </div>
      </section>

      <!-- International Collaboration Section -->
      <section id="international" class="content-box">
        <div class="detail-header">
          <Globe size="20" class="header-icon" />
          <h3>{{ t.recognition.international.title }}</h3>
          <router-link to="/recognition/international" class="view-detail-link">
            <span>{{ lang === 'km' ? 'មើលទំព័រដាច់ដោយឡែក' : 'View Page' }} &rarr;</span>
          </router-link>
        </div>
        <p class="section-desc">{{ t.recognition.international.desc }}</p>

        <div class="partners-badges-grid">
          <div v-for="(partner, idx) in t.recognition.international.partners" :key="idx" class="partner-card international-partner">
            <div class="partner-badge-icon">
              <Sparkles size="18" />
            </div>
            <span>{{ partner }}</span>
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
import { Award, Globe, Globe2, Building2, CheckCircle, Sparkles } from 'lucide-vue-next';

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
.section-desc {
  font-size: 0.92rem;
  line-height: 1.7;
  color: var(--text-secondary);
  margin-bottom: 16px;
}
.partners-badges-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}
.partner-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  background: #f8fafc;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--primary-blue);
  transition: all var(--transition-fast);
}
.partner-card:hover {
  background: #ffffff;
  border-color: var(--accent-gold);
  box-shadow: var(--shadow-sm);
}
.partner-badge-icon {
  color: var(--accent-gold);
  flex-shrink: 0;
}
.international-partner .partner-badge-icon {
  color: #0284c7;
}

@media (max-width: 768px) {
  .sub-nav-grid,
  .partners-badges-grid {
    grid-template-columns: 1fr;
  }
}
</style>

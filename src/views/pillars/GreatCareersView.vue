<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <div class="content-box">
        <div class="breadcrumb-trail">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span>/</span>
          <router-link to="/pillars">{{ t.pillars.title }}</router-link>
          <span>/</span>
          <span class="active-crumb">{{ lang === 'km' ? '២. ' + currentPillar.titleKhmer : '2. ' + currentPillar.titleEng }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">{{ lang === 'km' ? '២. ' + currentPillar.titleKhmer + ' (' + currentPillar.titleEng + ')' : '2. ' + currentPillar.titleEng }}</h1>
          <p class="section-sub-title">{{ lang === 'km' ? 'សសរស្តម្ភទី ២: ការបណ្តុះបណ្តាលជំនាញ ភាពជាអ្នកដឹកនាំ និងការតភ្ជាប់អាជីពការងារឆ្នើម' : 'Pillar 2: Skills Training, Leadership & Executive Career Placement' }}</p>
        </div>
      </div>

      <section class="content-box">
        <div class="pillar-hero-banner">
          <img :src="currentPillar.image" :alt="lang === 'km' ? currentPillar.titleKhmer : currentPillar.titleEng" class="hero-image" />
          <div class="hero-overlay">
            <span class="hero-tag">{{ lang === 'km' ? 'សសរស្តម្ភទី ០២' : 'Pillar 02' }}</span>
            <h2>{{ lang === 'km' ? currentPillar.titleKhmer : currentPillar.titleEng }}</h2>
            <p>{{ currentPillar.desc }}</p>
          </div>
        </div>

        <div class="pillar-details-section">
          <div class="detail-header">
            <Briefcase size="20" class="header-icon" />
            <h3>{{ lang === 'km' ? 'សេវាកម្ម និងកម្មវិធីលម្អិត' : 'Services & Programs' }}</h3>
          </div>

          <div class="features-grid">
            <div v-for="(feature, idx) in currentPillar.features" :key="idx" class="feature-card">
              <div class="feature-num">{{ idx + 1 }}</div>
              <div class="feature-info">
                <h4>{{ feature }}</h4>
                <p>{{ lang === 'km' ? 'កម្មវិធីបណ្តុះបណ្តាលស្តង់ដារអន្តរជាតិ សហការជាមួយស្ថាប័នដៃគូនានា' : 'International standard career coaching program partnering with major institutions' }}</p>
              </div>
            </div>
          </div>

          <div class="pillar-cta-box">
            <div class="cta-info">
              <h4>{{ lang === 'km' ? 'ចង់អភិវឌ្ឍអាជីព ឬស្វែងរកបុគ្គលិកឆ្នើម?' : 'Want to Accelerate Your Career or Hire Top Talent?' }}</h4>
              <p>{{ lang === 'km' ? 'ចុះឈ្មោះដើម្បីពិគ្រោះយោបល់ និងចូលរួមបណ្តាញអាជីព HDC' : 'Register today for career consulting and network access' }}</p>
            </div>
            <button @click="openInquiryModal({ title: currentPillar.titleKhmer, type: 'careers' })" class="cta-button">
              <Send size="16" />
              <span>{{ lang === 'km' ? 'ចុះឈ្មោះប្រឹក្សា' : 'Consult Now' }}</span>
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
import { Briefcase, Send } from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const currentPillar = computed(() => {
  return t.value.pillars.list.find(p => p.id === 'careers') || t.value.pillars.list[1];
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
.pillar-hero-banner {
  position: relative;
  height: 280px;
  border-radius: var(--radius-sm);
  overflow: hidden;
  margin-bottom: 24px;
}
.hero-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, rgba(10, 25, 47, 0.9) 0%, rgba(10, 25, 47, 0.3) 100%);
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  color: #fff;
}
.hero-tag {
  align-self: flex-start;
  background: var(--accent-gold);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 800;
  padding: 4px 10px;
  border-radius: 4px;
  margin-bottom: 8px;
}
.hero-overlay h2 {
  font-size: 1.5rem;
  margin-bottom: 6px;
  color: #fff;
}
.hero-overlay p {
  font-size: 0.9rem;
  opacity: 0.9;
  max-width: 650px;
  margin: 0;
  line-height: 1.5;
}
.features-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-top: 14px;
}
.feature-card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 16px 18px;
  background: #f8fafc;
  border: none;
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
}
.feature-card:hover {
  background: #ffffff;
  border-color: var(--accent-gold);
  box-shadow: var(--shadow-sm);
}
.feature-num {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--primary-blue);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 0.88rem;
  flex-shrink: 0;
}
.feature-info h4 {
  font-size: 0.92rem;
  color: var(--primary-blue);
  margin-bottom: 4px;
}
.feature-info p {
  font-size: 0.8rem;
  color: var(--text-muted);
  margin: 0;
  line-height: 1.4;
}
.pillar-cta-box {
  margin-top: 24px;
  padding: 20px 24px;
  background: #eff6ff;
  border: none;
  border-radius: var(--radius-sm);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}
.cta-info h4 {
  font-size: 0.98rem;
  color: var(--primary-blue);
  margin-bottom: 4px;
}
.cta-info p {
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin: 0;
}
.cta-button {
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
  transition: opacity var(--transition-fast);
}
.cta-button:hover {
  opacity: 0.9;
}

@media (max-width: 768px) {
  .features-grid {
    grid-template-columns: 1fr;
  }
}
</style>

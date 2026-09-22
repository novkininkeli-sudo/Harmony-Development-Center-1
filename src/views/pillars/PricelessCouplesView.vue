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
          <span class="active-crumb">{{ lang === 'km' ? '១. ' + currentPillar.titleKhmer : '1. ' + currentPillar.titleEng }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">{{ lang === 'km' ? '១. ' + currentPillar.titleKhmer + ' (' + currentPillar.titleEng + ')' : '1. ' + currentPillar.titleEng }}</h1>
          <p class="section-sub-title">{{ lang === 'km' ? 'សសរស្តម្ភទី ១: ការស្វែងរក ផ្គូផ្គង និងបណ្តុះបណ្តាលគូជីវិតប្រកបដោយគុណធម៌ និងសុភមង្គល' : 'Pillar 1: Finding, Matchmaking & Nurturing Priceless Life Partners' }}</p>
        </div>
      </div>

      <section class="content-box">
        <div class="pillar-hero-banner">
          <img :src="currentPillar.image" :alt="lang === 'km' ? currentPillar.titleKhmer : currentPillar.titleEng" class="hero-image" />
        </div>

        <div class="pillar-details-section">
          <p class="pillar-intro-text">{{ currentPillar.desc }}</p>
          <div class="detail-header">
            <HeartHandshake size="20" class="header-icon" />
            <h3>{{ lang === 'km' ? 'សេវាកម្ម និងកម្មវិធីលម្អិត' : 'Services & Programs' }}</h3>
          </div>

          <div class="programs-cards-grid">
            <div v-for="(item, idx) in programsList" :key="idx" class="program-card">
              <div class="program-card-top">
                <span class="program-index">{{ item.number || ('0' + (idx + 1)) }}</span>
                <div class="program-icon-wrap">
                  <CheckCircle2 size="18" class="program-check-icon" />
                </div>
              </div>
              <h4>{{ item.title }}</h4>
              <p>{{ item.desc }}</p>
            </div>
          </div>

          <div class="pillar-cta-box">
            <div class="cta-info">
              <h4>{{ lang === 'km' ? 'ចាប់អារម្មណ៍លើកម្មវិធីផ្គូផ្គង ឬប្រឹក្សាគូជីវិត?' : 'Interested in Matchmaking or Pre-marital Counselling?' }}</h4>
              <p>{{ lang === 'km' ? 'ចុះឈ្មោះដើម្បីទទួលបានការវាយតម្លៃ និងប្រឹក្សាដោយផ្ទាល់' : 'Register today for a private compatibility assessment' }}</p>
            </div>
            <button @click="openInquiryModal({ title: currentPillar.titleKhmer, type: 'couples' })" class="cta-button">
              <Send size="16" />
              <span>{{ lang === 'km' ? 'ចុះឈ្មោះប្រឹក្សា' : 'Book Consultation' }}</span>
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
import { HeartHandshake, Send, CheckCircle2 } from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const currentPillar = computed(() => {
  return t.value.pillars.list.find(p => p.id === 'couples') || t.value.pillars.list[0];
});

const programsList = computed(() => {
  if (currentPillar.value && currentPillar.value.detailedPrograms && currentPillar.value.detailedPrograms.length) {
    return currentPillar.value.detailedPrograms;
  }
  return (currentPillar.value?.features || []).map((f, i) => ({
    number: '0' + (i + 1),
    title: f,
    desc: lang.value === 'km' 
      ? 'ផ្តល់ជូនការពិគ្រោះ និងការបណ្តុះបណ្តាលយ៉ាងយកចិត្តទុកដាក់ដោយអ្នកជំនាញ HDC' 
      : 'Provided with dedicated consultation and training by HDC experts'
  }));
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
  height: 300px;
  border-radius: var(--radius-sm);
  overflow: hidden;
  margin-bottom: 24px;
  border: 1px solid var(--border-color);
}
.hero-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.pillar-intro-text {
  font-size: 0.98rem;
  line-height: 1.6;
  color: var(--text-color);
  margin-bottom: 24px;
  background: var(--bg-hover);
  padding: 14px 18px;
  border-radius: var(--radius-sm);
  border-left: 4px solid var(--accent-gold);
}

.detail-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
  color: var(--primary-blue);
}

.detail-header h3 {
  font-size: 1.1rem;
  font-weight: 700;
  margin: 0;
  color: var(--primary-blue);
  font-family: var(--font-khmer-title);
}

.header-icon {
  color: var(--primary-blue);
}

.programs-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.program-card {
  padding: 22px;
  background: #f8fafc;
  border-radius: 12px;
  border: none;
  transition: all var(--transition-fast);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
  display: flex;
  flex-direction: column;
}

.program-card:hover {
  background: #edf5fe;
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(8, 59, 102, 0.08);
}

.program-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}

.program-index {
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--accent-gold);
  line-height: 1;
}

.program-icon-wrap {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: #e0edfa;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary-blue);
}

.program-card h4 {
  font-family: var(--font-khmer-title);
  font-size: 1.02rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin-bottom: 8px;
  line-height: 1.45;
}

.program-card p {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.65;
  margin: 0;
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
  .programs-cards-grid {
    grid-template-columns: 1fr;
  }
}
</style>

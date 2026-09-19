<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <div class="content-box">
        <div class="breadcrumb-trail">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span>/</span>
          <span class="active-crumb">B. {{ t.pillars.title }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">{{ t.pillars.title }}</h1>
          <p class="section-sub-title">{{ t.pillars.subtitle }}</p>
        </div>
      </div>

      <!-- Quick Sub-navigation Cards -->
      <div class="content-box">
        <div class="sub-nav-grid">
          <router-link to="/pillars/priceless-couples" class="sub-nav-card">
            <HeartHandshake size="22" class="card-ico" />
            <div class="card-info">
              <strong>{{ lang === 'km' ? '១. គូជីវិតឥតគណនា' : '1. Priceless Couples' }}</strong>
              <small>{{ lang === 'km' ? 'Priceless Couples' : 'Matchmaking & Pre-marital' }}</small>
            </div>
          </router-link>
          <router-link to="/pillars/great-careers" class="sub-nav-card">
            <Briefcase size="22" class="card-ico" />
            <div class="card-info">
              <strong>{{ lang === 'km' ? '២. អាជីពឆ្នើម' : '2. Great Careers' }}</strong>
              <small>{{ lang === 'km' ? 'Great Careers' : 'Leadership & Executive Skills' }}</small>
            </div>
          </router-link>
          <router-link to="/pillars/wonderful-families" class="sub-nav-card">
            <HomeIcon size="22" class="card-ico" />
            <div class="card-info">
              <strong>{{ lang === 'km' ? '៣. គ្រួសាររុងរឿង' : '3. Wonderful Families' }}</strong>
              <small>{{ lang === 'km' ? 'Wonderful Families' : 'Parenting & Family Harmony' }}</small>
            </div>
          </router-link>
        </div>
      </div>

      <!-- Main Pillars List Overview -->
      <div class="pillars-detailed-container">
        <section v-for="item in t.pillars.list" :key="item.id" :id="item.id" class="content-box pillar-section-box">
          <div class="pillar-overview-layout">
            <div class="pillar-img-box">
              <img :src="item.image" :alt="lang === 'km' ? item.titleKhmer : item.titleEng" class="pillar-feature-img" />
              <div class="pillar-badge-num">{{ item.number }}</div>
            </div>
            <div class="pillar-details">
              <div class="pillar-title-row">
                <div>
                  <h2 class="pillar-title">{{ lang === 'km' ? item.titleKhmer : item.titleEng }}</h2>
                  <span class="pillar-subtitle">{{ lang === 'km' ? item.titleEng : item.titleKhmer }}</span>
                </div>
                <router-link :to="getPillarRoute(item.id)" class="view-detail-btn">
                  {{ lang === 'km' ? 'មើលទំព័រពេញលេញ' : 'View Page' }} &rarr;
                </router-link>
              </div>
              <p class="pillar-desc">{{ item.desc }}</p>
              
              <div class="pillar-features-box">
                <h4>{{ lang === 'km' ? 'ចំណុចលេចធ្លោ និងកម្មវិធីចម្បង៖' : 'Key Highlights & Programs:' }}</h4>
                <ul class="features-list">
                  <li v-for="(feat, fIdx) in item.features" :key="fIdx">
                    <CheckCircle2 size="16" class="check-icon" />
                    <span>{{ feat }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { HeartHandshake, Briefcase, Home as HomeIcon, CheckCircle2 } from 'lucide-vue-next';

const { t, lang } = useLanguage();

const getPillarRoute = (id) => {
  if (id === 'couples') return '/pillars/priceless-couples';
  if (id === 'careers') return '/pillars/great-careers';
  if (id === 'families') return '/pillars/wonderful-families';
  return '/pillars';
};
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
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}
.sub-nav-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  background: #f8fafc;
  border: none;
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
.sub-nav-card .card-info {
  display: flex;
  flex-direction: column;
}
.sub-nav-card .card-info strong {
  font-size: 0.88rem;
  color: var(--primary-blue);
}
.sub-nav-card .card-info small {
  font-size: 0.75rem;
  color: var(--text-muted);
}
.pillars-detailed-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.pillar-overview-layout {
  display: flex;
  gap: 24px;
}
.pillar-img-box {
  width: 260px;
  flex-shrink: 0;
  position: relative;
  border-radius: var(--radius-sm);
  overflow: hidden;
  height: 200px;
}
.pillar-feature-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.pillar-badge-num {
  position: absolute;
  top: 10px;
  left: 10px;
  background: var(--primary-blue);
  color: #fff;
  font-weight: 800;
  font-size: 0.85rem;
  padding: 4px 10px;
  border-radius: 4px;
  border: none;
}
.pillar-details {
  flex: 1;
}
.pillar-title-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 10px;
}
.pillar-title {
  font-size: 1.2rem;
  color: var(--primary-blue);
  margin: 0;
}
.pillar-subtitle {
  font-size: 0.82rem;
  color: var(--accent-red);
  font-weight: 600;
}
.view-detail-btn {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--accent-gold);
  text-decoration: none;
  padding: 6px 12px;
  border: none;
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
}
.view-detail-btn:hover {
  background: var(--accent-gold);
  color: #fff;
}
.pillar-desc {
  font-size: 0.92rem;
  line-height: 1.7;
  color: var(--text-secondary);
  margin-bottom: 14px;
}
.pillar-features-box h4 {
  font-size: 0.88rem;
  color: var(--primary-blue);
  margin-bottom: 8px;
}
.features-list {
  list-style: none;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
}
.features-list li {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  color: var(--text-secondary);
}
.check-icon {
  color: var(--accent-gold);
  flex-shrink: 0;
}

@media (max-width: 900px) {
  .sub-nav-grid {
    grid-template-columns: 1fr;
  }
  .pillar-overview-layout {
    flex-direction: column;
  }
  .pillar-img-box {
    width: 100%;
    height: 180px;
  }
  .features-list {
    grid-template-columns: 1fr;
  }
}
</style>

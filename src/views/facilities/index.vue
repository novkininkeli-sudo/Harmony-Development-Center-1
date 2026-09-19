<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <div class="content-box">
        <div class="breadcrumb-trail">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span>/</span>
          <span class="active-crumb">F. {{ t.facilities.title }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">{{ t.facilities.title }}</h1>
          <p class="section-sub-title">{{ t.facilities.subtitle }}</p>
        </div>
      </div>

      <!-- Quick Sub-navigation Grid -->
      <div class="content-box">
        <div class="sub-nav-grid">
          <router-link to="/facilities/koh-slaket" class="sub-nav-card">
            <Building size="18" class="card-ico" />
            <div class="card-info">
              <strong>1. Koh Slaket</strong>
              <small>{{ lang === 'km' ? 'កោះស្លាកែត ស្ទូឌីយោ' : 'Eco Campus & Retreat' }}</small>
            </div>
          </router-link>
          <router-link to="/facilities/pool-gym" class="sub-nav-card">
            <Activity size="18" class="card-ico" />
            <div class="card-info">
              <strong>2. Pool & Gym</strong>
              <small>{{ lang === 'km' ? 'អាងហែលទឹក និងក្លឹប' : 'Fitness & Swimming Pool' }}</small>
            </div>
          </router-link>
          <router-link to="/facilities/restaurant" class="sub-nav-card">
            <Utensils size="18" class="card-ico" />
            <div class="card-info">
              <strong>3. Restaurant</strong>
              <small>{{ lang === 'km' ? 'ភោជនីយដ្ឋាន HDC' : 'Fine Dining & Banquet' }}</small>
            </div>
          </router-link>
          <router-link to="/facilities/meeting-hall" class="sub-nav-card">
            <Users size="18" class="card-ico" />
            <div class="card-info">
              <strong>4. Meeting Hall</strong>
              <small>{{ lang === 'km' ? 'សាលប្រជុំធំ' : 'Grand Conference Halls' }}</small>
            </div>
          </router-link>
          <router-link to="/facilities/cafe" class="sub-nav-card">
            <Coffee size="18" class="card-ico" />
            <div class="card-info">
              <strong>5. Café</strong>
              <small>{{ lang === 'km' ? 'កាហ្វេ HDC' : 'Garden Coffee & Lounge' }}</small>
            </div>
          </router-link>
          <router-link to="/facilities/recording-studios" class="sub-nav-card">
            <Mic size="18" class="card-ico" />
            <div class="card-info">
              <strong>6. Studios</strong>
              <small>{{ lang === 'km' ? 'ស្ទូឌីយោថតសំឡេង' : 'Media & Podcast Studios' }}</small>
            </div>
          </router-link>
          <router-link to="/facilities/chann-flats" class="sub-nav-card">
            <HomeIcon size="18" class="card-ico" />
            <div class="card-info">
              <strong>7. Chann Flats</strong>
              <small>{{ lang === 'km' ? 'ផ្ទះល្វែងច័ន្ទ' : 'Modern Living Spaces' }}</small>
            </div>
          </router-link>
          <router-link to="/facilities/accommodation" class="sub-nav-card">
            <BedDouble size="18" class="card-ico" />
            <div class="card-info">
              <strong>8. Accommodation</strong>
              <small>កន្លែងស្នាក់នៅ VIP</small>
            </div>
          </router-link>
        </div>
      </div>

      <!-- Facilities 8-Card Grid -->
      <div class="content-box">
        <div class="facilities-grid">
          <div v-for="facility in t.facilities.list" :key="facility.id" class="facility-card">
            <div class="fac-image-container">
              <img :src="facility.image" :alt="facility.name" class="fac-img" />
              <div class="fac-badge-num">{{ facility.id }}</div>
            </div>
            <div class="fac-card-body">
              <span class="fac-kh-title">{{ facility.nameKh }}</span>
              <h3 class="fac-en-title">{{ facility.name }}</h3>
              <p class="fac-desc">{{ facility.desc }}</p>
              <div class="fac-actions">
                <router-link :to="getFacilityRoute(facility.id)" class="fac-detail-link">
                  {{ lang === 'km' ? 'ព័ត៌មានលម្អិត' : 'Details' }} &rarr;
                </router-link>
                <button @click="openInquiryModal({ title: facility.name + ' (' + facility.nameKh + ')', type: 'facilities' })" class="fac-book-btn">
                  {{ lang === 'km' ? 'កក់ទីតាំង' : 'Book Facility' }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { Building, Activity, Utensils, Users, Coffee, Mic, Home as HomeIcon, BedDouble } from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const getFacilityRoute = (id) => {
  const routes = {
    1: '/facilities/koh-slaket',
    2: '/facilities/pool-gym',
    3: '/facilities/restaurant',
    4: '/facilities/meeting-hall',
    5: '/facilities/cafe',
    6: '/facilities/recording-studios',
    7: '/facilities/chann-flats',
    8: '/facilities/accommodation',
  };
  return routes[id] || '/facilities';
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
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}
.sub-nav-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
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
.sub-nav-card .card-info strong {
  font-size: 0.8rem;
  color: var(--primary-blue);
  display: block;
}
.sub-nav-card .card-info small {
  font-size: 0.7rem;
  color: var(--text-muted);
}
.facilities-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}
.facility-card {
  background: #ffffff;
  border: none;
  border-radius: var(--radius-sm);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all var(--transition-fast);
}
.facility-card:hover {
  border-color: var(--accent-gold);
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}
.fac-image-container {
  position: relative;
  height: 180px;
  overflow: hidden;
}
.fac-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}
.facility-card:hover .fac-img {
  transform: scale(1.04);
}
.fac-badge-num {
  position: absolute;
  top: 10px;
  left: 10px;
  width: 28px;
  height: 28px;
  background: var(--primary-blue);
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 0.82rem;
  border: none;
}
.fac-card-body {
  padding: 16px;
  display: flex;
  flex-direction: column;
  flex: 1;
}
.fac-kh-title {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--accent-red);
  margin-bottom: 2px;
}
.fac-en-title {
  font-size: 1.05rem;
  color: var(--primary-blue);
  margin-bottom: 8px;
}
.fac-desc {
  font-size: 0.85rem;
  line-height: 1.5;
  color: var(--text-secondary);
  margin-bottom: 16px;
  flex: 1;
}
.fac-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.fac-detail-link {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--accent-gold);
  text-decoration: none;
}
.fac-detail-link:hover {
  text-decoration: underline;
  color: var(--primary-blue);
}
.fac-book-btn {
  padding: 6px 14px;
  background: var(--primary-blue);
  color: #fff;
  border: none;
  border-radius: var(--radius-sm);
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
}
.fac-book-btn:hover {
  background: var(--accent-red);
}

@media (max-width: 900px) {
  .sub-nav-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .facilities-grid {
    grid-template-columns: 1fr;
  }
}
</style>

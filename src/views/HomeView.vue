<template>
  <div class="home-page">
    <!-- Main 3-Column Beltei Grid Layout -->
    <div class="container">
      <div class="page-layout-grid">
        <!-- Left Sidebar (A to J Menu & President widget) -->
        <LeftSidebar />

        <!-- Center Main Content -->
        <main class="main-center-content">
          <!-- HDC Overview Statement Spotlight -->
          <section class="content-box hdc-overview-definition-card">
            <div class="overview-def-inner">
              <div class="overview-def-badge">
                <Sparkles size="14" />
                <span>{{ lang === 'km' ? 'សេចក្តីសង្ខេបអំពី HDC' : 'OVERVIEW OF HDC' }}</span>
              </div>
              <p class="overview-def-text">
                “{{ t.overview.definition }}”
              </p>
            </div>
          </section>

          <!-- 1. President Welcome Spotlight -->
          <section class="content-box president-welcome-card">
            <div class="president-welcome-flex">
              
              <div class="pres-welcome-text">
                <span class="section-tag">{{ lang === 'km' ? 'សារស្វាគមន៍ពី អគ្គនាយិកា' : "President's Message" }}</span>
                <h3 class="pres-welcome-title">{{ t.overview.presidentMessage.title }}</h3>
                <p class="pres-welcome-body">{{ t.overview.presidentMessage.content }}</p>
                <div class="pres-quote-box">
                  <em>{{ t.overview.presidentMessage.quote }}</em>
                </div>
              </div>
            </div>
          </section>

          <!-- 2. Section B: 3 Main Pillars -->
          <section class="content-box">
            <div class="section-title-box">
              <h2 class="section-main-title">{{ t.pillars.title }}</h2>
              <p class="section-sub-title">{{ t.pillars.subtitle }}</p>
            </div>
            
            <div class="pillars-showcase-list">
              <article 
                v-for="pillar in t.pillars.list" 
                :key="pillar.id" 
                :class="['pillar-showcase-card', `pillar-theme-${pillar.id}`]"
              >
                <!-- Image with subtle overlay and number badge -->
                <div class="pillar-showcase-media">
                  <img :src="getPillarImage(pillar.id)" :alt="pillar.titleKhmer" class="pillar-showcase-img" />
                  <div class="pillar-showcase-badge">
                    <span class="badge-num">{{ pillar.number }}</span>
                  </div>
                </div>

                <!-- Content Area -->
                <div class="pillar-showcase-body">
                  <div class="pillar-showcase-head">
                    <div class="pillar-title-wrap">
                      <div class="pillar-icon-box">
                        <component :is="getPillarIcon(pillar.id)" size="18" />
                      </div>
                      <div>
                        <h3 class="pillar-main-name">{{ lang === 'km' ? pillar.titleKhmer : pillar.titleEng }}</h3>
                        <span class="pillar-sub-name">{{ lang === 'km' ? pillar.titleEng : pillar.titleKhmer }}</span>
                      </div>
                    </div>

                    <router-link :to="getPillarRoute(pillar.id)" class="pillar-detail-btn">
                      <span>{{ lang === 'km' ? 'ព័ត៌មានលម្អិត' : 'Learn More' }}</span>
                      <ArrowRight size="14" />
                    </router-link>
                  </div>

                  <p class="pillar-summary-text">{{ pillar.tagline || pillar.philosophy }}</p>

                  <!-- Highlights Grid -->
                  <div class="pillar-features-box">
                    <div class="features-grid-items">
                      <div v-for="(feat, idx) in (pillar.supportItems || pillar.targetAudience || []).slice(0, 2)" :key="idx" class="feature-bullet-item">
                        <CheckCircle2 size="15" class="bullet-check-ico" />
                        <span class="feature-text">{{ feat }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </section>

          <!-- 3. Section C: 5 Main Revenue Streams -->
          <section class="content-box">
            <div class="section-title-box">
              <h2 class="section-main-title">{{ t.revenue.title }}</h2>
              <p class="section-sub-title">{{ t.revenue.subtitle }}</p>
            </div>
            <div class="revenue-grid">
              <div v-for="rev in t.revenue.list" :key="rev.id" class="revenue-card">
                <div class="rev-icon-wrap">
                  <Sparkles size="20" />
                </div>
                <div class="rev-info">
                  <h4>{{ rev.title }}</h4>
                  <p>{{ rev.desc }}</p>
                  <button @click="openInquiryModal({ title: rev.title, type: rev.id })" class="rev-action-link">
                    <span>{{ rev.action }}</span>
                    <ArrowRight size="12" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          <!-- 4. Section G: Package Products Highlight -->
          <section class="content-box">
            <div class="section-title-box">
              <h2 class="section-main-title">{{ t.packages.title }}</h2>
              <p class="section-sub-title">{{ t.packages.subtitle }}</p>
            </div>
            <div class="packages-grid">
              <div v-for="pkg in t.packages.list" :key="pkg.id" class="pkg-card">
                <img :src="pkg.image" :alt="pkg.name" class="pkg-thumb" />
                <div class="pkg-content">
                  <span class="pkg-price">{{ pkg.price }}</span>
                  <h4>{{ pkg.name }}</h4>
                  <p>{{ pkg.desc }}</p>
                  <button @click="openInquiryModal({ title: pkg.name, type: pkg.id })" class="pkg-btn">
                    <span>{{ lang === 'km' ? 'កក់កញ្ចប់សេវា' : 'Book Package' }}</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          <!-- 5. Section F: Facilities Preview -->
          <section class="content-box">
            <div class="section-title-box">
              <h2 class="section-main-title">{{ t.facilities.title }}</h2>
              <p class="section-sub-title">{{ t.facilities.subtitle }}</p>
            </div>
            <div class="facilities-preview-grid">
              <div v-for="fac in t.facilities.list.slice(0, 4)" :key="fac.id" class="fac-preview-card">
                <img :src="fac.image" :alt="fac.name" class="fac-preview-img" />
                <div class="fac-preview-overlay">
                  <h5>{{ fac.name }}</h5>
                  <p>{{ fac.desc }}</p>
                </div>
              </div>
            </div>
            <div style="text-align: center; margin-top: 16px;">
              <router-link to="/facilities" class="btn-view-all-fac">
                <span>{{ lang === 'km' ? 'ទស្សនាហេដ្ឋារចនាសម្ព័ន្ធទាំង ៨ របស់ HDC' : 'View All 8 HDC Facilities' }}</span>
                <ArrowRight size="14" />
              </router-link>
            </div>
          </section>

          <!-- 6. Section D: HDC Merchandise Store Showcase -->
          <section class="content-box">
            <div class="section-title-box">
              <h2 class="section-main-title">{{ t.merchandise.title }}</h2>
              <p class="section-sub-title">{{ t.merchandise.subtitle }}</p>
            </div>
            <div class="merch-showcase-grid">
              <router-link 
                v-for="item in t.merchandise.items" 
                :key="item.id" 
                to="/merchandise"
                class="merch-card"
                :title="item.name"
              >
                <div class="merch-card-img-wrap">
                  <img :src="item.image" :alt="item.name" class="merch-img" loading="lazy" />
                  <span class="merch-name-tag">{{ item.name }}</span>
                </div>
              </router-link>
            </div>
            <div style="text-align: center; margin-top: 18px;">
              <router-link to="/merchandise" class="btn-view-all-fac">
                <span>{{ lang === 'km' ? 'ទស្សនាទំនិញ និងសម្ភារ HDC ទាំងអស់ (' + t.merchandise.items.length + ' មុខ)' : 'View All HDC Merchandise (' + t.merchandise.items.length + ' items)' }}</span>
                <ArrowRight size="14" />
              </router-link>
            </div>
          </section>
        </main>

        <!-- Right Sidebar (Events & Announcements) -->
        <RightSidebar />
      </div>
    </div>
  </div>
</template>

<script setup>
import { useLanguage } from '../composables/useLanguage';
import LeftSidebar from '../components/layout/LeftSidebar.vue';
import RightSidebar from '../components/layout/RightSidebar.vue';
import { 
  Award, 
  ArrowRight, 
  CalendarCheck, 
  Quote, 
  CheckCircle2, 
  Sparkles, 
  ShoppingBag,
  HeartHandshake,
  Briefcase,
  Home as HomeIcon
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const getPillarRoute = (id) => {
  if (id === 'couples') return '/pillars/priceless-couples';
  if (id === 'careers') return '/pillars/great-careers';
  if (id === 'families') return '/pillars/wonderful-families';
  return '/pillars';
};

const getPillarIcon = (id) => {
  if (id === 'couples') return HeartHandshake;
  if (id === 'careers') return Briefcase;
  if (id === 'families') return HomeIcon;
  return Sparkles;
};

const getPillarImage = (id) => {
  if (id === 'couples') return '/images/image1.webp';
  if (id === 'careers') return '/images/image2.webp';
  if (id === 'families') return '/images/image3.webp';
  return '/images/image1.webp';
};
</script>

<style scoped>
/* HDC Overview Definition Card */
.hdc-overview-definition-card {
  background: #f8fafc;
  border-radius: 12px;
  border: none;
  padding: 18px 22px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
  margin-bottom: 16px;
}
.overview-def-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #e0edfa;
  color: var(--primary-blue);
  padding: 3px 10px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  border: none;
}
.overview-def-text {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--primary-blue);
  line-height: 1.75;
  margin: 10px 0 0 0;
}

/* President Welcome Card */
.president-welcome-card {
  border-left: none;
}

.president-welcome-flex {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}

.pres-welcome-img {
  width: 220px;
  height: auto;
  aspect-ratio: 3 / 4;
  object-fit: contain;
  object-position: center;
  background: #ffffff;
  border-radius: 12px;
  border: none;
  box-shadow: 0 8px 24px rgba(0, 45, 92, 0.15);
  flex-shrink: 0;
}

.section-tag {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--accent-red);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.pres-welcome-title {
  color: var(--primary-blue);
  font-size: 1.25rem;
  margin: 4px 0 8px;
}

.pres-welcome-body {
  font-size: 0.95rem;
  color: #334155;
  line-height: 1.7;
}

.pres-quote-box {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #f8fafc;
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  margin-top: 12px;
  color: var(--primary-blue);
  font-size: 0.92rem;
  line-height: 1.6;
}

.quote-icon {
  color: var(--accent-gold);
  flex-shrink: 0;
}

/* 3 Pillars Modern Showcase */
.pillars-showcase-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.pillar-showcase-card {
  display: grid;
  grid-template-columns: 190px 1fr;
  background: #ffffff;
  border-radius: var(--radius-md, 10px);
  border: 1px solid #e2e8f0;
  overflow: hidden;
  box-shadow: 0 3px 12px rgba(15, 23, 42, 0.05);
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.pillar-showcase-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0, 45, 92, 0.09);
  border-color: #cbd5e1;
}

.pillar-showcase-media {
  position: relative;
  overflow: hidden;
  background: #0f172a;
  min-height: 160px;
}

.pillar-showcase-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
  opacity: 0.95;
}

.pillar-showcase-card:hover .pillar-showcase-img {
  transform: scale(1.05);
  opacity: 1;
}

.pillar-showcase-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: linear-gradient(135deg, var(--primary-blue) 0%, var(--primary-dark) 100%);
  color: var(--accent-gold);
  font-weight: 800;
  font-size: 0.82rem;
  padding: 3px 9px;
  border-radius: 4px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  letter-spacing: 0.5px;
}

.pillar-showcase-body {
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
}

.pillar-showcase-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.pillar-title-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
}

.pillar-icon-box {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.pillar-theme-couples .pillar-icon-box {
  background: #fff1f2;
  color: #e11d48;
}

.pillar-theme-careers .pillar-icon-box {
  background: #f0fdf4;
  color: #0d9488;
}

.pillar-theme-families .pillar-icon-box {
  background: #fffbeb;
  color: #d97706;
}

.pillar-main-name {
  color: var(--primary-blue);
  font-size: 1.12rem;
  font-weight: 700;
  line-height: 1.35;
  margin: 0;
}

.pillar-sub-name {
  display: block;
  font-size: 0.8rem;
  font-weight: 600;
  color: #64748b;
  margin-top: 1px;
}

.pillar-detail-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f1f5f9;
  color: var(--primary-blue);
  font-size: 0.84rem;
  font-weight: 600;
  padding: 6px 14px;
  border-radius: 6px;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.pillar-detail-btn:hover {
  background: var(--primary-blue);
  color: #ffffff;
}

.pillar-summary-text {
  font-size: 0.92rem;
  color: #334155;
  line-height: 1.7;
  margin: 0;
}

.pillar-features-box {
  background: #f8fafc;
  padding: 8px 12px;
  border-radius: 6px;
  border: 1px solid #f1f5f9;
}

.features-grid-items {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 6px 14px;
}

.feature-bullet-item {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  font-size: 0.84rem;
  color: #1e293b;
  line-height: 1.5;
}

.bullet-check-ico {
  color: #16a34a;
  flex-shrink: 0;
  margin-top: 2px;
}

@media (max-width: 900px) {
  .pillar-showcase-card {
    grid-template-columns: 1fr;
  }
  
  .pillar-showcase-media {
    height: 160px;
    min-height: 160px;
  }
  
  .features-grid-items {
    grid-template-columns: 1fr;
  }
}

/* Revenue Streams */
.revenue-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.revenue-card {
  display: flex;
  gap: 12px;
  padding: 14px;
  border: none;
  border-radius: var(--radius-sm);
  background: #f8fafc;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);
  transition: all 0.2s ease;
}

.revenue-card:hover {
  background: #fff;
  box-shadow: 0 6px 18px rgba(0, 45, 92, 0.08);
  transform: translateY(-2px);
}

.rev-icon-wrap {
  width: 40px;
  height: 40px;
  background: var(--primary-blue);
  color: var(--accent-gold);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.rev-info h4 {
  font-size: 0.98rem;
  color: var(--primary-blue);
  margin-bottom: 4px;
}

.rev-info p {
  font-size: 0.88rem;
  color: #475569;
  line-height: 1.5;
  margin-bottom: 6px;
}

.rev-action-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--accent-red);
  font-size: 0.86rem;
  font-weight: 700;
}

.rev-action-link:hover {
  text-decoration: underline;
}

/* Packages Grid */
.packages-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.pkg-card {
  border: none;
  border-radius: var(--radius-sm);
  overflow: hidden;
  background: #fff;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);
}

.pkg-thumb {
  height: 110px;
  width: 100%;
  object-fit: cover;
}

.pkg-content {
  padding: 12px;
}

.pkg-price {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--accent-red);
  display: block;
}

.pkg-content h4 {
  font-size: 0.95rem;
  color: var(--primary-blue);
  margin: 3px 0 5px;
}

.pkg-content p {
  font-size: 0.84rem;
  color: #64748b;
  margin-bottom: 10px;
  line-height: 1.45;
}

.pkg-btn {
  width: 100%;
  background: var(--primary-blue);
  color: #fff;
  font-size: 0.86rem;
  font-weight: 600;
  padding: 7px;
  border-radius: 3px;
  transition: background 0.2s ease;
}

.pkg-btn:hover {
  background: var(--accent-gold);
  color: var(--primary-dark);
}

/* Facilities Preview */
.facilities-preview-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.fac-preview-card {
  position: relative;
  height: 130px;
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.fac-preview-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.fac-preview-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(0deg, rgba(4, 36, 66, 0.95) 0%, rgba(4, 36, 66, 0.3) 100%);
  color: #fff;
  padding: 8px 12px;
}

.fac-preview-overlay h5 {
  font-size: 0.92rem;
  color: var(--text-gold);
}

.fac-preview-overlay p {
  font-size: 0.8rem;
  color: #cbd5e1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.btn-view-all-fac {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--primary-blue);
  color: #fff;
  font-size: 0.9rem;
  font-weight: 600;
  padding: 9px 20px;
  border-radius: var(--radius-sm);
  border: none;
  box-shadow: 0 2px 8px rgba(8, 59, 102, 0.2);
}

.btn-view-all-fac:hover {
  background: var(--accent-gold);
  color: var(--primary-dark);
}

/* Merchandise Showcase */
.merch-showcase-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.merch-card {
  position: relative;
  border: 1px solid #e2e8f0;
  border-radius: var(--radius-sm);
  overflow: hidden;
  background: #fff;
  box-shadow: 0 2px 10px rgba(0, 45, 92, 0.04);
  text-decoration: none;
  display: flex;
  flex-direction: column;
  transition: all var(--transition-fast);
}

.merch-card:hover {
  transform: translateY(-3px);
  border-color: var(--accent-gold);
  box-shadow: 0 8px 20px rgba(8, 59, 102, 0.1);
}

.merch-card-img-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  background: #f8fafc;
}

.merch-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease;
}

.merch-card:hover .merch-img {
  transform: scale(1.05);
}

.merch-name-tag {
  position: absolute;
  top: 8px;
  left: 8px;
  max-width: calc(100% - 16px);
  background: rgba(8, 59, 102, 0.88);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  color: #ffffff;
  font-size: 0.65rem;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 4px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  z-index: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  pointer-events: none;
}

@media (max-width: 768px) {
  .hero-stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .president-welcome-flex {
    flex-direction: column;
    text-align: center;
  }
  .pillars-grid-cards,
  .revenue-grid,
  .packages-grid,
  .facilities-preview-grid,
  .merch-showcase-grid {
    grid-template-columns: 1fr;
  }
}
</style>

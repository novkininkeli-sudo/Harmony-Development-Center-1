<template>
  <div class="home-page">
    <!-- Main 3-Column Beltei Grid Layout -->
    <div class="container">
      <div class="page-layout-grid">
        <!-- Left Sidebar (A to J Menu & President widget) -->
        <LeftSidebar />

        <!-- Center Main Content -->
        <main class="main-center-content">
          <!-- 1. President Welcome Spotlight -->
          <section class="content-box president-welcome-card">
            <div class="president-welcome-flex">
              <img :src="t.overview.presidentMessage.avatar" alt="President" class="pres-welcome-img" />
              <div class="pres-welcome-text">
                <span class="section-tag">{{ lang === 'km' ? 'សារស្វាគមន៍ពីប្រធាន' : "President's Message" }}</span>
                <h3 class="pres-welcome-title">{{ t.overview.presidentMessage.title }}</h3>
                <p class="pres-welcome-body">{{ t.overview.presidentMessage.content }}</p>
                <div class="pres-quote-box">
                  <Quote size="16" class="quote-icon" />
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
            <div class="pillars-grid-cards">
              <div v-for="pillar in t.pillars.list" :key="pillar.id" class="pillar-card">
                <div class="pillar-card-img-wrap">
                  <img :src="pillar.image" :alt="pillar.titleKhmer" class="pillar-img" />
                  <span class="pillar-num-badge">{{ pillar.number }}</span>
                </div>
                <div class="pillar-card-content">
                  <h4 class="pillar-title-kh">{{ pillar.titleKhmer }}</h4>
                  <h5 class="pillar-title-en">{{ pillar.titleEng }}</h5>
                  <p class="pillar-desc">{{ pillar.desc }}</p>
                  <ul class="pillar-feature-bullets">
                    <li v-for="(feat, idx) in pillar.features.slice(0, 2)" :key="idx">
                      <CheckCircle2 size="13" /> <span>{{ feat }}</span>
                    </li>
                  </ul>
                  <router-link :to="getPillarRoute(pillar.id)" class="pillar-card-btn">
                    <span>{{ lang === 'km' ? 'ព័ត៌មានលម្អិត' : 'Learn More' }}</span>
                    <ArrowRight size="12" />
                  </router-link>
                </div>
              </div>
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
              <div v-for="item in t.merchandise.items" :key="item.id" class="merch-card">
                <img :src="item.image" :alt="item.name" class="merch-img" />
                <div class="merch-info">
                  <span class="merch-cat">{{ item.category }}</span>
                  <h5>{{ item.name }}</h5>
                  <span class="merch-price">{{ item.price }}</span>
                  <button @click="openInquiryModal({ title: item.name, type: 'merchandise' })" class="merch-order-btn">
                    <ShoppingBag size="13" />
                    <span>{{ lang === 'km' ? 'បញ្ជាទិញ' : 'Order' }}</span>
                  </button>
                </div>
              </div>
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
  ShoppingBag 
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const getPillarRoute = (id) => {
  if (id === 'couples') return '/pillars/priceless-couples';
  if (id === 'careers') return '/pillars/great-careers';
  if (id === 'families') return '/pillars/wonderful-families';
  return '/pillars';
};
</script>

<style scoped>
/* President Welcome Card */
.president-welcome-card {
  border-left: 4px solid var(--accent-gold);
}

.president-welcome-flex {
  display: flex;
  gap: 20px;
  align-items: center;
}

.pres-welcome-img {
  width: 130px;
  height: 140px;
  object-fit: cover;
  border-radius: var(--radius-sm);
  border: 2px solid var(--accent-gold);
  flex-shrink: 0;
}

.section-tag {
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--accent-red);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.pres-welcome-title {
  color: var(--primary-blue);
  font-size: 1.15rem;
  margin: 4px 0 8px;
}

.pres-welcome-body {
  font-size: 0.85rem;
  color: #334155;
  line-height: 1.6;
}

.pres-quote-box {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #f8fafc;
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  margin-top: 10px;
  color: var(--primary-blue);
  font-size: 0.82rem;
}

.quote-icon {
  color: var(--accent-gold);
  flex-shrink: 0;
}

/* 3 Pillars Grid */
.pillars-grid-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.pillar-card {
  border: 1px solid #e2e8f0;
  border-radius: var(--radius-sm);
  overflow: hidden;
  background: #ffffff;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  display: flex;
  flex-direction: column;
}

.pillar-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
  border-color: var(--accent-gold);
}

.pillar-card-img-wrap {
  position: relative;
  height: 120px;
}

.pillar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.pillar-num-badge {
  position: absolute;
  top: 8px;
  right: 8px;
  background: var(--primary-dark);
  color: var(--accent-gold);
  font-weight: 800;
  font-size: 0.8rem;
  padding: 2px 8px;
  border-radius: 3px;
  border: 1px solid var(--accent-gold);
}

.pillar-card-content {
  padding: 12px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.pillar-title-kh {
  color: var(--primary-blue);
  font-size: 0.95rem;
  font-weight: 700;
}

.pillar-title-en {
  color: var(--text-muted);
  font-size: 0.78rem;
  margin-bottom: 6px;
}

.pillar-desc {
  font-size: 0.78rem;
  color: #475569;
  line-height: 1.4;
  margin-bottom: 8px;
  flex: 1;
}

.pillar-feature-bullets {
  list-style: none;
  margin-bottom: 10px;
}

.pillar-feature-bullets li {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.72rem;
  color: #334155;
  margin-bottom: 3px;
}

.pillar-feature-bullets svg {
  color: #16a34a;
  flex-shrink: 0;
}

.pillar-card-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background: #f1f5f9;
  color: var(--primary-blue);
  font-size: 0.78rem;
  font-weight: 600;
  padding: 6px;
  border-radius: 3px;
  transition: background-color 0.2s ease;
}

.pillar-card-btn:hover {
  background: var(--primary-blue);
  color: #fff;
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
  padding: 12px;
  border: 1px solid #e2e8f0;
  border-radius: var(--radius-sm);
  background: #f8fafc;
  transition: all 0.2s ease;
}

.revenue-card:hover {
  background: #fff;
  border-color: var(--accent-gold);
  box-shadow: var(--shadow-sm);
}

.rev-icon-wrap {
  width: 36px;
  height: 36px;
  background: var(--primary-blue);
  color: var(--accent-gold);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.rev-info h4 {
  font-size: 0.88rem;
  color: var(--primary-blue);
  margin-bottom: 4px;
}

.rev-info p {
  font-size: 0.78rem;
  color: #475569;
  line-height: 1.4;
  margin-bottom: 6px;
}

.rev-action-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--accent-red);
  font-size: 0.78rem;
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
  border: 1px solid #e2e8f0;
  border-radius: var(--radius-sm);
  overflow: hidden;
  background: #fff;
}

.pkg-thumb {
  height: 100px;
  width: 100%;
  object-fit: cover;
}

.pkg-content {
  padding: 10px;
}

.pkg-price {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--accent-red);
  display: block;
}

.pkg-content h4 {
  font-size: 0.85rem;
  color: var(--primary-blue);
  margin: 3px 0 4px;
}

.pkg-content p {
  font-size: 0.74rem;
  color: #64748b;
  margin-bottom: 8px;
  line-height: 1.3;
}

.pkg-btn {
  width: 100%;
  background: var(--primary-blue);
  color: #fff;
  font-size: 0.76rem;
  font-weight: 600;
  padding: 6px;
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
  height: 120px;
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
  padding: 8px 10px;
}

.fac-preview-overlay h5 {
  font-size: 0.82rem;
  color: var(--text-gold);
}

.fac-preview-overlay p {
  font-size: 0.7rem;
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
  font-size: 0.82rem;
  font-weight: 600;
  padding: 8px 18px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--accent-gold);
}

.btn-view-all-fac:hover {
  background: var(--accent-gold);
  color: var(--primary-dark);
}

/* Merchandise Showcase */
.merch-showcase-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.merch-card {
  border: 1px solid #e2e8f0;
  border-radius: var(--radius-sm);
  overflow: hidden;
  background: #fff;
  display: flex;
  flex-direction: column;
}

.merch-img {
  height: 100px;
  width: 100%;
  object-fit: cover;
}

.merch-info {
  padding: 8px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.merch-cat {
  font-size: 0.65rem;
  color: var(--text-muted);
  text-transform: uppercase;
}

.merch-info h5 {
  font-size: 0.76rem;
  color: var(--primary-blue);
  margin: 2px 0 4px;
  line-height: 1.2;
  flex: 1;
}

.merch-price {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--accent-red);
  margin-bottom: 6px;
}

.merch-order-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  background: #f1f5f9;
  color: var(--primary-blue);
  font-size: 0.72rem;
  font-weight: 600;
  padding: 4px;
  border-radius: 3px;
  transition: all 0.2s ease;
}

.merch-order-btn:hover {
  background: var(--accent-gold);
  color: var(--primary-dark);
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

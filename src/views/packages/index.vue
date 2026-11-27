<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <div class="content-box">
        <div class="breadcrumb-trail">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span>/</span>
          <span class="active-crumb">G. {{ t.packages.title }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">{{ t.packages.title }}</h1>
          <p class="section-sub-title">{{ t.packages.subtitle }}</p>
        </div>
      </div>

      <!-- Quick Sub-navigation Cards -->
      <div class="content-box">
        <div class="sub-nav-grid">
          <router-link to="/packages/micro-wedding" class="sub-nav-card">
            <HeartHandshake size="20" class="card-ico" />
            <div class="card-info">
              <strong>1. Micro Wedding</strong>
              <small>{{ lang === 'km' ? 'អាពាហ៍ពិពាហ៍ខ្នាតតូច' : 'Intimate Celebrations' }}</small>
            </div>
          </router-link>
          <router-link to="/packages/transforming-life" class="sub-nav-card">
            <Sparkles size="20" class="card-ico" />
            <div class="card-info">
              <strong>2. Transforming Life</strong>
              <small>{{ lang === 'km' ? 'ការផ្លាស់ប្តូរជីវិត' : 'Mindset & Personal Growth' }}</small>
            </div>
          </router-link>
          <router-link to="/packages/parenting" class="sub-nav-card">
            <Users size="20" class="card-ico" />
            <div class="card-info">
              <strong>3. Parenting</strong>
              <small>{{ lang === 'km' ? 'ភាពជាឪពុកម្តាយ' : 'Parenting Masterclasses' }}</small>
            </div>
          </router-link>
        </div>
      </div>

      <!-- Packages Cards Grid -->
      <div class="packages-grid-container">
        <div v-for="pkg in t.packages.list" :key="pkg.id" class="content-box package-card-layout">
          <div class="pkg-image-wrapper">
            <img :src="pkg.image" :alt="pkg.name" class="pkg-img" />
            <div class="pkg-badge">{{ pkg.number }}</div>
          </div>
          <div class="pkg-body">
            <div class="pkg-header-row">
              <div>
                <h3 class="pkg-title">{{ pkg.name }}</h3>
                <span class="pkg-price">{{ pkg.price }}</span>
              </div>
              <router-link :to="getPackageRoute(pkg.id)" class="pkg-detail-link">
                {{ lang === 'km' ? 'មើលទំព័រ' : 'View Page' }} &rarr;
              </router-link>
            </div>
            <p class="pkg-desc">{{ pkg.desc }}</p>

            <div class="pkg-features">
              <h4>{{ lang === 'km' ? 'អត្ថប្រយោជន៍រួមបញ្ចូល៖' : 'Package Inclusions:' }}</h4>
              <ul class="features-checklist">
                <li v-for="(feat, fIdx) in pkg.features" :key="fIdx">
                  <Check size="16" class="check-icon" />
                  <span>{{ feat }}</span>
                </li>
              </ul>
            </div>

            <div class="pkg-action-row">
              <button @click="openInquiryModal({ title: pkg.name + ' (' + pkg.price + ')', type: 'package' })" class="btn-enroll">
                <Send size="15" />
                <span>{{ lang === 'km' ? 'ចុះឈ្មោះកញ្ចប់នេះ' : 'Enroll in Package' }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { HeartHandshake, Sparkles, Users, Check, Send } from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const getPackageRoute = (id) => {
  if (id === 'a-phear-pi-phea' || id === 'a-phear-pi-phea-kou-pren-pret') return '/packages/a-phear-pi-phea-kou-pren-pret';
  if (id === 'macro-wedding') return '/packages/macro-wedding';
  if (id === 'micro-wedding') return '/packages/micro-wedding';
  if (id === 'large-wedding') return '/packages/large-wedding';
  if (id === 'transforming-life' || id === 'transforming-lives') return '/packages/transforming-lives';
  if (id === 'liberation-package' || id === 'romdoh-khluon') return '/packages/liberation-package';
  if (id === 'mean-sambok-tae-rongiea') return '/packages/mean-sambok-tae-rongiea';
  if (id === 'parenting') return '/packages/parenting';
  return '/packages';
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
  padding: 12px 14px;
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
  font-size: 0.85rem;
  color: var(--primary-blue);
  display: block;
}
.sub-nav-card .card-info small {
  font-size: 0.72rem;
  color: var(--text-muted);
}
.packages-grid-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.package-card-layout {
  display: flex;
  gap: 24px;
  border-left: none;
}
.pkg-image-wrapper {
  width: 240px;
  flex-shrink: 0;
  position: relative;
  border-radius: var(--radius-sm);
  overflow: hidden;
  height: 200px;
}
.pkg-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.pkg-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: var(--primary-blue);
  color: #fff;
  font-weight: 800;
  font-size: 0.85rem;
  padding: 4px 8px;
  border-radius: 4px;
  border: none;
}
.pkg-body {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.pkg-header-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
}
.pkg-title {
  font-size: 1.15rem;
  color: var(--primary-blue);
  margin: 0 0 4px;
}
.pkg-price {
  font-size: 1rem;
  font-weight: 800;
  color: var(--accent-red);
}
.pkg-detail-link {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--accent-gold);
  text-decoration: none;
  padding: 4px 10px;
  border: none;
  border-radius: var(--radius-sm);
}
.pkg-detail-link:hover {
  background: var(--accent-gold);
  color: #fff;
}
.pkg-desc {
  font-size: 0.88rem;
  line-height: 1.6;
  color: var(--text-secondary);
  margin-bottom: 12px;
}
.pkg-features h4 {
  font-size: 0.85rem;
  color: var(--primary-blue);
  margin-bottom: 6px;
}
.features-checklist {
  list-style: none;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 6px;
  margin-bottom: 16px;
}
.features-checklist li {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.82rem;
  color: var(--text-secondary);
}
.check-icon {
  color: var(--accent-gold);
  flex-shrink: 0;
}
.pkg-action-row {
  margin-top: auto;
  display: flex;
  justify-content: flex-end;
}
.btn-enroll {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 18px;
  background: var(--primary-blue);
  color: #fff;
  border: none;
  border-radius: var(--radius-sm);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
}
.btn-enroll:hover {
  background: var(--accent-red);
}

@media (max-width: 900px) {
  .sub-nav-grid {
    grid-template-columns: 1fr;
  }
  .package-card-layout {
    flex-direction: column;
  }
  .pkg-image-wrapper {
    width: 100%;
    height: 180px;
  }
  .features-checklist {
    grid-template-columns: 1fr;
  }
}
</style>

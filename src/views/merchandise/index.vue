<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <div class="content-box">
        <div class="breadcrumb-trail">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span>/</span>
          <span class="active-crumb">D. {{ t.merchandise.title }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">{{ t.merchandise.title }}</h1>
          <p class="section-sub-title">{{ t.merchandise.subtitle }}</p>
        </div>
      </div>

      <!-- Merchandise Catalog Grid -->
      <div class="content-box">
        <div class="merch-store-grid">
          <div v-for="item in t.merchandise.items" :key="item.id" class="merch-item-card">
            <div class="merch-img-box">
              <img :src="item.image" :alt="item.name" class="merch-full-img" />
              <span class="merch-tag-cat">{{ item.category }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Shipping and Inquiry Notice Box -->
      <div class="content-box store-policy-box">
        <Truck size="24" class="policy-icon" />
        <div class="policy-info">
          <h5>{{ lang === 'km' ? 'សេវាដឹកជញ្ជូន និងការទទួលទំនិញ' : 'Delivery & Pickup Information' }}</h5>
          <p>
            {{ lang === 'km'
              ? 'HDC ផ្តល់សេវាដឹកជញ្ជូនរហ័សទូទាំង ២៥ រាជធានី-ខេត្ត ឬអាចមកទទួលផ្ទាល់នៅទីស្នាក់ការកោះស្លាកែត និងផ្ទះល្វែងច័ន្ទ។'
              : 'Express delivery nationwide across Cambodia, or pick up directly at HDC Koh Slaket & Chann Flats campuses.'
            }}
          </p>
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
import { ShoppingBag, Truck } from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();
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
.merch-store-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}
.merch-item-card {
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: var(--radius-sm);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05);
  transition: all var(--transition-fast);
}
.merch-item-card:hover {
  border-color: var(--accent-gold);
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}
.merch-img-box {
  position: relative;
  aspect-ratio: 1 / 1;
  width: 100%;
  overflow: hidden;
  background: #f8fafc;
}
.merch-full-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}
.merch-item-card:hover .merch-full-img {
  transform: scale(1.03);
}
.merch-tag-cat {
  position: absolute;
  top: 10px;
  left: 10px;
  background: var(--primary-blue);
  color: #fff;
  font-size: 0.72rem;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 4px;
}

.store-policy-box {
  display: flex;
  align-items: center;
  gap: 16px;
  background: #f8fafc;
}
.policy-icon {
  color: var(--accent-gold);
  flex-shrink: 0;
}
.policy-info h5 {
  font-size: 0.92rem;
  color: var(--primary-blue);
  margin-bottom: 4px;
}
.policy-info p {
  font-size: 0.82rem;
  color: var(--text-secondary);
  margin: 0;
}

@media (max-width: 640px) {
  .merch-store-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}
</style>

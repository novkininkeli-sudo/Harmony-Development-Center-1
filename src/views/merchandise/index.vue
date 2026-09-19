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
            <div class="merch-card-body">
              <div class="merch-pricing-row">
                <span class="merch-price-text">{{ item.price }}</span>
                <span class="merch-stock-badge">{{ lang === 'km' ? 'មានក្នុងស្តុក' : 'In Stock' }}</span>
              </div>
              <h4>{{ item.name }}</h4>
              <p>{{ item.desc }}</p>

              <button @click="openInquiryModal({ title: item.name + ' (' + item.price + ')', type: 'merchandise' })" class="btn-order-full">
                <ShoppingBag size="16" />
                <span>{{ lang === 'km' ? 'កុម្ម៉ង់ទិញឥឡូវនេះ' : 'Order This Item' }}</span>
              </button>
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
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}
.merch-item-card {
  background: #ffffff;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all var(--transition-fast);
}
.merch-item-card:hover {
  border-color: var(--accent-gold);
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
}
.merch-img-box {
  position: relative;
  height: 180px;
  overflow: hidden;
  background: #f1f5f9;
}
.merch-full-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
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
.merch-card-body {
  padding: 16px;
  display: flex;
  flex-direction: column;
  flex: 1;
}
.merch-pricing-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
.merch-price-text {
  font-size: 1.1rem;
  font-weight: 800;
  color: var(--accent-red);
}
.merch-stock-badge {
  font-size: 0.72rem;
  background: #dcfce7;
  color: #16a34a;
  padding: 2px 6px;
  border-radius: 4px;
  font-weight: 600;
}
.merch-card-body h4 {
  font-size: 0.95rem;
  color: var(--primary-blue);
  margin-bottom: 6px;
}
.merch-card-body p {
  font-size: 0.82rem;
  color: var(--text-secondary);
  line-height: 1.5;
  margin-bottom: 16px;
  flex: 1;
}
.btn-order-full {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 9px;
  background: var(--primary-blue);
  color: #fff;
  border: none;
  border-radius: var(--radius-sm);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
}
.btn-order-full:hover {
  background: var(--accent-gold);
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

@media (max-width: 900px) {
  .merch-store-grid {
    grid-template-columns: 1fr;
  }
}
</style>

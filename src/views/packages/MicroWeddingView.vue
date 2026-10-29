<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box package-main-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/packages">{{ t.packages.title }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">1. {{ lang === 'km' ? 'មង្គលការខ្នាតតូចបំផុត (Micro Wedding)' : 'Micro Wedding' }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="package-header-section">
          <div class="header-badge">
            <HeartHandshake size="14" />
            <span>{{ lang === 'km' ? 'កញ្ចប់អាពាហ៍ពិពាហ៍ និងការរៀបចំជីវិតគូ' : 'MARRIAGE ADVENTURE & WEDDING' }}</span>
          </div>
          <h1 class="package-title">
            {{ lang === 'km' ? 'មង្គលការខ្នាតតូចបំផុត (Micro Wedding)' : 'Micro Wedding' }}
          </h1>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Main Content -->
        <section class="package-content-section">
          <p class="package-desc-text">
            {{ lang === 'km' 
              ? 'មង្គលការខ្នាតតូចបំផុត (Micro Wedding): ពិធីមង្គលការដែលមានទំហំតូចខ្លាំង ជាទូទៅមានភ្ញៀវចូលរួមប្រហែលពី ១០ ទៅ ៥០ នាក់ ដោយអាស្រ័យលើចំណង់ចំណូលចិត្ត និងការសម្រេចចិត្តរបស់គូស្វាមីភរិយា។' 
              : 'Micro Wedding: A very small wedding, often with around 10–50 guests, depending on the couple’s preferences.' 
            }}
          </p>
        </section>
      </article>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { HeartHandshake } from 'lucide-vue-next';

const { t, lang } = useLanguage();
</script>

<style scoped>
.package-main-card {
  padding: 30px 34px 38px;
  background: #ffffff;
  border-radius: var(--radius-md);
  border: none;
  box-shadow: 0 2px 12px rgba(0, 45, 92, 0.06);
}

.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: #64748b;
  margin-bottom: 18px;
}

.breadcrumb-trail a {
  color: var(--primary-blue);
  font-weight: 600;
  text-decoration: none;
}

.crumb-sep {
  color: #cbd5e1;
}

.active-crumb {
  color: var(--accent-red);
  font-weight: 600;
}

.package-header-section {
  margin-bottom: 20px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f0f7ff;
  color: var(--primary-blue);
  border: none;
  padding: 3px 10px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 10px;
}

.package-title {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 14px 0;
  line-height: 1.4;
}

.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}

.package-content-section {
  margin-top: 22px;
}

.package-desc-text {
  font-size: 1.05rem;
  line-height: 1.9;
  color: #334155;
  margin: 0;
  background: #f8fafc;
  padding: 22px 26px;
  border-left: 4px solid #d4af37;
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  box-shadow: 0 1px 4px rgba(0, 45, 92, 0.03);
}

@media (max-width: 768px) {
  .package-main-card {
    padding: 20px 18px 26px;
  }

  .package-title {
    font-size: 1.25rem;
  }

  .package-desc-text {
    font-size: 0.95rem;
    padding: 16px 18px;
  }
}
</style>

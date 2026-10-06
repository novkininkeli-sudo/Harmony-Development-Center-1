<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box services-main-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ t.revenue.title }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="services-header-section">
          <div class="header-badge">
            <Sparkles size="14" />
            <span>{{ lang === 'km' ? 'សសរស្តម្ភសេវាកម្មសំខាន់ៗទាំង ៥' : 'FIVE CORE SERVICE AREAS' }}</span>
          </div>
          <h1 class="services-title">{{ t.revenue.title }}</h1>
          <p class="services-subtitle">{{ t.revenue.subtitle }}</p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. The 5 Core Service Cards -->
        <div class="services-cards-list">
          <div 
            v-for="(item, index) in enrichedServicesList" 
            :key="item.id" 
            :id="item.id"
            class="service-detail-card"
          >
            <!-- Top Row: Gold Index & Squircle Icon -->
            <div class="service-card-top">
              <div class="index-and-badge">
                <span class="service-index">{{ item.number }}</span>
                <span class="service-tag-badge">{{ item.tag }}</span>
              </div>
              <div class="service-icon-wrap">
                <component :is="item.iconComponent" size="20" class="service-icon" />
              </div>
            </div>

            <!-- Title -->
            <div class="service-heading-wrap">
              <h2 class="service-card-title">{{ item.title }}</h2>
            </div>

            <!-- Description -->
            <p class="service-statement-text">{{ item.desc }}</p>

            <!-- Key Offerings / Bullet Points Grid -->
            <div class="service-items-grid">
              <div v-for="(point, pIdx) in item.items" :key="pIdx" class="service-item-pill">
                <CheckCircle2 size="15" class="item-check-icon" />
                <span>{{ point }}</span>
              </div>
            </div>

            <!-- Card Bottom Action Row -->
            <div class="card-action-row">
              <button @click="openInquiryModal({ title: item.title, type: item.id })" class="service-inquire-btn">
                <Send size="14" />
                <span>{{ item.action }}</span>
              </button>
              <router-link :to="item.link" class="service-detail-link">
                <span>{{ lang === 'km' ? 'ស្វែងយល់លម្អិត' : 'Full Details' }}</span>
                <ArrowRight size="14" />
              </router-link>
            </div>
          </div>
        </div>

        <!-- 4. Strategic Commitment Banner -->
        <div class="services-cta-banner">
          <div class="cta-text">
            <h3>{{ lang === 'km' ? 'ត្រៀមខ្លួនដើម្បីលើកកម្ពស់គុណភាពជីវិត និងអាជីពរបស់អ្នក?' : 'Ready to Elevate Your Life, Relationships & Career?' }}</h3>
            <p>{{ lang === 'km' ? 'ទាក់ទងមកកាន់ HDC ថ្ងៃនេះ ដើម្បីទទួលបានការប្រឹក្សា និងព័ត៌មានលម្អិតអំពីសេវាកម្មទាំងអស់' : 'Contact HDC today for confidential advisory and comprehensive program enrollment' }}</p>
          </div>
          <button @click="openInquiryModal({ title: 'HDC 5 Core Services', type: 'services' })" class="services-cta-button">
            {{ lang === 'km' ? 'ទាក់ទងមកយើងខ្ញុំ' : 'Contact Us' }}
          </button>
        </div>

      </article>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { 
  MessageSquareHeart, 
  GraduationCap, 
  Sparkles, 
  UserCheck, 
  Share2, 
  CheckCircle2, 
  Send, 
  ArrowRight 
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const iconMap = {
  'counselling': MessageSquareHeart,
  'capacity-building': GraduationCap,
  'matchmaking': Sparkles,
  'recruitment': UserCheck,
  'networking': Share2
};

const linkMap = {
  'counselling': '/services/coaching-counselling',
  'capacity-building': '/services/capacity-building',
  'matchmaking': '/services/matchmaking',
  'recruitment': '/services/recruitment',
  'networking': '/services/networking-events'
};

const enrichedServicesList = computed(() => {
  const rawList = t.value?.revenue?.list || [];
  return rawList.map((item, index) => {
    return {
      ...item,
      number: `0${index + 1}`,
      iconComponent: iconMap[item.id] || Sparkles,
      link: linkMap[item.id] || '/services'
    };
  });
});
</script>

<style scoped>
.services-main-card {
  padding: 30px 34px 40px;
  background: #ffffff;
  border-radius: var(--radius-md);
  border: none;
  box-shadow: 0 4px 20px rgba(0, 45, 92, 0.04);
}

.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.82rem;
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

/* Header Section */
.services-header-section {
  margin-bottom: 24px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f0f7ff;
  color: var(--primary-blue);
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 10px;
  border: none;
}

.services-title {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
  line-height: 1.35;
}

.services-subtitle {
  font-size: 0.95rem;
  color: #64748b;
  margin: 0 0 16px 0;
  line-height: 1.6;
}

.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}

/* Services Cards List */
.services-cards-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-top: 24px;
  margin-bottom: 32px;
}

.service-detail-card {
  padding: 26px 28px;
  background: #f8fafc;
  border-radius: 14px;
  border: none;
  transition: all var(--transition-fast);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
  display: flex;
  flex-direction: column;
}

.service-detail-card:hover {
  background: #f1f6fc;
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(8, 59, 102, 0.08);
}

.service-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}

.index-and-badge {
  display: flex;
  align-items: center;
  gap: 12px;
}

.service-index {
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--accent-gold);
  line-height: 1;
}

.service-tag-badge {
  display: inline-block;
  background: #e2e8f0;
  color: #334155;
  padding: 3px 10px;
  border-radius: 6px;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.3px;
  border: none;
}

.service-icon-wrap {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: #e0edfa;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary-blue);
  transition: all var(--transition-fast);
  border: none;
}

.service-detail-card:hover .service-icon-wrap {
  background: var(--primary-blue);
  color: #ffffff;
}

.service-heading-wrap {
  margin-bottom: 10px;
}

.service-card-title {
  font-family: var(--font-khmer-title);
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
  line-height: 1.4;
}

.service-statement-text {
  font-size: 0.95rem;
  color: #334155;
  line-height: 1.75;
  margin: 0 0 18px 0;
  font-weight: 500;
}

/* Offerings & Bullet Items Grid */
.service-items-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 10px;
  margin-bottom: 20px;
}

.service-item-pill {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #ffffff;
  padding: 8px 14px;
  border-radius: 8px;
  font-size: 0.86rem;
  color: #334155;
  font-weight: 600;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.03);
  transition: all var(--transition-fast);
  border: none;
}

.item-check-icon {
  color: #0284c7;
  flex-shrink: 0;
}

.service-detail-card:hover .service-item-pill {
  background: #ffffff;
  color: var(--primary-blue);
  box-shadow: 0 2px 6px rgba(8, 59, 102, 0.06);
}

/* Card Bottom Action Row */
.card-action-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-top: auto;
  padding-top: 14px;
}

.service-inquire-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 18px;
  background: var(--accent-red);
  color: #ffffff;
  border-radius: var(--radius-sm);
  font-weight: 700;
  font-size: 0.86rem;
  border: none;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.service-inquire-btn:hover {
  background: #801616;
  transform: translateY(-1px);
}

.service-detail-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--primary-blue);
  font-weight: 600;
  font-size: 0.86rem;
  text-decoration: none;
  transition: all var(--transition-fast);
}

.service-detail-link:hover {
  color: var(--accent-red);
  gap: 9px;
}

/* Strategic CTA Banner */
.services-cta-banner {
  padding: 24px 28px;
  background: linear-gradient(135deg, var(--primary-blue), #062645);
  border-radius: 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #fff;
  flex-wrap: wrap;
  gap: 16px;
  box-shadow: 0 4px 16px rgba(8, 59, 102, 0.12);
  border: none;
}

.cta-text h3 {
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  margin-bottom: 4px;
  color: var(--accent-gold);
}

.cta-text p {
  color: #e2e8f0 !important;
  font-size: 0.95rem;
  opacity: 1;
  margin: 0;
  line-height: 1.5;
}

.services-cta-button {
  padding: 10px 24px;
  background: var(--accent-gold);
  color: var(--primary-dark);
  border-radius: var(--radius-sm);
  font-weight: 700;
  font-size: 0.9rem;
  border: none;
  cursor: pointer;
  transition: all var(--transition-fast);
  white-space: nowrap;
}

.services-cta-button:hover {
  background: #ffffff;
  transform: translateY(-1px);
}

@media (max-width: 768px) {
  .services-main-card {
    padding: 20px 16px 30px;
  }

  .service-detail-card {
    padding: 18px 16px;
  }

  .service-items-grid {
    grid-template-columns: 1fr;
  }

  .services-cta-banner {
    flex-direction: column;
    align-items: flex-start;
  }

  .services-cta-button {
    width: 100%;
    text-align: center;
  }
}
</style>

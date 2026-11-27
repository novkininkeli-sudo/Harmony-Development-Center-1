<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box service-main-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/services">{{ t.revenue.title }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ currentStream.title }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="service-header-section">
          <div class="header-badge">
            <Share2 size="14" />
            <span>{{ lang === 'km' ? 'សេវាកម្មស្នូលទី ០៥' : 'CORE SERVICE 05' }}</span>
          </div>
          <h1 class="service-title">{{ currentStream.title }}</h1>
         
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Scope Card -->
        <div class="service-hero-scope">
          <div class="scope-icon-wrap">
            <Share2 size="26" />
          </div>
          <div class="scope-content">
            <p class="scope-desc">{{ currentStream.desc }}</p>
          </div>
        </div>

        <!-- 4. Focus Items Grid (Only official items, no unlisted text) -->
        <div class="service-cards-grid">
          <div v-for="(item, idx) in currentStream.items" :key="idx" class="service-focus-card">
            <div class="card-head">
              <span class="card-num">0{{ idx + 1 }}</span>
              <div class="card-icon-wrap">
                <component :is="itemIcons[idx] || Sparkles" size="18" />
              </div>
            </div>
            <h3 class="card-title">{{ item }}</h3>
          </div>
        </div>

        
      </article>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { 
  Share2, 
  Send, 
  HeartHandshake, 
  Users, 
  Heart, 
  GraduationCap, 
  Compass, 
  Briefcase, 
  Calendar, 
  Award,
  Sparkles
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const currentStream = computed(() => {
  return t.value.revenue?.list?.find(s => s.id === 'networking') || {
    title: lang.value === 'km' ? '៥. បណ្តាញទំនាក់ទំនង និងការរៀបចំព្រឹត្តិការណ៍' : '5. Networking & Events',
    desc: lang.value === 'km' 
      ? 'បង្កើតឱកាសសម្រាប់ការជួបជុំ ការផ្លាស់ប្តូរចំណេះដឹង ការកសាងបណ្តាញ និងការលើកកម្ពស់ទំនាក់ទំនងក្នុងគ្រួសារ សង្គម និងវិជ្ជាជីវៈ រួមមាន៖'
      : 'Creating opportunities for gatherings, knowledge exchange, networking, and enhancing relationships across family, social, and professional spheres, including:',
    items: lang.value === 'km' ? [
      'ការរៀបចំពិធីមង្គលការ និងព្រឹត្តិការណ៍ពាក់ព័ន្ធនឹងអាពាហ៍ពិពាហ៍',
      'ការជួបជុំ និងសកម្មភាពសហគមន៍',
      'សកម្មភាពសម្រាប់គូស្វាមីភរិយា និងគ្រួសារ',
      'សិក្ខាសាលា និងវគ្គបណ្តុះបណ្តាល',
      'សន្និសីទ និងវេទិកាចែករំលែកចំណេះដឹង',
      'ការកសាងបណ្តាញអាជីវកម្ម និងវិជ្ជាជីវៈ',
      'ព្រឹត្តិការណ៍គ្រួសារ និងសហគមន៍',
      'កម្មវិធីទទួលស្គាល់ និងលើកទឹកចិត្តស្នាដៃ'
    ] : [
      'Weddings & Marriage-related Events',
      'Community Gatherings & Social Activities',
      'Activities for Couples & Families',
      'Workshops & Training Seminars',
      'Conferences & Knowledge-sharing Forums',
      'Business & Professional Networking',
      'Family & Community Events',
      'Recognition & Appreciation Programs'
    ],
    action: lang.value === 'km' ? 'ចូលរួមបណ្តាញ' : 'Join Network'
  };
});

const itemIcons = [HeartHandshake, Users, Heart, GraduationCap, Compass, Briefcase, Calendar, Award];
</script>

<style scoped>
.service-main-card {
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
.service-header-section {
  margin-bottom: 22px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f0f7ff;
  color: var(--primary-blue);
  padding: 3px 10px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}

.service-title {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
  line-height: 1.35;
}



.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}

/* Hero Scope Banner */
.service-hero-scope {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 18px 22px;
  background: #f8fafc;
  border-radius: 12px;
  margin-bottom: 26px;
  border-left: 4px solid var(--primary-blue);
}

.scope-icon-wrap {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  background: #e0edfa;
  color: var(--primary-blue);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.scope-content {
  flex: 1;
}

.scope-desc {
  font-size: 0.98rem;
  color: #1e293b;
  line-height: 1.75;
  margin: 0;
  font-weight: 500;
}

/* Focus Cards Grid */
.service-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 30px;
}

.service-focus-card {
  padding: 20px 22px;
  background: #f8fafc;
  border-radius: 12px;
  border: 1px solid #eef2f6;
  transition: all var(--transition-fast);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.02);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.service-focus-card:hover {
  background: #f0f6ff;
  border-color: #d0e1fd;
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(8, 59, 102, 0.07);
}

.card-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.card-num {
  font-size: 1.2rem;
  font-weight: 800;
  color: var(--accent-gold);
  line-height: 1;
}

.card-icon-wrap {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: #e0edfa;
  color: var(--primary-blue);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-fast);
}

.service-focus-card:hover .card-icon-wrap {
  background: var(--primary-blue);
  color: #ffffff;
}

.card-title {
  font-family: var(--font-khmer-title);
  font-size: 1.02rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
  line-height: 1.5;
}

/* Action CTA Row */
.service-cta-row {
  display: flex;
  justify-content: flex-start;
  padding-top: 10px;
}

.service-cta-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 26px;
  background: var(--primary-blue);
  color: #ffffff;
  border-radius: var(--radius-sm);
  font-weight: 700;
  font-size: 0.92rem;
  border: none;
  cursor: pointer;
  transition: all var(--transition-fast);
  box-shadow: 0 4px 14px rgba(0, 45, 92, 0.15);
}

.service-cta-button:hover {
  background: var(--accent-red);
  transform: translateY(-1px);
  box-shadow: 0 6px 18px rgba(186, 28, 28, 0.25);
}

@media (max-width: 900px) {
  .service-cards-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .service-main-card {
    padding: 20px 16px 30px;
  }

  .service-hero-scope {
    flex-direction: column;
    align-items: flex-start;
    padding: 16px;
  }

  .service-cta-button {
    width: 100%;
    justify-content: center;
  }
}
</style>

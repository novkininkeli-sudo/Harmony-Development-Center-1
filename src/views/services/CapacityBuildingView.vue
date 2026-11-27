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
            <GraduationCap size="14" />
            <span>{{ lang === 'km' ? 'សេវាកម្មស្នូលទី ០២' : 'CORE SERVICE 02' }}</span>
          </div>
          <h1 class="service-title">{{ currentStream.title }}</h1>
         
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Scope Card -->
        <div class="service-hero-scope">
          <div class="scope-icon-wrap">
            <GraduationCap size="26" />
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
  GraduationCap, 
  Send, 
  Lightbulb, 
  Sparkles, 
  HeartHandshake, 
  Users, 
  Smile, 
  Briefcase, 
  Award 
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const currentStream = computed(() => {
  return t.value.revenue?.list?.find(s => s.id === 'capacity-building') || {
    title: lang.value === 'km' ? '២. ការកសាងសមត្ថភាព និងការអប់រំ' : '2. Capacity Building & Education',
    tag: 'Capacity Building & Education',
    desc: lang.value === 'km' 
      ? 'អភិវឌ្ឍចំណេះដឹង ជំនាញ ផ្នត់គំនិត និងសមត្ថភាពចាំបាច់សម្រាប់ជីវិត គ្រួសារ និងអាជីព តាមរយៈ៖'
      : 'Developing knowledge, skills, mindsets, and competencies essential for life, family, and career, through:',
    items: lang.value === 'km' ? [
      'ការបណ្តុះបណ្តាលជំនាញជីវិត',
      'ការអភិវឌ្ឍផ្នត់គំនិត និងសក្តានុពលខ្លួន',
      'ការអប់រំអំពីទំនាក់ទំនង និងជីវិតគូ',
      'ការត្រៀមខ្លួនសម្រាប់អាពាហ៍ពិពាហ៍ប្រកបដោយការទទួលខុសត្រូវ',
      'ការអប់រំ និងការអភិវឌ្ឍជំនាញមាតាបិតា',
      'ការអភិវឌ្ឍអាជីព',
      'ការអភិវឌ្ឍវិជ្ជាជីវៈ និងសមត្ថភាពការងារ'
    ] : [
      'Life-skills Training',
      'Mindset & Potential Development',
      'Relationship & Couple Education',
      'Responsible-marriage Preparation',
      'Parenting Education & Skills',
      'Career Development',
      'Professional Development & Work Competency'
    ],
    action: lang.value === 'km' ? 'មើលវគ្គសិក្សា' : 'View Courses'
  };
});

const itemIcons = [Lightbulb, Sparkles, HeartHandshake, Users, Smile, Briefcase, Award];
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

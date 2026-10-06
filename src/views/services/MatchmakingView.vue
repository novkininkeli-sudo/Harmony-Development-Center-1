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
            <Sparkles size="14" />
            <span>{{ lang === 'km' ? 'សេវាកម្មស្នូលទី ០៣' : 'CORE SERVICE 03' }}</span>
          </div>
          <h1 class="service-title">{{ currentStream.title }}</h1>
          <p class="service-subtitle">
            {{ lang === 'km' 
              ? 'សេវាកម្មផ្គូផ្គងដៃគូជីវិតប្រកបដោយក្រមសីលធម៌ វិទ្យាសាស្ត្រ និងការសម្ងាត់ជូនអតិថិជនកម្រិតខ្ពស់' 
              : 'Ethical Partner Matching, Compatibility Assessment & Relationship Readiness Preparation' 
            }}
          </p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Executive Scope Hero Card -->
        <div class="service-hero-scope">
          <div class="scope-icon-wrap">
            <Sparkles size="28" />
          </div>
          <div class="scope-content">
            <span class="scope-label">{{ lang === 'km' ? 'វិសាលភាពនៃសេវាកម្ម' : 'SERVICE OVERVIEW & SCOPE' }}</span>
            <p class="scope-desc">“{{ currentStream.desc }}”</p>
          </div>
        </div>

        <!-- 4. Specialized Focus Areas Grid -->
        <div class="service-section-heading">
          <h2 class="section-heading-text">
            {{ lang === 'km' ? 'ដំណើរការ និងដំណាក់កាលផ្គូផ្គងប្រកបដោយវិជ្ជាជីវៈ' : 'Matchmaking & Relationship Preparation Dimensions' }}
          </h2>
          <span class="section-sub-text">
            {{ lang === 'km' ? 'ប្រព័ន្ធផ្គូផ្គងបែបវិទ្យាសាស្ត្រ និងក្រមសីលធម៌ខ្ពស់ទាំង ៥ ជំហាន' : '5 rigorous ethical assessment and readiness preparation pillars' }}
          </span>
        </div>

        <div class="service-cards-grid">
          <div v-for="area in matchmakingAreas" :key="area.num" class="service-focus-card">
            <div class="card-head">
              <span class="card-num">{{ area.num }}</span>
              <div class="card-icon-wrap">
                <component :is="area.icon" size="18" />
              </div>
            </div>
            <h3 class="card-title">{{ area.title }}</h3>
            <p class="card-desc">{{ area.desc }}</p>
          </div>
        </div>

        <!-- 5. Trust & Quality Highlights -->
        <div class="service-trust-bar">
          <div class="trust-item">
            <ShieldCheck size="18" class="trust-icon" />
            <span>{{ lang === 'km' ? 'ផ្ទៀងផ្ទាត់ព័ត៌មាន និងអត្តសញ្ញាណ ១០០%' : '100% Verified Profiles' }}</span>
          </div>
          <div class="trust-item">
            <Heart size="18" class="trust-icon" />
            <span>{{ lang === 'km' ? 'ផ្គូផ្គងតាមគុណតម្លៃ និងចក្ខុវិស័យជីវិត' : 'Values & Vision Alignment' }}</span>
          </div>
          <div class="trust-item">
            <CheckCircle2 size="18" class="trust-icon" />
            <span>{{ lang === 'km' ? 'រក្សាការសម្ងាត់ និងសុវត្ថិភាពដាច់ខាត' : 'Strict Privacy & Safeguards' }}</span>
          </div>
        </div>

        <!-- 6. Action CTA Banner -->
        <div class="service-cta-banner">
          <div class="cta-text">
            <h3>{{ lang === 'km' ? 'ចុះឈ្មោះស្វែងរកដៃគូជីវិតដ៏ស័ក្តិសម' : 'Apply for Soulmate Matchmaking' }}</h3>
            <p>{{ lang === 'km' ? 'ចាប់ផ្តើមដំណើរស្វែងរកដៃគូជីវិតដែលមានគុណតម្លៃ និងចក្ខុវិស័យដូចគ្នាជាមួយ HDC' : 'Begin your journey towards a meaningful, lasting life partnership with HDC' }}</p>
          </div>
          <button @click="openInquiryModal({ title: 'Matchmaking & Preparation (ផ្គូផ្គងដៃគូ)', type: 'matchmaking' })" class="service-cta-button">
            <Send size="16" />
            <span>{{ currentStream.action || (lang === 'km' ? 'ចុះឈ្មោះផ្គូផ្គង' : 'Apply for Matchmaking') }}</span>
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
  Sparkles, 
  Send, 
  ShieldCheck, 
  Heart, 
  CheckCircle2, 
  Search, 
  Compass, 
  Users 
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const currentStream = computed(() => {
  return t.value.revenue?.list?.find(s => s.id === 'matchmaking') || {
    title: lang.value === 'km' ? '៣. ការផ្គូផ្គងគូជីវិត និងការត្រៀមខ្លួនសម្រាប់ទំនាក់ទំនង' : '3. Matchmaking & Relationship Preparation',
    desc: lang.value === 'km' 
      ? 'ផ្តល់ការគាំទ្រដល់បុគ្គលដែលមានបំណងស្វែងរកដៃគូជីវិត និងកសាងទំនាក់ទំនងប្រកបដោយភាពសមស្រប និងការទទួលខុសត្រូវ'
      : 'Ethical partner matching, compatibility assessment, relationship-readiness evaluation, values alignment, and guided courtship preparation.',
    action: lang.value === 'km' ? 'ចុះឈ្មោះផ្គូផ្គង' : 'Apply for Matchmaking'
  };
});

const matchmakingAreas = computed(() => {
  if (lang.value === 'km') {
    return [
      {
        num: '01',
        icon: ShieldCheck,
        title: 'ការផ្គូផ្គងដៃគូប្រកបដោយក្រមសីលធម៌',
        desc: 'ប្រកាន់ខ្ជាប់នូវភាពស្មោះត្រង់ ក្រមសីលធម៌ខ្ពស់ និងការផ្ទៀងផ្ទាត់ព័ត៌មានផ្ទាល់ខ្លួនយ៉ាងហ្មត់ចត់ និងច្បាស់លាស់។'
      },
      {
        num: '02',
        icon: Search,
        title: 'ការវាយតម្លៃភាពសមស្រប និងភាពចុះសម្រុងគ្នា',
        desc: 'វិភាគលើចរិតលក្ខណៈ អត្តចរិត របៀបរបបរស់នៅ និងការយល់ឃើញអំពីអនាគតតាមបែបវិទ្យាសាស្ត្រចិត្តវិទ្យា។'
      },
      {
        num: '03',
        icon: CheckCircle2,
        title: 'ការវាយតម្លៃភាពត្រៀមខ្លួនសម្រាប់ទំនាក់ទំនង និងអាពាហ៍ពិពាហ៍',
        desc: 'វាស់វែងកម្រិតនៃភាពចាស់ទុំខាងផ្លូវចិត្ត សុខុមាលភាពអារម្មណ៍ និងការត្រៀមលក្ខណៈបើកចិត្តទទួលយកដៃគូ។'
      },
      {
        num: '04',
        icon: Heart,
        title: 'ការស្វែងរក និងសម្របសម្រួលតម្លៃ គោលការណ៍ និងគោលដៅជីវិត',
        desc: 'ផ្គូផ្គងបុគ្គលដែលមានគុណតម្លៃស្នូល ចក្ខុវិស័យជីវិត វប្បធម៌ និងគោលដៅរួមគ្នា ដើម្បីកសាងគ្រួសាររឹងមាំយូរអង្វែង។'
      },
      {
        num: '05',
        icon: Compass,
        title: 'ការណែនាំ និងគាំទ្រដំណើរការស្គាល់ចិត្ត និងស្វែងយល់គ្នាមុនរៀបការ',
        desc: 'ផ្តល់យោបល់ ភាពជាដៃគូពិភាក្សា និងការរៀបចំកន្លែងជួបគ្នាប្រកបដោយសុវត្ថិភាព ផាសុកភាព និងភាពថ្លៃថ្នូរ។'
      }
    ];
  } else {
    return [
      {
        num: '01',
        icon: ShieldCheck,
        title: 'Ethical Partner Matching',
        desc: 'Operating with strict ethical integrity, verified background authentication, and uncompromising mutual respect.'
      },
      {
        num: '02',
        icon: Search,
        title: 'Compatibility & Harmony Assessment',
        desc: 'Psychological compatibility evaluations assessing behavioral patterns, personality traits, and lifestyle aspirations.'
      },
      {
        num: '03',
        icon: CheckCircle2,
        title: 'Relationship & Marriage Readiness Evaluation',
        desc: 'Comprehensive appraisal of emotional maturity, interpersonal readiness, and commitment preparedness.'
      },
      {
        num: '04',
        icon: Heart,
        title: 'Values, Principles & Life Goals Alignment',
        desc: 'Aligning fundamental human values, spiritual resonance, cultural philosophy, and long-term matrimonial visions.'
      },
      {
        num: '05',
        icon: Compass,
        title: 'Guided Courtship & Mutual Understanding Preparation',
        desc: 'Pre-meeting coaching, facilitated respectful encounters, and dignified safe venues for genuine mutual understanding.'
      }
    ];
  }
});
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
  margin-bottom: 24px;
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

.service-subtitle {
  font-size: 0.92rem;
  color: #64748b;
  margin: 0 0 14px 0;
  line-height: 1.5;
}

.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}

/* Hero Scope Banner */
.service-hero-scope {
  display: flex;
  align-items: flex-start;
  gap: 18px;
  padding: 22px 24px;
  background: #f8fafc;
  border-radius: 12px;
  margin-bottom: 30px;
  border: none;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
}

.scope-icon-wrap {
  width: 52px;
  height: 52px;
  border-radius: 12px;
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

.scope-label {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--accent-gold);
  letter-spacing: 0.5px;
  text-transform: uppercase;
  margin-bottom: 4px;
}

.scope-desc {
  font-size: 0.96rem;
  color: #1e293b;
  line-height: 1.75;
  margin: 0;
  font-weight: 500;
}

/* Section Heading */
.service-section-heading {
  margin-bottom: 18px;
}

.section-heading-text {
  font-family: var(--font-khmer-title);
  font-size: 1.18rem;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
}

.section-sub-text {
  font-size: 0.86rem;
  color: #64748b;
}

/* Focus Cards Grid */
.service-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 26px;
}

.service-focus-card {
  padding: 22px 24px;
  background: #f8fafc;
  border-radius: 12px;
  border: none;
  transition: all var(--transition-fast);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
  display: flex;
  flex-direction: column;
}

.service-focus-card:hover {
  background: #edf5fe;
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(8, 59, 102, 0.07);
}

.card-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.card-num {
  font-size: 1.25rem;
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
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 8px 0;
  line-height: 1.4;
}

.card-desc {
  font-size: 0.88rem;
  color: #475569;
  line-height: 1.65;
  margin: 0;
}

/* Trust Bar */
.service-trust-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
  gap: 14px;
  padding: 14px 18px;
  background: #f1f5f9;
  border-radius: 10px;
  margin-bottom: 26px;
  border: none;
}

.trust-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--primary-blue);
}

.trust-icon {
  color: #0284c7;
  flex-shrink: 0;
}

/* Action CTA Banner */
.service-cta-banner {
  padding: 22px 26px;
  background: linear-gradient(135deg, var(--primary-blue), #062645);
  border-radius: 12px;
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
  font-size: 1.1rem;
  margin-bottom: 4px;
  color: var(--accent-gold);
}

.cta-text p {
  color: #e2e8f0 !important;
  font-size: 0.92rem;
  opacity: 1;
  margin: 0;
  line-height: 1.5;
}

.service-cta-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 24px;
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

.service-cta-button:hover {
  background: #ffffff;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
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
    padding: 18px 16px;
  }

  .service-trust-bar {
    flex-direction: column;
    align-items: flex-start;
  }

  .service-cta-banner {
    flex-direction: column;
    align-items: flex-start;
  }

  .service-cta-button {
    width: 100%;
    justify-content: center;
  }
}
</style>

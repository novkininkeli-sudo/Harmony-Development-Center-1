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
            <UserCheck size="14" />
            <span>{{ lang === 'km' ? 'សេវាកម្មស្នូលទី ០៤' : 'CORE SERVICE 04' }}</span>
          </div>
          <h1 class="service-title">{{ currentStream.title }}</h1>
          <p class="service-subtitle">
            {{ lang === 'km' 
              ? 'សេវាកម្មជ្រើសរើស វាយតម្លៃសមត្ថភាព និងផ្គូផ្គងទេពកោសល្យឆ្នើមជូនស្ថាប័ន និងក្រុមហ៊ុន' 
              : 'Sourcing, Competency Assessment, Job Matching & Strategic Workforce Development' 
            }}
          </p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Executive Scope Hero Card -->
        <div class="service-hero-scope">
          <div class="scope-icon-wrap">
            <UserCheck size="28" />
          </div>
          <div class="scope-content">
            <span class="scope-label">{{ lang === 'km' ? 'វិសាលភាពនៃសេវាកម្ម' : 'SERVICE OVERVIEW & SCOPE' }}</span>
            <p class="scope-desc">“{{ currentStream.desc }}”</p>
          </div>
        </div>

        <!-- 4. Specialized Focus Areas Grid -->
        <div class="service-section-heading">
          <h2 class="section-heading-text">
            {{ lang === 'km' ? 'វិស័យឯកទេសនៃការជ្រើសរើស និងអភិវឌ្ឍទេពកោសល្យ' : 'Recruitment & Talent Development Dimensions' }}
          </h2>
          <span class="section-sub-text">
            {{ lang === 'km' ? 'ដំណោះស្រាយយុទ្ធសាស្ត្រធនធានមនុស្សទាំង ៦ ផ្នែកដើម្បីជោគជ័យស្ថាប័ន' : '6 holistic human capital strategies linking top talents with visionary employers' }}
          </span>
        </div>

        <div class="service-cards-grid">
          <div v-for="area in recruitmentAreas" :key="area.num" class="service-focus-card">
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
            <Search size="18" class="trust-icon" />
            <span>{{ lang === 'km' ? 'កំណត់អត្តសញ្ញាណទេពកោសល្យចំគោលដៅ' : 'Targeted Talent Sourcing' }}</span>
          </div>
          <div class="trust-item">
            <CheckCircle2 size="18" class="trust-icon" />
            <span>{{ lang === 'km' ? 'វាយតម្លៃសមត្ថភាព និងចិត្តវិទ្យាការងារ' : 'Psychometric & Skill Testing' }}</span>
          </div>
          <div class="trust-item">
            <Building2 size="18" class="trust-icon" />
            <span>{{ lang === 'km' ? 'បណ្តាញក្រុមហ៊ុនដៃគូទូទាំងប្រទេស' : 'Nationwide Employer Network' }}</span>
          </div>
        </div>

        <!-- 6. Action CTA Banner -->
        <div class="service-cta-banner">
          <div class="cta-text">
            <h3>{{ lang === 'km' ? 'ស្វែងរកបុគ្គលិកឆ្នើម ឬដាក់ពាក្យបម្រើការងារ' : 'Hire Top Talent or Advance Career' }}</h3>
            <p>{{ lang === 'km' ? 'តភ្ជាប់ស្ថាប័នរបស់អ្នកជាមួយធនធានមនុស្សដែលមានគុណភាពខ្ពស់តាមរយៈ HDC' : 'Partner with HDC to recruit qualified personnel or accelerate your professional growth' }}</p>
          </div>
          <button @click="openInquiryModal({ title: 'Recruitment & Talent (ជ្រើសរើសបុគ្គលិក)', type: 'recruitment' })" class="service-cta-button">
            <Send size="16" />
            <span>{{ currentStream.action || (lang === 'km' ? 'ដាក់ពាក្យ / ជ្រើសរើស' : 'Recruit Talent / Apply') }}</span>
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
  UserCheck, 
  Send, 
  Search, 
  Target, 
  Briefcase, 
  Compass, 
  TrendingUp, 
  Building2, 
  CheckCircle2 
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const currentStream = computed(() => {
  return t.value.revenue?.list?.find(s => s.id === 'recruitment') || {
    title: lang.value === 'km' ? '៤. ការជ្រើសរើសបុគ្គលិក និងការអភិវឌ្ឍទេពកោសល្យ' : '4. Recruitment & Talent Development',
    desc: lang.value === 'km' 
      ? 'ជួយភ្ជាប់មនុស្សដែលមានសមត្ថភាពទៅនឹងឱកាសការងារសមស្រប និងអភិវឌ្ឍសក្តានុពលរបស់បុគ្គលឱ្យកាន់តែមានប្រសិទ្ធភាព'
      : 'Talent identification, career assessment, job matching, professional-readiness preparation, workforce development, and employer–candidate connections.',
    action: lang.value === 'km' ? 'ដាក់ពាក្យ / ជ្រើសរើស' : 'Recruit Talent / Apply'
  };
});

const recruitmentAreas = computed(() => {
  if (lang.value === 'km') {
    return [
      {
        num: '01',
        icon: Search,
        title: 'ការស្វែងរក និងកំណត់អត្តសញ្ញាណទេពកោសល្យ',
        desc: 'ស្រាវជ្រាវ និងទាក់ទាញបេក្ខជនឆ្នើមដែលមានទេពកោសល្យខ្ពស់ស្របតាមតម្រូវការយុទ្ធសាស្ត្ររបស់ស្ថាប័ន។'
      },
      {
        num: '02',
        icon: Target,
        title: 'ការវាយតម្លៃសមត្ថភាព និងទិសដៅអាជីព',
        desc: 'ធ្វើតេស្តជំនាញបច្ចេកទេស វាយតម្លៃសមត្ថភាពភាពជាអ្នកដឹកនាំ និងកំណត់ផែនទីបង្ហាញផ្លូវអាជីពច្បាស់លាស់។'
      },
      {
        num: '03',
        icon: Briefcase,
        title: 'ការផ្គូផ្គងបុគ្គលទៅនឹងការងារសមស្រប',
        desc: 'ផ្គូផ្គងបេក្ខជនឱ្យចំតួនាទី និងវប្បធម៌ស្ថាប័នដើម្បីធានាបាននូវប្រសិទ្ធភាពការងារ និងការប្តេជ្ញាចិត្តយូរអង្វែង។'
      },
      {
        num: '04',
        icon: Compass,
        title: 'ការត្រៀមខ្លួនសម្រាប់ការងារ និងវិជ្ជាជីវៈ',
        desc: 'បង្វឹកជំនាញសម្ភាសន៍ ការសរសេរប្រវត្តិរូបសង្ខេបកម្រិតខ្ពស់ និងការរៀបចំឥរិយាបថវិជ្ជាជីវៈស្តង់ដារ។'
      },
      {
        num: '05',
        icon: TrendingUp,
        title: 'ការអភិវឌ្ឍកម្លាំងពលកម្ម និងសមត្ថភាពការងារ',
        desc: 'លើកកម្ពស់ផលិតភាព និងជំនាញរបស់បុគ្គលិកស្ថាប័នឱ្យឆ្លើយតបនឹងការប្រែប្រួលនៃសេដ្ឋកិច្ចឌីជីថល។'
      },
      {
        num: '06',
        icon: Building2,
        title: 'ការភ្ជាប់និយោជកជាមួយបេក្ខជនដែលមានសក្តានុពល',
        desc: 'កសាងស្ពានតភ្ជាប់ប្រកបដោយទំនុកចិត្តរវាងសហគ្រាសឈានមុខគេ និងធនធានមនុស្សដែលមានគុណភាពខ្ពស់។'
      }
    ];
  } else {
    return [
      {
        num: '01',
        icon: Search,
        title: 'Talent Identification & Sourcing',
        desc: 'Proactive executive search and multi-channel talent acquisition aligned with strategic corporate requirements.'
      },
      {
        num: '02',
        icon: Target,
        title: 'Competency & Career Assessment',
        desc: 'In-depth psychometric, technical and behavioral assessments with tailored individual career mapping.'
      },
      {
        num: '03',
        icon: Briefcase,
        title: 'Job Matching',
        desc: 'Precision placement harmonizing candidate values, competencies, and long-term organizational culture.'
      },
      {
        num: '04',
        icon: Compass,
        title: 'Professional-readiness Preparation',
        desc: 'Executive interview coaching, high-impact resume positioning, and professional workplace etiquette.'
      },
      {
        num: '05',
        icon: TrendingUp,
        title: 'Workforce Development & Skills',
        desc: 'Strategic capacity enhancement boosting organizational workforce agility, leadership, and performance output.'
      },
      {
        num: '06',
        icon: Building2,
        title: 'Employer–Candidate Connections',
        desc: 'Trusted, enduring bridges connecting forward-looking enterprises with premier talent and high-potential candidates.'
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

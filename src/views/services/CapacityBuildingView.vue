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
          <p class="service-subtitle">
            {{ lang === 'km' 
              ? 'កម្មវិធីបណ្តុះបណ្តាលជំនាញជីវិត ផ្នត់គំនិតភាពជាអ្នកដឹកនាំ និងការអភិវឌ្ឍអាជីពប្រកបដោយចីរភាព' 
              : 'Empowering Life Skills, Mindset Transformation, Parenting & Career Acceleration' 
            }}
          </p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Executive Scope Hero Card -->
        <div class="service-hero-scope">
          <div class="scope-icon-wrap">
            <GraduationCap size="28" />
          </div>
          <div class="scope-content">
            <span class="scope-label">{{ lang === 'km' ? 'វិសាលភាពនៃសេវាកម្ម' : 'SERVICE OVERVIEW & SCOPE' }}</span>
            <p class="scope-desc">“{{ currentStream.desc }}”</p>
          </div>
        </div>

        <!-- 4. Specialized Focus Areas Grid -->
        <div class="service-section-heading">
          <h2 class="section-heading-text">
            {{ lang === 'km' ? 'វិស័យឯកទេសនៃការកសាងសមត្ថភាព និងការអប់រំ' : 'Capacity Building & Educational Dimensions' }}
          </h2>
          <span class="section-sub-text">
            {{ lang === 'km' ? 'កម្មវិធីសិក្សា និងបណ្តុះបណ្តាលទាំង ៧ ផ្នែកដែលរៀបចំឡើងតាមស្តង់ដារវិជ្ជាជីវៈ' : '7 core developmental dimensions engineered for life and career excellence' }}
          </span>
        </div>

        <div class="service-cards-grid">
          <div v-for="area in trainingAreas" :key="area.num" class="service-focus-card">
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
            <Award size="18" class="trust-icon" />
            <span>{{ lang === 'km' ? 'វិញ្ញាបនបត្រទទួលស្គាល់ផ្លូវការ' : 'Accredited Certification' }}</span>
          </div>
          <div class="trust-item">
            <BookOpen size="18" class="trust-icon" />
            <span>{{ lang === 'km' ? 'កម្មវិធីសិក្សាអនុវត្តជាក់ស្តែង' : 'Practical & Actionable Curriculum' }}</span>
          </div>
          <div class="trust-item">
            <Sparkles size="18" class="trust-icon" />
            <span>{{ lang === 'km' ? 'គ្រូបណ្តុះបណ្តាលកម្រិតជាន់ខ្ពស់' : 'Senior Executive Master Trainers' }}</span>
          </div>
        </div>

        <!-- 6. Action CTA Banner -->
        <div class="service-cta-banner">
          <div class="cta-text">
            <h3>{{ lang === 'km' ? 'ចុះឈ្មោះវគ្គបណ្តុះបណ្តាលដែលលោកអ្នកចាប់អារម្មណ៍' : 'Enroll in Training Programs' }}</h3>
            <p>{{ lang === 'km' ? 'អភិវឌ្ឍសមត្ថភាពផ្ទាល់ខ្លួន និងក្រុមការងារជាមួយវគ្គសិក្សាគុណភាពខ្ពស់របស់ HDC' : 'Upgrade personal and executive capabilities through HDC signature training masterclasses' }}</p>
          </div>
          <button @click="openInquiryModal({ title: 'Capacity Building & Education (កសាងសមត្ថភាព)', type: 'capacity-building' })" class="service-cta-button">
            <Send size="16" />
            <span>{{ currentStream.action || (lang === 'km' ? 'មើលវគ្គសិក្សា' : 'View Courses') }}</span>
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
  GraduationCap, 
  Send, 
  Lightbulb, 
  HeartHandshake, 
  Users, 
  Briefcase, 
  BookOpen, 
  Award, 
  Sparkles,
  Smile
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const currentStream = computed(() => {
  return t.value.revenue?.list?.find(s => s.id === 'capacity-building') || {
    title: lang.value === 'km' ? '២. ការកសាងសមត្ថភាព និងការអប់រំ' : '2. Capacity Building & Education',
    desc: lang.value === 'km' 
      ? 'អភិវឌ្ឍចំណេះដឹង ជំនាញ ផ្នត់គំនិត និងសមត្ថភាពចាំបាច់សម្រាប់ជីវិត គ្រួសារ និងអាជីព'
      : 'Life-skills training, mindset development, relationship education, responsible-marriage preparation, parenting education, career development, and professional development.',
    action: lang.value === 'km' ? 'មើលវគ្គសិក្សា' : 'View Courses'
  };
});

const trainingAreas = computed(() => {
  if (lang.value === 'km') {
    return [
      {
        num: '01',
        icon: Lightbulb,
        title: 'ការបណ្តុះបណ្តាលជំនាញជីវិត',
        desc: 'បណ្តុះជំនាញដោះស្រាយបញ្ហា ភាពធន់នឹងវិបត្តិ ការប្រាស្រ័យទាក់ទង និងការគ្រប់គ្រងពេលវេលាឱ្យមានតុល្យភាព។'
      },
      {
        num: '02',
        icon: Sparkles,
        title: 'ការអភិវឌ្ឍផ្នត់គំនិត និងសក្តានុពលខ្លួន',
        desc: 'កសាងផ្នត់គំនិតរីកចម្រើន (Growth Mindset) ភាពជាអ្នកដឹកនាំជីវិត និងការដាស់សក្តានុពលផ្ទាល់ខ្លួន។'
      },
      {
        num: '03',
        icon: HeartHandshake,
        title: 'ការអប់រំអំពីទំនាក់ទំនង និងជីវិតគូ',
        desc: 'ស្វែងយល់ពីសិល្បៈនៃការកសាងទំនាក់ទំនងប្រកបដោយការយោគយល់ ការស្តាប់ដោយយកចិត្តទុកដាក់ និងការគោរពគ្នា។'
      },
      {
        num: '04',
        icon: Users,
        title: 'ការត្រៀមខ្លួនសម្រាប់អាពាហ៍ពិពាហ៍ប្រកបដោយការទទួលខុសត្រូវ',
        desc: 'ការបណ្តុះបណ្តាលត្រៀមលក្ខណៈសម្បត្តិផ្លូវចិត្ត ចំណេះដឹង និងការបែងចែកទំនួលខុសត្រូវសម្រាប់ជីវិតគូយូរអង្វែង។'
      },
      {
        num: '05',
        icon: Smile,
        title: 'ការអប់រំ និងការអភិវឌ្ឍជំនាញមាតាបិតា',
        desc: 'វិធីសាស្ត្រចិញ្ចឹមកូនតាមបែបវិទ្យាសាស្ត្រចិត្តវិទ្យា លើកទឹកចិត្ត និងកសាងភាពស្និទ្ធស្នាលក្នុងរង្វង់គ្រួសារ។'
      },
      {
        num: '06',
        icon: Briefcase,
        title: 'ការអភិវឌ្ឍអាជីព',
        desc: 'ការរៀបចំផែនទីបង្ហាញផ្លូវអាជីព ការពង្រឹងការងារ និងការស្វែងរកឱកាសរីកចម្រើនក្នុងទីផ្សារការងារ។'
      },
      {
        num: '07',
        icon: Award,
        title: 'ការអភិវឌ្ឍវិជ្ជាជីវៈ និងសមត្ថភាពការងារ',
        desc: 'ពង្រឹងជំនាញវិជ្ជាជីវៈកម្រិតខ្ពស់ សមត្ថភាពការងារជាក់ស្តែង និងការពន្លឿនភាពជោគជ័យនៅក្នុងស្ថាប័ន។'
      }
    ];
  } else {
    return [
      {
        num: '01',
        icon: Lightbulb,
        title: 'Life-skills Training',
        desc: 'Critical problem solving, crisis resilience, emotional agility, effective communication, and healthy work-life balance.'
      },
      {
        num: '02',
        icon: Sparkles,
        title: 'Mindset & Potential Development',
        desc: 'Fostering a growth mindset, self-mastery, personal leadership, and constructive thinking under all circumstances.'
      },
      {
        num: '03',
        icon: HeartHandshake,
        title: 'Relationship & Couple Education',
        desc: 'Mastering empathetic listening, interpersonal intelligence, conflict de-escalation, and mutual respect.'
      },
      {
        num: '04',
        icon: Users,
        title: 'Responsible-marriage Preparation',
        desc: 'Psychological readiness, mutual duty alignment, and essential knowledge for entering a resilient matrimonial journey.'
      },
      {
        num: '05',
        icon: Smile,
        title: 'Parenting Education & Skills',
        desc: 'Evidence-based positive parenting methodologies, nurturing psychological safety and raising emotionally thriving children.'
      },
      {
        num: '06',
        icon: Briefcase,
        title: 'Career Development',
        desc: 'Strategic career pathway planning, personal branding, workplace advancement, and executive trajectory.'
      },
      {
        num: '07',
        icon: Award,
        title: 'Professional Development & Work Competency',
        desc: 'Executive skill acceleration, professional leadership mapping, and high-performance workplace competencies.'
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

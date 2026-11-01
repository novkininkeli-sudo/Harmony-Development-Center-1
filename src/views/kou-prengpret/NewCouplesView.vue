<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box new-couples-page-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/kou-prengpret">{{ t.kouPrenGPret.title }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធថ្មីៗ' : 'New KouPrenGPret Couples' }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="page-header-section">
          <div class="header-badge">
            <UserPlus size="14" />
            <span>{{ lang === 'km' ? 'សកម្មភាពគូព្រេងព្រឹទ្ធទី ០២' : 'KOU PRENG PRET INITIATIVE 02' }}</span>
          </div>
          <h1 class="page-main-title">
            {{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធថ្មីៗ (New KouPrenGPret Couples)' : 'New KouPrenGPret Couples' }}
          </h1>
          <p class="page-sub-title">
            {{ lang === 'km' 
              ? 'ការទទួលស្វាគមន៍ និងការចុះឈ្មោះគូស្វាមីភរិយាថ្មីថ្មោង ឬគូស្នេហ៍ដែលត្រៀមរៀបការ ដើម្បីចូលរួមក្នុងសហគមន៍ ទទួលបានការណែនាំ និងការកសាងគ្រឹះគ្រួសាររឹងមាំ' 
              : 'Welcoming and onboarding engaged or newlywed couples into the fellowship, providing pre-marital guidance and foundational support' 
            }}
          </p>
          <div class="gold-divider"></div>
        </header>

        <!-- Role Model Quick Tabs / Navigation Switcher -->
        <div class="role-models-nav-tabs">
          <router-link 
            to="/kou-prengpret/activities" 
            class="tab-btn"
          >
            <Award size="15" />
            <span>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធ Senior (៣៨ គូ)' : 'Senior KouPrenGPret (38 Couples)' }}</span>
          </router-link>
          <router-link 
            to="/kou-prengpret/junior-couples" 
            class="tab-btn"
          >
            <Sparkles size="15" />
            <span>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធ Junior (១០ គូ)' : 'Junior KouPrenGPret (10 Couples)' }}</span>
          </router-link>
          <router-link 
            to="/kou-prengpret/what-we-have-done" 
            class="tab-btn"
          >
            <CheckCircle2 size="15" />
            <span>{{ lang === 'km' ? 'បេសកកម្មដែលបានធ្វើ' : 'What We Have Done' }}</span>
          </router-link>
          <router-link 
            to="/kou-prengpret/new-couples" 
            class="tab-btn active"
          >
            <UserPlus size="15" />
            <span>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធថ្មីៗ (ចុះឈ្មោះ)' : 'New Couples (Join)' }}</span>
          </router-link>
        </div>

        <!-- 3. Welcome Hero Card -->
        <div class="welcome-hero-card">
          <div class="hero-icon-box">
            <HeartHandshake size="32" />
          </div>
          <div class="hero-body">
            <h2 class="hero-title">
              {{ lang === 'km' ? 'ស្វាគមន៍ការមកកាន់សហគមន៍ «គូព្រេងព្រឹទ្ធថ្មីៗ»' : 'Welcome to the New KouPrenGPret Community' }}
            </h2>
            <p class="hero-desc">
              {{ lang === 'km'
                ? 'ជីវិតអាពាហ៍ពិពាហ៍ប្រកបដោយសុភមង្គល និងចីរភាពមិនមែនកើតឡើងដោយចៃដន្យនោះទេ ប៉ុន្តែកើតចេញពីការយល់ដឹង ការគោរពគ្នា ការត្រៀមខ្លួន និងការមានគំរូល្អៗជាអ្នកតម្រង់ទិស។ មជ្ឈមណ្ឌល HDC រីករាយស្វាគមន៍គូស្វាមីភរិយាថ្មីថ្មោង និងគូស្នេហ៍ដែលត្រៀមរៀបការមកចូលរួមជាសមាជិក ដើម្បីទទួលការបណ្តុះបណ្តាល ការប្រឹក្សាផ្ទាល់ខ្លួន និងបង្កើតមិត្តភាពដ៏កក់ក្តៅក្នុងបណ្តាញគូជីវិតគំរូ។'
                : 'A truly blissful and enduring marriage is intentionally nurtured through emotional wisdom, mutual respect, intentional preparation, and mentorship from experienced couples. HDC warmly welcomes newlywed and engaged couples into our fellowship to access specialized guidance, bespoke coaching, and lifelong camaraderie among exemplary couples.'
              }}
            </p>
          </div>
        </div>

        <!-- 4. Core Pillars / Benefits for New Couples -->
        <section class="benefits-section">
          <div class="section-title-wrap">
            <Sparkles size="18" class="gold-ico" />
            <h3 class="section-heading">
              {{ lang === 'km' ? 'អត្ថប្រយោជន៍ និងការគាំទ្រសម្រាប់សមាជិកថ្មី' : 'Key Pillars & Privileges for New Couples' }}
            </h3>
          </div>

          <div class="benefits-grid">
            <div v-for="(b, idx) in benefits" :key="idx" class="benefit-card">
              <div class="benefit-head">
                <span class="benefit-badge">0{{ idx + 1 }}</span>
                <div class="benefit-icon-wrap">
                  <component :is="b.icon" size="20" />
                </div>
              </div>
              <h4 class="benefit-title">{{ b.title }}</h4>
              <p class="benefit-desc">{{ b.desc }}</p>
            </div>
          </div>
        </section>

        <!-- 5. 4-Step Pathway to Joining -->
        <section class="process-section">
          <div class="section-title-wrap">
            <CheckCircle2 size="18" class="gold-ico" />
            <h3 class="section-heading">
              {{ lang === 'km' ? 'ដំណើរការ ៤ ជំហាននៃការចូលរួមជាសមាជិក' : '4-Step Membership Pathway' }}
            </h3>
          </div>

          <div class="steps-grid">
            <div v-for="step in steps" :key="step.number" class="step-card">
              <div class="step-num-bubble">{{ step.number }}</div>
              <div class="step-content">
                <h4 class="step-title">{{ step.title }}</h4>
                <p class="step-desc">{{ step.desc }}</p>
              </div>
            </div>
          </div>
        </section>

        <!-- 6. Eligibility / Who Can Join -->
        <section class="eligibility-section">
          <div class="eligibility-card">
            <div class="elig-header">
              <ShieldCheck size="22" class="gold-ico" />
              <h3 class="elig-title">
                {{ lang === 'km' ? 'លក្ខខណ្ឌនៃការចូលរួមជាសមាជិកគូព្រេងព្រឹទ្ធថ្មី' : 'Eligibility & Welcome Criteria' }}
              </h3>
            </div>
            <ul class="elig-list">
              <li v-for="(item, i) in eligibilityItems" :key="i" class="elig-item">
                <CheckCircle2 size="16" class="check-ico" />
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
        </section>

        <!-- 7. Call To Action Banner -->
        <section class="cta-section">
          <div class="action-banner-card">
            <div class="action-banner-content">
              <h4 class="action-banner-title">
                {{ lang === 'km' ? 'ត្រៀមក្លាយជាចំណែកមួយនៃ «គូព្រេងព្រឹទ្ធថ្មីៗ»?' : 'Ready to Join the KouPrenGPret Community?' }}
              </h4>
              <p class="action-banner-subtitle">
                {{ lang === 'km'
                  ? 'ដាក់ពាក្យស្នើសុំចូលរួមឥឡូវនេះ ដើម្បីកសាងគ្រឹះជីវិតគូឱ្យកាន់តែរឹងមាំ និងផ្សារភ្ជាប់ជាមួយបណ្តាញគូជីវិតគំរូដ៏ថ្លៃថ្លា។'
                  : 'Submit your application today to fortify your marital foundation and connect with an inspiring community of exemplary couples.'
                }}
              </p>
            </div>
            <div class="action-banner-btns">
              <button 
                type="button" 
                class="btn-apply-primary"
                @click="openInquiryModal({ title: lang === 'km' ? 'ចុះឈ្មោះសមាជិកគូព្រេងព្រឹទ្ធថ្មី' : 'Apply for New KouPrenGPret Membership', type: 'kou-prengpret' })"
              >
                <UserPlus size="16" />
                <span>{{ lang === 'km' ? 'ចុះឈ្មោះជាសមាជិកឥឡូវនេះ' : 'Apply for Membership' }}</span>
              </button>

              <router-link to="/kou-prengpret/junior-couples" class="btn-view-models">
                <Sparkles size="16" />
                <span>{{ lang === 'km' ? 'មើលគូព្រេងព្រឹទ្ធ Junior' : 'View Junior Couples' }}</span>
              </router-link>
            </div>
          </div>
        </section>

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
  UserPlus, 
  Award, 
  Sparkles, 
  HeartHandshake, 
  CheckCircle2, 
  ShieldCheck, 
  Heart, 
  Compass, 
  Users, 
  Gift 
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

// Core Benefits for New Couples
const benefits = computed(() => {
  if (lang.value === 'km') {
    return [
      {
        icon: Users,
        title: 'ការណែនាំពីគូព្រេងព្រឹទ្ធរៀមច្បង',
        desc: 'ទទួលបានការចែករំលែកបទពិសោធន៍ផ្ទាល់ពីគូស្វាមីភរិយាស្ថាបនិក និងរៀមច្បងទាំង ៣៨ គូ អំពីរបៀបដោះស្រាយទំនាស់ ការយល់ចិត្តគ្នា និងការថែរក្សាកម្តៅស្នេហា។'
      },
      {
        icon: Compass,
        title: 'វគ្គប្រឹក្សា និងតម្រង់ទិសអាពាហ៍ពិពាហ៍',
        desc: 'វគ្គប្រឹក្សាផ្ទាល់ខ្លួនពីអ្នកជំនាញ HDC អំពីចិត្តសាស្ត្រជីវិតគូ ការគ្រប់គ្រងហិរញ្ញវត្ថុគ្រួសារ និងការរៀបចំផែនការអនាគតរួមគ្នាប្រកបដោយភាពច្បាស់លាស់។'
      },
      {
        icon: Heart,
        title: 'ការជួបជុំ និងសកម្មភាពបណ្តាញគូជីវិត',
        desc: 'ចូលរួមកម្មវិធីជួបជុំសមាជិក អាហាររ៉ូមែនទិក កម្មវិធីទេសចរណ៍ និងសិក្ខាសាលាផ្តាច់មុខនៅកោះស្លាកែត ស្ទូឌីយោ ដើម្បីបង្កើតចំណងមិត្តភាពល្អៗ។'
      },
      {
        icon: Gift,
        title: 'អត្ថប្រយោជន៍ និងកញ្ចប់សេវាពិសេស HDC',
        desc: 'ការបញ្ចុះតម្លៃពិសេស និងសិទ្ធិអាទិភាពលើកញ្ចប់សេវាកម្មអាពាហ៍ពិពាហ៍ ការស្នាក់នៅ ភោជនីយដ្ឋាន និងមជ្ឈមណ្ឌលសុខុមាលភាពរបស់ HDC។'
      }
    ];
  }
  return [
    {
      icon: Users,
      title: 'Mentorship from Veteran Couples',
      desc: 'Receive firsthand wisdom and guidance from Founder couples and 38 senior role model couples on overcoming conflict, deep mutual empathy, and enduring romance.'
    },
    {
      icon: Compass,
      title: 'Pre-Marital & Marriage Coaching',
      desc: 'Personalized coaching sessions from HDC specialists on partner psychology, sustainable family financial planning, and shared vision building.'
    },
    {
      icon: Heart,
      title: 'Couple Fellowship & Networking',
      desc: 'Exclusive invitations to networking dinners, romantic retreats, and community service initiatives held at Koh Slaket Studios.'
    },
    {
      icon: Gift,
      title: 'Exclusive HDC Privileges & Amenities',
      desc: 'Privileged discounts and VIP access across HDC wedding packages, luxury accommodations, gourmet dining, and wellness facilities.'
    }
  ];
});

// 4-Step Pathway
const steps = computed(() => {
  if (lang.value === 'km') {
    return [
      {
        number: '01',
        title: 'ដាក់ពាក្យស្នើសុំចូលរួម',
        desc: 'បំពេញព័ត៌មានបឋមអំពីគូស្វាមីភរិយា ឬគូដណ្តឹងតាមរយៈទម្រង់អនឡាញ ឬផ្ទាល់នៅមជ្ឈមណ្ឌល HDC។'
      },
      {
        number: '02',
        title: 'ជំនួបប្រឹក្សាយោបល់បឋម',
        desc: 'ជួបសន្ទនាជាមួយក្រុមការងារ HDC ដើម្បីស្វែងយល់ពីគោលបំណង តម្រូវការ និងការរៀបចំផែនការគាំទ្រជីវិតគូ។'
      },
      {
        number: '03',
        title: 'ចូលរួមវគ្គតម្រង់ទិសជីវិតគូ',
        desc: 'ចូលរួមវគ្គសិក្ខាសាលាខ្លីស្ដីពីគ្រឹះគ្រួសារសុខដុមរមនា និងការស្វែងយល់ពីវប្បធម៌សហគមន៍គូព្រេងព្រឹទ្ធ។'
      },
      {
        number: '04',
        title: 'ទទួលស្គាល់ជាសមាជិកផ្លូវការ',
        desc: 'ពិធីទទួលស្វាគមន៍ផ្លូវការ បំពាក់ផ្លាកសញ្ញាសមាជិកភាព និងចាប់ផ្តើមដំណើរជាមួយគ្រួសារគូព្រេងព្រឹទ្ធ។'
      }
    ];
  }
  return [
    {
      number: '01',
      title: 'Submit Application',
      desc: 'Complete the initial couple profile online or in person at the HDC Center reception desk.'
    },
    {
      number: '02',
      title: 'Welcome Consultation',
      desc: 'Meet with HDC relationship counselors to assess your couple vision, priorities, and guidance needs.'
    },
    {
      number: '03',
      title: 'Orientation Seminar',
      desc: 'Participate in a foundational workshop on couple alignment and KouPrenGPret core family principles.'
    },
    {
      number: '04',
      title: 'Official Induction',
      desc: 'Celebrate your official induction ceremony, receive your membership badge, and embark on your journey.'
    }
  ];
});

// Eligibility Criteria
const eligibilityItems = computed(() => {
  if (lang.value === 'km') {
    return [
      'គូស្វាមីភរិយាដែលទើបរៀបការថ្មីថ្មោងក្នុងរយៈពេល ១ ដល់ ៥ ឆ្នាំដំបូង',
      'គូស្នេហ៍ដែលបានភ្ជាប់ពាក្យជាផ្លូវការ ឬត្រៀមរៀបអាពាហ៍ពិពាហ៍នាពេលឆាប់ៗ',
      'មានឆន្ទៈ និងការប្តេជ្ញាចិត្តខ្ពស់ក្នុងការកសាងគ្រួសារប្រកបដោយសេចក្តីស្រឡាញ់ និងការយល់ចិត្តគ្នា',
      'ត្រៀមខ្លួនរៀនសូត្រ ចែករំលែក និងចូលរួមក្នុងសកម្មភាពជួបជុំរបស់សហគមន៍'
    ];
  }
  return [
    'Newlywed couples married within the first 1 to 5 years',
    'Engaged partners officially preparing for their upcoming wedding celebration',
    'Couples genuinely dedicated to nurturing compassionate, respectful, and resilient family bonds',
    'Commitment to continuous personal growth, mutual learning, and community engagement'
  ];
});
</script>

<style scoped>
.new-couples-page-card {
  padding: 28px 32px 36px;
  background: #ffffff;
  border-radius: var(--radius-md);
  border: 1px solid #e2e8f0;
  box-shadow: 0 4px 20px rgba(0, 45, 92, 0.04);
}

/* Breadcrumb Trail */
.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: var(--text-muted);
  margin-bottom: 14px;
  flex-wrap: wrap;
}
.breadcrumb-trail a {
  color: var(--primary-blue);
  font-weight: 600;
  text-decoration: none;
}
.breadcrumb-trail a:hover {
  text-decoration: underline;
}
.crumb-sep {
  color: #94a3b8;
}
.active-crumb {
  color: var(--accent-red);
  font-weight: 600;
}

/* Page Header */
.page-header-section {
  margin-bottom: 20px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.76rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--primary-blue);
  background: #eef6ff;
  border: 1px solid #d0e4f7;
  padding: 4px 12px;
  border-radius: 20px;
  margin-bottom: 10px;
}

.page-main-title {
  font-family: var(--font-khmer-title);
  font-size: 1.48rem;
  font-weight: 700;
  color: var(--primary-blue);
  line-height: 1.38;
  margin: 0 0 6px 0;
}

.page-sub-title {
  font-size: 0.92rem;
  color: #64748b;
  margin: 0 0 16px 0;
  line-height: 1.55;
}

.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.2) 80%, transparent 100%);
  width: 100%;
}

/* Role Models Navigation Tabs */
.role-models-nav-tabs {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 18px 0 24px;
  padding: 6px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  flex-wrap: wrap;
}

.tab-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  font-size: 0.84rem;
  font-weight: 600;
  color: #64748b;
  background: transparent;
  border-radius: 6px;
  text-decoration: none;
  transition: all 0.15s ease;
}

.tab-btn:hover {
  color: var(--primary-blue);
  background: #ffffff;
}

.tab-btn.active {
  color: var(--primary-blue);
  background: #ffffff;
  font-weight: 700;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
  border: 1px solid #e2e8f0;
}

/* Welcome Hero Card */
.welcome-hero-card {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  padding: 24px 26px;
  background: linear-gradient(135deg, #f0f7ff 0%, #fdf8f0 100%);
  border: 1px solid #dbeafe;
  border-radius: 14px;
  margin-bottom: 32px;
  box-shadow: 0 4px 14px rgba(0, 45, 92, 0.04);
}

.hero-icon-box {
  width: 54px;
  height: 54px;
  border-radius: 14px;
  background: var(--primary-blue);
  color: var(--accent-gold);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 4px 10px rgba(0, 45, 92, 0.2);
}

.hero-title {
  font-family: var(--font-khmer-title);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 8px;
  line-height: 1.4;
}

.hero-desc {
  font-size: 0.9rem;
  color: #334155;
  line-height: 1.65;
  margin: 0;
}

/* Section Title Wrap */
.section-title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 18px;
}

.gold-ico {
  color: #d4af37;
  flex-shrink: 0;
}

.section-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.18rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
}

/* Benefits Grid */
.benefits-section {
  margin-bottom: 36px;
}

.benefits-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
}

.benefit-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  transition: all 0.2s ease;
}

.benefit-card:hover {
  border-color: #cbd5e1;
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.05);
}

.benefit-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.benefit-badge {
  font-size: 0.85rem;
  font-weight: 800;
  color: var(--accent-gold-dark, #a88132);
  background: #fefce8;
  border: 1px solid #fef08a;
  padding: 2px 8px;
  border-radius: 6px;
}

.benefit-icon-wrap {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: #eef6ff;
  color: var(--primary-blue);
  display: flex;
  align-items: center;
  justify-content: center;
}

.benefit-title {
  font-family: var(--font-khmer-title);
  font-size: 1rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 8px;
  line-height: 1.4;
}

.benefit-desc {
  font-size: 0.85rem;
  color: #64748b;
  line-height: 1.55;
  margin: 0;
}

/* Process Section */
.process-section {
  margin-bottom: 36px;
}

.steps-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.step-card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 18px 16px;
  position: relative;
  transition: all 0.2s ease;
}

.step-card:hover {
  background: #ffffff;
  border-color: var(--accent-gold);
  transform: translateY(-2px);
  box-shadow: 0 6px 14px rgba(0, 45, 92, 0.06);
}

.step-num-bubble {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--primary-blue);
  color: #ffffff;
  font-size: 0.82rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
}

.step-title {
  font-family: var(--font-khmer-title);
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px;
  line-height: 1.4;
}

.step-desc {
  font-size: 0.8rem;
  color: #64748b;
  line-height: 1.5;
  margin: 0;
}

/* Eligibility Section */
.eligibility-section {
  margin-bottom: 36px;
}

.eligibility-card {
  background: linear-gradient(135deg, #fffdf7 0%, #fefcf2 100%);
  border: 1px solid #fde68a;
  border-radius: 14px;
  padding: 22px 24px;
}

.elig-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.elig-title {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
}

.elig-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.elig-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 0.88rem;
  color: #334155;
  line-height: 1.5;
}

.check-ico {
  color: #16a34a;
  flex-shrink: 0;
  margin-top: 3px;
}

/* Call to Action Banner */
.cta-section {
  margin-top: 10px;
}

.action-banner-card {
  padding: 26px 28px;
  background: linear-gradient(135deg, #002d5c 0%, #001a36 100%);
  border-radius: 14px;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;
  box-shadow: 0 8px 24px rgba(0, 45, 92, 0.2);
}

.action-banner-content {
  flex: 1;
  min-width: 280px;
}

.action-banner-title {
  font-family: var(--font-khmer-title);
  font-size: 1.25rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 8px;
  line-height: 1.35;
}

.action-banner-subtitle {
  font-size: 0.86rem;
  color: #cbd5e1;
  margin: 0;
  line-height: 1.55;
}

.action-banner-btns {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.btn-apply-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: linear-gradient(135deg, #d4af37 0%, #b8972e 100%);
  color: #002d5c;
  font-size: 0.86rem;
  font-weight: 800;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3);
}

.btn-apply-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(212, 175, 55, 0.45);
}

.btn-view-models {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.25);
  font-size: 0.86rem;
  font-weight: 700;
  border-radius: 8px;
  text-decoration: none;
  transition: all 0.2s ease;
}

.btn-view-models:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.4);
}

/* Responsive */
@media (max-width: 1024px) {
  .steps-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .new-couples-page-card {
    padding: 18px 14px 24px;
  }
  .welcome-hero-card {
    flex-direction: column;
    padding: 18px 16px;
    gap: 14px;
  }
  .benefits-grid {
    grid-template-columns: 1fr;
  }
  .steps-grid {
    grid-template-columns: 1fr;
  }
  .action-banner-card {
    padding: 20px 16px;
  }
  .action-banner-btns {
    width: 100%;
  }
  .btn-apply-primary,
  .btn-view-models {
    width: 100%;
    justify-content: center;
  }
}
</style>

<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box workshops-main-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/kou-prengpret">{{ t.kouPrenGPret.title }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? 'សកម្មភាពអប់រំ និងបណ្តុះបណ្តាល' : 'Workshops & Training' }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="page-header-section">
          <div class="header-badge">
            <GraduationCap size="14" />
            <span>{{ lang === 'km' ? 'សកម្មភាពគូព្រេងព្រឹទ្ធទី ០៣' : 'KOU PRENG PRET INITIATIVE 03' }}</span>
          </div>
          <h1 class="page-main-title">
            {{ lang === 'km' ? 'សិក្ខាសាលា និងការបណ្តុះបណ្តាល' : 'Workshops & Training Activities' }}
          </h1>
          <p class="page-sub-title">
            {{ lang === 'km' 
              ? 'កម្មវិធីសិក្ខាសាលា វគ្គបំប៉នជំនាញទំនាក់ទំនង ការយល់ដឹងពីចិត្តសាស្ត្រដៃគូ និងការគ្រប់គ្រងហិរញ្ញវត្ថុគ្រួសារប្រកបដោយចីរភាព' 
              : 'Masterclasses, psychological insight seminars, communication skills workshops, and sustainable family wealth management' 
            }}
          </p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Hero Scope Card -->
        <div class="hero-scope-card">
          <div class="scope-icon-wrap">
            <BookOpenCheck size="30" />
          </div>
          <div class="scope-body">
            <h2 class="scope-title">
              {{ lang === 'km' ? 'គោលបំណងនៃការអប់រំ និងការបណ្តុះបណ្តាល' : 'Educational Philosophy & Objectives' }}
            </h2>
            <p class="scope-desc">
              {{ lang === 'km'
                ? 'មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (HDC) រៀបចំកម្មវិធីអប់រំ និងបណ្តុះបណ្តាលជាប្រចាំសម្រាប់សមាជិកគូព្រេងព្រឹទ្ធ និងសាធារណជនទូទៅ។ វគ្គបណ្តុះបណ្តាលនីមួយៗត្រូវបានរៀបចំឡើងយ៉ាងផ្ចិតផ្ចង់ ដោយរួមបញ្ចូលទ្រឹស្តីចិត្តវិទ្យាអាពាហ៍ពិពាហ៍ទំនើប ការអនុវត្តជាក់ស្តែង និងបទពិសោធន៍រស់រវើក ដើម្បីពង្រឹងចំណងមេត្រីភាព និងជួយឱ្យជីវិតគ្រួសារពោរពេញដោយសុខដុមរមនា។'
                : 'HDC offers regular, curated educational seminars and hands-on workshops tailored for couples and individuals. Blending modern relational psychology, communication frameworks, and practical exercises, these programs empower couples to overcome challenges, communicate with compassion, and thrive together.'
              }}
            </p>
          </div>
        </div>

        <!-- 4. Core Workshop Modules -->
        <section class="modules-section">
          <div class="section-title-wrap">
            <Sparkles size="18" class="gold-ico" />
            <h3 class="section-heading">
              {{ lang === 'km' ? 'កម្មវិធីបណ្តុះបណ្តាល និងសិក្ខាសាលាស្នូល' : 'Core Masterclasses & Workshop Modules' }}
            </h3>
          </div>

          <div class="modules-grid">
            <div v-for="(m, idx) in workshopModules" :key="idx" class="module-card">
              <div class="module-head">
                <span class="module-badge">{{ lang === 'km' ? 'វគ្គទី' : 'Module' }} 0{{ idx + 1 }}</span>
                <div class="module-icon-wrap">
                  <component :is="m.icon" size="20" />
                </div>
              </div>
              <h4 class="module-title">{{ m.title }}</h4>
              <p class="module-desc">{{ m.desc }}</p>
              <div class="module-tags">
                <span v-for="(tag, tIdx) in m.tags" :key="tIdx" class="module-tag-item">
                  #{{ tag }}
                </span>
              </div>
            </div>
          </div>
        </section>

        <!-- 5. Formats & Learning Environment -->
        <section class="formats-section">
          <div class="section-title-wrap">
            <CheckCircle2 size="18" class="gold-ico" />
            <h3 class="section-heading">
              {{ lang === 'km' ? 'ទម្រង់ និងបរិយាកាសនៃការបណ្តុះបណ្តាល' : 'Training Formats & Environments' }}
            </h3>
          </div>

          <div class="formats-grid">
            <div v-for="(fmt, fIdx) in formats" :key="fIdx" class="format-card">
              <div class="format-icon-box">
                <component :is="fmt.icon" size="22" />
              </div>
              <div class="format-info">
                <h4 class="format-title">{{ fmt.title }}</h4>
                <p class="format-desc">{{ fmt.desc }}</p>
              </div>
            </div>
          </div>
        </section>

        <!-- 6. Call to Action Banner -->
        <section class="cta-section">
          <div class="action-banner-card">
            <div class="action-banner-content">
              <h4 class="action-banner-title">
                {{ lang === 'km' ? 'ចាប់អារម្មណ៍ចូលរួមវគ្គបណ្តុះបណ្តាលខាងមុខ?' : 'Interested in joining our upcoming workshop?' }}
              </h4>
              <p class="action-banner-subtitle">
                {{ lang === 'km'
                  ? 'ទំនាក់ទំនងមកកាន់មជ្ឈមណ្ឌល HDC ដើម្បីកក់កន្លែង និងទទួលបានព័ត៌មានលម្អិតអំពីកាលវិភាគវគ្គសិក្ខាសាលាថ្មីៗ។'
                  : 'Contact HDC Center today to reserve your seats and receive the full agenda of our upcoming training cohorts.'
                }}
              </p>
            </div>
            <div class="action-banner-btns">
              <button 
                type="button" 
                class="btn-apply-primary"
                @click="openInquiryModal({ title: lang === 'km' ? 'ចុះឈ្មោះវគ្គបណ្តុះបណ្តាលគូព្រេងព្រឹទ្ធ' : 'Register for KouPrenGPret Workshop', type: 'training' })"
              >
                <BookOpenCheck size="16" />
                <span>{{ lang === 'km' ? 'ចុះឈ្មោះចូលរៀន' : 'Enroll in Workshop' }}</span>
              </button>
              <router-link to="/kou-prengpret/activities" class="btn-view-models">
                <Award size="16" />
                <span>{{ lang === 'km' ? 'មើលសកម្មភាពគូគំរូ' : 'View Role Models' }}</span>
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
  GraduationCap, BookOpenCheck, Sparkles, CheckCircle2, Award, 
  MessageCircleHeart, ShieldAlert, Coins, Clock, Trees, Building2, Users
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const workshopModules = computed(() => {
  if (lang.value === 'km') {
    return [
      {
        icon: MessageCircleHeart,
        title: 'សិល្បៈនៃការប្រាស្រ័យទាក់ទង និងការស្តាប់ដោយមេត្តា',
        desc: 'យុទ្ធសាស្ត្រក្នុងការស្តាប់ដើម្បីយល់ មិនមែនស្តាប់ដើម្បីប្រកែក ការប្រើប្រាស់ពាក្យពេចន៍លើកទឹកចិត្ត និងការបើកចំហចិត្តជាមួយដៃគូ។',
        tags: ['ទំនាក់ទំនង', 'ការស្តាប់', 'ការយល់ចិត្ត']
      },
      {
        icon: ShieldAlert,
        title: 'ចិត្តសាស្ត្រនៃការដោះស្រាយវិវាទ និងការកសាងទំនុកចិត្ត',
        desc: 'វិធីសាស្ត្របំប្លែងជម្លោះឱ្យក្លាយជាឱកាសយល់ចិត្តគ្នា ការគ្រប់គ្រងកំហឹង និងការស្តារទំនុកចិត្តឡើងវិញក្នុងគ្រួសារ។',
        tags: ['ដោះស្រាយវិវាទ', 'ទំនុកចិត្ត', 'គ្រប់គ្រងអារម្មណ៍']
      },
      {
        icon: Coins,
        title: 'ការរៀបចំផែនការហិរញ្ញវត្ថុ និងធនធានគ្រួសារប្រកបដោយចីរភាព',
        desc: 'ការបែងចែកថវិកា ការសន្សំ ការវិនិយោគរួមគ្នា និងការចៀសវាងបញ្ហាហិរញ្ញវត្ថុដែលនាំឱ្យមានភាពតានតឹងក្នុងជីវិតគូ។',
        tags: ['ហិរញ្ញវត្ថុគ្រួសារ', 'ការសន្សំ', 'ចីរភាព']
      },
      {
        icon: Clock,
        title: 'តុល្យភាពរវាងការងារ អាជីព និងពេលវេលាសម្រាប់គ្រួសារ',
        desc: 'ការបែងចែកពេលវេលាប្រកបដោយគុណភាព (Quality Time) ការគាំទ្រអាជីពគ្នាទៅវិញទៅមក និងការកាត់បន្ថយសម្ពាធការងារ។',
        tags: ['តុល្យភាពជីវិត', 'ពេលវេលាគូ', 'អាជីពរុងរឿង']
      }
    ];
  }
  return [
    {
      icon: MessageCircleHeart,
      title: 'Empathetic Communication & Active Listening',
      desc: 'Master the art of listening to understand rather than to argue, emotional attunement, and heartfelt conversational practices.',
      tags: ['Communication', 'Empathy', 'Listening']
    },
    {
      icon: ShieldAlert,
      title: 'Conflict Resolution & Restoring Trust',
      desc: 'Transform disagreements into bonding opportunities, manage emotional triggers, and rebuild deep, enduring trust.',
      tags: ['ConflictResolution', 'Trust', 'SelfRegulation']
    },
    {
      icon: Coins,
      title: 'Sustainable Family Financial Stewardship',
      desc: 'Collaborative budgeting, transparent financial goals, smart joint investments, and eliminating money-related friction.',
      tags: ['FamilyFinances', 'Budgeting', 'Sustainability']
    },
    {
      icon: Clock,
      title: 'Work-Life Harmony & Quality Couple Time',
      desc: 'Cultivating mutual career support, creating sacred couple rituals, and maintaining intimacy amidst busy professional schedules.',
      tags: ['WorkLifeBalance', 'QualityTime', 'SharedGoals']
    }
  ];
});

const formats = computed(() => {
  if (lang.value === 'km') {
    return [
      {
        icon: Trees,
        title: 'វគ្គបណ្តុះបណ្តាលបែបសម្រាកលំហែ (Couple Retreats)',
        desc: 'កម្មវិធីចុងសប្តាហ៍នៅរមណីយដ្ឋានធម្មជាតិកោះស្លាកែត ដែលរួមបញ្ចូលទាំងការរៀនសូត្រ ការសម្រាកលំហែ និងការភ្ជាប់ទំនាក់ទំនងឡើងវិញ។'
      },
      {
        icon: Building2,
        title: 'សិក្ខាសាលាផ្ទាល់នៅសាលប្រជុំ HDC',
        desc: 'វគ្គសិក្ខាសាលាអន្តរកម្មនៅសាលប្រជុំបំពាក់សម្ភារៈទំនើប មានការធ្វើបទបង្ហាញពីវាគ្មិនជំនាញ និងការអនុវត្តលំហាត់ជាក់ស្តែង។'
      },
      {
        icon: Users,
        title: 'វេទិកាតុមូលពិភាក្សាស៊ីជម្រៅ (Mastermind Circles)',
        desc: 'ការជួបជុំជាក្រុមតូចៗរវាងគូស្វាមីភរិយា ដើម្បីពិភាក្សាផ្លាស់ប្តូរយោបល់ និងដោះស្រាយបញ្ហាប្រឈមរួមគ្នាប្រកបដោយការរក្សាការសម្ងាត់។'
      }
    ];
  }
  return [
    {
      icon: Trees,
      title: 'Weekend Couple Retreats at Koh Slaket',
      desc: 'Immersive nature-based retreats combining relaxation, guided workshops, and rekindling couple bonding.'
    },
    {
      icon: Building2,
      title: 'Interactive Workshops at HDC Meeting Hall',
      desc: 'State-of-the-art multimedia facilities for dynamic presentations, experiential exercises, and group learning.'
    },
    {
      icon: Users,
      title: 'Small Group Mastermind Circles',
      desc: 'Intimate confidential sessions enabling peer support, problem-solving, and shared insights among married couples.'
    }
  ];
});
</script>

<style scoped>
.workshops-main-card {
  padding: 32px 36px 40px;
  background: #ffffff;
  border-radius: var(--radius-md);
  border: 1px solid #e2e8f0;
  box-shadow: 0 4px 20px rgba(0, 45, 92, 0.04);
}

/* Page Header */
.page-header-section {
  margin-bottom: 26px;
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

/* Hero Scope Card */
.hero-scope-card {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  padding: 24px;
  background: linear-gradient(135deg, #f0f7ff 0%, #ffffff 100%);
  border: 1px solid #d0e4f7;
  border-radius: 14px;
  margin-bottom: 30px;
}

.scope-icon-wrap {
  width: 54px;
  height: 54px;
  border-radius: 14px;
  background: var(--primary-blue);
  color: #d4af37;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(0, 45, 92, 0.15);
}

.scope-title {
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 8px 0;
}

.scope-desc {
  margin: 0;
  font-size: 0.94rem;
  line-height: 1.8;
  color: #334155;
  text-align: justify;
}

/* Section Common Titles */
.section-title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}

.gold-ico {
  color: #d4af37;
  flex-shrink: 0;
}

.section-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
}

/* Modules Grid */
.modules-section {
  margin-bottom: 32px;
}

.modules-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.module-card {
  padding: 22px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  display: flex;
  flex-direction: column;
}

.module-card:hover {
  transform: translateY(-2px);
  border-color: #93c5fd;
  box-shadow: 0 8px 20px rgba(0, 45, 92, 0.08);
}

.module-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.module-badge {
  display: inline-block;
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--primary-blue);
  background: #e0edfa;
  padding: 2px 10px;
  border-radius: 12px;
}

.module-icon-wrap {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: #f1f5f9;
  color: var(--primary-blue);
  display: flex;
  align-items: center;
  justify-content: center;
}

.module-title {
  font-family: var(--font-khmer-title);
  font-size: 1rem;
  font-weight: 700;
  color: var(--primary-blue);
  line-height: 1.45;
  margin: 0 0 8px 0;
}

.module-desc {
  font-size: 0.88rem;
  color: #475569;
  line-height: 1.65;
  margin: 0 0 14px 0;
  flex: 1;
}

.module-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.module-tag-item {
  font-size: 0.72rem;
  color: #64748b;
  background: #f8fafc;
  padding: 2px 8px;
  border-radius: 6px;
  border: 1px solid #edf2f7;
}

/* Formats Grid */
.formats-section {
  margin-bottom: 32px;
}

.formats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.format-card {
  padding: 20px;
  background: #fafaf9;
  border: 1px solid #e7e5e4;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.format-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  color: #d4af37;
  display: flex;
  align-items: center;
  justify-content: center;
}

.format-title {
  font-family: var(--font-khmer-title);
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
}

.format-desc {
  font-size: 0.85rem;
  color: #57534e;
  line-height: 1.6;
  margin: 0;
}

/* CTA Action Banner */
.action-banner-card {
  padding: 28px;
  background: linear-gradient(135deg, #002d5c 0%, #001f3f 100%);
  border-radius: 16px;
  color: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 18px;
  box-shadow: 0 8px 24px rgba(0, 45, 92, 0.2);
}

.action-banner-title {
  font-family: var(--font-khmer-title);
  font-size: 1.18rem;
  font-weight: 700;
  color: #f8fafc;
  margin: 0 0 6px 0;
}

.action-banner-subtitle {
  font-size: 0.9rem;
  color: #cbd5e1;
  line-height: 1.65;
  margin: 0;
}

.action-banner-btns {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.btn-apply-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: #d4af37;
  color: #002d5c;
  font-weight: 700;
  font-size: 0.9rem;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3);
}

.btn-apply-primary:hover {
  background: #c59f2d;
  transform: translateY(-1px);
}

.btn-view-models {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  font-weight: 600;
  font-size: 0.88rem;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  text-decoration: none;
  transition: all 0.2s ease;
}

.btn-view-models:hover {
  background: rgba(255, 255, 255, 0.2);
}

/* Responsive */
@media (max-width: 800px) {
  .workshops-main-card {
    padding: 20px 14px 28px;
  }
  .hero-scope-card {
    flex-direction: column;
    padding: 18px 16px;
    gap: 14px;
  }
  .modules-grid,
  .formats-grid {
    grid-template-columns: 1fr;
  }
  .action-banner-card {
    padding: 20px 16px;
  }
  .action-banner-btns {
    flex-direction: column;
  }
}
</style>

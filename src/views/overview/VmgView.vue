<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box vmg-main-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/overview">{{ t.overview.title }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? '០៤. ' : '04. ' }}{{ t.overview.vmg.title }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="vmg-header-section">
          <div class="header-badge">
            <Compass size="14" />
            <span>{{ lang === 'km' ? 'ទិសដៅយុទ្ធសាស្ត្រស្ថាប័ន' : 'STRATEGIC FOUNDATION' }}</span>
          </div>
          <h1 class="vmg-title">{{ lang === 'km' ? '០៤. ចក្ខុវិស័យ បេសកកម្ម និងគោលដៅ' : '04. Vision, Mission & Goals' }}</h1>
          <p class="vmg-subtitle">{{ lang === 'km' ? 'គោលការណ៍គ្រឹះដឹកនាំ ទស្សនវិស័យយុទ្ធសាស្ត្រ និងបាវចនាក្នុងការលើកកម្ពស់ភាពសុខដុមរមនា' : 'Core guiding principles, strategic horizon, and institutional mottos driving harmony' }}</p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. The 4 VMG Cards (Signature "Why HDC" Style) -->
        <div class="vmg-cards-list">
          <div v-for="item in vmgItems" :key="item.id" class="why-detail-card vmg-detail-card" :class="`card-type-${item.id}`">
            <!-- Top Row: Gold Index & Soft Blue Squircle Icon Wrap -->
            <div class="why-card-top">
              <span class="why-index">{{ item.number }}</span>
              <div class="why-icon-wrap">
                <component :is="item.icon" size="18" class="why-check" />
              </div>
            </div>

            <!-- Title & Subtitle Badge -->
            <div class="vmg-heading-wrap">
              <h3 class="vmg-card-title">{{ item.title }}</h3>
              <span class="vmg-sub-badge">{{ item.subtitle }}</span>
            </div>

            <!-- Statement Quote / Text -->
            <p class="vmg-statement-text">“{{ item.statement }}”</p>

            <!-- Special Dual Mottos Layout if item is motto -->
            <div v-if="item.mottosList" class="vmg-motto-cards-list">
              <div v-for="(m, mIdx) in item.mottosList" :key="mIdx" class="vmg-motto-sub-item">
                <div class="motto-item-header">
                  <span class="motto-num-badge">{{ m.num }}</span>
                  <span class="motto-label-badge">{{ lang === 'km' ? 'បាវចនាទី ' + (mIdx + 1) : 'Motto ' + (mIdx + 1) }}</span>
                </div>
                <h4 class="motto-kh-text">{{ m.khmer }}</h4>
                <p class="motto-en-text">{{ m.english }}</p>
              </div>
            </div>

            <!-- Key Strategic Highlights Chips -->
            <div class="vmg-chips-row">
              <div v-for="(tag, tIdx) in item.tags" :key="tIdx" class="vmg-chip">
                <CheckCircle2 size="13" class="chip-icon" />
                <span>{{ tag }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 4. Strategic Commitment Banner (Matching Why HDC Style) -->
        <div class="why-cta-banner vmg-cta-banner">
          <div class="cta-text">
            <h3>{{ lang === 'km' ? 'រួមដំណើរជាមួយ HDC ឆ្ពោះទៅរកភាពសុខដុមរមនា' : 'Join HDC on the Journey to Harmony' }}</h3>
            <p>{{ lang === 'km' ? 'ស្វែងយល់បន្ថែមអំពីកម្មវិធី និងសេវាកម្មកែប្រែជីវិតជាក់ស្តែងរបស់យើងខ្ញុំ' : 'Discover our transformative programs and expert advisory services' }}</p>
          </div>
          <router-link to="/pillars/families" class="why-cta-button">
            {{ lang === 'km' ? 'ស្វែងយល់ពីសេវាកម្ម' : 'Explore Programs' }}
          </router-link>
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
import { Eye, Target, Flag, Compass, CheckCircle2, Award } from 'lucide-vue-next';

const { t, lang } = useLanguage();

const vmgItems = computed(() => {
  if (lang.value === 'km') {
    return [
      {
        id: 'vision',
        number: '01',
        title: 'ចក្ខុវិស័យ (Vision)',
        subtitle: 'ទិសដៅវែងឆ្ងាយ',
        icon: Eye,
        statement: t.value.overview?.vmg?.vision || 'ក្លាយជាមជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនាដំបូងគេ និងឈានមុខគេនៅប្រទេសកម្ពុជា ដែលឧទ្ទិសដល់ការលើកកម្ពស់ភាពសុខដុមរមនាសម្រាប់មនុស្សជាតិ។',
        tags: [
          'មជ្ឈមណ្ឌលដំបូងគេ និងឈានមុខគេនៅកម្ពុជា',
          'លើកកម្ពស់ភាពសុខដុមរមនាសម្រាប់មនុស្សជាតិ'
        ]
      },
      {
        id: 'mission',
        number: '02',
        title: 'បេសកកម្ម (Mission)',
        subtitle: 'បេសកកម្មស្នូល',
        icon: Target,
        statement: t.value.overview?.vmg?.mission || 'ផ្តល់នូវកម្មវិធីអភិវឌ្ឍន៍ ការបណ្តុះបណ្តាល ការប្រឹក្សាយោបល់ ការស្រាវជ្រាវ និងកិច្ចសហប្រតិបត្តិការយុទ្ធសាស្រ្តប្រកបដោយវិជ្ជាជីវៈ ដើម្បីលើកកំពស់ភាពសុខដុមរមនា ភាពជាអ្នកដឹកនាំ សុខុមាលភាព និងការអភិវឌ្ឍប្រកបដោយចីរភាព សំរាប់បុគ្គល គ្រួសារ សហគមន៍ សង្គម និងរួមចំណែកដល់ការរីកចំរើនរបស់ប្រទេសជាតិ។',
        tags: [
          'កម្មវិធីអភិវឌ្ឍន៍ & ការបណ្តុះបណ្តាល',
          'ការប្រឹក្សាយោបល់ & ការស្រាវជ្រាវ',
          'កិច្ចសហប្រតិបត្តិការយុទ្ធសាស្ត្រវិជ្ជាជីវៈ',
          'ភាពជាអ្នកដឹកនាំ & សុខុមាលភាពចីរភាព'
        ]
      },
      {
        id: 'goal',
        number: '03',
        title: 'គោលដៅយុទ្ធសាស្ត្រ (Strategic Goals)',
        subtitle: 'គោលដៅចម្បង',
        icon: Flag,
        statement: t.value.overview?.vmg?.goal || 'កសាងគូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា អោយក្លាយជាមជ្ឈមណ្ឌលសំរាប់ការអភិវឌ្ឍជីវិតប្រកបដោយគុណភាព និងទំនាក់ទំនងដែលបង្កើតឥទ្ធិពលវិជ្ជមានយូរអង្វែងដល់បុគ្គល គ្រួសារ និងសង្គមព្រមទាំងពង្រីកការទទួលស្គាល់ទៅកាន់តំបន់ និងពិភពលោក។',
        tags: [
          'ការអភិវឌ្ឍជីវិតប្រកបដោយគុណភាព',
          'បង្កើតឥទ្ធិពលវិជ្ជមានយូរអង្វែង',
          'ពង្រីកការទទួលស្គាល់កម្រិតតំបន់ & សកលលោក'
        ]
      },
      {
        id: 'motto',
        number: '04',
        title: 'បាវចនាស្ថាប័ន (Institutional Mottos)',
        subtitle: 'ពាក្យស្លោកដឹកនាំ និងទស្សនវិជ្ជាជីវិត',
        icon: Award,
        statement: '«រៀនជាមួយគ្នា រីកចម្រើនជាមួយគ្នា ដឹកនាំជាមួយគ្នា» និង «រីកចម្រើនជាមួយគ្នាប្រកបដោយភាពសុខដុមរមនា»',
        mottosList: [
          {
            num: '០១',
            khmer: '«រៀនជាមួយគ្នា រីកចម្រើនជាមួយគ្នា ដឹកនាំជាមួយគ្នា»',
            english: 'Let us learn together. Let us grow together. Let us lead together.'
          },
          {
            num: '០២',
            khmer: '«រីកចម្រើនជាមួយគ្នាប្រកបដោយភាពសុខដុមរមនា»',
            english: 'Grow together in harmony.'
          }
        ],
        tags: [
          'រៀនជាមួយគ្នា • រីកចម្រើនជាមួយគ្នា • ដឹកនាំជាមួយគ្នា',
          'រីកចម្រើនជាមួយគ្នាប្រកបដោយភាពសុខដុមរមនា'
        ]
      }
    ];
  } else {
    return [
      {
        id: 'vision',
        number: '01',
        title: 'Our Vision',
        subtitle: 'Strategic Horizon',
        icon: Eye,
        statement: t.value.overview?.vmg?.vision || 'To become the first and leading Harmony Development Center in Cambodia, dedicated to promoting harmony for humanity.',
        tags: [
          'First & Leading Center in Cambodia',
          'Promoting Harmony for Humanity'
        ]
      },
      {
        id: 'mission',
        number: '02',
        title: 'Our Mission',
        subtitle: 'Core Mandate',
        icon: Target,
        statement: t.value.overview?.vmg?.mission || 'To serve as a leading professional platform for development, training, advisory services, research, and strategic collaboration, dedicated to advancing harmony, leadership, wellbeing, and sustainable development for individuals, families, communities, and society, while contributing to the sustainable progress and prosperity of Cambodia.',
        tags: [
          'Development & Masterclass Training',
          'Professional Advisory & Research',
          'Strategic Institutional Collaboration',
          'Leadership & Sustainable Wellbeing'
        ]
      },
      {
        id: 'goal',
        number: '03',
        title: 'Strategic Goals',
        subtitle: 'Primary Target',
        icon: Flag,
        statement: t.value.overview?.vmg?.goal || 'To establish Kou PrenGPret Harmony Development Center as a leading center for quality-of-life enhancement and meaningful relationships, generating a lasting positive impact on individuals, families, and society while achieving regional and global recognition.',
        tags: [
          'Quality of Life & Relationship Excellence',
          'Enduring Long-Term Positive Impact',
          'Regional & International Recognition'
        ]
      },
      {
        id: 'motto',
        number: '04',
        title: 'Institutional Mottos',
        subtitle: 'Core Guiding Creeds',
        icon: Award,
        statement: '"Let us learn together. Let us grow together. Let us lead together" and "Grow together in harmony"',
        mottosList: [
          {
            num: '01',
            khmer: '«រៀនជាមួយគ្នា រីកចម្រើនជាមួយគ្នា ដឹកនាំជាមួយគ្នា»',
            english: 'Let us learn together. Let us grow together. Let us lead together.'
          },
          {
            num: '02',
            khmer: '«រីកចម្រើនជាមួយគ្នាប្រកបដោយភាពសុខដុមរមនា»',
            english: 'Grow together in harmony.'
          }
        ],
        tags: [
          'Learn Together • Grow Together • Lead Together',
          'Grow Together in Harmony'
        ]
      }
    ];
  }
});
</script>

<style scoped>
.vmg-main-card {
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
.vmg-header-section {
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

.vmg-title {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
  line-height: 1.35;
}

.vmg-subtitle {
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

/* VMG Cards List (Matching Why HDC Style) */
.vmg-cards-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin-bottom: 28px;
}

.why-detail-card.vmg-detail-card {
  padding: 24px 26px;
  background: #f8fafc;
  border-radius: 12px;
  border: none;
  transition: all var(--transition-fast);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
  display: flex;
  flex-direction: column;
}

.why-detail-card.vmg-detail-card:hover {
  background: #edf5fe;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(8, 59, 102, 0.08);
}

.why-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.why-index {
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--accent-gold);
  line-height: 1;
}

.why-icon-wrap {
  width: 36px;
  height: 36px;
  border-radius: 9px;
  background: #e0edfa;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary-blue);
  transition: all var(--transition-fast);
}

.why-detail-card.vmg-detail-card:hover .why-icon-wrap {
  background: var(--primary-blue);
  color: #ffffff;
}

.vmg-heading-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
  flex-wrap: wrap;
}

.vmg-card-title {
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
  line-height: 1.4;
}

.vmg-sub-badge {
  display: inline-block;
  background: #e2e8f0;
  color: #475569;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.3px;
}

.vmg-statement-text {
  font-size: 0.98rem;
  color: #334155;
  line-height: 1.8;
  margin: 0 0 16px 0;
  font-style: normal;
  font-weight: 500;
}

/* Strategic Highlights Chips */
.vmg-chips-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: auto;
  padding-top: 14px;
  border-top: none;
}

.vmg-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #ffffff;
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 0.82rem;
  color: #475569;
  font-weight: 600;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04);
  transition: all var(--transition-fast);
}

.chip-icon {
  color: #0284c7;
  flex-shrink: 0;
}

.why-detail-card.vmg-detail-card:hover .vmg-chip {
  background: #ffffff;
  color: var(--primary-blue);
  box-shadow: 0 2px 6px rgba(8, 59, 102, 0.08);
}

/* Motto Card Special Styling */
.card-type-motto {
  background: linear-gradient(180deg, #f0f7ff 0%, #ffffff 100%) !important;
  border: 1px solid rgba(2, 132, 199, 0.15) !important;
}

.vmg-motto-cards-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 14px;
  margin: 6px 0 16px 0;
}

.vmg-motto-sub-item {
  background: #ffffff;
  border-radius: 10px;
  padding: 16px 18px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 2px 8px rgba(0, 45, 92, 0.04);
  transition: all var(--transition-fast);
  display: flex;
  flex-direction: column;
}

.vmg-motto-sub-item:hover {
  border-color: #0284c7;
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(2, 132, 199, 0.1);
}

.motto-item-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.motto-num-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--accent-gold);
  color: var(--primary-blue);
  font-size: 0.76rem;
  font-weight: 800;
}

.motto-label-badge {
  font-size: 0.72rem;
  font-weight: 700;
  color: #0284c7;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.motto-kh-text {
  font-family: var(--font-khmer-title);
  color: var(--primary-blue);
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.5;
  margin: 0 0 4px 0;
}

.motto-en-text {
  font-family: var(--font-eng-title);
  color: #64748b;
  font-size: 0.85rem;
  font-style: italic;
  line-height: 1.4;
  margin: 0;
}

/* CTA Banner (Matching Why HDC Style) */
.why-cta-banner {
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
}

.cta-text h3 {
  font-family: var(--font-khmer-title);
  font-size: 1.25rem;
  margin-bottom: 6px;
  color: #ffffff !important;
  font-weight: 700;
  line-height: 1.45;
}

.cta-text p,
.why-cta-banner p {
  color: #f8fafc !important;
  font-size: 1rem !important;
  opacity: 1 !important;
  margin: 0;
  line-height: 1.75 !important;
}

.why-cta-button {
  padding: 12px 24px;
  background: var(--accent-gold);
  color: #062b4e !important;
  border-radius: var(--radius-sm);
  font-weight: 700;
  font-size: 0.9rem;
  text-decoration: none;
  transition: all var(--transition-fast);
  white-space: nowrap;
}

.why-cta-button:hover {
  background: #ffffff;
  transform: translateY(-1px);
}

@media (max-width: 768px) {
  .vmg-main-card {
    padding: 20px 16px 30px;
  }

  .why-detail-card.vmg-detail-card {
    padding: 18px 16px;
  }

  .why-cta-banner {
    flex-direction: column;
    align-items: flex-start;
  }

  .why-cta-button {
    width: 100%;
    text-align: center;
  }
}
</style>

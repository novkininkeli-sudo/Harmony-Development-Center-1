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
          <span class="active-crumb">{{ lang === 'km' ? 'មានសំបុកតែរងារ' : 'Having a Nest, but Feeling Cold' }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="package-header-section">
          <div class="header-badge">
            <Heart size="14" />
            <span>{{ lang === 'km' ? 'វគ្គស្តារភាពកក់ក្តៅ និងសុភមង្គលអាពាហ៍ពិពាហ៍' : 'MARITAL WARMTH & INTIMACY RESTORATION COURSE' }}</span>
          </div>
          <h1 class="package-title">
            {{ lang === 'km' ? 'មានសំបុកតែរងារ (Having a Nest, but Feeling Cold)' : 'Having a Nest, but Feeling Cold: Restoring Marital Intimacy' }}
          </h1>
          <p class="package-subtitle">
            {{ lang === 'km' 
              ? 'វគ្គប្រឹក្សា និងព្យាបាលទំនាក់ទំនងប្តីប្រពន្ធ ជួយស្តារភាពកក់ក្តៅ ការយល់ចិត្តគ្នា និងភាពផ្អែមល្ហែមក្នុងគ្រួសារដែលធ្លាប់តែស្ងប់ស្ងាត់ និងមានភាពត្រជាក់ស្រអាប់' 
              : 'A dedicated relationship consultation and emotional reconnecting program designed to reignite love, deep empathy, and genuine warmth in marriage.' 
            }}
          </p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Key Philosophy & Transformative Purpose -->
        <section class="purpose-card">
          <div class="purpose-header">
            <Sparkles size="18" class="purpose-icon" />
            <h3>{{ lang === 'km' ? 'ទស្សនទាននៃវគ្គ «មានសំបុកតែរងារ» (Course Philosophy)' : 'The Philosophy of Marital Reconnection' }}</h3>
          </div>
          <p class="purpose-desc">
            {{ lang === 'km' 
              ? 'មនុស្សជាច្រើនមានផ្ទះសម្បែងស្កឹមស្កៃ មានសម្ភារៈនិយមពេញលេញ ប៉ុន្តែនៅពេលត្រឡប់ចូលក្នុងផ្ទះ បែរជាមានអារម្មណ៍ឯកោ ត្រជាក់ និងគ្មានភាពកក់ក្តៅ។ វគ្គ «មានសំបុកតែរងារ» ត្រូវបានបង្កើតឡើងដើម្បីដោះស្រាយបញ្ហាគម្លាតអារម្មណ៍រវាងប្តីប្រពន្ធ ជួយរំលាយភាពមិនយល់ចិត្តគ្នា និងបង្កើតឡើងវិញនូវបរិយាកាសគ្រួសារដែលពោរពេញដោយក្តីស្រឡាញ់ និងការយោគយល់។' 
              : 'Many couples possess a comfortable house and material stability, yet feel profound emotional loneliness and cold distance at home. "Having a Nest, but Feeling Cold" addresses this core emotional divide, guiding partners to dissolve silent resentment, cultivate vulnerability, and rebuild genuine warmth.' 
            }}
          </p>

          <blockquote class="golden-quote-box">
            <Quote size="22" class="quote-mark-icon" />
            <p class="quote-text">
              {{ lang === 'km'
                ? '«ផ្ទះដ៏ធំស្កឹមស្កៃ មិនអាចផ្តល់ភាពកក់ក្តៅបានឡើយ ប្រសិនបើគ្មានសេចក្តីស្រឡាញ់ និងការយល់ចិត្តគ្នា។ ការផ្សះផ្សាចិត្ត គឺជាការបំភ្លឺភ្លើងកក់ក្តៅនៅក្នុងសំបុកគ្រួសារ»'
                : '"A house only becomes a warm home through empathy, presence, and genuine emotional connection. True reconciliation lights the warmth inside the family nest."'
              }}
            </p>
          </blockquote>
        </section>

        <!-- 4. 4 Healing Stages Roadmap -->
        <section class="results-roadmap-card">
          <div class="roadmap-header">
            <div class="roadmap-badge">
              <CheckCircle2 size="15" />
              <span>{{ lang === 'km' ? 'ដំណាក់កាលស្តារភាពកក់ក្តៅ' : 'HEALING ROADMAP' }}</span>
            </div>
            <h4>{{ lang === 'km' ? 'ដំណាក់កាលព្យាបាលទំនាក់ទំនងទាំង ៤' : '4 Foundational Stages of Rebuilding Warmth' }}</h4>
            <p class="roadmap-subtitle">
              {{ lang === 'km' 
                ? 'ដំណើរការផ្សះផ្សា និងស្តារសុភមង្គលអាពាហ៍ពិពាហ៍ជាជំហានៗ៖' 
                : 'A progressive, compassionate roadmap to reignite affection and partnership:' 
              }}
            </p>
          </div>

          <div class="pillars-grid">
            <div class="pillar-step-card">
              <div class="step-badge">01</div>
              <div class="pillar-icon-box icon-blue">
                <Search size="22" />
              </div>
              <h5 class="pillar-title">{{ lang === 'km' ? 'ស្វែងយល់គម្លាត' : 'Emotional Audit' }}</h5>
              <span class="pillar-sub">{{ lang === 'km' ? 'ស្វែងយល់ឫសគល់នៃភាពត្រជាក់' : 'Uncover Root Causes' }}</span>
            </div>

            <div class="pillar-step-card">
              <div class="step-badge">02</div>
              <div class="pillar-icon-box icon-purple">
                <HeartHandshake size="22" />
              </div>
              <h5 class="pillar-title">{{ lang === 'km' ? 'ការស្តាប់ដោយចិត្ត' : 'Deep Listening' }}</h5>
              <span class="pillar-sub">{{ lang === 'km' ? 'ការបើកចិត្ត និងចែករំលែកដោយស្មោះ' : 'Vulnerable Dialogue' }}</span>
            </div>

            <div class="pillar-step-card">
              <div class="step-badge">03</div>
              <div class="pillar-icon-box icon-amber">
                <Flame size="22" />
              </div>
              <h5 class="pillar-title">{{ lang === 'km' ? 'ដុតភ្លើងកក់ក្តៅ' : 'Rekindle Spark' }}</h5>
              <span class="pillar-sub">{{ lang === 'km' ? 'ស្តារភាពស្និទ្ធស្នាល និងការយកចិត្តទុកដាក់' : 'Intimacy & Tenderness' }}</span>
            </div>

            <div class="pillar-step-card highlight">
              <div class="step-badge badge-gold">04</div>
              <div class="pillar-icon-box icon-emerald">
                <Smile size="22" />
              </div>
              <h5 class="pillar-title">{{ lang === 'km' ? 'សំបុកកក់ក្តៅ' : 'Flourishing Nest' }}</h5>
              <span class="pillar-sub">{{ lang === 'km' ? 'សុភមង្គលរឹងមាំយូរអង្វែង' : 'Enduring Love & Harmony' }}</span>
            </div>
          </div>
        </section>

        <!-- 5. Course Modules & Methodologies -->
        <section class="modules-section">
          <div class="section-badge-header">
            <BookOpen size="18" />
            <div>
              <h3>{{ lang === 'km' ? 'មាតិកាសិក្សា និងវគ្គប្រឹក្សា (Curriculum & Counseling Modules)' : 'Curriculum & Couple Counseling Modules' }}</h3>
              <p class="section-desc-sub">{{ lang === 'km' ? 'រចនាឡើងជាពិសេសដោយអ្នកជំនាញចិត្តវិទ្យាអាពាហ៍ពិពាហ៍ និងគ្រួសារ' : 'Science-backed marital therapy, empathy training, and personalized couple coaching.' }}</p>
            </div>
          </div>

          <div class="module-card">
            <div class="module-card-header">
              <div class="module-tag">Module 01</div>
              <h4>{{ lang === 'km' ? '១. ការវាយតម្លៃគម្លាតចិត្តសាស្ត្រ និងការដោះស្រាយការអន់ចិត្ត' : '1. Psychological Assessment & Resolving Silent Grievances' }}</h4>
            </div>
            <div class="module-body">
              <ul class="curriculum-list">
                <li><Check size="15" class="chk-icon" /> {{ lang === 'km' ? 'ការសម្ភាសន៍ស្វែងយល់ពីតម្រូវការផ្លូវចិត្តដែលមិនទាន់បានបំពេញ' : 'Intake interview uncovering unspoken emotional needs' }}</li>
                <li><Check size="15" class="chk-icon" /> {{ lang === 'km' ? 'ការបំបែកភាពស្ងៀមស្ងាត់ដែលបង្កឱ្យមានគម្លាត (Silent Treatment / Wall Building)' : 'Breaking emotional stone-walling and chronic withdrawal' }}</li>
                <li><Check size="15" class="chk-icon" /> {{ lang === 'km' ? 'ការអភ័យទោស និងការលុបបំបាត់ការចងគំនុំក្នុងអតីតកាល' : 'Healing past resentments and mutual forgiveness' }}</li>
              </ul>
            </div>
          </div>

          <div class="module-card">
            <div class="module-card-header">
              <div class="module-tag">Module 02</div>
              <h4>{{ lang === 'km' ? '២. ភាសានៃសេចក្តីស្រឡាញ់ និងការកសាងភាពស្និទ្ធស្នាលឡើងវិញ' : '2. The 5 Love Languages & Intimacy Rejuvenation' }}</h4>
            </div>
            <div class="module-body">
              <ul class="curriculum-list">
                <li><Check size="15" class="chk-icon" /> {{ lang === 'km' ? 'ស្វែងយល់ភាសានៃសេចក្តីស្រឡាញ់របស់ដៃគូ (5 Love Languages in Action)' : 'Discovering your spouse’s unique love languages' }}</li>
                <li><Check size="15" class="chk-icon" /> {{ lang === 'km' ? 'ការអនុវត្តសកម្មភាពបង្កើតភាពផ្អែមល្ហែម និងការយកចិត្តទុកដាក់ប្រចាំថ្ងៃ' : 'Daily micro-habits of appreciation, romance, and touch' }}</li>
                <li><Check size="15" class="chk-icon" /> {{ lang === 'km' ? 'ការរៀបចំកាលវិភាគសម្រាប់ពេលវេលាផ្ទាល់ខ្លួនរបស់ប្តីប្រពន្ធ (Couple Quality Time)' : 'Creating intentional quality time and bonding rituals' }}</li>
              </ul>
            </div>
          </div>

          <!-- Presenters Banner -->
          <div class="presenter-banner">
            <Users size="18" class="pres-icon" />
            <div>
              <strong>{{ lang === 'km' ? 'អ្នកប្រឹក្សា និងបណ្តុះបណ្តាល (Mentors & Family Clinicians)៖' : 'Lead Relationship Mentors & Counselors:' }}</strong>
              <span>
                {{ lang === 'km'
                  ? 'លោក ពេជ្រ ចិត្រា (ស្ថាបនិក និងអគ្គនាយក) និង អ្នកស្រី ច័ន្ទ ដាវី (ស្ថាបនិក និងអគ្គនាយិកា HDC)'
                  : 'Mr. Pich Chetra, Founder & CEO, and Ms. Chan Davy, Founder & CEO'
                }}
              </span>
            </div>
          </div>
        </section>

        <!-- 6. Package Inclusions & Pricing Summary -->
        <section class="inclusions-card">
          <div class="inclusions-header">
            <ShieldCheck size="20" class="inc-icon" />
            <div>
              <h4>{{ lang === 'km' ? 'សេវាកម្ម និងអត្ថប្រយោជន៍ក្នុងកញ្ចប់' : 'Package Inclusions & Highlights' }}</h4>
              <span class="price-tag-badge">{{ pkg.price }}</span>
            </div>
          </div>

          <div class="features-checklist-detail">
            <div v-for="(feat, idx) in pkg.features" :key="idx" class="pfeat-item">
              <div class="pfeat-num">{{ idx + 1 }}</div>
              <p>{{ feat }}</p>
            </div>
          </div>

          <!-- Booking Call to Action Box -->
          <div class="package-cta-box">
            <div>
              <h4>{{ lang === 'km' ? 'ត្រៀមខ្លួនបំពេញភាពកក់ក្តៅក្នុងសំបុកគ្រួសារ?' : 'Ready to Bring Warmth Back into Your Family Nest?' }}</h4>
              <p>{{ lang === 'km' ? 'ចុះឈ្មោះឥឡូវនេះ ដើម្បីទទួលបានការប្រឹក្សាឯកជនសម្ងាត់ និងការស្តារសុភមង្គលឡើងវិញ' : 'Enroll today for confidential couple counseling and transformative guidance' }}</p>
            </div>
            <button @click="openInquiryModal({ title: pkg.name + ' (' + pkg.price + ')', type: 'package' })" class="cta-enroll-btn">
              <Send size="16" />
              <span>{{ lang === 'km' ? 'ចុះឈ្មោះវគ្គសិក្សា' : 'Enroll Now' }}</span>
            </button>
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
  Heart, 
  Sparkles, 
  Quote, 
  CheckCircle2, 
  Search, 
  HeartHandshake, 
  Flame, 
  Smile, 
  BookOpen, 
  Check, 
  Users, 
  ShieldCheck, 
  Send 
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const pkg = computed(() => {
  return t.value.packages.list.find(p => p.id === 'mean-sambok-tae-rongiea') || {
    name: lang.value === 'km' ? 'មានសំបុកតែរងារ' : 'Having a nest, but feeling cold.',
    price: lang.value === 'km' ? '$650 / វគ្គ' : '$650 / Course',
    features: lang.value === 'km' ? [
      'វគ្គប្រឹក្សាឯកជនសម្រាប់ស្វាមីភរិយា',
      'ការដោះស្រាយជម្លោះ និងការយល់ដឹងពីតម្រូវការអារម្មណ៍',
      'លំហាត់ស្តារទំនុកចិត្ត និងភាពស្និទ្ធស្នាលឡើងវិញ',
      'ផែនការកសាងសុភមង្គលយូរអង្វែង'
    ] : [
      'Confidential couples consultation and emotional assessment',
      'Conflict resolution and understanding emotional languages',
      'Practical intimacy and trust rejuvenation exercises',
      'Long-term relationship harmony maintenance roadmap'
    ]
  };
});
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
  font-weight: 500;
  color: var(--text-muted);
  margin-bottom: 22px;
}

.breadcrumb-trail a {
  color: var(--primary-blue);
  text-decoration: none;
  transition: color 0.15s ease;
}

.breadcrumb-trail a:hover {
  color: var(--accent-red);
}

.crumb-sep {
  color: #cbd5e1;
}

.active-crumb {
  color: #0f172a;
  font-weight: 700;
}

.package-header-section {
  margin-bottom: 24px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(189, 147, 80, 0.12);
  color: var(--accent-gold-dark, #8b6827);
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 12px;
}

.package-title {
  font-size: 1.55rem;
  font-weight: 800;
  color: var(--primary-blue, #002d5c);
  line-height: 1.35;
  margin-bottom: 10px;
}

.package-subtitle {
  font-size: 0.95rem;
  line-height: 1.6;
  color: #475569;
  max-width: 900px;
  margin-bottom: 16px;
}

.gold-divider {
  width: 54px;
  height: 3px;
  background: var(--accent-gold, #BD9350);
  border-radius: 2px;
}

/* Purpose Card */
.purpose-card {
  background: #f8fafc;
  padding: 24px 28px;
  border-radius: 12px;
  border-left: 4px solid var(--accent-gold);
  margin-bottom: 30px;
}

.purpose-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.purpose-icon {
  color: var(--accent-gold-dark, #8b6827);
}

.purpose-header h3 {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--primary-blue, #002d5c);
  margin: 0;
}

.purpose-desc {
  font-size: 0.92rem;
  line-height: 1.68;
  color: #334155;
  margin-bottom: 18px;
}

.golden-quote-box {
  display: flex;
  gap: 14px;
  background: #ffffff;
  padding: 16px 20px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  margin: 0;
}

.quote-mark-icon {
  color: var(--accent-gold, #BD9350);
  flex-shrink: 0;
  margin-top: 2px;
}

.quote-text {
  font-size: 0.9rem;
  font-style: italic;
  color: #475569;
  line-height: 1.58;
  margin: 0;
}

/* Roadmap Grid */
.results-roadmap-card {
  margin-bottom: 34px;
}

.roadmap-header {
  margin-bottom: 18px;
}

.roadmap-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #e0f2fe;
  color: #0369a1;
  padding: 3px 8px;
  border-radius: 4px;
  font-size: 0.72rem;
  font-weight: 700;
  margin-bottom: 8px;
}

.roadmap-header h4 {
  font-size: 1.15rem;
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 6px;
}

.roadmap-subtitle {
  font-size: 0.88rem;
  color: #64748b;
  margin: 0;
}

.pillars-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
}

.pillar-step-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 18px 14px;
  text-align: center;
  position: relative;
  transition: all 0.2s ease;
}

.pillar-step-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0, 45, 92, 0.08);
}

.pillar-step-card.highlight {
  border-color: var(--accent-gold);
  background: linear-gradient(180deg, #ffffff 0%, #fffbf0 100%);
}

.step-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  font-size: 0.7rem;
  font-weight: 800;
  color: #94a3b8;
}

.badge-gold {
  color: var(--accent-gold-dark, #8b6827);
}

.pillar-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 6px auto 10px;
}

.icon-blue { background: #e0f2fe; color: #0284c7; }
.icon-purple { background: #f3e8ff; color: #9333ea; }
.icon-amber { background: #fef3c7; color: #d97706; }
.icon-emerald { background: #dcfce7; color: #16a34a; }

.pillar-title {
  font-size: 0.95rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 4px;
}

.pillar-sub {
  font-size: 0.78rem;
  color: #64748b;
  line-height: 1.4;
  display: block;
}

/* Modules Section */
.modules-section {
  margin-bottom: 34px;
}

.section-badge-header {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 18px;
  color: var(--primary-blue, #002d5c);
}

.section-badge-header h3 {
  font-size: 1.15rem;
  font-weight: 800;
  margin-bottom: 4px;
}

.section-desc-sub {
  font-size: 0.85rem;
  color: #64748b;
  margin: 0;
}

.module-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  margin-bottom: 12px;
  overflow: hidden;
}

.module-card-header {
  background: #f8fafc;
  padding: 12px 18px;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  gap: 10px;
}

.module-tag {
  background: var(--primary-blue, #002d5c);
  color: #ffffff;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 4px;
}

.module-card-header h4 {
  font-size: 0.92rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
}

.module-body {
  padding: 14px 18px;
}

.curriculum-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.curriculum-list li {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.88rem;
  color: #334155;
}

.chk-icon {
  color: #16a34a;
  flex-shrink: 0;
}

.presenter-banner {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #f1f5f9;
  padding: 14px 18px;
  border-radius: 8px;
  margin-top: 14px;
  font-size: 0.85rem;
  color: #334155;
}

.pres-icon {
  color: var(--primary-blue, #002d5c);
  flex-shrink: 0;
}

/* Inclusions Card */
.inclusions-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 24px;
}

.inclusions-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
  padding-bottom: 14px;
  border-bottom: 1px solid #f1f5f9;
}

.inclusions-header div {
  display: flex;
  align-items: center;
  gap: 10px;
}

.inc-icon {
  color: var(--accent-gold-dark, #8b6827);
}

.inclusions-header h4 {
  font-size: 1.15rem;
  font-weight: 800;
  color: #0f172a;
  margin: 0;
}

.price-tag-badge {
  background: #fef3c7;
  color: #92400e;
  font-weight: 800;
  font-size: 0.92rem;
  padding: 4px 12px;
  border-radius: 20px;
}

.features-checklist-detail {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 24px;
}

.pfeat-item {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #f8fafc;
  padding: 10px 14px;
  border-radius: 6px;
}

.pfeat-num {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--primary-blue, #002d5c);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.pfeat-item p {
  font-size: 0.85rem;
  color: #1e293b;
  margin: 0;
  font-weight: 500;
}

/* CTA Box */
.package-cta-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  background: linear-gradient(135deg, #002d5c 0%, #001f3f 100%);
  color: #ffffff;
  padding: 20px 24px;
  border-radius: 8px;
  border-left: 4px solid var(--accent-gold);
}

.package-cta-box h4 {
  font-size: 1.05rem;
  font-weight: 700;
  margin-bottom: 4px;
}

.package-cta-box p {
  font-size: 0.85rem;
  color: #cbd5e1;
  margin: 0;
}

.cta-enroll-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--accent-red);
  color: #ffffff;
  font-size: 0.88rem;
  font-weight: 700;
  padding: 10px 18px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.cta-enroll-btn:hover {
  background: #b91c1c;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(185, 28, 28, 0.4);
}

@media (max-width: 768px) {
  .package-main-card {
    padding: 20px 16px 28px;
  }
  .package-title {
    font-size: 1.3rem;
  }
  .pillars-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .features-checklist-detail {
    grid-template-columns: 1fr;
  }
  .package-cta-box {
    flex-direction: column;
    text-align: center;
  }
}
</style>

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
          <span class="active-crumb">{{ lang === 'km' ? 'រំដោះខ្លួនចេញពីភាពកំសាក' : 'Liberation Package' }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="package-header-section">
          <div class="header-badge">
            <Compass size="14" />
            <span>{{ lang === 'km' ? 'វគ្គបំបែកភាពភ័យខ្លាច និងព្យាបាលផ្លូវចិត្ត' : 'EMOTIONAL HEALING & LIBERATION COURSE' }}</span>
          </div>
          <h1 class="package-title">
            {{ lang === 'km' ? 'រំដោះខ្លួនចេញពីភាពកំសាក (Liberation Package)' : 'Liberation Package: Overcoming Fear & Rebuilding Courage' }}
          </h1>
          <p class="package-subtitle">
            {{ lang === 'km' 
              ? 'វគ្គព្យាបាលចិត្តសាស្ត្រ និងការរំដោះខ្លួនចេញពីទុក្ខព្រួយ ភាពកំសាក និងការឈឺចាប់ក្នុងអតីតកាល ដើម្បីស្វែងរកភាពក្លាហាន និងសេរីភាពពិតប្រាកដក្នុងជីវិត' 
              : 'A transformative psychological healing journey designed to release inner fear, heal emotional wounds, dissolve self-doubt, and reclaim authentic courage.' 
            }}
          </p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Key Philosophy & Transformative Purpose -->
        <section class="purpose-card">
          <div class="purpose-header">
            <Sparkles size="18" class="purpose-icon" />
            <h3>{{ lang === 'km' ? 'ទស្សនទាននៃការរំដោះខ្លួន (Liberation Philosophy)' : 'The Philosophy of Liberation' }}</h3>
          </div>
          <p class="purpose-desc">
            {{ lang === 'km' 
              ? 'ភាពកំសាក និងការភ័យខ្លាច មិនមែនជាធាតុពិតពីកំណើតរបស់អ្នកឡើយ ប៉ុន្តែវាជាលទ្ធផលនៃរបួសផ្លូវចិត្ត បទពិសោធន៍បរាជ័យក្នុងអតីតកាល ឬសម្ពាធពីបរិស្ថានជុំវិញ។ វគ្គ «រំដោះខ្លួនចេញពីភាពកំសាក» ជួយអ្នកឱ្យយល់ដឹងពីឫសគល់នៃចិត្ត លុបបំបាត់ការសង្ស័យលើសមត្ថភាពខ្លួនឯង និងរៀបចំគ្រឹះផ្លូវចិត្តរឹងមាំដើម្បីរស់នៅប្រកបដោយសេរីភាព និងភាពជឿជាក់ខ្ពស់។' 
              : 'Fear and timidity are not who you truly are; they are shadows formed by past scars, unrecognized conditioning, and emotional trauma. This course empowers you to uproot fear, restore self-trust, and unlock bold emotional freedom.' 
            }}
          </p>

          <blockquote class="golden-quote-box">
            <Quote size="22" class="quote-mark-icon" />
            <p class="quote-text">
              {{ lang === 'km'
                ? '«ភាពកំសាកកើតចេញពីការជាប់គាំងក្នុងអតីតកាល។ ការរំដោះខ្លួន គឺជាការបំបែកច្រវាក់ដែលចងចិត្ត ដើម្បីបោះជំហានឆ្ពោះទៅកាន់សក្តានុពលដ៏អស្ចារ្យនៃជីវិត»'
                : '"Fear is imprisonment by past memories. True liberation is the breaking of internal chains so you can step boldly into your highest life purpose."'
              }}
            </p>
          </blockquote>
        </section>

        <!-- 4. 4 Liberation Stages Roadmap -->
        <section class="results-roadmap-card">
          <div class="roadmap-header">
            <div class="roadmap-badge">
              <CheckCircle2 size="15" />
              <span>{{ lang === 'km' ? 'ផែនទីផ្លាស់ប្តូរជីវិត' : 'TRANSFORMATION ROADMAP' }}</span>
            </div>
            <h4>{{ lang === 'km' ? 'ដំណាក់កាលរំដោះខ្លួនទាំង ៤ (4 Stages of Liberation)' : '4 Foundational Stages of Liberation' }}</h4>
            <p class="roadmap-subtitle">
              {{ lang === 'km' 
                ? 'ដំណើរនៃការផ្លាស់ប្តូរផ្នត់គំនិត និងការកសាងថាមពលខាងក្នុងជាជំហានៗ៖' 
                : 'A progressive roadmap from emotional restraint to unshakeable courage:' 
              }}
            </p>
          </div>

          <div class="pillars-grid">
            <div class="pillar-step-card">
              <div class="step-badge">01</div>
              <div class="pillar-icon-box icon-blue">
                <Search size="22" />
              </div>
              <h5 class="pillar-title">{{ lang === 'km' ? 'ស្គាល់ឫសគល់' : 'Uncover Roots' }}</h5>
              <span class="pillar-sub">{{ lang === 'km' ? 'ស្វែងយល់ប្រភពនៃការភ័យខ្លាច' : 'Identify Core Triggers' }}</span>
            </div>

            <div class="pillar-step-card">
              <div class="step-badge">02</div>
              <div class="pillar-icon-box icon-purple">
                <HeartHandshake size="22" />
              </div>
              <h5 class="pillar-title">{{ lang === 'km' ? 'ព្យាបាលរបួស' : 'Heal Trauma' }}</h5>
              <span class="pillar-sub">{{ lang === 'km' ? 'លាងជម្រះការឈឺចាប់អតីតកាល' : 'Emotional Cleansing' }}</span>
            </div>

            <div class="pillar-step-card">
              <div class="step-badge">03</div>
              <div class="pillar-icon-box icon-amber">
                <Flame size="22" />
              </div>
              <h5 class="pillar-title">{{ lang === 'km' ? 'បណ្តុះភាពក្លាហាន' : 'Ignite Courage' }}</h5>
              <span class="pillar-sub">{{ lang === 'km' ? 'កសាងទំនុកចិត្តខាងក្នុងរឹងមាំ' : 'Unshakable Self-Worth' }}</span>
            </div>

            <div class="pillar-step-card highlight">
              <div class="step-badge badge-gold">04</div>
              <div class="pillar-icon-box icon-emerald">
                <Smile size="22" />
              </div>
              <h5 class="pillar-title">{{ lang === 'km' ? 'សេរីភាពពិតប្រាកដ' : 'True Freedom' }}</h5>
              <span class="pillar-sub">{{ lang === 'km' ? 'រស់នៅជាម្ចាស់លើជីវិត' : 'Living Fully & Confident' }}</span>
            </div>
          </div>
        </section>

        <!-- 5. Course Modules & Methodologies -->
        <section class="modules-section">
          <div class="section-badge-header">
            <BookOpen size="18" />
            <div>
              <h3>{{ lang === 'km' ? 'មាតិកាសិក្សា និងវិធីសាស្ត្រព្យាបាល (Curriculum & Methodology)' : 'Curriculum & Clinical Methodology' }}</h3>
              <p class="section-desc-sub">{{ lang === 'km' ? 'រៀបចំឡើងតាមបែបចិត្តវិទ្យាវិជ្ជមាន និងការប្រឹក្សាផ្ទាល់' : 'Science-backed psychological therapy, meditative exercises, and personalized guidance.' }}</p>
            </div>
          </div>

          <div class="module-card">
            <div class="module-card-header">
              <div class="module-tag">Module 01</div>
              <h4>{{ lang === 'km' ? '១. ការវិភាគចិត្តសាស្ត្រ និងការដោះស្រាយបន្ទុកអារម្មណ៍' : '1. Psychological Assessment & Emotional Deconstruction' }}</h4>
            </div>
            <div class="module-body">
              <ul class="curriculum-list">
                <li><Check size="15" class="chk-icon" /> {{ lang === 'km' ? 'ការធ្វើតេស្តស្វែងយល់កម្រិតនៃការថប់បារម្ភ និងភាពភ័យខ្លាច' : 'Baseline Fear & Anxiety Root Assessment' }}</li>
                <li><Check size="15" class="chk-icon" /> {{ lang === 'km' ? 'ការបំបែករង្វង់គំនិតអវិជ្ជមាន (Negative Cognitive Loops)' : 'Overcoming Chronic Negative Thought Patterns' }}</li>
                <li><Check size="15" class="chk-icon" /> {{ lang === 'km' ? 'ការរំដោះទោស និងការផ្សះផ្សាជាមួយខ្លួនឯង' : 'Self-Forgiveness and Inner Child Healing' }}</li>
              </ul>
            </div>
          </div>

          <div class="module-card">
            <div class="module-card-header">
              <div class="module-tag">Module 02</div>
              <h4>{{ lang === 'km' ? '២. បច្ចេកទេសបង្កើតភាពក្លាហាន និងការសម្រេចចិត្តប្រកបដោយទំនុកចិត្ត' : '2. Courage Cultivation & Decisive Action' }}</h4>
            </div>
            <div class="module-body">
              <ul class="curriculum-list">
                <li><Check size="15" class="chk-icon" /> {{ lang === 'km' ? 'វិធីសាស្ត្រគ្រប់គ្រងការភ័យស្លន់ស្លោ និងការគ្រប់គ្រងដង្ហើម' : 'Panic Dissolution & Somatic Regulation' }}</li>
                <li><Check size="15" class="chk-icon" /> {{ lang === 'km' ? 'ការបង្កើតទម្លាប់ក្លាហានក្នុងការនិយាយ និងទំនាក់ទំនងសង្គម' : 'Assertive Communication & Public Social Confidence' }}</li>
                <li><Check size="15" class="chk-icon" /> {{ lang === 'km' ? 'ការកំណត់គោលដៅជីវិតថ្មី និងផែនការសកម្មភាពរៀងរាល់ថ្ងៃ' : 'Daily Life Roadmap & Long-Term Flourishing Plan' }}</li>
              </ul>
            </div>
          </div>

          <!-- Presenters Banner -->
          <div class="presenter-banner">
            <Users size="18" class="pres-icon" />
            <div>
              <strong>{{ lang === 'km' ? 'អ្នកប្រឹក្សា និងបណ្តុះបណ្តាល (Mentors & Clinicians)៖' : 'Lead Mentors & Life Directors:' }}</strong>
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
              <h4>{{ lang === 'km' ? 'ត្រៀមខ្លួនរំដោះខ្លួនចេញពីភាពកំសាក?' : 'Ready to Break Free and Reclaim Your Courage?' }}</h4>
              <p>{{ lang === 'km' ? 'ចុះឈ្មោះឥឡូវនេះ ដើម្បីទទួលបានការប្រឹក្សាឯកជនសម្ងាត់ និងការវាយតម្លៃបឋមដោយឥតគិតថ្លៃ' : 'Enroll today for confidential 1-on-1 counseling intake and transformative mentorship' }}</p>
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
  Compass, 
  Send, 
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
  ShieldCheck 
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const pkg = computed(() => {
  return t.value.packages.list.find(p => p.id === 'liberation-package' || p.id === 'romdoh-khluon') || t.value.packages.list[5] || t.value.packages.list[0];
});
</script>

<style scoped>
.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: var(--text-muted);
  margin-bottom: 12px;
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
  color: var(--text-muted);
}
.active-crumb {
  color: var(--accent-red);
  font-weight: 600;
}

.package-header-section {
  margin-bottom: 24px;
}
.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  background: #ecfdf5;
  color: #065f46;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 700;
  margin-bottom: 10px;
}
.package-title {
  font-size: 1.55rem;
  font-weight: 800;
  color: var(--primary-blue);
  line-height: 1.35;
  margin-bottom: 8px;
}
.package-subtitle {
  font-size: 0.92rem;
  color: var(--text-secondary);
  line-height: 1.6;
}
.gold-divider {
  width: 60px;
  height: 3px;
  background: var(--accent-gold);
  border-radius: 2px;
  margin-top: 14px;
}

/* Purpose Card */
.purpose-card {
  background: #f8fafc;
  padding: 22px;
  border-radius: var(--radius-md);
  margin-bottom: 28px;
}
.purpose-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}
.purpose-icon {
  color: var(--accent-gold);
}
.purpose-header h3 {
  font-size: 1.05rem;
  color: var(--primary-blue);
  margin: 0;
}
.purpose-desc {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.65;
  margin-bottom: 16px;
}
.golden-quote-box {
  display: flex;
  gap: 12px;
  padding: 16px;
  background: #fffbeb;
  border-left: 4px solid var(--accent-gold);
  border-radius: 4px;
  margin: 0;
}
.quote-mark-icon {
  color: var(--accent-gold);
  flex-shrink: 0;
}
.quote-text {
  font-size: 0.88rem;
  font-style: italic;
  color: #78350f;
  line-height: 1.55;
  margin: 0;
}

/* Roadmap Grid */
.results-roadmap-card {
  margin-bottom: 28px;
}
.roadmap-header {
  margin-bottom: 18px;
}
.roadmap-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--primary-blue);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 6px;
}
.roadmap-header h4 {
  font-size: 1.15rem;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
}
.roadmap-subtitle {
  font-size: 0.85rem;
  color: var(--text-muted);
  margin: 0;
}
.pillars-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
}
.pillar-step-card {
  background: #f8fafc;
  padding: 18px 14px;
  border-radius: var(--radius-sm);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  position: relative;
  transition: transform var(--transition-fast);
}
.pillar-step-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-sm);
}
.step-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  font-size: 0.7rem;
  font-weight: 800;
  color: var(--text-muted);
}
.pillar-icon-box {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
  margin-top: 4px;
}
.icon-blue { background: #e0f2fe; color: #0284c7; }
.icon-purple { background: #f3e8ff; color: #9333ea; }
.icon-amber { background: #fef3c7; color: #d97706; }
.icon-emerald { background: #d1fae5; color: #059669; }

.pillar-title {
  font-size: 0.92rem;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
  font-weight: 700;
}
.pillar-sub {
  font-size: 0.74rem;
  color: var(--text-muted);
}

/* Modules Section */
.modules-section {
  margin-bottom: 28px;
}
.section-badge-header {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 16px;
  color: var(--primary-blue);
}
.section-badge-header h3 {
  font-size: 1.15rem;
  margin: 0;
  color: var(--primary-blue);
}
.section-desc-sub {
  font-size: 0.85rem;
  color: var(--text-muted);
  margin: 4px 0 0 0;
}
.module-card {
  background: #f8fafc;
  border-radius: var(--radius-sm);
  padding: 18px 20px;
  margin-bottom: 14px;
}
.module-card-header {
  margin-bottom: 12px;
}
.module-tag {
  display: inline-block;
  background: var(--primary-blue);
  color: #fff;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 3px;
  margin-bottom: 6px;
}
.module-card-header h4 {
  font-size: 1rem;
  color: var(--primary-blue);
  margin: 0;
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
  gap: 10px;
  font-size: 0.86rem;
  color: var(--text-secondary);
}
.chk-icon {
  color: #10b981;
  flex-shrink: 0;
}

.presenter-banner {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  background: #eff6ff;
  border-radius: var(--radius-sm);
  margin-top: 14px;
  font-size: 0.86rem;
  color: var(--primary-blue);
}
.pres-icon {
  color: var(--primary-blue);
  flex-shrink: 0;
}
.presenter-banner strong {
  display: block;
  font-size: 0.84rem;
  color: var(--primary-blue);
  margin-bottom: 2px;
}
.presenter-banner span {
  font-size: 0.84rem;
  color: var(--text-secondary);
}

/* Inclusions Card */
.inclusions-card {
  background: #ffffff;
  border-radius: var(--radius-md);
  padding: 22px;
  border: 1px solid #e2e8f0;
}
.inclusions-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
}
.inc-icon {
  color: #10b981;
}
.inclusions-header h4 {
  font-size: 1.1rem;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
}
.price-tag-badge {
  display: inline-block;
  background: var(--accent-red);
  color: #fff;
  font-size: 0.85rem;
  font-weight: 800;
  padding: 3px 10px;
  border-radius: 4px;
}
.features-checklist-detail {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 24px;
}
.pfeat-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
}
.pfeat-num {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--primary-blue);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.78rem;
  font-weight: bold;
  flex-shrink: 0;
}
.pfeat-item p {
  font-size: 0.88rem;
  color: var(--text-secondary);
  margin: 0;
}

/* CTA Box */
.package-cta-box {
  padding: 20px 24px;
  background: linear-gradient(135deg, #eff6ff 0%, #ecfdf5 100%);
  border-radius: var(--radius-sm);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}
.package-cta-box h4 {
  font-size: 1rem;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
}
.package-cta-box p {
  font-size: 0.84rem;
  color: var(--text-secondary);
  margin: 0;
}
.cta-enroll-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: var(--accent-red);
  color: #fff;
  border: none;
  border-radius: var(--radius-sm);
  font-weight: 700;
  font-size: 0.88rem;
  cursor: pointer;
  transition: background var(--transition-fast);
}
.cta-enroll-btn:hover {
  background: var(--accent-red-hover);
}

@media (max-width: 768px) {
  .pillars-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 480px) {
  .pillars-grid {
    grid-template-columns: 1fr;
  }
}
</style>

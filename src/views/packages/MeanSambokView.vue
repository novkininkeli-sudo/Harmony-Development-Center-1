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
          <span class="active-crumb">{{ lang === 'km' ? '«មានសំបុក តែរងារ»' : '«Having a Nest, but Feeling Cold»' }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="package-header-section">
          <div class="header-badge">
            <Heart size="15" />
            <span>{{ lang === 'km' ? 'កញ្ចប់សេវាកម្មគ្រួសារ' : 'FAMILY PACKAGE' }}</span>
          </div>
          <h1 class="package-title">
            {{ lang === 'km' ? '«មានសំបុក តែរងារ»' : '«Having a Nest, but Feeling Cold»' }}
          </h1>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Core Section: ១. គំនិតស្នូល -->
        <section class="core-concept-section">
          <div class="concept-title-wrap">
            <span class="roman-pill">១</span>
            <h2>{{ lang === 'km' ? 'គំនិតស្នូល' : 'Core Concept' }}</h2>
          </div>

          <p class="concept-lead-text">
            {{ lang === 'km' 
              ? '«មានសំបុក តែរងារ» ជាគំនិតដែលផ្តោតលើការមានទីជម្រកដ៏កក់ក្តៅ សុវត្ថិភាព សេចក្តីស្រឡាញ់ និងការថែរក្សាគ្នាទៅវិញទៅមកក្នុងគ្រួសារ'
              : '"Having a Nest, but Feeling Cold" is a concept centered on having a warm, safe, loving sanctuary and mutual care within the family.'
            }}
          </p>

          <!-- 5 Core Pillars List -->
          <div class="pillars-list">
            <div class="pillar-row">
              <div class="pillar-bullet-num">1</div>
              <div class="pillar-text">
                <strong>{{ lang === 'km' ? 'សំបុកនៃសេចក្តីស្រឡាញ់' : 'Nest of Love' }}</strong>
                <span class="pillar-sep">—</span>
                <span>{{ lang === 'km' ? 'បង្កើតគ្រួសារដែលមានភាពកក់ក្តៅ និងការយកចិត្តទុកដាក់។' : 'Creating a warm and attentive family.' }}</span>
              </div>
            </div>

            <div class="pillar-row">
              <div class="pillar-bullet-num">2</div>
              <div class="pillar-text">
                <strong>{{ lang === 'km' ? 'សុវត្ថិភាព និងស្ថិរភាព' : 'Safety & Stability' }}</strong>
                <span class="pillar-sep">—</span>
                <span>{{ lang === 'km' ? 'មានទីជម្រក និងបរិយាកាសដែលអាចទុកចិត្តបាន។' : 'Providing a trustworthy sanctuary and reliable environment.' }}</span>
              </div>
            </div>

            <div class="pillar-row">
              <div class="pillar-bullet-num">3</div>
              <div class="pillar-text">
                <strong>{{ lang === 'km' ? 'ការរួបរួម និងសុខដុមរមនា' : 'Unity & Harmony' }}</strong>
                <span class="pillar-sep">—</span>
                <span>{{ lang === 'km' ? 'ជំរុញការយោគយល់ ការគោរព និងការគាំទ្រគ្នា។' : 'Fostering mutual understanding, respect, and support.' }}</span>
              </div>
            </div>

            <div class="pillar-row">
              <div class="pillar-bullet-num">4</div>
              <div class="pillar-text">
                <strong>{{ lang === 'km' ? 'ការលូតលាស់ និងការអភិវឌ្ឍ' : 'Growth & Development' }}</strong>
                <span class="pillar-sep">—</span>
                <span>{{ lang === 'km' ? 'ផ្តល់ឱកាសឱ្យសមាជិកគ្រួសារអភិវឌ្ឍសមត្ថភាព និងអនាគត។' : 'Providing opportunities for family members to develop their potential and future.' }}</span>
              </div>
            </div>

            <div class="pillar-row">
              <div class="pillar-bullet-num">5</div>
              <div class="pillar-text">
                <strong>{{ lang === 'km' ? 'ការចែករំលែក និងការថែរក្សា' : 'Sharing & Caring' }}</strong>
                <span class="pillar-sep">—</span>
                <span>{{ lang === 'km' ? 'បង្កើតទំនាក់ទំនងល្អតាមរយៈការចែករំលែកពេលវេលា ចំណេះដឹង និងធនធាន។' : 'Building good relationships through sharing time, knowledge, and resources.' }}</span>
              </div>
            </div>
          </div>
        </section>

        <!-- 4. Mottos / Slogans Section -->
        <section class="mottos-section">
          <div class="mottos-grid">
            <div class="motto-card">
              <div class="motto-icon-wrap">
                <Sparkles size="18" />
              </div>
              <p class="motto-text">
                {{ lang === 'km' 
                  ? '«មានសំបុក មានភាពកក់ក្តៅ មានសុភមង្គល»' 
                  : '“Having a nest, having warmth, having happiness”' 
                }}
              </p>
            </div>

            <div class="motto-card">
              <div class="motto-icon-wrap">
                <Sparkles size="18" />
              </div>
              <p class="motto-text">
                {{ lang === 'km' 
                  ? '«សំបុករឹងមាំ គ្រួសាររីកចម្រើន»' 
                  : '“A strong nest, a flourishing family”' 
                }}
              </p>
            </div>

            <div class="motto-card">
              <div class="motto-icon-wrap">
                <Sparkles size="18" />
              </div>
              <p class="motto-text">
                {{ lang === 'km' 
                  ? '«កក់ក្តៅក្នុងគ្រួសារ សុខដុមរមនាក្នុងជីវិត»' 
                  : '“Warmth in family, harmony in life”' 
                }}
              </p>
            </div>

            <div class="motto-card">
              <div class="motto-icon-wrap">
                <Sparkles size="18" />
              </div>
              <p class="motto-text">
                {{ lang === 'km' 
                  ? '«ស្រឡាញ់ ថែរក្សា និងរីកចម្រើនជាមួយគ្នា»' 
                  : '“Love, care, and grow together”' 
                }}
              </p>
            </div>
          </div>
        </section>

        <!-- 5. Pre & Post Marriage Life Section -->
        <section class="marriage-stages-section">
          <div class="stages-header-card">
            <span class="sub-motto">{{ lang === 'km' ? 'មង្គលការគូព្រេងព្រឹទ្ធ · KOU PRENG PRET' : 'WEDDING CELEBRATION & MARRIAGE ENRICHMENT' }}</span>
            <h2 class="stages-main-title">
              {{ lang === 'km' 
                ? 'ពីការត្រៀមលក្ខណៈមុនថ្ងៃរៀបការ ថ្ងៃមង្គលការ ដល់ការកសាងជីវិតគូក្រោយថ្ងៃមង្គលការ' 
                : 'Wedding Celebration & Marriage Enrichment' 
              }}
            </h2>
            <p class="stages-intro-desc">
              {{ lang === 'km'
                ? 'លក្ខណៈពិសេសរបស់មង្គលការគូព្រេងព្រឹទ្ធ KouPrenGPret Wedding Collection គឺការភ្ជាប់សេវារៀបចំពិធីមង្គលការជាមួយកម្មវិធីអភិវឌ្ឍជីវិតគូ ដែលមានការរៀបចំពិសេសពីរដំណាក់កាល គឺមុនថ្ងៃរៀបការ និងក្រោយថ្ងៃរៀបការ។'
                : 'The early years of marriage bring plenty of firsts, from finding a routine at home to making bigger decisions about money, family and the future. Our programmes give you space to have those conversations and practise handling those decisions together.'
              }}
            </p>
          </div>

          <!-- Dual Columns: Pre & Post Marriage -->
          <div class="stages-grid">
            <!-- Stage 1: Pre-Marriage -->
            <div class="stage-card pre-stage">
              <div class="stage-card-top">
                <span class="stage-tag">{{ lang === 'km' ? 'ដំណាក់កាលទី ១' : 'STAGE 1' }}</span>
                <h3 class="stage-title">
                  {{ lang === 'km' ? 'ក. ការបណ្តុះបណ្តាលមុនរៀបការ' : 'Before the wedding' }}
                </h3>
                <span class="stage-subtitle">{{ lang === 'km' ? 'Pre-Marriage Preparation' : 'Prepare for marriage' }}</span>
              </div>
              <ul class="stage-checklist">
                <li v-if="lang === 'km'"><Check size="16" class="bullet-ico" /><span>ស្វែងយល់ពីខ្លួនឯង និងដៃគូឱ្យកាន់តែច្បាស់។</span></li>
                <li v-else><Check size="16" class="bullet-ico" /><span>Get to know each other better by talking about what you value and what you each expect from married life.</span></li>

                <li v-if="lang === 'km'"><Check size="16" class="bullet-ico" /><span>ហ្វឹកហាត់ការប្រាស្រ័យទាក់ទង និងការស្តាប់គ្នាដោយយល់ចិត្ត។</span></li>
                <li v-else><Check size="16" class="bullet-ico" /><span>Practise speaking openly, listening with empathy and managing emotions during difficult conversations.</span></li>

                <li v-if="lang === 'km'"><Check size="16" class="bullet-ico" /><span>សិក្សាអំពីតួនាទី និងការទទួលខុសត្រូវក្នុងជីវិតអាពាហ៍ពិពាហ៍ ឬ វិជ្ជាមេផ្ទះ។</span></li>
                <li v-else><Check size="16" class="bullet-ico" /><span>Agree on how you’ll share household responsibilities and support each other.</span></li>

                <li v-if="lang === 'km'"><Check size="16" class="bullet-ico" /><span>រៀនគ្រប់គ្រងអារម្មណ៍ និងដោះស្រាយការខ្វែងគំនិតដោយការគោរពគ្នា។</span></li>
                <li v-else><Check size="16" class="bullet-ico" /><span>Talk about money, make a financial plan and set goals for your family.</span></li>

                <li v-if="lang === 'km'"><Check size="16" class="bullet-ico" /><span>រៀបចំផែនការហិរញ្ញវត្ថុ និងកំណត់គោលដៅគ្រួសាររួមគ្នា។</span></li>
                <li v-else><Check size="16" class="bullet-ico" /><span>Recognise early signs of strain and learn how to raise concerns before they build.</span></li>

                <li v-if="lang === 'km'"><Check size="16" class="bullet-ico" /><span>ស្វែងយល់ពីសញ្ញាគ្រោះថ្នាក់នៃជីវិតគូ និងចៀសផុតពីហានិភ័យនៃការបែកបាក់ លែងលះ។</span></li>
              </ul>
            </div>

            <!-- Stage 2: Post-Marriage -->
            <div class="stage-card post-stage">
              <div class="stage-card-top">
                <span class="stage-tag post-tag">{{ lang === 'km' ? 'ដំណាក់កាលទី ២' : 'STAGE 2' }}</span>
                <h3 class="stage-title">
                  {{ lang === 'km' ? 'ខ. ការបន្តអភិវឌ្ឍជីវិតគូក្រោយរៀបការ' : 'After the wedding' }}
                </h3>
                <span class="stage-subtitle">{{ lang === 'km' ? 'Post-Marriage Enrichment' : 'Grow together' }}</span>
              </div>
              <ul class="stage-checklist">
                <li v-if="lang === 'km'"><Check size="16" class="bullet-ico" /><span>ពង្រឹងទំនាក់ទំនង និងថែរក្សាចំណងស្នេហា។</span></li>
                <li v-else><Check size="16" class="bullet-ico" /><span>Make time for each other as life gets busier.</span></li>

                <li v-if="lang === 'km'"><Check size="16" class="bullet-ico" /><span>សម្របខ្លួនក្នុងការរស់នៅរួមគ្នាដោយការយោគយល់។</span></li>
                <li v-else><Check size="16" class="bullet-ico" /><span>Find routines that work for both of you as you settle into married life.</span></li>

                <li v-if="lang === 'km'"><Check size="16" class="bullet-ico" /><span>ដោះស្រាយបញ្ហាប្រចាំថ្ងៃដោយភាពចាស់ទុំ និងការគោរពគ្នា។</span></li>
                <li v-else><Check size="16" class="bullet-ico" /><span>Work through everyday disagreements with patience and mutual respect.</span></li>

                <li v-if="lang === 'km'"><Check size="16" class="bullet-ico" /><span>រួមគ្នាគ្រប់គ្រងកិច្ចការគ្រួសារ និងហិរញ្ញវត្ថុ។</span></li>
                <li v-else><Check size="16" class="bullet-ico" /><span>Share household responsibilities and manage your finances as circumstances change.</span></li>

                <li v-if="lang === 'km'"><Check size="16" class="bullet-ico" /><span>កំណត់គោលដៅ និងរៀបចំផែនការអនាគតរួមគ្នា។</span></li>
                <li v-else><Check size="16" class="bullet-ico" /><span>Revisit your goals and make plans for the future you both want.</span></li>
              </ul>
            </div>
          </div>

          <!-- Consultation & Contact Info Box -->
          <div class="wedding-talk-banner">
            <div class="talk-banner-content">
              <h4 class="talk-banner-title">
                {{ lang === 'km' ? 'រៀបចំថ្ងៃមង្គលការ និងជីវិតគូរបស់អ្នកជាមួយយើង' : 'Let’s talk about your wedding' }}
              </h4>
              <p class="talk-banner-desc">
                {{ lang === 'km'
                  ? 'សម្រាប់ព័ត៌មានបន្ថែម សូមទំនាក់ទំនងលេខទូរស័ព្ទ ឬ មកសាកសួរព័ត៌មានដោយផ្ទាល់នៅកោះស្លាកែត ស្ទូឌីយោ ឬ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (HDC)។ យើងរីករាយជួយអ្នករៀបចំពិធីមង្គលការដ៏ស្រស់ស្អាត និងការកសាងគ្រួសារដ៏កក់ក្តៅ។'
                  : 'Have a date in mind? Still deciding who to invite? Tell us what you’re picturing. We’ll help you explore the package options and explain how our programmes can support you before and after the wedding. Call our team or visit us at Koh Slaket Studios or the Harmony Development Center.'
                }}
              </p>
            </div>
            <div class="talk-banner-actions">
              <a href="tel:012759972" class="phone-call-btn">
                <PhoneCall size="16" />
                <span>012 759 972</span>
              </a>
              <router-link to="/contact" class="visit-btn">
                <MapPin size="16" />
                <span>{{ lang === 'km' ? 'ទាក់ទងមកយើង' : 'Contact Us' }}</span>
              </router-link>
            </div>
          </div>
        </section>

        <!-- 6. Bottom Call to Action -->
        <section class="package-cta-box">
          <div>
            <h4>{{ lang === 'km' ? '«មានសំបុក តែរងារ»' : '«Having a Nest, but Feeling Cold»' }}</h4>
            <p>{{ lang === 'km' ? 'ទំនាក់ទំនងមកកាន់ HDC ដើម្បីទទួលបានព័ត៌មានលម្អិត ឬចុះឈ្មោះចូលរួម' : 'Contact HDC for detailed consultation or to enroll in the program' }}</p>
          </div>
          <button 
            @click="openInquiryModal({ title: (lang === 'km' ? '«មានសំបុក តែរងារ»' : '«Having a Nest, but Feeling Cold»'), type: 'package' })" 
            class="cta-enroll-btn"
          >
            <Send size="16" />
            <span>{{ lang === 'km' ? 'ចុះឈ្មោះ ឬសាកសួរព័ត៌មាន' : 'Inquire / Enroll Now' }}</span>
          </button>
        </section>
      </article>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { 
  Heart, 
  Sparkles, 
  Send,
  Check,
  PhoneCall,
  MapPin
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();
</script>

<style scoped>
.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: var(--text-muted);
  margin-bottom: 14px;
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
  padding: 4px 12px;
  background: #fef2f2;
  color: var(--accent-red);
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 10px;
  border: 1px solid rgba(239, 68, 68, 0.2);
}
.package-title {
  font-size: 1.8rem;
  font-weight: 800;
  color: var(--primary-blue);
  line-height: 1.35;
  margin: 0;
}
.gold-divider {
  width: 60px;
  height: 3px;
  background: var(--accent-gold);
  border-radius: 2px;
  margin-top: 14px;
}

/* Core Concept Section */
.core-concept-section {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: var(--radius-md);
  padding: 24px 26px;
  margin-bottom: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
}
.concept-title-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}
.roman-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: var(--primary-blue);
  color: #fff;
  border-radius: 8px;
  font-size: 0.95rem;
  font-weight: 800;
  flex-shrink: 0;
}
.concept-title-wrap h2 {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--primary-blue);
  margin: 0;
}
.concept-lead-text {
  font-size: 1rem;
  color: var(--text-main);
  line-height: 1.7;
  margin: 0 0 20px 0;
  font-weight: 500;
  background: #f8fafc;
  padding: 14px 18px;
  border-left: 4px solid var(--primary-blue);
  border-radius: 4px;
}

/* Pillars List */
.pillars-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.pillar-row {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 14px 16px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
  border: 1px solid #edf2f7;
  transition: transform var(--transition-fast), border-color var(--transition-fast);
}
.pillar-row:hover {
  transform: translateX(4px);
  border-color: #cbd5e1;
  background: #f1f5f9;
}
.pillar-bullet-num {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #e0f2fe;
  color: #0284c7;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  font-weight: 700;
  flex-shrink: 0;
  margin-top: 2px;
}
.pillar-text {
  font-size: 0.95rem;
  line-height: 1.65;
  color: var(--text-secondary);
}
.pillar-text strong {
  color: var(--primary-blue);
  font-weight: 700;
}
.pillar-sep {
  margin: 0 8px;
  color: #94a3b8;
  font-weight: bold;
}

/* Mottos Section */
.mottos-section {
  margin-bottom: 24px;
}
.mottos-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}
.motto-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 18px;
  background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%);
  border: 1px solid #fde68a;
  border-radius: var(--radius-sm);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
}
.motto-icon-wrap {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: rgba(217, 119, 6, 0.15);
  color: #b45309;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.motto-text {
  font-size: 0.96rem;
  font-weight: 700;
  color: #78350f;
  line-height: 1.5;
  margin: 0;
  font-style: italic;
}

/* Marriage Stages & Enrichment Section */
.marriage-stages-section {
  margin-bottom: 26px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.stages-header-card {
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border: 1px solid #e2e8f0;
  border-left: 4px solid var(--primary-blue);
  border-radius: var(--radius-sm);
  padding: 24px 26px;
}

.stages-header-card .sub-motto {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--accent-red);
  letter-spacing: 0.8px;
  text-transform: uppercase;
  margin-bottom: 8px;
}

.stages-main-title {
  font-family: var(--font-khmer-title);
  font-size: 1.32rem;
  font-weight: 700;
  color: var(--primary-blue);
  line-height: 1.45;
  margin: 0 0 10px 0;
}

.stages-intro-desc {
  font-size: 0.98rem;
  line-height: 1.85;
  color: #334155;
  margin: 0;
}

.stages-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.stage-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: var(--radius-sm);
  padding: 22px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  box-shadow: 0 2px 8px rgba(0, 45, 92, 0.04);
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
}

.stage-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0, 45, 92, 0.08);
}

.pre-stage {
  border-top: 4px solid #0284c7;
}

.post-stage {
  border-top: 4px solid #10b981;
}

.stage-card-top {
  display: flex;
  flex-direction: column;
  gap: 6px;
  border-bottom: 1px solid #f1f5f9;
  padding-bottom: 12px;
}

.stage-tag {
  align-self: flex-start;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 2px 10px;
  border-radius: 12px;
  background: #e0f2fe;
  color: #0369a1;
  letter-spacing: 0.5px;
}

.post-tag {
  background: #d1fae5;
  color: #047857;
}

.stage-title {
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
  line-height: 1.4;
}

.stage-subtitle {
  font-size: 0.85rem;
  font-weight: 600;
  color: #64748b;
}

.stage-checklist {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.stage-checklist li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 0.92rem;
  line-height: 1.65;
  color: #334155;
}

.bullet-ico {
  color: #10b981;
  flex-shrink: 0;
  margin-top: 4px;
}

.pre-stage .bullet-ico {
  color: #0284c7;
}

/* Consultation & Contact Info Banner */
.wedding-talk-banner {
  background: linear-gradient(135deg, #002d5c 0%, #001f3f 100%);
  color: #ffffff;
  border-radius: var(--radius-sm);
  padding: 24px 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;
}

.talk-banner-content {
  flex: 1;
  min-width: 280px;
}

.talk-banner-title {
  font-family: var(--font-khmer-title);
  font-size: 1.25rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 8px 0;
}

.talk-banner-desc {
  font-size: 0.95rem;
  line-height: 1.75;
  color: #f1f5f9 !important;
  opacity: 1 !important;
  margin: 0;
}

.talk-banner-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.phone-call-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #d4af37;
  color: #002d5c;
  font-weight: 700;
  font-size: 0.92rem;
  padding: 10px 18px;
  border-radius: var(--radius-sm);
  text-decoration: none;
  transition: background var(--transition-fast);
}

.phone-call-btn:hover {
  background: #b8860b;
  color: #ffffff;
}

.visit-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  font-weight: 600;
  font-size: 0.92rem;
  padding: 10px 18px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: var(--radius-sm);
  text-decoration: none;
  transition: background var(--transition-fast);
}

.visit-btn:hover {
  background: rgba(255, 255, 255, 0.25);
}

/* Bottom CTA */
.package-cta-box {
  padding: 22px 26px;
  background: #ffffff;
  border-radius: var(--radius-sm);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  border: 1px solid #cbd5e1;
  border-left: 4px solid var(--accent-red);
  box-shadow: 0 2px 10px rgba(0, 45, 92, 0.05);
}
.package-cta-box h4 {
  font-size: 1.15rem;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
  font-weight: 700;
}
.package-cta-box p {
  font-size: 0.92rem;
  color: #334155 !important;
  opacity: 1 !important;
  margin: 0;
}
.cta-enroll-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 22px;
  background: var(--accent-red);
  color: #fff;
  border: none;
  border-radius: var(--radius-sm);
  font-weight: 700;
  font-size: 0.88rem;
  cursor: pointer;
  transition: background var(--transition-fast), transform var(--transition-fast);
}
.cta-enroll-btn:hover {
  background: var(--accent-red-hover);
  transform: translateY(-1px);
}

@media (max-width: 768px) {
  .stages-grid {
    grid-template-columns: 1fr;
  }
  .wedding-talk-banner {
    padding: 20px 18px;
    flex-direction: column;
    align-items: flex-start;
  }
  .talk-banner-actions {
    width: 100%;
  }
  .phone-call-btn,
  .visit-btn {
    flex: 1;
    justify-content: center;
  }
  .mottos-grid {
    grid-template-columns: 1fr;
  }
  .package-title {
    font-size: 1.45rem;
  }
  .core-concept-section {
    padding: 18px 16px;
  }
}
</style>

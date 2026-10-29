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

        <!-- 5. Bottom Call to Action -->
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
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { 
  Heart, 
  Sparkles, 
  Send 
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

/* Bottom CTA */
.package-cta-box {
  padding: 20px 24px;
  background: linear-gradient(135deg, #eff6ff 0%, #ecfdf5 100%);
  border-radius: var(--radius-sm);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  border: 1px solid #e0f2fe;
}
.package-cta-box h4 {
  font-size: 1.05rem;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
  font-weight: 700;
}
.package-cta-box p {
  font-size: 0.85rem;
  color: var(--text-secondary);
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

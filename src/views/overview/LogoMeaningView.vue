<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box logo-meaning-article">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/overview">{{ t.overview.title }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ t.overview.logo?.title || (lang === 'km' ? 'អត្ថន័យនៃនិមិត្តសញ្ញា' : 'Symbol Meaning') }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="logo-header-section">
          <div class="header-badge-row">
            <span class="royal-tag">
              <Sparkles size="13" class="gold-sparkle" />
              <span>{{ t.overview.logo?.badge || (lang === 'km' ? 'អត្តសញ្ញាណស្ថាប័ន HDC' : 'HDC INSTITUTIONAL EMBLEM') }}</span>
            </span>
            <span class="slogan-micro-tag">COUPLE • CAREER • FAMILY</span>
          </div>
          
          <h1 class="logo-main-title">{{ t.overview.logo?.title }}</h1>
          <p class="logo-main-subtitle">{{ t.overview.logo?.subtitle }}</p>
        </header>

        <!-- 3. Majestic Hero Emblem Showcase Card (Logo on Top, Text Formatted as Flowing Paragraphs) -->
        <section class="emblem-showcase-card">
          <!-- Top Stage: Centered Royal Emblem Presentation -->
          <div class="emblem-center-stage">
            <div class="emblem-disc-pedestal">
              <img 
                :src="t.overview.logo?.logoImage || '/images/logo.png'" 
                alt="KouPrenGPret Official Emblem" 
                class="emblem-main-img"
              />
            </div>
            <div class="emblem-titles-wrap">
              <h2 class="emblem-hero-khmer">គូព្រេងព្រឹទ្ធ (KouPrenGPret)</h2>
              <div class="emblem-badge-capsule">
                <Sparkles size="13" class="gold-sparkle" />
                <span>{{ lang === 'km' ? 'និមិត្តសញ្ញាផ្លូវការ • ស្លឹកសត្តបណ្ណ នៃសុខដុមរមនា' : 'Official Emblem • Sattapanna Leaf of Harmony' }}</span>
              </div>
            </div>
          </div>

          <!-- Divider with subtle gold accent -->
          <div class="emblem-stage-divider">
            <span class="divider-dot"></span>
          </div>

          <!-- Text Body Formatted as Rich, Legible Flowing Paragraphs -->
          <div class="emblem-narrative-article">
            <!-- Section Subheading -->
            <div class="narrative-heading-row">
              <span class="narrative-tag">
                <Leaf size="14" />
                <span>{{ lang === 'km' ? 'ការបំផុសគំនិត និងទស្សនវិស័យស្ថាប័ន' : 'Inspiration & Institutional Vision' }}</span>
              </span>
            </div>

            <!-- Paragraph 1: Source of Inspiration (Sattapanna Leaf) -->
            <p class="narrative-para lead-para">
              {{ t.overview.logo?.inspirationIntro }}
            </p>

            <!-- Paragraph 2: Institutional Vision & Mission of HDC -->
            <p class="narrative-para">
              {{ t.overview.logo?.visionStatement }}
            </p>

            <!-- Highlight Quote Callout (Zero-Border Clean Style) -->
            <blockquote class="narrative-callout-quote">
              <p class="callout-statement">
                {{ lang === 'km'
                  ? '«ការរីកចម្រើនប្រកបដោយតុល្យភាពក្នុងផ្នែកទាំងបី (ស្វាមីភរិយា • អាជីព • គ្រួសារ) គឺជាគ្រឹះដ៏រឹងមាំ និងជាមូលដ្ឋានសម្រាប់ការកសាងជីវិតប្រកបដោយអត្ថន័យ ស្ថិរភាព និងសុភមង្គលពិតប្រាកដ។»'
                  : '“Balanced growth across the three pillars (Couple • Career • Family) serves as the enduring foundation for a meaningful, stable, and truly fulfilling life.”'
                }}
              </p>
            </blockquote>

            <!-- Bottom Three Pillars Ribbon -->
            <div class="three-pillars-indicator-row">
              <span class="indicator-lead">{{ lang === 'km' ? 'សសរស្តម្ភទាំង ៣ នៃជីវិត៖' : 'Three Core Pillars:' }}</span>
              <div class="indicator-pills-list">
                <div class="pillar-chip chip-couple">
                  <Heart size="14" />
                  <span>Couple • ស្វាមីភរិយា</span>
                </div>
                <div class="pillar-chip chip-career">
                  <Briefcase size="14" />
                  <span>Career • អាជីព</span>
                </div>
                <div class="pillar-chip chip-family">
                  <Home size="14" />
                  <span>Family • គ្រួសារ</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 3.5. Historic Logo Origin & Tree Milestone Section -->
        <section v-if="t.overview.logo?.history" class="logo-history-section">
          <!-- Section Title & Tagline -->
          <div class="section-title-wrap">
            <span class="section-pre-tag">
              <History size="13" />
              <span>{{ lang === 'km' ? 'ប្រវត្តិនៃការកកើត និងដំណើរការរចនា' : 'HISTORY & LOGO DEVELOPMENT' }}</span>
            </span>
            <h2 class="section-heading">{{ t.overview.logo?.history?.title }}</h2>
            <div class="tagline-pill-row">
              <span class="tagline-badge-en">"{{ t.overview.logo?.history?.tagline }}"</span>
              <span class="tagline-badge-km">«{{ t.overview.logo?.history?.taglineKhmer }}»</span>
            </div>
          </div>

          <!-- 1. Origin Narrative (Full-width, clean typography, left-aligned) -->
          <div class="history-story-flow-card">
            <div class="history-lead-badge">
              <Sparkles size="14" class="gold-sparkle" />
              <span>{{ t.overview.logo?.history?.subtitle }}</span>
            </div>

            <div class="history-paragraphs">
              <p v-for="(para, pIdx) in t.overview.logo?.history?.originStory" :key="pIdx" class="history-para">
                {{ para }}
              </p>
            </div>

            <!-- Name Etymology: គូព្រេង + ព្រឹទ្ធ ➔ គូព្រេងព្រឹទ្ធ (Synthesis Formula) -->
            <div v-if="t.overview.logo?.history?.nameOrigin" class="name-etymology-box">
              <div class="etymology-header">
                <Bookmark size="16" class="etymology-icon" />
                <h4 class="etymology-title-text">{{ t.overview.logo?.history?.nameOrigin?.title }}</h4>
              </div>

              <!-- Two Root Elements Side-by-Side (Comfortable Breathing Room) -->
              <div class="etymology-roots-row">
                <!-- Root 1: គូព្រេង -->
                <div class="etymology-card root-couple-card">
                  <div class="etymology-word-row">
                    <span class="etymology-badge-dot dot-crimson"></span>
                    <strong class="etymology-word-title">{{ t.overview.logo?.history?.nameOrigin?.elements[0]?.word }}</strong>
                  </div>
                  <p class="etymology-desc">{{ t.overview.logo?.history?.nameOrigin?.elements[0]?.meaning }}</p>
                </div>

                <!-- Plus Connector -->
                <div class="etymology-plus-sign" aria-hidden="true">+</div>

                <!-- Root 2: ព្រឹទ្ធ -->
                <div class="etymology-card root-wisdom-card">
                  <div class="etymology-word-row">
                    <span class="etymology-badge-dot dot-navy"></span>
                    <strong class="etymology-word-title">{{ t.overview.logo?.history?.nameOrigin?.elements[1]?.word }}</strong>
                  </div>
                  <p class="etymology-desc">{{ t.overview.logo?.history?.nameOrigin?.elements[1]?.meaning }}</p>
                </div>
              </div>

              <!-- Grand Synthesis Card (Full Width, Royal Gold Accent) -->
              <div class="etymology-synthesis-card">
                <div class="synthesis-badge-row">
                  <span class="synthesis-pill">
                    <Sparkles size="13" class="gold-sparkle" />
                    <span>{{ lang === 'km' ? 'ការរួមបញ្ចូលគ្នានៃអត្តសញ្ញាណ' : 'Brand Synthesis' }}</span>
                  </span>
                  <span class="synthesis-title-word">{{ t.overview.logo?.history?.nameOrigin?.elements[2]?.word }}</span>
                </div>
                <blockquote class="synthesis-meaning-quote">
                  «{{ t.overview.logo?.history?.nameOrigin?.elements[2]?.meaning }}»
                </blockquote>
              </div>
            </div>
          </div>

          <!-- 2. Historic Milestone Showcase Card (Royal Commemorative Plaque - Inspired by Official PDF Page 8) -->
          <div class="tree-milestone-banner">
            <div class="milestone-photo-side">
              <img 
                :src="t.overview.logo?.history?.treeMilestone?.image || '/images/sattapanna-tree.webp'" 
                alt="Sattapanna Tree planted at HDC" 
                class="milestone-banner-img"
                loading="lazy"
              />
            </div>

            <div class="milestone-details-side">
              <div class="milestone-header-line">
                <span class="milestone-gold-date">Monday, 26th October 2026</span>
               
              </div>
              
              <div class="milestone-inscription-card">
                <p class="milestone-km-quote">
                  {{ t.overview.logo?.history?.treeMilestone?.quote || 'ដើមសត្តបណ្ណៈបានដាំនៅមជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា នៅថ្ងៃទី២៦ ខែតុលា ឆ្នាំ២០២៦ នៅវេលាម៉ោង 3:45PM' }}
                </p>
                <p class="milestone-en-quote">
                  {{ t.overview.logo?.history?.treeMilestone?.quoteEn || 'The Sattapanna tree was planted at the Harmony Development Center on October 26, 2026, at 3:45 PM.' }}
                </p>
              </div>

              <div class="milestone-monument-note">
                <Sparkles size="15" class="gold-sparkle" />
                <span>{{ t.overview.logo?.history?.treeMilestone?.desc }}</span>
              </div>
            </div>
          </div>
        </section>

        <!-- 4. Three Leaves Showcase (Pillars Breakdown) -->
        <section class="leaves-breakdown-section">
          <div class="section-title-wrap">
            <span class="section-pre-tag">
              <Layers size="13" />
              <span>{{ lang === 'km' ? 'សសរស្តម្ភសំខាន់នៃជីវិត' : 'THREE PILLARS OF LIFE' }}</span>
            </span>
            <h2 class="section-heading">{{ t.overview.logo?.pillarsTitle }}</h2>
            <p class="section-caption">{{ t.overview.logo?.pillarsIntro }}</p>
          </div>

          <div class="leaves-cards-container">
            <!-- 1. Couple (Crimson) -->
            <div class="leaf-pillar-card card-couple">
              <div class="leaf-card-ribbon ribbon-couple">
                <Heart size="16" />
                <span>{{ t.overview.logo?.pillars[0]?.colorName }}</span>
              </div>
              <div class="leaf-card-content">
                <h3 class="leaf-card-title">{{ t.overview.logo?.pillars[0]?.name }}</h3>
                <span class="leaf-tagline">{{ t.overview.logo?.pillars[0]?.tag }}</span>
                <p class="leaf-detail-p">{{ t.overview.logo?.pillars[0]?.desc }}</p>
              </div>
              <div class="leaf-card-footer">
                <span class="pillar-symbol-dot dot-couple"></span>
                <span>{{ lang === 'km' ? 'គ្រឹះសេចក្តីស្រឡាញ់ & សុភមង្គល' : 'Foundation of Love' }}</span>
              </div>
            </div>

            <!-- 2. Career (Navy) -->
            <div class="leaf-pillar-card card-career">
              <div class="leaf-card-ribbon ribbon-career">
                <Briefcase size="16" />
                <span>{{ t.overview.logo?.pillars[1]?.colorName }}</span>
              </div>
              <div class="leaf-card-content">
                <h3 class="leaf-card-title">{{ t.overview.logo?.pillars[1]?.name }}</h3>
                <span class="leaf-tagline">{{ t.overview.logo?.pillars[1]?.tag }}</span>
                <p class="leaf-detail-p">{{ t.overview.logo?.pillars[1]?.desc }}</p>
              </div>
              <div class="leaf-card-footer">
                <span class="pillar-symbol-dot dot-career"></span>
                <span>{{ lang === 'km' ? 'គ្រឹះវិជ្ជាជីវៈ & ទំនួលខុសត្រូវ' : 'Professional Excellence' }}</span>
              </div>
            </div>

            <!-- 3. Family (Emerald Green) -->
            <div class="leaf-pillar-card card-family">
              <div class="leaf-card-ribbon ribbon-family">
                <Home size="16" />
                <span>{{ t.overview.logo?.pillars[2]?.colorName }}</span>
              </div>
              <div class="leaf-card-content">
                <h3 class="leaf-card-title">{{ t.overview.logo?.pillars[2]?.name }}</h3>
                <span class="leaf-tagline">{{ t.overview.logo?.pillars[2]?.tag }}</span>
                <p class="leaf-detail-p">{{ t.overview.logo?.pillars[2]?.desc }}</p>
              </div>
              <div class="leaf-card-footer">
                <span class="pillar-symbol-dot dot-family"></span>
                <span>{{ lang === 'km' ? 'គ្រឹះសុខុមាលភាព & ក្តីសង្ឃឹម' : 'Nurturing & Hope' }}</span>
              </div>
            </div>
          </div>

          <!-- Bottom Pillars Conclusion Callout -->
          <div class="pillars-harmony-banner">
            <div class="harmony-icon-wrap">
              <CheckCircle2 size="22" />
            </div>
            <p class="harmony-banner-text">
              {{ t.overview.logo?.pillarsConclusion }}
            </p>
          </div>
        </section>

        <!-- 5. Five Detailed In-Depth Symbolic Meanings -->
        <section class="in-depth-meanings-section">
          <div class="section-title-wrap">
            <span class="section-pre-tag">
              <Award size="13" />
              <span>{{ lang === 'km' ? 'ទស្សនវិជ្ជាស៊ីជម្រៅទាំង ៥' : '5 CORE PHILOSOPHIES' }}</span>
            </span>
            <h2 class="section-heading">{{ lang === 'km' ? 'ការបកស្រាយអត្ថន័យ និងទស្សនវិជ្ជាសញ្ញា' : 'In-Depth Symbolic Interpretation' }}</h2>
          </div>

          <div class="meanings-timeline-list">
            
            <!-- Point 1: Three Leaves -->
            <div class="timeline-meaning-card">
              <div class="tm-card-header">
                <div class="tm-icon-disc">
                  <Leaf size="18" />
                </div>
                <div class="tm-title-meta-wrap">
                  <span class="tm-meta-sub">{{ t.overview.logo?.points[0]?.subTitle }}</span>
                  <h3 class="tm-title">{{ t.overview.logo?.points[0]?.title }}</h3>
                </div>
              </div>
              <p class="tm-para">{{ t.overview.logo?.points[0]?.content }}</p>
            </div>

            <!-- Point 2: One Shared Stem -->
            <div class="timeline-meaning-card">
              <div class="tm-card-header">
                <div class="tm-icon-disc">
                  <Compass size="18" />
                </div>
                <div class="tm-title-meta-wrap">
                  <span class="tm-meta-sub">{{ t.overview.logo?.points[1]?.subTitle }}</span>
                  <h3 class="tm-title">{{ t.overview.logo?.points[1]?.title }}</h3>
                </div>
              </div>
              <p class="tm-para">{{ t.overview.logo?.points[1]?.content }}</p>

              <!-- Interconnected Triangle Support Chips -->
              <div class="tm-support-grid">
                <div class="support-chip-item">
                  <span class="support-dot red-dot"></span>
                  <span>{{ lang === 'km' ? 'ទំនាក់ទំនងស្វាមីភរិយារឹងមាំ ➔ ផ្តល់កម្លាំងចិត្តដល់ការងារ' : 'Strong marital bond ➔ Empowers professional courage' }}</span>
                </div>
                <div class="support-chip-item">
                  <span class="support-dot blue-dot"></span>
                  <span>{{ lang === 'km' ? 'អាជីពដែលមានស្ថិរភាព ➔ គាំទ្រជីវភាពគ្រួសារ' : 'Stable career ➔ Sustains family livelihood' }}</span>
                </div>
                <div class="support-chip-item">
                  <span class="support-dot green-dot"></span>
                  <span>{{ lang === 'km' ? 'គ្រួសារដែលមានភាពកក់ក្តៅ ➔ ជាប្រភពកម្លាំងសម្រាប់បុគ្គលម្នាក់ៗ' : 'Warm family ➔ Fuels personal individual growth' }}</span>
                </div>
              </div>
            </div>

            <!-- Point 3: Wisdom & Guidance (Palm Leaf / Sleuk Rith) -->
            <div class="timeline-meaning-card highlight-card">
              <div class="tm-card-header">
                <div class="tm-icon-disc">
                  <BookOpen size="18" />
                </div>
                <div class="tm-title-meta-wrap">
                  <span class="tm-meta-sub">{{ t.overview.logo?.points[2]?.subTitle }}</span>
                  <h3 class="tm-title">{{ t.overview.logo?.points[2]?.title }}</h3>
                </div>
              </div>
              <p class="tm-para">{{ t.overview.logo?.points[2]?.content }}</p>
              
              <!-- Palm-Leaf Heritage Box -->
              <div class="palm-leaf-heritage-card">
                <div class="heritage-icon-disc">
                  <BookOpen size="18" />
                </div>
                <div class="heritage-text">
                  <strong>{{ lang === 'km' ? 'មរតកប្រពៃណីនៃការកត់ត្រាចំណេះដឹងលើ «ស្លឹករឹត»' : 'Honoring Cambodian Palm-Leaf Manuscript Tradition' }}</strong>
                  <p>{{ lang === 'km' ? 'ស្លឹកឈើផ្សារភ្ជាប់នឹងធម្មជាតិ និងរំឭកដល់ការចារចំណេះដឹងលើស្លឹករឹត បង្ហាញពីតម្លៃនៃការសិក្សា ការឆ្លុះបញ្ចាំង និងការទទួលបានការណែនាំដ៏ត្រឹមត្រូវពីអ្នកជំនាញ។' : 'Evoking the preservation of sacred wisdom upon Sleuk Rith, representing lifelong learning, contemplation, and trusted guidance.' }}</p>
                </div>
              </div>
            </div>

            <!-- Point 4: Growth & Strength -->
            <div class="timeline-meaning-card">
              <div class="tm-card-header">
                <div class="tm-icon-disc">
                  <Layers size="18" />
                </div>
                <div class="tm-title-meta-wrap">
                  <span class="tm-meta-sub">{{ t.overview.logo?.points[3]?.subTitle }}</span>
                  <h3 class="tm-title">{{ t.overview.logo?.points[3]?.title }}</h3>
                </div>
              </div>
              <p class="tm-para">{{ t.overview.logo?.points[3]?.content }}</p>
            </div>

            <!-- Point 5: Golden Ring of Unity & Harmony -->
            <div class="timeline-meaning-card gold-border-card">
              <div class="tm-card-header">
                <div class="tm-icon-disc gold-disc-glow">
                  <CircleDot size="18" />
                </div>
                <div class="tm-title-meta-wrap">
                  <span class="tm-meta-sub gold-sub">{{ t.overview.logo?.points[4]?.subTitle }}</span>
                  <h3 class="tm-title">{{ t.overview.logo?.points[4]?.title }}</h3>
                </div>
              </div>
              <p class="tm-para">{{ t.overview.logo?.points[4]?.content }}</p>
            </div>

          </div>
        </section>

        <!-- 6. Grand Overall Proclamation & Motto Card -->
        <section class="grand-proclamation-card">
          <div class="proclamation-inner-container">
            <div class="proclamation-emblem-badge">
              <ShieldCheck size="24" />
            </div>
            <h3 class="proclamation-title">{{ t.overview.logo?.summary?.title }}</h3>
            <p class="proclamation-body-text">
              {{ t.overview.logo?.summary?.content }}
            </p>

            <div class="proclamation-quote-frame">
              <div class="frame-gold-border"></div>
              <blockquote class="proclamation-motto">
                {{ t.overview.logo?.summary?.motto }}
              </blockquote>
              <div class="proclamation-pillars-tag">
                <span>{{ t.overview.logo?.summary?.pillars }}</span>
              </div>
              <div class="frame-gold-border"></div>
            </div>
          </div>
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
  Sparkles, 
  Leaf, 
  CircleDot, 
  Compass, 
  Layers, 
  Heart, 
  Briefcase, 
  Home, 
  CheckCircle2, 
  Award, 
  BookOpen, 
  ShieldCheck, 
  Target, 
  ArrowRight,
  History,
  Calendar,
  TreePine,
  Bookmark
} from 'lucide-vue-next';

const { t, lang } = useLanguage();
</script>

<style scoped>
/* Main Container */
.logo-meaning-article {
  padding: 36px 40px 48px;
  background: #ffffff;
  border-radius: var(--radius-md);
  box-shadow: 0 4px 20px rgba(0, 45, 92, 0.05);
  border: none;
}

/* 1. Breadcrumb */
.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.88rem;
  color: var(--text-muted);
  margin-bottom: 24px;
}
.breadcrumb-trail a {
  color: var(--primary-blue);
  text-decoration: none;
  font-weight: 500;
  transition: color var(--transition-fast);
}
.breadcrumb-trail a:hover {
  color: var(--accent-gold);
}
.crumb-sep {
  color: #c4b9a8;
}
.active-crumb {
  color: var(--text-main);
  font-weight: 600;
}

/* 2. Header Section */
.logo-header-section {
  margin-bottom: 32px;
}
.header-badge-row {
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 12px;
  margin-bottom: 12px;
}
.royal-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f7f1e6;
  color: #8c672b;
  border: none;
  padding: 5px 14px;
  border-radius: 20px;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  white-space: nowrap;
  flex-shrink: 0;
}
.gold-sparkle {
  color: #BD9350;
  flex-shrink: 0;
}
.slogan-micro-tag {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  color: #81182F;
  white-space: nowrap;
  flex-shrink: 0;
}
.logo-main-title {
  font-family: var(--font-khmer-title);
  font-size: 1.95rem;
  font-weight: 700;
  color: var(--hdc-navy);
  margin-bottom: 8px;
  line-height: 1.35;
}
.logo-main-subtitle {
  font-size: 1.05rem;
  color: #4a5568;
  line-height: 1.6;
  margin-bottom: 16px;
}
.header-gold-line {
  height: 3px;
  width: 80px;
  background: linear-gradient(90deg, #BD9350 0%, rgba(189, 147, 80, 0.2) 100%);
  border-radius: 2px;
}

/* 3. Hero Showcase Card (Centered Top Logo & Flowing Editorial Paragraphs - No Borders) */
.emblem-showcase-card {
  background: transparent;
  border: none;
  padding: 8px 0 32px;
  margin-bottom: 36px;
}

/* Centered Top Stage */
.emblem-center-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}
.emblem-disc-pedestal {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  background: radial-gradient(circle, #ffffff 60%, #faf5ec 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  box-shadow: 0 10px 30px rgba(189, 147, 80, 0.16);
  margin-bottom: 16px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.emblem-disc-pedestal:hover {
  transform: scale(1.03);
  box-shadow: 0 14px 36px rgba(189, 147, 80, 0.22);
}
.emblem-main-img {
  width: 175px;
  height: 175px;
  object-fit: contain;
  filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.06));
}
.emblem-titles-wrap {
  text-align: center;
}
.emblem-hero-khmer {
  font-family: var(--font-khmer-title);
  font-size: 1.55rem;
  font-weight: 700;
  color: var(--hdc-navy);
  margin: 0 0 8px;
  letter-spacing: 0.5px;
}
.emblem-badge-capsule {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #fbf7ef;
  color: #875e1f;
  border: none;
  padding: 6px 20px;
  border-radius: 20px;
  font-size: 0.84rem;
  font-weight: 600;
}

/* Divider Line */
.emblem-stage-divider {
  position: relative;
  height: 1px;
  background: linear-gradient(90deg, transparent 0%, #ecd8b3 25%, #ecd8b3 75%, transparent 100%);
  margin: 28px 0 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.divider-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #BD9350;
  box-shadow: 0 0 10px rgba(189, 147, 80, 0.4);
  border: none;
}

/* Narrative Body as Rich Flowing Paragraphs */
.emblem-narrative-article {
  max-width: 100%;
}
.narrative-heading-row {
  margin-bottom: 16px;
}
.narrative-tag {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  color: #8c672b;
  background: #fbf5e7;
  border: none;
  padding: 5px 16px;
  border-radius: 6px;
  letter-spacing: 0.5px;
}
.narrative-para {
  font-size: 1.05rem;
  line-height: 2.1;
  color: #334155;
  margin: 0 0 18px;
  text-align: justify;
}
.lead-para {
  font-size: 1.08rem;
  color: #1e293b;
  font-weight: 500;
}

/* Callout Quote Box (100% Zero-Border) */
.narrative-callout-quote {
  background: #fbf9f5;
  border: none;
  border-radius: 14px;
  padding: 22px 28px;
  margin: 22px 0 24px;
  text-align: center;
}
.callout-statement {
  font-size: 1.04rem;
  line-height: 2.0;
  color: var(--hdc-navy);
  font-weight: 600;
  margin: 0;
}

/* 3 Pillars Summary Indicator Row */
.three-pillars-indicator-row {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 14px;
  padding-top: 14px;
  border: none;
}
.indicator-lead {
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--hdc-navy);
}
.indicator-pills-list {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}
.pillar-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 0.82rem;
  font-weight: 700;
  border: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.pillar-chip:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}
.chip-couple {
  background: #fdf2f4;
  color: #81182F;
  border: none;
}
.chip-career {
  background: #edf3fa;
  color: #162646;
  border: none;
}
.chip-family {
  background: #edf7f2;
  color: #125535;
  border: none;
}

/* 4. Three Leaves Pillar Breakdown */
.leaves-breakdown-section {
  margin-bottom: 48px;
}
.section-title-wrap {
  margin-bottom: 24px;
}
.section-pre-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #8c672b;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 6px;
}
.section-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--hdc-navy);
  margin-bottom: 6px;
}
.section-caption {
  font-size: 0.96rem;
  color: #4a5568;
  margin: 0;
}

.leaves-cards-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}
.leaf-pillar-card {
  position: relative;
  background: #fbf9f5;
  border-radius: 14px;
  border: none;
  box-shadow: none;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: transform 0.25s ease, background 0.25s ease;
}
.leaf-pillar-card:hover {
  transform: translateY(-3px);
  background: #f7f3eb;
}

.leaf-card-ribbon {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 18px;
  color: #ffffff;
  font-size: 0.85rem;
  font-weight: 700;
}
.ribbon-couple {
  background: linear-gradient(135deg, #991c37 0%, #81182F 100%);
}
.ribbon-career {
  background: linear-gradient(135deg, #1f3661 0%, #162646 100%);
}
.ribbon-family {
  background: linear-gradient(135deg, #176b43 0%, #125535 100%);
}

.leaf-card-content {
  padding: 20px 20px 16px;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}
.leaf-card-title {
  font-family: var(--font-khmer-title);
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--hdc-navy);
  margin-bottom: 4px;
}
.leaf-tagline {
  font-size: 0.82rem;
  font-weight: 600;
  color: #8c672b;
  margin-bottom: 12px;
}
.leaf-detail-p {
  font-size: 0.92rem;
  color: #4a5568;
  line-height: 1.7;
  margin: 0;
}

.leaf-card-footer {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px 14px;
  border-top: none;
  font-size: 0.78rem;
  font-weight: 600;
  color: #718096;
}
.pillar-symbol-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
.dot-couple { background: #81182F; }
.dot-career { background: #162646; }
.dot-family { background: #125535; }

/* Harmony Banner */
.pillars-harmony-banner {
  display: flex;
  align-items: center;
  gap: 16px;
  background: #f5faf7;
  border: none;
  border-radius: 12px;
  padding: 18px 24px;
}
.harmony-icon-wrap {
  color: #125535;
  flex-shrink: 0;
}
.harmony-banner-text {
  font-size: 1rem;
  font-weight: 600;
  color: #0c3e27;
  line-height: 1.6;
  margin: 0;
}

/* 5. In-Depth Meanings */
.in-depth-meanings-section {
  margin-bottom: 48px;
}
.meanings-timeline-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.timeline-meaning-card {
  display: flex;
  flex-direction: column;
  gap: 14px;
  background: #fbf9f5;
  border: none;
  border-radius: 16px;
  padding: 26px 30px;
  box-shadow: none;
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
}
.timeline-meaning-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 45, 92, 0.04);
}
.highlight-card {
  border: none;
}
.gold-border-card {
  border: none;
}

.tm-card-header {
  display: flex;
  align-items: center;
  gap: 16px;
}
.tm-icon-disc {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: #f0e4cf;
  color: #8c672b;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: transform 0.2s ease;
}
.gold-disc-glow {
  background: #ebd4a5;
  border: none;
  color: #875e1f;
}
.tm-title-meta-wrap {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.tm-meta-sub {
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #8c672b;
}
.gold-sub {
  color: #a0721d;
  background: rgba(255, 255, 255, 0.6);
  padding: 2px 8px;
  border-radius: 4px;
  width: fit-content;
}
.tm-title {
  font-family: var(--font-khmer-title);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--hdc-navy);
  line-height: 1.4;
  margin: 0;
}
.tm-para {
  font-size: 0.98rem;
  color: #2d3748;
  line-height: 1.9;
  margin: 0;
  text-align: justify;
}

/* Interconnected Support Grid */
.tm-support-grid {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 10px;
  background: #ffffff;
  border-radius: 10px;
  padding: 14px 18px;
  border: none;
}
.support-chip-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.92rem;
  color: #334155;
}
.support-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}
.red-dot { background: #81182F; }
.blue-dot { background: #162646; }
.green-dot { background: #125535; }

/* Palm Leaf Heritage Card */
.palm-leaf-heritage-card {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  background: #ffffff;
  border: none;
  border-radius: 12px;
  padding: 18px 22px;
  margin-top: 10px;
}
.heritage-icon-disc {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: #f0e2c5;
  color: #795213;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border: none;
}
.heritage-text strong {
  display: block;
  font-size: 0.95rem;
  color: #795213;
  margin-bottom: 4px;
}
.heritage-text p {
  font-size: 0.9rem;
  color: #5c431b;
  line-height: 1.7;
  margin: 0;
}

/* 6. Grand Overall Proclamation Card */
.grand-proclamation-card {
  background: linear-gradient(135deg, #162646 0%, #0c182e 100%);
  color: #ffffff;
  border-radius: 18px;
  padding: 40px 36px;
  margin-bottom: 44px;
  box-shadow: 0 12px 36px rgba(12, 24, 46, 0.25);
  border: none;
}
.proclamation-inner-container {
  max-width: 720px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
.proclamation-emblem-badge {
  width: 58px;
  height: 58px;
  border-radius: 50%;
  background: rgba(189, 147, 80, 0.18);
  border: none;
  color: #BD9350;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
}
.proclamation-title {
  font-family: var(--font-khmer-title);
  font-size: 1.55rem;
  font-weight: 700;
  color: #BD9350;
  margin-bottom: 12px;
}
.proclamation-body-text {
  font-size: 1.05rem;
  line-height: 1.85;
  color: #e2e8f0;
  margin-bottom: 24px;
}
.proclamation-quote-frame {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.frame-gold-border {
  width: 140px;
  height: 1px;
  background: linear-gradient(90deg, transparent, #BD9350, transparent);
}
.proclamation-motto {
  font-family: var(--font-khmer-title);
  font-size: 1.35rem;
  font-weight: 700;
  color: #ffffff;
  line-height: 1.6;
  margin: 0;
  letter-spacing: 0.3px;
}
.proclamation-pillars-tag {
  font-size: 0.92rem;
  font-weight: 700;
  letter-spacing: 2.5px;
  color: #BD9350;
  text-transform: uppercase;
}

/* 7. Related Sections */
.related-sections-wrap {
  border-top: none;
  padding-top: 20px;
}
.related-nav-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--hdc-navy);
  margin-bottom: 18px;
}
.related-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}
.related-nav-card {
  display: flex;
  align-items: center;
  gap: 14px;
  background: #fbfbf9;
  border: none;
  border-radius: 10px;
  padding: 16px 18px;
  text-decoration: none;
  transition: all var(--transition-fast);
}
.related-nav-card:hover {
  background: #f7f5ed;
  border: none;
  transform: translateY(-2px);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.05);
}
.rel-ico {
  color: #BD9350;
  flex-shrink: 0;
}
.rel-text strong {
  display: block;
  font-size: 0.95rem;
  color: var(--hdc-navy);
  margin-bottom: 2px;
}
.rel-text small {
  display: block;
  font-size: 0.8rem;
  color: var(--text-muted);
}
.rel-arrow {
  margin-left: auto;
  color: #adb5bd;
  transition: transform var(--transition-fast);
}
.related-nav-card:hover .rel-arrow {
  transform: translateX(4px);
  color: #BD9350;
}

/* Logo History Section */
.logo-history-section {
  margin-bottom: 52px;
  padding-top: 8px;
}
.tagline-pill-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 8px;
  flex-wrap: wrap;
}
.tagline-badge-en {
  font-size: 0.92rem;
  font-weight: 700;
  color: #BD9350;
  font-style: italic;
  letter-spacing: 0.3px;
}
.tagline-badge-km {
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--hdc-navy);
}

/* 1. History Story Flow Card (Full-width, editorial reading layout) */
.history-story-flow-card {
  background: #ffffff;
  border-radius: var(--radius-md);
  padding: 30px 36px;
  border: 1px solid #f1f5f9;
  box-shadow: 0 4px 18px rgba(0, 45, 92, 0.04);
  margin-top: 24px;
}
.history-lead-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  background: #fdf8ef;
  border-radius: 6px;
  color: #8c672b;
  font-size: 0.88rem;
  font-weight: 600;
  margin-bottom: 20px;
}
.history-paragraphs {
  margin-bottom: 28px;
}
.history-para {
  font-size: 1.02rem;
  line-height: 2.05;
  color: #334155;
  margin-bottom: 18px;
  text-align: left !important;
  word-break: normal;
  letter-spacing: normal;
}
.history-para:last-child {
  margin-bottom: 0;
}

/* Name Etymology: Synthesis Formula Layout (Roots + Culmination) */
.name-etymology-box {
  background: #FAF8F5;
  border-radius: 14px;
  padding: 24px 26px;
  border: 1px solid rgba(189, 147, 80, 0.28);
  box-shadow: 0 4px 18px rgba(0, 45, 92, 0.04);
  margin-top: 26px;
}
.etymology-header {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #002D5C;
  margin-bottom: 18px;
}
.etymology-icon {
  color: #BD9350;
  flex-shrink: 0;
}
.etymology-title-text {
  font-size: 1.02rem;
  font-weight: 700;
  color: #002D5C;
  margin: 0;
  letter-spacing: 0.2px;
}
.etymology-roots-row {
  display: flex;
  align-items: stretch;
  gap: 12px;
  margin-bottom: 14px;
}
.etymology-card {
  flex: 1;
  min-width: 0;
  background: #ffffff;
  padding: 16px 18px;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
  border: 1px solid rgba(0, 45, 92, 0.06);
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.etymology-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0, 45, 92, 0.08);
}
.root-couple-card {
  border-top: 3px solid #81182F;
}
.root-wisdom-card {
  border-top: 3px solid #002D5C;
}
.etymology-word-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}
.etymology-badge-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}
.dot-crimson {
  background: #81182F;
  box-shadow: 0 0 0 3px rgba(129, 24, 47, 0.15);
}
.dot-navy {
  background: #002D5C;
  box-shadow: 0 0 0 3px rgba(0, 45, 92, 0.15);
}
.etymology-word-title {
  font-size: 0.95rem;
  font-weight: 700;
  color: #1e293b;
}
.etymology-desc {
  font-size: 0.88rem;
  line-height: 1.75;
  color: #475569;
  margin: 0;
  text-align: left;
}
.etymology-plus-sign {
  align-self: center;
  width: 28px;
  height: 28px;
  min-width: 28px;
  border-radius: 50%;
  background: #EFE9DC;
  color: #8C6D37;
  font-weight: 800;
  font-size: 1.1rem;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.06);
}
.etymology-synthesis-card {
  background: linear-gradient(135deg, #FFFDF9 0%, #FBF5E8 100%);
  border: 1px solid rgba(189, 147, 80, 0.4);
  border-left: 4px solid #BD9350;
  border-radius: 10px;
  padding: 18px 22px;
  box-shadow: 0 3px 12px rgba(189, 147, 80, 0.08);
}
.synthesis-badge-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 10px;
}
.synthesis-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(189, 147, 80, 0.16);
  color: #7C5A1E;
  font-size: 0.78rem;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 999px;
  letter-spacing: 0.2px;
}
.synthesis-title-word {
  font-size: 1.02rem;
  font-weight: 800;
  color: #81182F;
}
.synthesis-meaning-quote {
  margin: 0;
  font-size: 0.92rem;
  line-height: 1.82;
  color: #1E293B;
  font-style: normal;
  text-align: left;
  font-weight: 500;
}

/* 2. Historic Tree Milestone Banner (Royal Navy & Gold Plaque - Inspired by Official PDF Page 8) */
.tree-milestone-banner {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 28px;
  background: linear-gradient(135deg, #07192f 0%, #002D5C 60%, #082142 100%);
  border-radius: 16px;
  padding: 26px 28px;
  box-shadow: 0 10px 32px rgba(0, 45, 92, 0.22);
  border: 1px solid rgba(212, 175, 55, 0.4);
  align-items: center;
  margin-top: 32px;
  position: relative;
  overflow: hidden;
}
.tree-milestone-banner::before {
  content: '';
  position: absolute;
  top: -50px;
  right: -50px;
  width: 180px;
  height: 180px;
  background: radial-gradient(circle, rgba(212, 175, 55, 0.12) 0%, transparent 70%);
  pointer-events: none;
}
.milestone-photo-side {
  width: 240px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
  border: 2px solid rgba(212, 175, 55, 0.55);
  flex-shrink: 0;
  background: #00152e;
}
.milestone-banner-img {
  width: 100%;
  height: auto;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease;
}
.tree-milestone-banner:hover .milestone-banner-img {
  transform: scale(1.02);
}
.milestone-details-side {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 14px;
  min-width: 0;
}
.milestone-header-line {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
.milestone-gold-date {
  font-family: 'Outfit', sans-serif;
  color: #D4AF37;
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: 0.5px;
}
.milestone-time-badge {
  background: rgba(212, 175, 55, 0.16);
  color: #f7e7b4;
  border: 1px solid rgba(212, 175, 55, 0.45);
  padding: 3px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.5px;
}
.milestone-inscription-card {
  background: rgba(255, 255, 255, 0.05);
  border-left: 3px solid #D4AF37;
  padding: 14px 18px;
  border-radius: 0 10px 10px 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.milestone-km-quote {
  font-family: var(--font-khmer-body);
  font-size: 1.06rem;
  line-height: 1.95;
  color: #ffffff;
  font-weight: 500;
  margin: 0;
  text-align: left !important;
  word-break: normal;
}
.milestone-en-quote {
  font-family: 'Outfit', sans-serif;
  font-size: 0.94rem;
  line-height: 1.65;
  color: #cbd5e1;
  font-style: italic;
  margin: 0;
  text-align: left !important;
}
.milestone-monument-note {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.88rem;
  line-height: 1.7;
  color: #94a3b8;
  margin: 0;
  text-align: left !important;
}
.milestone-monument-note .gold-sparkle {
  color: #D4AF37;
  flex-shrink: 0;
  margin-top: 3px;
}

/* Responsive Breakpoints */
@media (max-width: 991px) {
  .history-story-flow-card {
    padding: 22px 20px;
  }
  .etymology-grid {
    grid-template-columns: 1fr;
  }
  .tree-milestone-banner {
    grid-template-columns: 1fr;
    gap: 20px;
    padding: 22px 20px;
    text-align: center;
  }
  .milestone-photo-side {
    max-width: 260px;
    width: 100%;
    margin: 0 auto;
  }
  .milestone-header-line {
    justify-content: center;
  }
  .milestone-inscription-card {
    border-left: none;
    border-top: 3px solid #D4AF37;
    border-radius: 0 0 10px 10px;
    padding: 14px 16px;
  }
  .milestone-km-quote,
  .milestone-en-quote {
    text-align: center !important;
  }
  .milestone-monument-note {
    justify-content: center;
    text-align: center !important;
  }
  .milestone-details-side {
    padding: 0;
  }
  .logo-meaning-article {
    padding: 24px 20px 36px;
  }
  .emblem-showcase-card {
    padding: 28px 20px 24px;
  }
  .emblem-disc-pedestal {
    width: 170px;
    height: 170px;
  }
  .emblem-main-img {
    width: 145px;
    height: 145px;
  }
  .narrative-para {
    text-align: left;
  }
  .leaves-cards-container {
    grid-template-columns: 1fr;
  }
  .related-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .logo-meaning-article {
    padding: 20px 16px 32px;
  }
  .header-badge-row {
    gap: 8px;
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }
  .header-badge-row::-webkit-scrollbar {
    display: none;
  }
  .royal-tag {
    padding: 4px 10px;
    font-size: 0.68rem;
    gap: 4px;
    letter-spacing: 0.3px;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .slogan-micro-tag {
    font-size: 0.68rem;
    letter-spacing: 0.6px;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .logo-main-title {
    font-size: 1.55rem;
  }
  .timeline-meaning-card {
    padding: 18px 18px;
  }
  .tm-para {
    text-align: left;
  }
  .name-etymology-box {
    padding: 18px 16px;
  }
  .etymology-roots-row {
    flex-direction: column;
    gap: 8px;
  }
  .etymology-plus-sign {
    margin: 2px auto;
  }
  .synthesis-badge-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
  }
}
</style>

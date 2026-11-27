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
          <span class="active-crumb">{{ lang === 'km' ? '០១. ' : '01. ' }}{{ t.overview.logo?.title || (lang === 'km' ? 'អត្ថន័យនៃនិមិត្តសញ្ញា' : 'Our Logo & Its Meaning') }}</span>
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
          
          <h1 class="logo-main-title">{{ lang === 'km' ? '០១. ' : '01. ' }}{{ t.overview.logo?.title }}</h1>
          <p class="logo-main-subtitle">{{ t.overview.logo?.subtitle }}</p>
        </header>

        <!-- 3. Majestic Hero Emblem Showcase Card (Logo on Top, Text Formatted as Flowing Paragraphs) -->
        <section class="emblem-showcase-card">
          <!-- Top Stage: Centered Royal Emblem Presentation -->
          <div class="emblem-center-stage">
            <div class="emblem-disc-pedestal">
              <video 
                :src="logoVideo" 
                autoplay 
                loop 
                muted 
                playsinline 
                class="emblem-main-video"
              ></video>
            </div>
            <div class="emblem-titles-wrap">
              <h2 class="emblem-hero-khmer">គូព្រេងព្រឹទ្ធ (KouPrenGPret)</h2>
              <div class="emblem-badge-capsule">
                <Sparkles size="13" class="gold-sparkle" />
                <span>{{ lang === 'km' ? 'និមិត្តសញ្ញាផ្លូវការ • ស្លឹកសត្តបណ្ណ នៃសុខដុមរមនា' : 'Official Emblem • Sattapanna Leaf of Harmony' }}</span>
              </div>
              <div class="emblem-tagline-capsule">
                <span class="emblem-tagline-label">{{ lang === 'km' ? 'ស្លោកខ្លី (Short Tagline)៖' : 'Short Tagline:' }}</span>
                <strong class="emblem-tagline-text">Couple • Career • Family</strong>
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

        <!-- 3.5. Link to Dedicated History Page -->
        <section class="history-banner-callout">
          <div class="hbc-inner">
            <div class="hbc-badge-icon">
              <History size="22" class="hbc-ico" />
            </div>
            <div class="hbc-info">
              <span class="hbc-meta">{{ lang === 'km' ? 'ប្រវត្តិនៃការកកើត និងដំណើរការរចនា' : 'FOUNDING HISTORY & JOURNEY' }}</span>
              <h3 class="hbc-title">{{ lang === 'km' ? 'ប្រវត្តិនៃការកកើត និងដំណើរការស្វែងរកគំនិតរចនាឡូហ្គោ' : 'History & Design Journey of KouPrenGPret' }}</h3>
              <p class="hbc-desc">
                {{ lang === 'km'
                  ? 'ស្វែងយល់លម្អិតអំពីដំណើរការសិក្សាស្រាវជ្រាវធម្មជាតិ ដើមសត្តបណ្ណៈ អត្ថន័យនៃឈ្មោះគូព្រេងព្រឹទ្ធ និងព្រឹត្តិការណ៍ដាំដើមឈើជាប្រវត្តិសាស្ត្រ។'
                  : 'Explore the full journey into natural wisdom, the Sattapanna tree, the KouPrenGPret name synthesis, and the historic tree planting milestone.'
                }}
              </p>
            </div>
            <div class="hbc-action">
              <router-link to="/overview/history" class="hbc-link-btn">
                <span>{{ lang === 'km' ? 'ស្វែងយល់ពីប្រវត្តិលម្អិត' : 'Explore Full History' }}</span>
                <ArrowRight size="16" />
              </router-link>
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

            <!-- Brand Identity Specifications Pill Grid -->
            <div class="brand-spec-cards-row">
              <div class="brand-spec-card">
                <span class="spec-card-lbl">{{ lang === 'km' ? 'ឈ្មោះម៉ាកសញ្ញា' : 'Brand Name' }}</span>
                <strong class="spec-card-val">KouPrenGPret</strong>
                <span class="spec-card-sub">(គូព្រេងព្រឹទ្ធ)</span>
              </div>
              <div class="brand-spec-card gold-border">
                <span class="spec-card-lbl">{{ lang === 'km' ? 'ពាក្យស្លោកខ្លី' : 'Short Tagline' }}</span>
                <strong class="spec-card-val gold-accent">Couple • Career • Family</strong>
                <span class="spec-card-sub">{{ lang === 'km' ? 'ស្វាមីភរិយា • អាជីព • គ្រួសារ' : '3 Pillars of Life Harmony' }}</span>
              </div>
            </div>

            <h3 class="proclamation-title">{{ t.overview.logo?.summary?.title }}</h3>
            <p class="proclamation-body-text">
              {{ t.overview.logo?.summary?.content }}
            </p>

            <div class="proclamation-quote-frame">
              <div class="frame-gold-border"></div>
              <div class="impact-statement-header">
                <Award size="14" class="impact-award-ico" />
                <span>{{ lang === 'km' ? 'សេចក្តីថ្លែងការណ៍ផលប៉ះពាល់ម៉ាកសញ្ញា (Brand Impact Statement)' : 'Brand Impact Statement' }}</span>
              </div>
              <blockquote class="proclamation-motto">
                “Strong Couples, Thriving Careers, Prosperous Families, and Harmonious Communities.”
              </blockquote>
              <p class="proclamation-motto-khmer">
                « ស្វាមីភរិយារឹងមាំ អាជីពរីកចម្រើន គ្រួសាររុងរឿង និងសហគមន៍មានសុខដុមរមនា »
              </p>
              <div class="proclamation-pillars-tag">
                <span>Couple • Career • Family</span>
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
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import logoVideo from '@/assets/videos/2026-10-30 22.13.36.mp4';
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
  width: 290px;
  height: 290px;
  border-radius: 50%;
  overflow: hidden;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  box-shadow: 0 10px 28px rgba(189, 147, 80, 0.22);
  margin-bottom: 20px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.emblem-disc-pedestal:hover {
  transform: scale(1.03);
  box-shadow: 0 14px 34px rgba(189, 147, 80, 0.32);
}
.emblem-main-img,
.emblem-main-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
  transform: scale(1.085);
  transform-origin: center center;
  display: block;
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
  text-align: left;
  text-align-last: left;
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
  text-align: left;
  text-align-last: left;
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
  color: #ffea79 !important;
  margin-bottom: 12px;
}
.proclamation-body-text {
  font-size: 1.05rem !important;
  line-height: 1.85 !important;
  color: #f1f5f9 !important;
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
.proclamation-motto,
blockquote.proclamation-motto {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  font-family: var(--font-eng-title) !important;
  font-size: 1.35rem !important;
  font-weight: 700 !important;
  color: #ffffff !important;
  line-height: 1.6 !important;
  margin: 0 !important;
  padding: 0 !important;
  font-style: normal !important;
  letter-spacing: 0.3px;
  text-align: center !important;
}
.proclamation-pillars-tag {
  font-size: 0.92rem;
  font-weight: 700;
  letter-spacing: 2.5px;
  color: #ffea79 !important;
  text-transform: uppercase;
}

/* Emblem Hero Tagline Capsule */
.emblem-tagline-capsule {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(229, 169, 27, 0.12);
  border: 1px solid rgba(229, 169, 27, 0.35);
  border-radius: 999px;
  padding: 4px 14px;
  margin-top: 6px;
}
.emblem-tagline-label {
  font-size: 0.76rem;
  font-weight: 600;
  color: #94a3b8;
}
.emblem-tagline-text {
  font-family: var(--font-eng-title);
  font-size: 0.86rem;
  font-weight: 700;
  color: #b45309;
  letter-spacing: 0.5px;
}

/* Brand Specifications Cards Row */
.brand-spec-cards-row {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
  width: 100%;
  margin-bottom: 24px;
}
.brand-spec-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 12px;
  padding: 12px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 190px;
  transition: all 0.2s ease;
}
.brand-spec-card.gold-border {
  border-color: rgba(189, 147, 80, 0.45);
  background: rgba(189, 147, 80, 0.08);
}
.spec-card-lbl {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #94a3b8;
  margin-bottom: 4px;
}
.spec-card-val {
  font-size: 1.12rem;
  font-weight: 700;
  color: #ffffff;
}
.spec-card-val.gold-accent {
  color: #ffea79;
}
.spec-card-sub {
  font-size: 0.76rem;
  color: #cbd5e1;
  margin-top: 2px;
}

/* Impact Statement Header & Khmer Subtitle */
.impact-statement-header {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(189, 147, 80, 0.2);
  color: #ffea79;
  border: 1px solid rgba(189, 147, 80, 0.35);
  border-radius: 999px;
  padding: 4px 14px;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.5px;
}
.impact-award-ico {
  color: #ffd700;
}
.proclamation-motto-khmer {
  font-family: var(--font-khmer-title) !important;
  font-size: 1.15rem !important;
  font-weight: 700 !important;
  color: #ffea79 !important;
  line-height: 1.75 !important;
  margin: 6px 0 0 0 !important;
  text-align: center !important;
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

/* History Banner Callout */
.history-banner-callout {
  margin: 36px 0;
  background: linear-gradient(135deg, #FAF8F5 0%, #F5EFE6 100%);
  border: 1px solid rgba(189, 147, 80, 0.35);
  border-radius: 14px;
  padding: 24px 28px;
  box-shadow: 0 4px 18px rgba(0, 45, 92, 0.04);
}
.hbc-inner {
  display: flex;
  align-items: center;
  gap: 22px;
}
.hbc-badge-icon {
  width: 52px;
  height: 52px;
  border-radius: 12px;
  background: #002D5C;
  color: #D4AF37;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(0, 45, 92, 0.15);
}
.hbc-info {
  flex: 1;
  min-width: 0;
}
.hbc-meta {
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.8px;
  color: #8c672b;
  display: block;
  margin-bottom: 3px;
}
.hbc-title {
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--hdc-navy);
  margin: 0 0 6px 0;
}
.hbc-desc {
  font-size: 0.88rem;
  color: #475569;
  line-height: 1.65;
  margin: 0;
}
.hbc-action {
  flex-shrink: 0;
}
.hbc-link-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #002D5C;
  color: #ffffff;
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.25s ease;
  white-space: nowrap;
}
.hbc-link-btn:hover {
  background: #BD9350;
  color: #002D5C;
  transform: translateY(-2px);
  box-shadow: 0 4px 14px rgba(189, 147, 80, 0.35);
}
@media (max-width: 991px) {
  .hbc-inner {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
  .hbc-action {
    width: 100%;
  }
  .hbc-link-btn {
    width: 100%;
    justify-content: center;
  }
  .logo-meaning-article {
    padding: 24px 20px 36px;
  }
  .emblem-showcase-card {
    padding: 28px 20px 24px;
  }
  .emblem-disc-pedestal {
    width: 250px;
    height: 250px;
    max-width: 80vw;
    max-height: 80vw;
    margin-bottom: 16px;
  }
  .emblem-main-img,
  .emblem-main-video {
    width: 100%;
    height: 100%;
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
  .emblem-disc-pedestal {
    width: 225px;
    height: 225px;
    max-width: 85vw;
    max-height: 85vw;
  }
  .emblem-main-img,
  .emblem-main-video {
    width: 100%;
    height: 100%;
  }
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

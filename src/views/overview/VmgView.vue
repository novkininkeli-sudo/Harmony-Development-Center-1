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
          <span class="active-crumb">{{ lang === 'km' ? '៣. ' : '3. ' }}{{ t.overview.vmg.title }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="vmg-header-section">
          <div class="header-badge">
            <Compass size="14" />
            <span>{{ lang === 'km' ? 'ត្រីវិស័យយុទ្ធសាស្ត្រ HDC' : 'HDC STRATEGIC COMPASS' }}</span>
          </div>
          <h1 class="vmg-title">{{ lang === 'km' ? '៣. ចក្ខុវិស័យ បេសកកម្ម និងគោលដៅ' : '3. Vision, Mission & Goals (VMG)' }}</h1>
          <p class="vmg-subtitle">{{ lang === 'km' ? 'ត្រីវិស័យដឹកនាំ និងទិសដៅយុទ្ធសាស្ត្រសម្រាប់ការអភិវឌ្ឍធនធានមនុស្ស គូជីវិត និងគ្រួសារប្រកបដោយចីរភាព' : 'The guiding compass steering our dedication toward human development, thriving partnerships, and sustainable family prosperity' }}</p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Core Slogan / Banner -->
        <div class="vmg-slogan-hero">
          <div class="slogan-hero-badge">
            <Sparkles size="15" />
            <span>{{ lang === 'km' ? 'បាវចនា និងទស្សនវិជ្ជាស្នូល' : 'Core Motto & Philosophy' }}</span>
          </div>
          <blockquote class="slogan-hero-quote">
            “{{ t.overview.purpose.slogan }}”
          </blockquote>
          <p class="slogan-hero-desc">
            {{ lang === 'km' 
              ? 'គោលការណ៍គ្រឹះនៃមជ្ឈមណ្ឌល HDC ក្នុងការលើកកម្ពស់សក្តានុពលបុគ្គល ទំនាក់ទំនងស្នេហា និងសុភមង្គលក្នុងសង្គមជាតិ។' 
              : 'The core institutional principle powering HDC to elevate individual potential, marital harmony, and socio-economic well-being.' 
            }}
          </p>
        </div>

        <!-- 4. The 3 VMG Main Strategic Pillars -->
        <div class="vmg-showcase-container">
          
          <!-- PILLAR 1: VISION (ចក្ខុវិស័យ) -->
          <section class="vmg-pillar-card vmg-theme-vision">
            <div class="vmg-pillar-header">
              <div class="vmg-header-left">
                <div class="vmg-icon-circle">
                  <Eye size="24" />
                </div>
                <div>
                  <span class="vmg-tagline">{{ lang === 'km' ? 'ទិសដៅវែងឆ្ងាយ (Long-Term Horizon)' : 'Long-Term Horizon' }}</span>
                  <h2 class="vmg-card-heading">{{ lang === 'km' ? 'ចក្ខុវិស័យ' : 'Our Vision' }}</h2>
                </div>
              </div>
              <div class="vmg-pillar-num">01</div>
            </div>

            <!-- Vision Statement Quote Box -->
            <div class="vmg-statement-box">
              <p class="statement-main-text">“{{ t.overview.vmg.vision }}”</p>
            </div>

            <!-- Vision Key Strategic Focal Points -->
            <div class="vmg-key-points-grid">
              <div class="vmg-point-card">
                <div class="point-icon-wrap blue-light">
                  <Award size="18" />
                </div>
                <div class="point-content">
                  <h4>{{ lang === 'km' ? 'ភាពជាអ្នកដឹកនាំថ្នាក់ជាតិ' : 'National Leadership' }}</h4>
                  <p>{{ lang === 'km' ? 'ឈានមុខគេក្នុងការផ្តល់សេវាអភិវឌ្ឍធនធានមនុស្ស អាពាហ៍ពិពាហ៍ និងអាជីពនៅកម្ពុជា។' : 'Premier institution for human empowerment, marriage consultancy, and executive careers in Cambodia.' }}</p>
                </div>
              </div>

              <div class="vmg-point-card">
                <div class="point-icon-wrap blue-light">
                  <Globe size="18" />
                </div>
                <div class="point-content">
                  <h4>{{ lang === 'km' ? 'ការទទួលស្គាល់ក្នុងតំបន់' : 'Regional Recognition' }}</h4>
                  <p>{{ lang === 'km' ? 'ពង្រីកកិច្ចសហប្រតិបត្តិការ និងការទទួលស្គាល់ស្តង់ដារអន្តរជាតិក្នុងតំបន់អាស៊ីអាគ្នេយ៍។' : 'Expanding bilateral collaborations and international benchmarks across Southeast Asia.' }}</p>
                </div>
              </div>

              <div class="vmg-point-card">
                <div class="point-icon-wrap blue-light">
                  <ShieldCheck size="18" />
                </div>
                <div class="point-content">
                  <h4>{{ lang === 'km' ? 'និរន្តរភាព និងគុណធម៌' : 'Ethics & Sustainability' }}</h4>
                  <p>{{ lang === 'km' ? 'កសាងសង្គមសុខដុមរមនាដោយផ្តើមចេញពីបុគ្គល និងគ្រួសារដែលមានគុណធម៌ខ្ពស់។' : 'Building harmonious societies starting from grounded, ethical, and emotionally resilient families.' }}</p>
                </div>
              </div>
            </div>
          </section>

          <!-- PILLAR 2: MISSION (បេសកកម្ម) -->
          <section class="vmg-pillar-card vmg-theme-mission">
            <div class="vmg-pillar-header">
              <div class="vmg-header-left">
                <div class="vmg-icon-circle">
                  <Rocket size="24" />
                </div>
                <div>
                  <span class="vmg-tagline">{{ lang === 'km' ? 'ការប្តេជ្ញាជាក់ស្តែង (Action Commitment)' : 'Action Commitment' }}</span>
                  <h2 class="vmg-card-heading">{{ lang === 'km' ? 'បេសកកម្ម' : 'Our Mission' }}</h2>
                </div>
              </div>
              <div class="vmg-pillar-num">02</div>
            </div>

            <!-- Mission Statement Quote Box -->
            <div class="vmg-statement-box">
              <p class="statement-main-text">“{{ t.overview.vmg.mission }}”</p>
            </div>

            <!-- 4 Action Pillars Grid -->
            <div class="vmg-mission-actions-grid">
              <div class="mission-action-item">
                <div class="action-num-badge">A</div>
                <div class="action-text-box">
                  <h4>{{ lang === 'km' ? 'ការបណ្តុះបណ្តាលគុណភាពខ្ពស់' : 'High-Quality Training' }}</h4>
                  <p>{{ lang === 'km' ? 'បំពាក់បំប៉នជំនាញទន់ ភាពជាអ្នកដឹកនាំ និងការកសាងអាជីពឆ្នើម។' : 'Executive soft skills, leadership acumen, and career roadmap masterclasses.' }}</p>
                </div>
              </div>

              <div class="mission-action-item">
                <div class="action-num-badge">B</div>
                <div class="action-text-box">
                  <h4>{{ lang === 'km' ? 'ការប្រឹក្សាស៊ីជម្រៅ' : 'In-depth Counselling' }}</h4>
                  <p>{{ lang === 'km' ? 'ប្រឹក្សាផ្លូវចិត្ត ទំនាក់ទំនង និងដោះស្រាយទំនាស់ដោយអ្នកជំនាញវិជ្ជាជីវៈ។' : 'Specialized psychological therapy, relational counseling, and conflict resolution.' }}</p>
                </div>
              </div>

              <div class="mission-action-item">
                <div class="action-num-badge">C</div>
                <div class="action-text-box">
                  <h4>{{ lang === 'km' ? 'ការផ្គូផ្គងដៃគូជីវិត' : 'Life Partner Matchmaking' }}</h4>
                  <p>{{ lang === 'km' ? 'ផ្គូផ្គងគូជីវិតប្រកបដោយក្រមសីលធម៌ ទំនុកចិត្ត និងការត្រៀមរៀបការ។' : 'Ethical, compatibility-based matchmaking and holistic pre-marital readiness.' }}</p>
                </div>
              </div>

              <div class="mission-action-item">
                <div class="action-num-badge">D</div>
                <div class="action-text-box">
                  <h4>{{ lang === 'km' ? 'បណ្តាញទំនាក់ទំនងទំនុកចិត្ត' : 'Trusted Networking' }}</h4>
                  <p>{{ lang === 'km' ? 'កសាងសហគមន៍សហគ្រិន និងឱកាសសហការធុរកិច្ចប្រកបដោយនិរន្តរភាព។' : 'High-trust business alliances, executive networks, and shared opportunities.' }}</p>
                </div>
              </div>
            </div>
          </section>

          <!-- PILLAR 3: STRATEGIC GOALS (គោលដៅយុទ្ធសាស្ត្រ) -->
          <section class="vmg-pillar-card vmg-theme-goal">
            <div class="vmg-pillar-header">
              <div class="vmg-header-left">
                <div class="vmg-icon-circle">
                  <Flag size="24" />
                </div>
                <div>
                  <span class="vmg-tagline">{{ lang === 'km' ? 'លទ្ធផលរំពឹងទុក (Measurable Impact)' : 'Measurable Impact' }}</span>
                  <h2 class="vmg-card-heading">{{ lang === 'km' ? 'គោលដៅយុទ្ធសាស្ត្រ' : 'Strategic Goals' }}</h2>
                </div>
              </div>
              <div class="vmg-pillar-num">03</div>
            </div>

            <!-- Goal Statement Quote Box -->
            <div class="vmg-statement-box">
              <p class="statement-main-text">“{{ t.overview.vmg.goal }}”</p>
            </div>

            <!-- Impact Metrics / KPI Showcase -->
            <div class="vmg-kpi-grid">
              <div class="vmg-kpi-card">
                <div class="kpi-icon-wrap emerald">
                  <Users size="22" />
                </div>
                <div class="kpi-number">១០០,០០០+</div>
                <h4 class="kpi-title">{{ lang === 'km' ? 'បុគ្គលផ្លាស់ប្តូរជីវិត' : 'Empowered Individuals' }}</h4>
                <p class="kpi-desc">{{ lang === 'km' ? 'ទទួលបានការបណ្តុះបណ្តាល និងផ្លាស់ប្តូរជីវិតជាវិជ្ជមាន' : 'Direct beneficiaries gaining lifelong career & emotional empowerment' }}</p>
              </div>

              <div class="vmg-kpi-card">
                <div class="kpi-icon-wrap emerald">
                  <HeartHandshake size="22" />
                </div>
                <div class="kpi-number">{{ lang === 'km' ? 'រាប់ពាន់គូ' : '1,000s' }}</div>
                <h4 class="kpi-title">{{ lang === 'km' ? 'គូជីវិតគំរូ' : 'Model Couples' }}</h4>
                <p class="kpi-desc">{{ lang === 'km' ? 'កសាងចំណងអាពាហ៍ពិពាហ៍រឹងមាំ និងគ្រួសារសុភមង្គល' : 'Couples guided into harmonious, enduring marriage partnerships' }}</p>
              </div>

              <div class="vmg-kpi-card">
                <div class="kpi-icon-wrap emerald">
                  <Building2 size="22" />
                </div>
                <div class="kpi-number">៨ {{ lang === 'km' ? 'ទីតាំង' : 'Hubs' }}</div>
                <h4 class="kpi-title">{{ lang === 'km' ? 'ហេដ្ឋារចនាសម្ព័ន្ធ' : 'Comprehensive Hubs' }}</h4>
                <p class="kpi-desc">{{ lang === 'km' ? 'បរិក្ខារទំនើប កោះស្លាកែត ស្ទូឌីយោ និងកន្លែងស្នាក់នៅ VIP' : 'Modern facilities, studios, event halls & wellness amenities' }}</p>
              </div>
            </div>
          </section>

        </div>

        <!-- 5. Interactive Next-Steps CTA Bar -->
        <div class="vmg-cta-footer">
          <div class="cta-footer-info">
            <h3>{{ lang === 'km' ? 'ស្វែងយល់បន្ថែមអំពីសសរស្តម្ភទាំង ៣ របស់ HDC' : 'Explore the 3 Core Pillars of HDC' }}</h3>
            <p>{{ lang === 'km' ? 'ស្វែងយល់ពីរបៀបដែលចក្ខុវិស័យ និងបេសកកម្មត្រូវបានអនុវត្តជាក់ស្តែងតាមរយៈកម្មវិធីនីមួយៗ' : 'Discover how our strategic vision and mission come to life through our foundational pillars.' }}</p>
          </div>
          <div class="cta-footer-actions">
            <router-link to="/pillars" class="vmg-btn-primary">
              <span>{{ lang === 'km' ? 'ទស្សនាសសរស្តម្ភទាំង ៣' : 'Explore 3 Pillars' }}</span>
              <ArrowRight size="15" />
            </router-link>
            <button @click="openInquiryModal({ title: t.overview.vmg.title, type: 'vmg' })" class="vmg-btn-outline">
              <Send size="14" />
              <span>{{ lang === 'km' ? 'ទំនាក់ទំនងប្រឹក្សា' : 'Contact Us' }}</span>
            </button>
          </div>
        </div>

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
  Compass, 
  Eye, 
  Rocket, 
  Flag, 
  Sparkles, 
  Award, 
  Globe, 
  ShieldCheck, 
  Users, 
  HeartHandshake, 
  Building2, 
  ArrowRight, 
  Send 
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();
</script>

<style scoped>
.vmg-main-card {
  padding: 30px 34px 40px;
  background: #ffffff;
  border-radius: var(--radius-md);
  border: none;
  box-shadow: 0 4px 20px rgba(0, 45, 92, 0.06);
}

.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.82rem;
  color: #64748b;
  margin-bottom: 20px;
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
  background: #eef6ff;
  color: var(--primary-blue);
  padding: 4px 12px;
  border-radius: 6px;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 10px;
  border: 1px solid #dbeafe;
}

.vmg-title {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 800;
  color: var(--primary-blue);
  margin: 0 0 8px 0;
  line-height: 1.35;
}

.vmg-subtitle {
  font-size: 0.92rem;
  color: #475569;
  margin: 0 0 16px 0;
  line-height: 1.6;
}

.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}

/* Slogan Hero Box */
.vmg-slogan-hero {
  background: linear-gradient(135deg, #092c4c 0%, #051a30 100%);
  border-radius: 12px;
  padding: 24px 28px;
  margin-bottom: 28px;
  color: #ffffff;
  position: relative;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(5, 26, 48, 0.18);
  border: 1px solid rgba(212, 175, 55, 0.3);
}

.vmg-slogan-hero::before {
  content: '';
  position: absolute;
  top: -40px;
  right: -40px;
  width: 160px;
  height: 160px;
  background: radial-gradient(circle, rgba(212, 175, 55, 0.2) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

.slogan-hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(212, 175, 55, 0.18);
  color: var(--accent-gold);
  padding: 3px 10px;
  border-radius: 4px;
  font-size: 0.76rem;
  font-weight: 700;
  margin-bottom: 12px;
  border: 1px solid rgba(212, 175, 55, 0.35);
}

.slogan-hero-quote {
  font-family: var(--font-khmer-title);
  font-size: 1.18rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 10px 0;
  line-height: 1.6;
}

.slogan-hero-desc {
  font-size: 0.88rem;
  color: #cbd5e1;
  margin: 0;
  line-height: 1.6;
}

/* Showcase Container */
.vmg-showcase-container {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 28px;
}

/* Base Pillar Card */
.vmg-pillar-card {
  border-radius: 12px;
  padding: 24px 26px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  box-shadow: 0 3px 14px rgba(15, 23, 42, 0.05);
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
  position: relative;
  overflow: hidden;
}

.vmg-pillar-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 28px rgba(0, 45, 92, 0.09);
}

/* Theme Top Border Accents */
.vmg-pillar-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
}

.vmg-theme-vision::before {
  background: linear-gradient(90deg, #0284c7 0%, #38bdf8 100%);
}

.vmg-theme-mission::before {
  background: linear-gradient(90deg, #d97706 0%, #fbbf24 100%);
}

.vmg-theme-goal::before {
  background: linear-gradient(90deg, #16a34a 0%, #4ade80 100%);
}

/* Header */
.vmg-pillar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.vmg-header-left {
  display: flex;
  align-items: center;
  gap: 14px;
}

.vmg-icon-circle {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.vmg-theme-vision .vmg-icon-circle {
  background: #e0f2fe;
  color: #0284c7;
}

.vmg-theme-mission .vmg-icon-circle {
  background: #fef3c7;
  color: #d97706;
}

.vmg-theme-goal .vmg-icon-circle {
  background: #dcfce7;
  color: #16a34a;
}

.vmg-tagline {
  display: block;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.4px;
  color: #64748b;
  margin-bottom: 2px;
}

.vmg-card-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
}

.vmg-pillar-num {
  font-family: var(--font-khmer-title);
  font-size: 1.5rem;
  font-weight: 800;
  color: #cbd5e1;
  letter-spacing: 1px;
}

/* Statement Box */
.vmg-statement-box {
  background: #f8fafc;
  padding: 16px 20px;
  border-radius: 8px;
  border-left: 3px solid;
  margin-bottom: 18px;
}

.vmg-theme-vision .vmg-statement-box {
  background: #f0f9ff;
  border-left-color: #0284c7;
}

.vmg-theme-mission .vmg-statement-box {
  background: #fffbeb;
  border-left-color: #d97706;
}

.vmg-theme-goal .vmg-statement-box {
  background: #f0fdf4;
  border-left-color: #16a34a;
}

.statement-main-text {
  font-size: 1.02rem;
  font-weight: 600;
  color: #1e293b;
  line-height: 1.8;
  margin: 0;
}

/* Vision Points Grid */
.vmg-key-points-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.vmg-point-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: all 0.2s ease;
}

.vmg-point-card:hover {
  border-color: #cbd5e1;
  background: #fafafa;
}

.point-icon-wrap {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #e0f2fe;
  color: #0284c7;
}

.point-content h4 {
  font-size: 0.92rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 6px 0;
  line-height: 1.4;
}

.point-content p {
  font-size: 0.84rem;
  color: #64748b;
  line-height: 1.6;
  margin: 0;
}

/* Mission 4 Action Items */
.vmg-mission-actions-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.mission-action-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 14px;
  transition: all 0.2s ease;
}

.mission-action-item:hover {
  border-color: #fcd34d;
  background: #fffdf5;
}

.action-num-badge {
  width: 28px;
  height: 28px;
  background: #fef3c7;
  color: #b45309;
  font-weight: 800;
  font-size: 0.85rem;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.action-text-box h4 {
  font-size: 0.92rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 4px 0;
  line-height: 1.4;
}

.action-text-box p {
  font-size: 0.84rem;
  color: #64748b;
  line-height: 1.55;
  margin: 0;
}

/* Strategic Goal KPIs */
.vmg-kpi-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.vmg-kpi-card {
  background: #ffffff;
  border: 1px solid #dcfce7;
  border-radius: 8px;
  padding: 18px 16px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  box-shadow: 0 2px 8px rgba(22, 163, 74, 0.04);
}

.kpi-icon-wrap {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #dcfce7;
  color: #16a34a;
  margin-bottom: 4px;
}

.kpi-number {
  font-family: var(--font-khmer-title);
  font-size: 1.35rem;
  font-weight: 800;
  color: #15803d;
}

.kpi-title {
  font-size: 0.94rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
}

.kpi-desc {
  font-size: 0.82rem;
  color: #64748b;
  line-height: 1.5;
  margin: 0;
}

/* Footer CTA */
.vmg-cta-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  background: #f8fafc;
  border-radius: 10px;
  padding: 20px 24px;
  border: 1px solid #e2e8f0;
  flex-wrap: wrap;
}

.cta-footer-info h3 {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
}

.cta-footer-info p {
  font-size: 0.86rem;
  color: #64748b;
  margin: 0;
  line-height: 1.5;
}

.cta-footer-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.vmg-btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--primary-blue);
  color: #ffffff;
  padding: 8px 18px;
  border-radius: 6px;
  font-weight: 600;
  font-size: 0.88rem;
  text-decoration: none;
  transition: all 0.2s ease;
}

.vmg-btn-primary:hover {
  background: var(--primary-dark);
  transform: translateX(2px);
}

.vmg-btn-outline {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #ffffff;
  color: var(--primary-blue);
  border: 1px solid #cbd5e1;
  padding: 8px 16px;
  border-radius: 6px;
  font-weight: 600;
  font-size: 0.88rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.vmg-btn-outline:hover {
  background: #f1f5f9;
  border-color: var(--primary-blue);
}

/* Responsive */
@media (max-width: 850px) {
  .vmg-key-points-grid,
  .vmg-kpi-grid {
    grid-template-columns: 1fr;
  }
  
  .vmg-mission-actions-grid {
    grid-template-columns: 1fr;
  }

  .vmg-cta-footer {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>

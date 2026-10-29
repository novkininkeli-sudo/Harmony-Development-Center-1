<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box facility-main-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/facilities">{{ t.facilities.title }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? 'សុខុមាលភាព (Wellness)' : 'Wellness Center' }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="facility-header-section">
          <div class="header-badge">
            <HeartPulse size="14" />
            <span>{{ lang === 'km' ? 'ហេដ្ឋារចនាសម្ព័ន្ធ និងសុខុមាលភាព' : 'FACILITY & WELLNESS' }}</span>
          </div>
          <h1 class="facility-title">
            {{ lang === 'km' ? 'មជ្ឈមណ្ឌលសុខុមាលភាព HDC (Wellness Center)' : 'HDC Wellness Center' }}
          </h1>
          <p class="facility-subtitle">
            {{ lang === 'km' 
              ? 'ការថែទាំសុខភាពផ្លូវកាយ ផ្លូវចិត្ត និងតុល្យភាពជីវិត ក្រោមបរិយាកាសធម្មជាតិដ៏ស្រស់បំព្រង និងស្ងប់ស្ងាត់' 
              : 'Holistic physical and mental wellness sanctuary set in a peaceful natural environment.' }}
          </p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Wellness Introduction Banner -->
        <div class="wellness-intro-banner">
          <div class="intro-content">
            <div class="intro-tag">
              <Sparkles size="14" class="sparkle-icon" />
              <span>{{ lang === 'km' ? 'ចក្ខុវិស័យសុខុមាលភាព' : 'WELLNESS VISION' }}</span>
            </div>
            <h2 class="intro-title">
              {{ lang === 'km' ? 'សុខុមាលភាពពេញលេញ ដើម្បីជីវិតប្រកបដោយសុខដុមរមនា' : 'Holistic Wellbeing for a Harmonious Life' }}
            </h2>
            <p class="intro-desc">
              {{ lang === 'km' 
                ? 'នៅ HDC យើងជឿជាក់ថា សុភមង្គលពិតប្រាកដក្នុងគ្រួសារ និងភាពជោគជ័យក្នុងអាជីព ចាប់ផ្តើមចេញពីសុខភាពរាងកាយរឹងមាំ និងស្មារតីស្រស់ថ្លា។ មជ្ឈមណ្ឌលសុខុមាលភាព (Wellness Center) ត្រូវបានរៀបចំឡើងយ៉ាងផ្ចិតផ្ចង់ ដើម្បីផ្តល់នូវទីកន្លែងហាត់ប្រាណ សម្រាកកាយ និងស្តារថាមពលជីវិត។'
                : 'At HDC, we believe that enduring happiness in families and peak career performance start with a healthy body and a serene mind. HDC Wellness Center is designed as a premier hub for physical fitness, mental recovery, and vitality restoration.' }}
            </p>
          </div>
        </div>

        <!-- 4. Sub-pages & Facilities Grid (Parent Hub) -->
        <section class="wellness-subpages-section">
          <div class="section-sub-header">
            <h3 class="subpages-title">
              {{ lang === 'km' ? 'ទំព័រ និងកន្លែងសុខុមាលភាពក្នុងផ្នែកនេះ' : 'Wellness Facilities & Pages' }}
            </h3>
            <p class="subpages-caption">
              {{ lang === 'km' ? 'ជ្រើសរើសទំព័រខាងក្រោមដើម្បីចូលមើលព័ត៌មានលម្អិត និងរូបភាពជាក់ស្តែង' : 'Explore specific wellness spaces and sub-pages below' }}
            </p>
          </div>

          <div class="wellness-cards-grid">
            <!-- 1. Swimming Pool -->
            <div class="wellness-card active-hub-card">
              <div class="card-thumb-wrap">
                <img :src="poolThumb" alt="Swimming Pool" class="card-thumb-img" />
                <div class="status-badge live">
                  <CheckCircle2 size="12" />
                  <span>{{ lang === 'km' ? 'បើកដំណើរការ' : 'Active Facility' }}</span>
                </div>
              </div>
              <div class="card-body">
                <div class="card-meta">
                  <span class="hub-tag">{{ lang === 'km' ? '១. អាងហែលទឹក' : '1. Swimming Pool' }}</span>
                </div>
                <h4 class="card-title">
                  {{ lang === 'km' ? '១. អាងហែលទឹក (Swimming Pool)' : '1. Swimming Pool' }}
                </h4>
                <p class="card-desc">
                  {{ lang === 'km' 
                    ? 'អាងហែលទឹកខ្យល់អាកាសបរិសុទ្ធស្តង់ដារប្រណីត ទឹកថ្លាឈ្វេង ក្រោមម្លប់ឈើត្រឈឹងត្រឈៃ សម្រាប់សម្រាកកាយ និងហាត់ប្រាណ។' 
                    : 'Olympic-style freshwater outdoor swimming pool nestled in lush tropical landscaping for relaxation and athletic training.' }}
                </p>
                <div class="card-actions">
                  <router-link to="/facilities/wellness/swimming-pool" class="hub-btn primary">
                    <span>{{ lang === 'km' ? 'ចូលមើលទំព័រ និងរូបភាព' : 'View Page & Photos' }}</span>
                    <ArrowRight size="14" />
                  </router-link>
                  <button @click="openInquiryModal({ title: 'Swimming Pool (Wellness)', type: 'facilities' })" class="hub-btn outline">
                    <span>{{ lang === 'km' ? 'កក់សេវាកម្ម' : 'Inquire / Book' }}</span>
                  </button>
                </div>
              </div>
            </div>

            <!-- 2. Gym -->
            <div class="wellness-card active-hub-card">
              <div class="card-thumb-wrap">
                <img :src="gymThumb" alt="Fitness Gym" class="card-thumb-img" />
                <div class="status-badge live">
                  <CheckCircle2 size="12" />
                  <span>{{ lang === 'km' ? 'បើកដំណើរការ' : 'Active Facility' }}</span>
                </div>
              </div>
              <div class="card-body">
                <div class="card-meta">
                  <span class="hub-tag">{{ lang === 'km' ? '២. ក្លឹបហាត់ប្រាណ' : '2. Fitness Gym' }}</span>
                </div>
                <h4 class="card-title">
                  {{ lang === 'km' ? '២. ក្លឹបហាត់ប្រាណ (Gym)' : '2. Fitness Gym' }}
                </h4>
                <p class="card-desc">
                  {{ lang === 'km' 
                    ? 'មជ្ឈមណ្ឌលហាត់ប្រាណបំពាក់ម៉ាស៊ីនទំនើបស្តង់ដារអន្តរជាតិ Cardio និង Strength បរិយាកាសកញ្ចក់មើលឃើញអាងហែលទឹក។' 
                    : 'Cutting-edge fitness center equipped with premium cardio and strength training equipment overlooking the pool.' }}
                </p>
                <div class="card-actions">
                  <router-link to="/facilities/wellness/gym" class="hub-btn primary">
                    <span>{{ lang === 'km' ? 'ចូលមើលទំព័រ និងរូបភាព' : 'View Page & Photos' }}</span>
                    <ArrowRight size="14" />
                  </router-link>
                  <button @click="openInquiryModal({ title: 'Gym (Wellness)', type: 'facilities' })" class="hub-btn outline">
                    <span>{{ lang === 'km' ? 'កក់សេវាកម្ម' : 'Inquire / Book' }}</span>
                  </button>
                </div>
              </div>
            </div>

            <!-- 3. Massage -->
            <div class="wellness-card active-hub-card">
              <div class="card-thumb-wrap">
                <img :src="massageThumb" alt="Massage & Spa" class="card-thumb-img" />
                <div class="status-badge live">
                  <CheckCircle2 size="12" />
                  <span>{{ lang === 'km' ? 'បើកដំណើរការ' : 'Active Facility' }}</span>
                </div>
              </div>
              <div class="card-body">
                <div class="card-meta">
                  <span class="hub-tag">{{ lang === 'km' ? '៣. ម៉ាស្សា និងស្ប៉ា' : '3. Massage & Spa' }}</span>
                </div>
                <h4 class="card-title">
                  {{ lang === 'km' ? '៣. ម៉ាស្សា (Massage)' : '3. Massage & Spa' }}
                </h4>
                <p class="card-desc">
                  {{ lang === 'km' 
                    ? 'ការថែទាំបំប៉នរាងកាយ បន្ធូរអារម្មណ៍តានតឹង តាមរយៈក្បួនម៉ាស្សាប្រពៃណីខ្មែរ រួមជាមួយប្រេងក្រអូបរុក្ខជាតិធម្មជាតិ។' 
                    : 'Holistic restorative body massage, traditional Khmer therapies, and aromatherapy essential oil treatments.' }}
                </p>
                <div class="card-actions">
                  <router-link to="/facilities/wellness/massage" class="hub-btn primary">
                    <span>{{ lang === 'km' ? 'ចូលមើលទំព័រ និងរូបភាព' : 'View Page & Photos' }}</span>
                    <ArrowRight size="14" />
                  </router-link>
                  <button @click="openInquiryModal({ title: 'Massage & Spa (Wellness)', type: 'facilities' })" class="hub-btn outline">
                    <span>{{ lang === 'km' ? 'កក់សេវាកម្ម' : 'Inquire / Book' }}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 5. Bottom Navigation & Action Bar -->
        <footer class="wellness-footer-bar">
          <router-link to="/facilities" class="back-link">
            &larr; {{ lang === 'km' ? 'ត្រឡប់ទៅបញ្ជីហេដ្ឋារចនាសម្ព័ន្ធទាំងអស់' : 'Back to All Facilities' }}
          </router-link>
          <button @click="openInquiryModal({ title: 'HDC Wellness Center', type: 'facilities' })" class="footer-cta-btn">
            <Sparkles size="14" />
            <span>{{ lang === 'km' ? 'ទាក់ទងកក់ទីតាំងសុខុមាលភាព' : 'Book Wellness Facility' }}</span>
          </button>
        </footer>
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
  HeartPulse, Sparkles, Activity, CheckCircle2, 
  Clock, ArrowRight 
} from 'lucide-vue-next';

import poolThumb from '../../assets/images/swimm/select Swimming pool1.webp';
import gymThumb from '../../assets/images/wellness/gym.webp';
import massageThumb from '../../assets/images/wellness/massage.webp';

const { t, lang, openInquiryModal } = useLanguage();
</script>

<style scoped>
.facility-main-card {
  padding: 24px;
}

.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: #64748b;
  margin-bottom: 18px;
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
  color: #cbd5e1;
}

.active-crumb {
  color: var(--accent-red);
  font-weight: 600;
}

.facility-header-section {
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

.facility-title {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
  line-height: 1.35;
}

.facility-subtitle {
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

/* Wellness Intro Banner */
.wellness-intro-banner {
  background: linear-gradient(135deg, #093c66 0%, #032038 100%);
  border-radius: 12px;
  padding: 24px;
  color: #ffffff;
  margin-bottom: 28px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 6px 20px rgba(9, 60, 102, 0.15);
  border: 1px solid rgba(212, 175, 55, 0.25);
}

.intro-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(212, 175, 55, 0.15);
  border: 1px solid rgba(212, 175, 55, 0.35);
  color: #f7d779;
  padding: 3px 10px;
  border-radius: 9999px;
  font-size: 0.72rem;
  font-weight: 700;
  margin-bottom: 10px;
}

.sparkle-icon {
  color: var(--accent-gold);
}

.intro-title {
  font-family: var(--font-khmer-title);
  font-size: 1.3rem;
  font-weight: 700;
  color: #ffffff !important;
  margin: 0 0 8px 0;
  line-height: 1.45;
}

.intro-desc,
.wellness-intro-banner p {
  font-size: 1rem !important;
  color: #f8fafc !important;
  line-height: 1.75 !important;
  margin: 0;
  opacity: 1 !important;
}

/* Sub-pages section */
.wellness-subpages-section {
  margin-bottom: 30px;
}

.section-sub-header {
  margin-bottom: 18px;
}

.subpages-title {
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
}

.subpages-caption {
  font-size: 0.84rem;
  color: #64748b;
  margin: 0;
}

/* Wellness Cards Grid */
.wellness-cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}

.wellness-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all 0.25s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.wellness-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.09);
  border-color: #cbd5e1;
}

.active-hub-card {
  border-color: rgba(9, 60, 102, 0.25);
}

.card-thumb-wrap {
  height: 180px;
  position: relative;
  overflow: hidden;
  background: #f1f5f9;
}

.card-thumb-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.wellness-card:hover .card-thumb-img {
  transform: scale(1.04);
}

.placeholder-bg {
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
}

.placeholder-icon-box {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}

.placeholder-ico {
  color: #94a3b8;
}

.status-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 9999px;
  font-size: 0.72rem;
  font-weight: 700;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
}

.status-badge.live {
  background: #16a34a;
  color: #ffffff;
}

.status-badge.upcoming {
  background: #475569;
  color: #ffffff;
}

.card-body {
  padding: 18px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.card-meta {
  margin-bottom: 6px;
}

.hub-tag {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--primary-blue);
  background: #eff6ff;
  padding: 2px 8px;
  border-radius: 4px;
}

.upcoming-tag {
  color: #64748b;
  background: #f1f5f9;
}

.card-title {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 8px 0;
  line-height: 1.4;
}

.card-desc {
  font-size: 0.84rem;
  color: #64748b;
  line-height: 1.55;
  margin: 0 0 16px 0;
  flex: 1;
}

.card-actions {
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
}

.hub-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 6px;
  font-size: 0.82rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.2s ease;
}

.hub-btn.primary {
  background: var(--primary-blue);
  color: #ffffff;
  border: 1px solid var(--primary-blue);
}

.hub-btn.primary:hover {
  background: #062b49;
}

.hub-btn.outline {
  background: #ffffff;
  color: var(--primary-blue);
  border: 1px solid #cbd5e1;
}

.hub-btn.outline:hover {
  background: #f8fafc;
  border-color: var(--primary-blue);
}

.slot-note {
  font-size: 0.78rem;
  color: #94a3b8;
  font-style: italic;
}

/* Footer bar */
.wellness-footer-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 18px;
  border-top: 1px solid #e2e8f0;
  gap: 16px;
  flex-wrap: wrap;
}

.back-link {
  color: var(--primary-blue);
  font-size: 0.88rem;
  font-weight: 600;
  text-decoration: none;
}

.back-link:hover {
  text-decoration: underline;
}

.footer-cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--accent-red);
  color: #ffffff;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 0.84rem;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s ease;
}

.footer-cta-btn:hover {
  background: #a81e1e;
}

@media (max-width: 640px) {
  .facility-main-card {
    padding: 16px;
  }
  .wellness-cards-grid {
    grid-template-columns: 1fr;
  }
  .wellness-footer-bar {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>

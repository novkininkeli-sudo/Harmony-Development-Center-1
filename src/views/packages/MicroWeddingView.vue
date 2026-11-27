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
          <span class="active-crumb">1. {{ lang === 'km' ? 'មង្គលការខ្នាតតូចបំផុត (Micro Wedding)' : 'Micro Wedding' }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="package-header-section">
          <div class="header-badge">
            <HeartHandshake size="14" />
            <span>{{ lang === 'km' ? 'កញ្ចប់អាពាហ៍ពិពាហ៍ និងការរៀបចំជីវិតគូ' : 'MARRIAGE ADVENTURE & WEDDING' }}</span>
          </div>
          <h1 class="package-title">
            {{ lang === 'km' ? 'មង្គលការខ្នាតតូចបំផុត (Micro Wedding)' : 'Micro Wedding' }}
          </h1>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Main Content -->
        <section class="package-content-section">
          <!-- Overview Intro Card -->
          <div class="wedding-intro-hero">
            <div class="intro-headline-wrap">
              <span class="sub-motto">{{ lang === 'km' ? 'រក្សាស្នេហ៍អមតៈ' : 'Everlasting Love' }}</span>
              <h2 class="intro-title">
                {{ lang === 'km' 
                  ? 'មង្គលការគូរព្រេងព្រឹទ្ធ (KouPrenGPret Wedding Packages)' 
                  : 'KouPrenGPret Wedding Packages' 
                }}
              </h2>
              <p class="intro-tagline">
                {{ lang === 'km'
                  ? '«ថ្ងៃមង្គលការដ៏ស្រស់ស្អាត ជាជំហានដំបូងនៃជីវិតគូដែលមនុស្សពីរនាក់រួមគ្នាកសាង»'
                  : '«Your wedding planner. Your partner in building a happy, long-lasting marriage.»'
                }}
              </p>
            </div>

            <div class="intro-body-text">
              <p v-if="lang === 'km'">
                ពិធីមង្គលការជាពេលវេលាដ៏មានអត្ថន័យក្នុងជីវិតមនុស្សពីរនាក់។ ចាប់ពីថ្ងៃនោះ អ្នកទាំងពីរនឹងចាប់ផ្តើមដំណើរថ្មី ដោយរួមគ្នាកសាងជីវិតគ្រួសារដែលអ្នកប្រាថ្នាចង់បាន។
              </p>
              <p v-else>
                Imagine looking around on your wedding day and seeing the people you love, all there to celebrate the two of you. Whether you picture an intimate ceremony or a grand reception, the day should feel like yours.
              </p>

              <p v-if="lang === 'km'">
                ដោយផ្តល់តម្លៃដល់ថ្ងៃដ៏ពិសេសនេះ និងជីវិតគូបន្ទាប់ពីថ្ងៃនោះ <strong>គូព្រេងព្រឹទ្ធ</strong> នៃមជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា បានបង្កើតកញ្ចប់រៀបចំមង្គលការគូព្រេងព្រឹទ្ធ <strong>KouPrenGPret Wedding Packages</strong>។ រួមបញ្ចូលទាំងសេវារៀបចំពិធីមង្គលការប្រកបដោយសោភ័ណភាព និងវិជ្ជាជីវៈ និងកិត្តិយសជាមួយកម្មវិធីអភិវឌ្ឍជីវិតគូទាំងមុន និងក្រោយរៀបការ។ គោលបំណងរបស់មជ្ឈមណ្ឌល គឺជួយឱ្យគូស្នេហ៍មានថ្ងៃមង្គលការដ៏ស្រស់ស្អាត ព្រមទាំងមានចំណេះដឹង ជំនាញ និងការត្រៀមខ្លួនសម្រាប់កសាងគ្រួសាររួមគ្នា។
              </p>
              <p v-else>
                At KouPrenGPret, planning for happiness means making room for both the celebration and the life you’ll share. Through the Harmony Development Center, we bring professional wedding planning together with practical programmes that help you prepare for marriage and grow together after the big day.
              </p>
            </div>
          </div>

          <!-- Micro Wedding Specific Section -->
          <div class="micro-specific-box">
            <div class="section-subtitle-bar">
              <h3 class="box-heading">
                {{ lang === 'km' ? 'ជម្រើសកញ្ចប់មង្គលការគូព្រេងព្រឹទ្ធ ៖ ខ្នាតតូចបំផុត (Micro Wedding)' : 'Find the wedding that feels like you: Micro Wedding' }}
              </h3>
            </div>
            <p class="package-desc-text">
              {{ lang === 'km' 
                ? 'មង្គលការខ្នាតតូចបំផុត (Micro Wedding): ពិធីមង្គលការដែលមានទំហំតូចខ្លាំង ជាទូទៅមានភ្ញៀវចូលរួមប្រហែលពី ១០ ទៅ ៥០ នាក់ ដោយអាស្រ័យលើចំណង់ចំណូលចិត្ត និងការសម្រេចចិត្តរបស់គូស្វាមីភរិយា។' 
                : 'Micro Wedding: A very small wedding, often with around 10–50 guests, depending on the couple’s preferences. Ideal for couples seeking a warm, intimate atmosphere surrounded by their closest family and loved ones.' 
              }}
            </p>
          </div>

          <!-- Package Details: Kesakor Koul (Orchid) -->
          <div class="package-tier-card">
            <div class="tier-card-header">
              <div class="tier-badge">
                <Sparkles size="15" />
                <span>{{ lang === 'km' ? 'កញ្ចប់ទី ០១' : 'PACKAGE 01' }}</span>
              </div>
              <h2 class="tier-title">
                {{ lang === 'km' ? '០១ | កញ្ចប់កេសរកូល · Micro Wedding' : '01 | Kesakor Koul · Orchid · Micro Wedding' }}
              </h2>
              <div class="flower-subtitle">
                <Flower2 size="18" class="flower-icon" />
                <span class="flower-name">KESAKOR KOUL – ORCHID</span>
              </div>
              <p class="tier-concept">
                « {{ lang === 'km' ? 'ភាពសាមញ្ញប្រកបដោយអត្ថន័យ' : 'Simplicity with Meaning' }} »
              </p>
            </div>

            <div class="tier-card-body">
              <div class="tier-highlight-box">
                <p class="tier-summary-text">
                  {{ lang === 'km' 
                    ? 'ស័ក្តិសមសម្រាប់គូស្វាមីភរិយាដែលប្រាថ្នាចង់បានពិធីមង្គលការខ្នាតតូច ក្នុងបរិយាកាសស្និទ្ធស្នាល និងកក់ក្តៅ ដោយផ្តោតលើអត្ថន័យនៃចំណងស្នេហា និងការចាប់ផ្តើមជីវិតរួមគ្នា។' 
                    : 'An intimate celebration with the people closest to you. Take your time, share a few words with every guest and enjoy the little moments you’ll want to remember.' 
                  }}
                </p>
              </div>

              <div class="package-features-block">
                <h4 class="features-heading">
                  {{ lang === 'km' ? 'ចំនុចពិសេសនៃកញ្ចប់កេសរកូល (Orchid Package Highlights) ៖' : 'Key Highlights of Kesakor Koul Package:' }}
                </h4>
                <div class="features-columns">
                  <div class="feature-item">
                    <div class="feat-bullet"><Check size="16" /></div>
                    <div class="feat-content">
                      <strong>{{ lang === 'km' ? 'បរិយាកាសស្និទ្ធស្នាល និងឯកជនភាព' : 'Intimate & Warm Atmosphere' }}</strong>
                      <p>{{ lang === 'km' ? 'ការរៀបចំពិធីខ្នាតតូចជាមួយមនុស្សជាទីស្រឡាញ់បំផុត ប្រកបដោយភាពកក់ក្តៅ និងផាសុកភាពខ្ពស់។' : 'Designed for sharing meaningful, quality moments with immediate family and closest friends.' }}</p>
                    </div>
                  </div>
                  <div class="feature-item">
                    <div class="feat-bullet"><Check size="16" /></div>
                    <div class="feat-content">
                      <strong>{{ lang === 'km' ? 'ការរៀបចំពិធីប្រកបដោយសោភ័ណភាព និងវិជ្ជាជីវៈ' : 'Professional & Aesthetic Planning' }}</strong>
                      <p>{{ lang === 'km' ? 'តុបតែងលម្អយ៉ាងផ្ចិតផ្ចង់ស្រស់ស្អាត តាមបែបប្រពៃណី ឬបែបសហសម័យ ដោយយកចិត្តទុកដាក់គ្រប់ចំណុច។' : 'Carefully crafted floral aesthetics, refined decoration, and flawless wedding flow management.' }}</p>
                    </div>
                  </div>
                  <div class="feature-item">
                    <div class="feat-bullet"><Check size="16" /></div>
                    <div class="feat-content">
                      <strong>{{ lang === 'km' ? 'កម្មវិធីអភិវឌ្ឍជីវិតគូ' : 'Couple Development & Guidance' }}</strong>
                      <p>{{ lang === 'km' ? 'ទទួលបានការប្រឹក្សា និងវគ្គអភិវឌ្ឍន៍ជីវិតគូទាំងមុន និងក្រោយរៀបការពីមជ្ឈមណ្ឌលសុខដុមរមនា។' : 'Exclusive preparation programmes and marriage life workshops from the Harmony Development Center.' }}</p>
                    </div>
                  </div>
                </div>
              </div>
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
import { HeartHandshake, Sparkles, Flower2, Check } from 'lucide-vue-next';

const { t, lang } = useLanguage();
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

.package-header-section {
  margin-bottom: 20px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f0f7ff;
  color: var(--primary-blue);
  border: none;
  padding: 3px 10px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 10px;
}

.package-title {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 14px 0;
  line-height: 1.4;
}

.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}

.package-content-section {
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 26px;
}

.wedding-intro-hero {
  background: linear-gradient(135deg, #fbfdff 0%, #f4f8fd 100%);
  border: 1px solid #e2e8f0;
  border-radius: var(--radius-sm);
  padding: 26px 28px;
  box-shadow: 0 4px 16px rgba(0, 45, 92, 0.04);
}

.intro-headline-wrap {
  margin-bottom: 20px;
  border-bottom: 1px dashed #cbd5e1;
  padding-bottom: 16px;
}

.sub-motto {
  display: inline-block;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--accent-red);
  letter-spacing: 0.6px;
  text-transform: uppercase;
  margin-bottom: 6px;
}

.intro-title {
  font-family: var(--font-khmer-title);
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 8px 0;
  line-height: 1.4;
}

.intro-tagline {
  font-size: 1.05rem;
  font-style: italic;
  font-weight: 600;
  color: #b8860b;
  margin: 0;
  line-height: 1.6;
}

.intro-body-text {
  font-size: 1rem;
  line-height: 1.9;
  color: #334155;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.intro-body-text p {
  margin: 0;
}

.micro-specific-box {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.section-subtitle-bar {
  display: flex;
  align-items: center;
}

.box-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
}

.package-desc-text {
  font-size: 1.05rem;
  line-height: 1.9;
  color: #334155;
  margin: 0;
  background: #f8fafc;
  padding: 22px 26px;
  border-left: 4px solid #d4af37;
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  box-shadow: 0 1px 4px rgba(0, 45, 92, 0.03);
}

/* Package Tier Card: Orchid */
.package-tier-card {
  margin-top: 10px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-top: 4px solid #d4af37;
  border-radius: var(--radius-sm);
  box-shadow: 0 4px 18px rgba(0, 45, 92, 0.05);
  overflow: hidden;
}

.tier-card-header {
  padding: 26px 28px 20px;
  background: linear-gradient(180deg, #fffcf5 0%, #ffffff 100%);
  border-bottom: 1px solid #f1f5f9;
}

.tier-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #d4af37;
  color: #ffffff;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.8px;
  margin-bottom: 12px;
}

.tier-title {
  font-family: var(--font-khmer-title);
  font-size: 1.38rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 8px 0;
  line-height: 1.4;
}

.flower-subtitle {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.flower-icon {
  color: #d4af37;
}

.flower-name {
  font-size: 0.88rem;
  font-weight: 700;
  color: #856404;
  letter-spacing: 1px;
}

.tier-concept {
  font-size: 1.05rem;
  font-weight: 600;
  font-style: italic;
  color: var(--accent-red);
  margin: 0;
}

.tier-card-body {
  padding: 24px 28px 28px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.tier-highlight-box {
  background: #fdfaf3;
  border-left: 3px solid #d4af37;
  padding: 16px 20px;
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
}

.tier-summary-text {
  font-size: 1.02rem;
  line-height: 1.85;
  color: #334155;
  margin: 0;
}

.package-features-block {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.features-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
}

.features-columns {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.feature-item {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 14px 16px;
  background: #f8fafc;
  border: 1px solid #edf2f7;
  border-radius: var(--radius-sm);
}

.feat-bullet {
  background: #002d5c;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-top: 2px;
}

.feat-content strong {
  display: block;
  font-size: 0.95rem;
  color: var(--primary-blue);
  margin-bottom: 4px;
}

.feat-content p {
  font-size: 0.9rem;
  line-height: 1.6;
  color: #475569;
  margin: 0;
}

@media (max-width: 768px) {
  .package-main-card {
    padding: 20px 18px 26px;
  }

  .package-title {
    font-size: 1.25rem;
  }

  .intro-title {
    font-size: 1.15rem;
  }

  .intro-tagline {
    font-size: 0.95rem;
  }

  .wedding-intro-hero {
    padding: 18px 16px;
  }

  .tier-card-header,
  .tier-card-body {
    padding: 18px 16px;
  }

  .tier-title {
    font-size: 1.18rem;
  }

  .package-desc-text {
    font-size: 0.95rem;
    padding: 16px 18px;
  }
}
</style>

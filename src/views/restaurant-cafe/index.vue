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
          <span class="active-crumb">{{ lang === 'km' ? 'ភោជនីយដ្ឋាន និងហាងកាហ្វេ' : 'Restaurant & Café' }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="facility-header-section">
          <div class="header-badge">
            <Utensils size="14" />
            <span>{{ lang === 'km' ? 'ហេដ្ឋារចនាសម្ព័ន្ធ និងសេវាម្ហូបអាហារ' : 'HDC DINING & HOSPITALITY' }}</span>
          </div>
          <h1 class="facility-title">{{ lang === 'km' ? 'ភោជនីយដ្ឋាន និងហាងកាហ្វេ (Restaurant & Café)' : 'Restaurant & Café Dining Sanctuary' }}</h1>
          <p class="facility-subtitle">{{ lang === 'km' ? 'ទីតាំងពិសាអាហារ ភេសជ្ជៈ និងសម្រាកលំហែកាយចម្រុះជម្រើស៖ ហាងកាហ្វេឌឺហ្សរ ភោជនីយដ្ឋានស្រះឈូក កំពីងពួយលើ កំពីងពួយក្រោម ទីលានបុកល័ក្ខ និងម៉ាត C&C' : 'A rich culinary sanctuary offering diverse waterfront cafes, pavilion restaurants, folk recreation courtyards, and campus convenience mart.' }}</p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. All 6 Venues Grid -->
        <div class="venues-grid">
          <!-- 1. The Shore Café -->
          <router-link to="/facilities/restaurant-cafe/the-shore-cafe" class="venue-card">
            <div class="venue-img-wrap">
              <img :src="shoreThumb" alt="The Shore Café" class="venue-img" />
              <div class="venue-badge">1. Café</div>
            </div>
            <div class="venue-body">
              <h3>{{ lang === 'km' ? 'The Shore Café ហាងកាហ្វេឌឺហ្សរ' : 'The Shore Café' }}</h3>
              <p>{{ lang === 'km' ? 'ហាងកាហ្វេមាត់ទឹក កន្លែងអានសៀវភៅ ភេសជ្ជៈសុខភាព និងនំស្រស់' : 'Specialty coffee lounge, peaceful reading nooks & waterfront seating' }}</p>
              <div class="card-menu-tag">
                <BookOpen size="12" />
                <span>{{ lang === 'km' ? 'បញ្ជីមុខម្ហូប ២៣ ទំព័រ' : 'Menu 23 Pages' }}</span>
              </div>
              <span class="venue-cta">{{ lang === 'km' ? 'ចូលមើលព័ត៌មានលម្អិត' : 'View Venue Details' }} &rarr;</span>
            </div>
          </router-link>

          <!-- 2. The Lotus Pond Restaurant -->
          <router-link to="/facilities/restaurant-cafe/lotus-pond" class="venue-card">
            <div class="venue-img-wrap">
              <img :src="lotusThumb" alt="The Lotus Pond Restaurant" class="venue-img" />
              <div class="venue-badge">2. Fine Dining</div>
            </div>
            <div class="venue-body">
              <h3>{{ lang === 'km' ? 'The Lotus Pond ភោជនីយដ្ឋានស្រះឈូក' : 'The Lotus Pond Restaurant' }}</h3>
              <p>{{ lang === 'km' ? 'ភោជនីយដ្ឋានប្រណីតកណ្តាលស្រះឈូក បម្រើម្ហូបខ្មែរប្រពៃណី និងម្ហូបសុខភាព' : 'Signature open pavilion dining overlooking blooming natural lotus ponds' }}</p>
              <div class="card-menu-tag">
                <BookOpen size="12" />
                <span>{{ lang === 'km' ? 'បញ្ជីមុខម្ហូប ៤៧ ទំព័រ' : 'Menu 47 Pages' }}</span>
              </div>
              <span class="venue-cta">{{ lang === 'km' ? 'ចូលមើលព័ត៌មានលម្អិត' : 'View Venue Details' }} &rarr;</span>
            </div>
          </router-link>

          <!-- 3. Komping Pouy Ler -->
          <router-link to="/facilities/restaurant-cafe/komping-pouy-ler" class="venue-card">
            <div class="venue-img-wrap">
              <img :src="pouyLerThumb" alt="Komping Pouy Ler" class="venue-img" />
              <div class="venue-badge">3. Upper Pavilion</div>
            </div>
            <div class="venue-body">
              <h3>{{ lang === 'km' ? 'Komping Pouy Ler ភោជនីយដ្ឋានកំពីងពួយលើ' : 'Komping Pouy Ler Restaurant' }}</h3>
              <p>{{ lang === 'km' ? 'រានហាលលើទឹកខ្ពស់ គយគន់ទេសភាពធំទូលាយ បម្រើម្ហូបស្រុកស្រែរសជាតិដើម' : 'Elevated terrace restaurant with panoramic water views and fresh country feasts' }}</p>
              <div class="card-menu-tag">
                <BookOpen size="12" />
                <span>{{ lang === 'km' ? 'បញ្ជីមុខម្ហូប ៤២ ទំព័រ' : 'Menu 42 Pages' }}</span>
              </div>
              <span class="venue-cta">{{ lang === 'km' ? 'ចូលមើលព័ត៌មានលម្អិត' : 'View Venue Details' }} &rarr;</span>
            </div>
          </router-link>

          <!-- 4. Komping Pouy Krom -->
          <router-link to="/facilities/restaurant-cafe/komping-pouy-krom" class="venue-card">
            <div class="venue-img-wrap">
              <img :src="pouyKromThumb" alt="Komping Pouy Krom" class="venue-img" />
              <div class="venue-badge">4. Riverfront Huts</div>
            </div>
            <div class="venue-body">
              <h3>{{ lang === 'km' ? 'Komping Pouy Krom ភោជនីយដ្ឋានកំពីងពួយក្រោម' : 'Komping Pouy Krom Restaurant' }}</h3>
              <p>{{ lang === 'km' ? 'ខ្ចុះឈើមាត់ទឹកត្រជាក់ស្រួល បរិយាកាសស្និទ្ធស្នាល និងស្ងប់ស្ងាត់' : 'Private wooden river huts and peaceful dining right by the natural stream' }}</p>
              <div class="card-menu-tag">
                <BookOpen size="12" />
                <span>{{ lang === 'km' ? 'បញ្ជីមុខម្ហូប ៤២ ទំព័រ' : 'Menu 42 Pages' }}</span>
              </div>
              <span class="venue-cta">{{ lang === 'km' ? 'ចូលមើលព័ត៌មានលម្អិត' : 'View Venue Details' }} &rarr;</span>
            </div>
          </router-link>

          <!-- 5. Tilean Bokleak -->
          <router-link to="/facilities/restaurant-cafe/tilean-bokleak" class="venue-card">
            <div class="venue-img-wrap">
              <img :src="bokleakThumb" alt="Tilean Bokleak" class="venue-img" />
              <div class="venue-badge">5. Heritage Grounds</div>
            </div>
            <div class="venue-body">
              <h3>{{ lang === 'km' ? 'Tilean Bokleak ទីលានបុកល័ក្ខ' : 'Tilean Bokleak Grounds' }}</h3>
              <p>{{ lang === 'km' ? 'ទីលានវាលស្មៅធំទូលាយសម្រាប់ល្បែងប្រជាប្រិយខ្មែរ Team Building និងពិធីជប់លៀង' : 'Expansive lawn and courtyard for traditional games, BBQ banquets and retreats' }}</p>
              <span class="venue-cta">{{ lang === 'km' ? 'ចូលមើលព័ត៌មានលម្អិត' : 'View Venue Details' }} &rarr;</span>
            </div>
          </router-link>

          <!-- 6. C&C Mart (The Lotus Pond Enclave) -->
          <router-link to="/facilities/restaurant-cafe/cc-mart" class="venue-card">
            <div class="venue-img-wrap">
              <img :src="ccMartThumb" alt="C&C Mart" class="venue-img" />
              <div class="venue-badge">6. Mart & Souvenirs</div>
            </div>
            <div class="venue-body">
              <h3>{{ lang === 'km' ? 'C&C Mart ម៉ាត C&C' : 'C&C Mart & Souvenirs' }}</h3>
              <p>{{ lang === 'km' ? 'ម៉ាតទំនិញងាយស្រួល ភេសជ្ជៈ អាហារសម្រន់ និងទំនិញអនុស្សាវរីយ៍គូព្រេងព្រឹទ្ធ' : 'Campus convenience store, travel snacks and exclusive Kou PrenGPret gifts' }}</p>
              <span class="venue-cta">{{ lang === 'km' ? 'ចូលមើលព័ត៌មានលម្អិត' : 'View Venue Details' }} &rarr;</span>
            </div>
          </router-link>

          <!-- 7. Malisrout (The Lotus Pond Pavilion) -->
          <router-link to="/facilities/restaurant-cafe/malisrout" class="venue-card">
            <div class="venue-img-wrap">
              <img :src="malisroutThumb" alt="Malisrout" class="venue-img" />
              <div class="venue-badge">7. Pavilion Dining</div>
            </div>
            <div class="venue-body">
              <h3>{{ lang === 'km' ? 'Malisrout ម្លិះរួត' : 'Malisrout Pavilion Dining' }}</h3>
              <p>{{ lang === 'km' ? 'រានហាលទទួលទានអាហារប្រណីតកណ្តាលធម្មជាតិ ស្ថិតក្រោមចំណុះភោជនីយដ្ឋានស្រះឈូក' : 'Exclusive pavilion dining and intimate retreats nestled within The Lotus Pond enclave' }}</p>
              <span class="venue-cta">{{ lang === 'km' ? 'ចូលមើលព័ត៌មានលម្អិត' : 'View Venue Details' }} &rarr;</span>
            </div>
          </router-link>

          <!-- 8. LERTEK Restaurant -->
          <router-link to="/facilities/restaurant-cafe/lertek" class="venue-card">
            <div class="venue-img-wrap">
              <img :src="lertekThumb" alt="LERTEK Restaurant" class="venue-img" />
              <div class="venue-badge">8. LERTEK</div>
            </div>
            <div class="venue-body">
              <h3>{{ lang === 'km' ? 'ភោជនីយដ្ឋាន លឺទឹក (LERTEK)' : 'LERTEK Restaurant' }}</h3>
              <p>{{ lang === 'km' ? 'ទីកន្លែងដែលរសជាតិអាហារ ភាពកក់ក្តៅ និងមិត្តភាព ជួបគ្នាក្នុងភាពសុខដុមរមនា' : 'Signature waterside dining where fine cuisine, warmth, and friendship come together' }}</p>
              <div class="card-menu-tag">
                <BookOpen size="12" />
                <span>{{ lang === 'km' ? 'បញ្ជីមុខម្ហូប LERTEK' : 'LERTEK Menu' }}</span>
              </div>
              <span class="venue-cta">{{ lang === 'km' ? 'ចូលមើលព័ត៌មានលម្អិត' : 'View Venue Details' }} &rarr;</span>
            </div>
          </router-link>
        </div>

        <!-- 4. Group Booking Action Box -->
        <div class="booking-inquiry-box">
          <div class="booking-text">
            <h3>{{ lang === 'km' ? 'កក់តុអាហារ ឬរៀបចំពិធីជប់លៀងនៅ HDC?' : 'Book Catering or Banquets at HDC Venues' }}</h3>
            <p>{{ lang === 'km' ? 'យើងខ្ញុំមានទទួលរៀបចំពិធីជប់លៀង អាហារប៊ូហ្វេ អាហារពេលល្ងាច និងកញ្ចប់ Coffee Break សម្រាប់គ្រប់កម្មវិធី។' : 'We cater private retreats, weddings, corporate dinners, and customized buffet packages.' }}</p>
          </div>
          <button 
            type="button" 
            class="booking-cta-btn" 
            @click="openInquiryModal({ title: 'HDC Restaurant & Café ភោជនីយដ្ឋាន និងហាងកាហ្វេ', type: 'restaurant' })"
          >
            <Send size="15" />
            <span>{{ lang === 'km' ? 'ទំនាក់ទំនងកក់ឥឡូវនេះ' : 'Contact Reservations' }}</span>
          </button>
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
import { Utensils, Send, BookOpen } from 'lucide-vue-next';

import shoreThumb from '../../assets/images/restaurant-cafe/shore-cafe/slide-1.webp';
import lotusThumb from '../../assets/images/restaurant-cafe/lotus-pond/slide-1.webp';
import pouyLerThumb from '../../assets/images/restaurant-cafe/komping-pouy-ler/slide-1.webp';
import pouyKromThumb from '../../assets/images/restaurant-cafe/komping-pouy-krom/slide-1.webp';
import bokleakThumb from '../../assets/images/restaurant-cafe/tilean-bokleak/slide-1.webp';
import { getNov23EventPhotos } from '../../assets/images/main events/index.js';

const lertekThumb = getNov23EventPhotos()[0] || '';
import ccMartThumb from '../../assets/images/restaurant-cafe/cc-mart/slide-1.webp';
import malisroutThumbKm from '../../assets/images/restaurant-cafe/malisrout/RJ0001-RodoulJasmine-Poster-05.webp';
import malisroutThumbEn from '../../assets/images/restaurant-cafe/malisrout/RJ0001-RodoulJasmine-Poster-06.webp';

const { t, lang, openInquiryModal } = useLanguage();

const malisroutThumb = computed(() => {
  return lang.value === 'km' ? malisroutThumbKm : malisroutThumbEn;
});
</script>

<style scoped>
.page-layout-grid {
  display: grid;
  grid-template-columns: 280px 1fr 280px;
  gap: 20px;
  align-items: start;
  margin-top: 20px;
  margin-bottom: 40px;
}

@media (max-width: 1200px) {
  .page-layout-grid {
    grid-template-columns: 260px 1fr;
  }
}

@media (max-width: 900px) {
  .page-layout-grid {
    grid-template-columns: 1fr;
  }
}

.main-content-pane {
  min-width: 0;
}

.facility-main-card {
  background: #ffffff;
  border-radius: 12px;
  padding: 28px;
  box-shadow: 0 4px 16px rgba(0, 45, 92, 0.06);
  border: 1px solid rgba(0, 45, 92, 0.08);
}

.breadcrumb-trail {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 0.85rem;
  color: #64748b;
  margin-bottom: 20px;
}

.breadcrumb-trail a {
  color: var(--primary-blue, #002d5c);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.breadcrumb-trail a:hover {
  color: var(--accent-gold, #c5a059);
}

.crumb-sep {
  color: #cbd5e1;
}

.active-crumb {
  color: #0f172a;
  font-weight: 600;
}

.facility-header-section {
  margin-bottom: 28px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #fdf8ed;
  color: #966e1e;
  border: 1px solid rgba(197, 160, 89, 0.3);
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 12px;
}

.facility-title {
  font-size: 1.65rem;
  font-weight: 800;
  color: var(--primary-blue, #002d5c);
  line-height: 1.35;
  margin-bottom: 10px;
}

.facility-subtitle {
  font-size: 0.96rem;
  color: #475569;
  line-height: 1.65;
  margin-bottom: 16px;
}

.gold-divider {
  width: 60px;
  height: 3px;
  background: linear-gradient(90deg, #c5a059, #dfba73);
  border-radius: 2px;
}

.venues-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  margin-bottom: 32px;
}

.venue-card {
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
  text-decoration: none;
  transition: all 0.25s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.venue-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 24px rgba(0, 45, 92, 0.12);
  border-color: var(--accent-gold, #c5a059);
}

.venue-img-wrap {
  position: relative;
  height: 175px;
  background: #f1f5f9;
  overflow: hidden;
}

.venue-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.35s ease;
}

.venue-card:hover .venue-img {
  transform: scale(1.05);
}

.venue-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background: rgba(0, 45, 92, 0.85);
  backdrop-filter: blur(4px);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 4px;
}

.venue-body {
  padding: 18px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.venue-body h3 {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--primary-blue, #002d5c);
  margin-bottom: 8px;
}

.venue-body p {
  font-size: 0.85rem;
  color: #64748b;
  line-height: 1.5;
  margin-bottom: 14px;
  flex: 1;
}

.card-menu-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.25rem 0.65rem;
  background: rgba(184, 134, 11, 0.1);
  color: #996515;
  border: 1px solid rgba(184, 134, 11, 0.25);
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 700;
  width: fit-content;
  margin-bottom: 0.75rem;
}

.venue-cta {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--accent-gold-dark, #a88132);
}

.booking-inquiry-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  background: linear-gradient(135deg, #002d5c 0%, #0a407c 100%);
  color: #ffffff;
  padding: 24px 28px;
  border-radius: 12px;
}

@media (max-width: 640px) {
  .booking-inquiry-box {
    flex-direction: column;
    text-align: center;
  }
}

.booking-text h3 {
  font-size: 1.15rem;
  font-weight: 700;
  color: #fce7b2;
  margin-bottom: 6px;
}

.booking-text p {
  font-size: 0.88rem;
  color: #e2e8f0;
}

.booking-cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #d4af37, #b8860b);
  color: #ffffff;
  border: none;
  padding: 12px 22px;
  border-radius: 8px;
  font-size: 0.92rem;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s ease;
}

.booking-cta-btn:hover {
  background: linear-gradient(135deg, #e6c250, #c99718);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(184, 134, 11, 0.4);
}
</style>

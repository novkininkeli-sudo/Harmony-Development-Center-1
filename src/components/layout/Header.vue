<template>
  <header class="beltei-header-root">
    <!-- Top Micro Utility Bar -->
    <div class="top-utility-strip">
      <div class="container utility-flex">
        <div class="utility-left">
          <span class="utility-item"><Phone size="12" /> {{ t.brand.hotline }}</span>
          <span class="utility-sep">|</span>
          <span class="utility-item"><Mail size="12" /> {{ t.brand.email }}</span>
          <span class="utility-sep">|</span>
          <span class="utility-item"><MapPin size="12" /> {{ t.brand.address }}</span>
        </div>
      </div>
    </div>

    <!-- Main Institutional Banner (Full Graphic Banner Image - 100% Full Width) -->
    <div class="beltei-main-banner-graphic-strip">
      <router-link to="/" class="banner-graphic-link">
        <img 
          src="/images/official-header-banner.png" 
          alt="KouPrenGPret - Harmony Development Center (HDC)" 
          class="full-graphic-banner-img"
        />
      </router-link>
    </div>

    <!-- 3 Campus/Facility Image Showcase Cards (With Titles Below) -->
    <div class="beltei-large-campuses-section">
      <div class="container">
        <div class="large-campuses-grid">
          <div 
            v-for="(campus, idx) in campusCards" 
            :key="campus.id" 
            class="campus-column-item"
          >
            <router-link :to="campus.link" class="beltei-card-frame">
              <img :src="campus.image" :alt="campus.nameKhmer" class="card-building-img" />
            </router-link>

            <!-- Text Title Below the Image -->
            <router-link :to="campus.link" class="campus-bottom-label">
              <h3>{{ campus.bottomTitle }}</h3>
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { useLanguage } from '../../composables/useLanguage';
import { Phone, Mail, MapPin } from 'lucide-vue-next';

const { t, lang } = useLanguage();

const campusCards = [
  {
    id: "hq-koh-slaket",
    badge: "HDC HQ",
    bottomTitle: "ស្នាក់ការកណ្តាល កោះស្លាកែត",
    nameKhmer: "ស្នាក់ការកណ្តាល កោះស្លាកែត HDC",
    nameEng: "KOH SLAKET HEADQUARTERS",
    addressKh: "អគារកោះស្លាកែត ស្ទូឌីយោ រាជធានីភ្នំពេញ",
    addressEn: "Koh Slaket Media Studios, Phnom Penh",
    phone: "023 888 999 / 012 888 777",
    image: "/images/image1.jpg",
    link: "/facilities/koh-slaket"
  },
  {
    id: "campus-1-chann",
    badge: "CAMPUS 1",
    bottomTitle: "ទីតាំងទី១ ផ្ទះល្វែងច័ន្ទ",
    nameKhmer: "ទីតាំងទី១ ផ្ទះល្វែងច័ន្ទ HDC",
    nameEng: "CAMPUS 1 CHANN FLATS LIVING",
    addressKh: "ផ្ទះល្វែងច័ន្ទ វីឡាសហគមន៍ រាជធានីភ្នំពេញ",
    addressEn: "Chann Flats Living Hub, Phnom Penh",
    phone: "023 888 999 / 012 888 777",
    image: "/images/image2.jpg",
    link: "/facilities/chann-flats"
  },
  {
    id: "campus-2-pool",
    badge: "CAMPUS 2",
    bottomTitle: "ទីតាំងទី២ អាងហែលទឹក & Gym",
    nameKhmer: "ទីតាំងទី២ អាងហែលទឹក & Gym",
    nameEng: "CAMPUS 2 POOL & WELLNESS",
    addressKh: "មជ្ឈមណ្ឌលសុខភាពកោះស្លាកែត រាជធានីភ្នំពេញ",
    addressEn: "Wellness Hydro & Fitness Center, Phnom Penh",
    phone: "023 888 999 / 012 888 777",
    image: "/images/image3.jpg",
    link: "/facilities/pool-gym"
  }
];
</script>

<style scoped>
.beltei-header-root {
  width: 100%;
  border-bottom: 3px solid #e5a91b;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
}

/* Micro Top Utility Bar */
.top-utility-strip {
  background: #021a30;
  color: #cbd5e1;
  font-size: 0.76rem;
  border-bottom: 1px solid rgba(229, 169, 27, 0.3);
  padding: 5px 0;
}

.utility-flex {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.utility-left {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.utility-item {
  display: flex;
  align-items: center;
  gap: 5px;
}

.utility-item svg {
  color: #f59e0b;
}

.utility-sep {
  color: #475569;
}

/* Main KouPrenGPret - HDC Header Banner (Centered Alignment & Wave Ribbons) */
.beltei-main-banner.kou-header-theme {
  background: linear-gradient(135deg, #021a30 0%, #063158 50%, #031c36 100%);
  padding: 24px 0;
  position: relative;
  overflow: hidden;
  border-bottom: 3px solid #e5a91b;
}

/* Organic Ribbon Wave Accents matching the artwork */
.header-wave-decor {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 140px;
  pointer-events: none;
  opacity: 0.35;
}

/* Full Graphic Header Banner Strip (100% Edge-to-Edge Full Width) */
.beltei-main-banner-graphic-strip {
  width: 100%;
  padding: 0;
  margin: 0;
  background: #063158;
  border-bottom: 3.5px solid #d4af37;
  display: block;
  overflow: hidden;
}

.banner-graphic-link {
  display: block;
  width: 100%;
  text-decoration: none;
  line-height: 0;
}

.full-graphic-banner-img {
  width: 100%;
  max-width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
  border-radius: 0;
  box-shadow: none;
  transition: opacity 0.2s ease;
}

.full-graphic-banner-img:hover {
  opacity: 0.98;
}

/* ========================================================= */
/* Authentic Large BELTEI Campus Photo Cards (EQUAL SIZE)   */
/* ========================================================= */
.beltei-large-campuses-section {
  background: #ffffff;
  padding: 18px 0 14px;
  border-top: 3px solid #002d5c;
  border-bottom: 2px solid #e2e8f0;
}

.large-campuses-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  align-items: stretch;
}

.campus-column-item {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
}

.beltei-card-frame {
  width: 100%;
  height: 220px;
  background: #ffffff;
  border: 3.5px solid #ffcc00;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 14px rgba(0, 45, 92, 0.16);
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
  display: block;
  text-decoration: none;
  box-sizing: border-box;
}

.beltei-card-frame:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(0, 45, 92, 0.28);
  border-color: #e5a91b;
}

.card-building-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.beltei-card-frame:hover .card-building-img {
  transform: scale(1.03);
}

/* Prominent Khmer Title beneath each card */
.campus-bottom-label {
  min-height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  text-decoration: none;
  margin-top: 8px;
  padding: 2px 4px;
}

.campus-bottom-label h3 {
  font-family: 'Moul', 'Kantumruy Pro', cursive, serif;
  font-size: 0.92rem;
  color: #002d5c;
  line-height: 1.4;
  transition: color 0.2s ease;
  margin: 0;
  text-align: center;
}

.campus-bottom-label:hover h3,
.campus-column-item:hover .campus-bottom-label h3 {
  color: #a31d1d;
}

@media (max-width: 1100px) {
  .large-campuses-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 14px;
  }
}

@media (max-width: 768px) {
  .banner-brand-anchor {
    flex-direction: column;
    text-align: center;
  }
  .banner-headings-block {
    text-align: center;
  }
  .beltei-sub-slogan {
    justify-content: center;
  }
  .beltei-khmer-title {
    font-size: 1.3rem;
  }
  .beltei-english-title {
    font-size: 0.95rem;
  }
}

@media (max-width: 576px) {
  .large-campuses-grid {
    grid-template-columns: 1fr;
  }
}
</style>

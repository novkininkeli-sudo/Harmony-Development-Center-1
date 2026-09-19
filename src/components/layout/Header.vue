<template>
  <header class="beltei-header-root">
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
              <div class="campus-badge-tag">{{ campus.badge }}</div>
            </router-link>

            <!-- Text Title Below the Image -->
            <router-link :to="campus.link" class="campus-bottom-label">
              <h3>{{ lang === 'km' ? campus.bottomTitle : campus.bottomTitleEn }}</h3>
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { useLanguage } from '../../composables/useLanguage';

const { t, lang } = useLanguage();

const campusCards = [
  {
    id: "hq-koh-slaket",
    badge: "HQ",
    bottomTitle: "ស្នាក់ការកណ្តាល កោះស្លាកែត",
    bottomTitleEn: "KOH SLAKET HEADQUARTERS",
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
    bottomTitleEn: "CAMPUS 1 - CHANN FLATS LIVING",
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
    bottomTitleEn: "CAMPUS 2 - POOL & WELLNESS GYM",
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
  border-bottom: none;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
}

/* Full Graphic Header Banner Strip (100% Edge-to-Edge Full Width) */
.beltei-main-banner-graphic-strip {
  width: 100%;
  padding: 0;
  margin: 0;
  background: #063158;
  border-bottom: none;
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

/* 3 Large Campuses Section */
.beltei-large-campuses-section {
  background: #ffffff;
  padding: 18px 0 14px;
  border-top: none;
  border-bottom: none;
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
  border: none;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(0, 45, 92, 0.12);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  display: block;
  text-decoration: none;
  box-sizing: border-box;
  position: relative;
}

.beltei-card-frame:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 45, 92, 0.2);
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

.campus-badge-tag {
  position: absolute;
  top: 10px;
  left: 10px;
  background: rgba(3, 28, 51, 0.85);
  color: var(--accent-gold);
  font-size: 0.72rem;
  font-weight: 800;
  padding: 3px 8px;
  border-radius: 4px;
  letter-spacing: 0.5px;
  backdrop-filter: blur(4px);
  border: 1px solid rgba(229, 169, 27, 0.4);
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
  font-size: 1.05rem;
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

/* Mobile: Horizontal Swipeable Showcase (Saves Vertical Space & Very Easy on Mobile) */
@media (max-width: 768px) {
  .beltei-large-campuses-section {
    padding: 10px 0 6px;
  }
  .large-campuses-grid {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    gap: 12px;
    padding: 4px 4px 12px;
    margin: 0 -4px;
  }
  .large-campuses-grid::-webkit-scrollbar {
    height: 4px;
  }
  .large-campuses-grid::-webkit-scrollbar-track {
    background: #f1f5f9;
    border-radius: 4px;
  }
  .large-campuses-grid::-webkit-scrollbar-thumb {
    background: var(--accent-gold);
    border-radius: 4px;
  }
  .campus-column-item {
    flex: 0 0 78%;
    min-width: 250px;
    max-width: 320px;
    scroll-snap-align: start;
  }
  .beltei-card-frame {
    height: 165px;
    border-radius: 10px;
  }
  .campus-bottom-label {
    min-height: 34px;
    margin-top: 6px;
  }
  .campus-bottom-label h3 {
    font-size: 0.94rem;
  }
}

@media (max-width: 480px) {
  .campus-column-item {
    flex: 0 0 84%;
    min-width: 240px;
  }
  .beltei-card-frame {
    height: 155px;
  }
}
</style>

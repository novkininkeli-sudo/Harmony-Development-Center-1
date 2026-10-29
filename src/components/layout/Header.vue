<template>
  <header class="beltei-header-root">
    <!-- Main Institutional Banner (Contained & Aligned with Cards for Option 3) -->
    <div class="beltei-main-banner-graphic-strip">
      <div class="container">
        <router-link to="/" class="banner-graphic-link">
          <img 
            :src="officialHeaderBanner" 
            alt="KouPrenGPret - Harmony Development Center (HDC)" 
            class="full-graphic-banner-img"
          />
        </router-link>
      </div>
    </div>

    <!-- 3 Campus/Facility Image Showcase Cards (Pure Cards Without Text) -->
    <div class="beltei-large-campuses-section">
      <div class="container">
        <div class="large-campuses-grid">
          <div 
            v-for="campus in campusCards" 
            :key="campus.id" 
            class="campus-column-item"
          >
            <router-link :to="campus.link" class="beltei-card-frame">
              <img :src="campus.image" :alt="campus.id" class="card-building-img" />
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import officialHeaderBanner from '@/assets/images/header/official-header-banner.webp';
import campus1Img from '@/assets/images/home/image1.webp';
import campus2Img from '@/assets/images/home/image2.webp';
import campus3Img from '@/assets/images/home/image3.webp';

const campusCards = [
  {
    id: "hq-koh-slaket",
    image: campus1Img,
    link: "/facilities/koh-slaket"
  },
  {
    id: "campus-1-chann",
    image: campus2Img,
    link: "/facilities/chann-flats"
  },
  {
    id: "campus-2-pool",
    image: campus3Img,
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

/* Institutional Header Banner Strip (Option 3: Contained Layout) */
.beltei-main-banner-graphic-strip {
  width: 100%;
  padding: 16px 0 0;
  margin: 0;
  background: #ffffff;
  border-bottom: none;
  display: block;
}

.banner-graphic-link {
  display: block;
  width: 100%;
  text-decoration: none;
  line-height: 0;
  border-radius: 12px;
  overflow: hidden;
  border: 1.5px solid rgba(189, 147, 80, 0.35);
  box-shadow: 0 4px 16px rgba(22, 38, 70, 0.08);
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.banner-graphic-link:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(189, 147, 80, 0.22);
  border-color: var(--accent-gold, #BD9350);
}

.full-graphic-banner-img {
  width: 100%;
  max-width: 100%;
  aspect-ratio: 2880 / 1012;
  max-height: 450px;
  height: auto;
  display: block;
  object-fit: cover;
  transition: opacity 0.2s ease;
}

.full-graphic-banner-img:hover {
  opacity: 0.98;
}

/* 3 Large Campuses Section */
.beltei-large-campuses-section {
  background: #ffffff;
  padding: 14px 0 16px;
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
  display: block;
}

.beltei-card-frame {
  width: 100%;
  height: 220px;
  background: #ffffff;
  border: 1.5px solid var(--accent-gold, #BD9350);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(22, 38, 70, 0.1);
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
  display: block;
  text-decoration: none;
  box-sizing: border-box;
}

.beltei-card-frame:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(189, 147, 80, 0.25);
  border-color: var(--accent-gold);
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

@media (max-width: 1100px) {
  .large-campuses-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 14px;
  }
}

/* Mobile: Horizontal Swipeable Showcase (Saves Vertical Space & Very Easy on Mobile) */
@media (max-width: 768px) {
  .beltei-large-campuses-section {
    padding: 10px 0;
  }
  .large-campuses-grid {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    gap: 12px;
    padding: 4px 4px 8px;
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

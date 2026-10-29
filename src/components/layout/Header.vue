<template>
  <header class="beltei-header-root">
    <!-- Main Institutional Banner (Contained & Aligned with Cards) -->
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

    <!-- Campus & Facilities Showcase: Horizontal Auto Scrolling Marquee -->
    <div class="beltei-large-campuses-section">
      <div class="container marquee-container">
        <div 
          class="marquee-track-wrapper"
          @mouseenter="isPaused = true"
          @mouseleave="isPaused = false"
          @touchstart.passive="isPaused = true"
          @touchend.passive="isPaused = false"
        >
          <div 
            class="marquee-track" 
            :class="{ 'is-paused': isPaused }"
          >
            <!-- Set 1 -->
            <div class="marquee-group">
              <div 
                v-for="(campus, idx) in campusCards" 
                :key="`c1-${idx}`" 
                class="campus-column-item"
              >
                <router-link :to="campus.link" class="beltei-card-frame">
                  <img :src="campus.image" :alt="campus.id" class="card-building-img" loading="eager" />
                </router-link>
              </div>
            </div>

            <!-- Set 2 (Seamless Infinite Duplicate) -->
            <div class="marquee-group" aria-hidden="true">
              <div 
                v-for="(campus, idx) in campusCards" 
                :key="`c2-${idx}`" 
                class="campus-column-item"
              >
                <router-link :to="campus.link" class="beltei-card-frame" tabindex="-1">
                  <img :src="campus.image" :alt="campus.id" class="card-building-img" loading="lazy" />
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue';
import officialHeaderBanner from '@/assets/images/header/official-header-banner.webp';
import campus1Img from '@/assets/images/home/image1.webp';
import campus2Img from '@/assets/images/home/image2.webp';
import campus3Img from '@/assets/images/home/image3.webp';
import campus4Img from '@/assets/images/home/image4.webp';
import campus5Img from '@/assets/images/home/image5.webp';
import campus6Img from '@/assets/images/home/image6.webp';
import campus7Img from '@/assets/images/home/image7.webp';

const isPaused = ref(false);

const campusCards = [
  {
    id: "hq-koh-slaket",
    image: campus1Img,
    link: "/facilities/koh-slaket"
  },
  {
    id: "campus-boat-flats",
    image: campus2Img,
    link: "/facilities"
  },
  {
    id: "campus-award-hall",
    image: campus3Img,
    link: "/recognition"
  },
  {
    id: "campus-photo-4",
    image: campus4Img,
    link: "/facilities"
  },
  {
    id: "campus-photo-5",
    image: campus5Img,
    link: "/facilities/wellness"
  },
  {
    id: "campus-photo-6",
    image: campus6Img,
    link: "/facilities/restaurant"
  },
  {
    id: "campus-photo-7",
    image: campus7Img,
    link: "/accommodation"
  }
];
</script>

<style scoped>
.beltei-header-root {
  width: 100%;
  border-bottom: none;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
}

/* Institutional Header Banner Strip */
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

/* Large Campuses Section (Horizontal Auto Animation) */
.beltei-large-campuses-section {
  background: #ffffff;
  padding: 14px 0 16px;
  border-top: none;
  border-bottom: none;
  overflow: hidden;
  position: relative;
}

.marquee-container {
  position: relative;
  overflow: hidden;
  padding: 0 4px;
}

.marquee-track-wrapper {
  overflow: hidden;
  width: 100%;
  position: relative;
  mask-image: linear-gradient(to right, transparent 0%, black 2.5%, black 97.5%, transparent 100%);
  -webkit-mask-image: linear-gradient(to right, transparent 0%, black 2.5%, black 97.5%, transparent 100%);
  padding: 6px 0 8px;
}

.marquee-track {
  display: flex;
  gap: 20px;
  width: max-content;
}

.marquee-group {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-shrink: 0;
  animation: marqueeAutoScroll 38s linear infinite;
  will-change: transform;
}

.is-paused .marquee-group,
.marquee-track:hover .marquee-group {
  animation-play-state: paused;
}

@keyframes marqueeAutoScroll {
  0% {
    transform: translate3d(0, 0, 0);
  }
  100% {
    transform: translate3d(calc(-100% - 20px), 0, 0);
  }
}

.campus-column-item {
  flex: 0 0 350px;
  width: 350px;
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
  transform: translateY(-4px) scale(1.02);
  box-shadow: 0 8px 24px rgba(189, 147, 80, 0.28);
  border-color: var(--accent-gold);
}

.card-building-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.3s ease;
}

.beltei-card-frame:hover .card-building-img {
  transform: scale(1.04);
}

@media (max-width: 1100px) {
  .campus-column-item {
    flex: 0 0 300px;
    width: 300px;
  }
  .beltei-card-frame {
    height: 190px;
  }
  .marquee-track {
    gap: 16px;
  }
  .marquee-group {
    gap: 16px;
    animation-duration: 32s;
  }
  @keyframes marqueeAutoScroll {
    0% {
      transform: translate3d(0, 0, 0);
    }
    100% {
      transform: translate3d(calc(-100% - 16px), 0, 0);
    }
  }
}

@media (max-width: 768px) {
  .beltei-large-campuses-section {
    padding: 8px 0;
  }
  .marquee-track-wrapper {
    mask-image: none;
    -webkit-mask-image: none;
    padding: 4px 0 6px;
  }
  .campus-column-item {
    flex: 0 0 250px;
    width: 250px;
  }
  .beltei-card-frame {
    height: 160px;
    border-radius: 10px;
  }
  .marquee-track {
    gap: 12px;
  }
  .marquee-group {
    gap: 12px;
    animation-duration: 26s;
  }
  @keyframes marqueeAutoScroll {
    0% {
      transform: translate3d(0, 0, 0);
    }
    100% {
      transform: translate3d(calc(-100% - 12px), 0, 0);
    }
  }
}

@media (max-width: 480px) {
  .campus-column-item {
    flex: 0 0 220px;
    width: 220px;
  }
  .beltei-card-frame {
    height: 145px;
  }
  .marquee-track {
    gap: 10px;
  }
  .marquee-group {
    gap: 10px;
    animation-duration: 22s;
  }
  @keyframes marqueeAutoScroll {
    0% {
      transform: translate3d(0, 0, 0);
    }
    100% {
      transform: translate3d(calc(-100% - 10px), 0, 0);
    }
  }
}
</style>

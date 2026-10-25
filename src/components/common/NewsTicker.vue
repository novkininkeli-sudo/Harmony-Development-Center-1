<template>
  <div class="news-ticker-bar">
    <div class="container ticker-content">
      <!-- Standard Institutional Badge -->
      <div class="ticker-label">
        <Sparkles size="14" class="ticker-icon" />
        <span class="ticker-label-text">{{ lang === 'km' ? 'ពាក្យស្លោក HDC' : 'HDC SLOGAN' }}</span>
        <span class="pulse-dot"></span>
      </div>

      <!-- Clean Seamless Running Marquee -->
      <div 
        class="ticker-scroll-container"
        @mouseenter="isPaused = true"
        @mouseleave="isPaused = false"
        @touchstart="isPaused = true"
        @touchend="isPaused = false"
      >
        <div class="ticker-track" :class="{ 'is-paused': isPaused }">
          <!-- Group 1 -->
          <div class="ticker-group">
            <template v-for="(item, index) in tickerItems" :key="`g1-${index}`">
              <span class="ticker-item" :class="item.class">
                <span v-if="item.badge" class="item-pill">{{ item.badge }}</span>
                <span class="item-text">{{ item.text }}</span>
              </span>
              <span class="ticker-sep">✦</span>
            </template>
          </div>

          <!-- Group 2 (Duplicate for 100% Seamless Infinite Scrolling) -->
          <div class="ticker-group" aria-hidden="true">
            <template v-for="(item, index) in tickerItems" :key="`g2-${index}`">
              <span class="ticker-item" :class="item.class">
                <span v-if="item.badge" class="item-pill">{{ item.badge }}</span>
                <span class="item-text">{{ item.text }}</span>
              </span>
              <span class="ticker-sep">✦</span>
            </template>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import { Sparkles } from 'lucide-vue-next';

const { t, lang } = useLanguage();
const isPaused = ref(false);

const tickerItems = computed(() => {
  // Official HDC Slogan in Khmer & English
  const sloganKm = '«គូជីវិតរឹងមាំ អាជីពរីកចម្រើន គ្រួសាររុងរឿង និងសហគមន៍មានសុខដុមរមនា»';
  const sloganEn = '"Strong life couples, thriving careers, prosperous families, and harmonious Communities"';

  const announcements = t.value?.events?.announcements?.map(a => a.title) || [];
  const events = t.value?.events?.mainEvents?.map(e => `${e.title} (${e.date})`) || [];
  const welcome = lang.value === 'km' 
    ? 'ស្វាគមន៍ការចុះឈ្មោះចូលរួមវគ្គបណ្តុះបណ្តាល «គូជីវិតឥតគណនា» និង «Transforming Life» ជំនាន់ថ្មី' 
    : 'Welcome applications for the new cohort of Priceless Couples and Transforming Life programs.';

  return [
    {
      badge: lang.value === 'km' ? 'ពាក្យស្លោក' : 'SLOGAN',
      text: sloganKm,
      class: 'slogan-km-item'
    },
    {
      badge: 'EN SLOGAN',
      text: sloganEn,
      class: 'slogan-en-item'
    },
    {
      badge: lang.value === 'km' ? 'បាវចនា' : 'MOTTO',
      text: lang.value === 'km' ? '«រៀនជាមួយគ្នា រីកចម្រើនជាមួយគ្នា ដឹកនាំជាមួយគ្នា»' : 'Let us learn together. Let us grow together. Let us lead together.',
      class: 'motto-item'
    },
    {
      badge: lang.value === 'km' ? 'បាវចនា' : 'MOTTO',
      text: lang.value === 'km' ? '«រីកចម្រើនជាមួយគ្នាប្រកបដោយភាពសុខដុមរមនា»' : 'Grow together in harmony.',
      class: 'motto-item'
    },
    ...announcements.map(title => ({
      badge: lang.value === 'km' ? 'សេចក្តីជូនដំណឹង' : 'NOTICE',
      text: title,
      class: 'announcement-item'
    })),
    ...events.map(ev => ({
      badge: lang.value === 'km' ? 'កម្មវិធី' : 'EVENT',
      text: ev,
      class: 'event-item'
    })),
    {
      badge: lang.value === 'km' ? 'ដំណឹងថ្មី' : 'UPDATE',
      text: welcome,
      class: 'welcome-item'
    }
  ];
});
</script>

<style scoped>
.news-ticker-bar {
  background: #ffffff;
  border-top: 1px solid #f1f5f9;
  border-bottom: 2px solid #e2e8f0;
  padding: 6px 0;
  box-shadow: 0 1px 4px rgba(0, 45, 92, 0.05);
  position: relative;
  z-index: 20;
}

.ticker-content {
  display: flex;
  align-items: center;
  gap: 14px;
}

.ticker-label {
  background: linear-gradient(135deg, #a31d1d 0%, #801212 100%);
  color: #ffffff;
  font-family: var(--font-khmer-title);
  font-size: 0.82rem;
  font-weight: 700;
  padding: 4px 11px;
  border-radius: 5px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  letter-spacing: normal !important;
  line-height: 1.35;
  white-space: nowrap;
  border: 1px solid rgba(229, 169, 27, 0.45);
  box-shadow: 0 2px 6px rgba(163, 29, 29, 0.22);
}

.ticker-icon {
  color: #ffd700;
  flex-shrink: 0;
}

.pulse-dot {
  width: 6px;
  height: 6px;
  background-color: #ffd700;
  border-radius: 50%;
  display: inline-block;
  box-shadow: 0 0 6px #ffd700;
  animation: pulse-glow 1.8s infinite ease-in-out;
}

@keyframes pulse-glow {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.35; transform: scale(0.8); }
}

.ticker-scroll-container {
  flex: 1;
  overflow: hidden;
  position: relative;
  mask-image: linear-gradient(90deg, transparent, #000 16px, #000 calc(100% - 16px), transparent);
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 16px, #000 calc(100% - 16px), transparent);
}

.ticker-track {
  display: flex;
  align-items: center;
  width: max-content;
  will-change: transform;
  animation: hdcContinuousScroll 48s linear infinite;
}

.ticker-track.is-paused,
.ticker-scroll-container:hover .ticker-track {
  animation-play-state: paused;
}

.ticker-group {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

@keyframes hdcContinuousScroll {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.ticker-item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
  padding: 2px 0;
}

.item-pill {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 1px 7px;
  border-radius: 4px;
  letter-spacing: 0.2px;
  text-transform: uppercase;
}

/* Slogan Khmer Style */
.slogan-km-item .item-pill {
  background: #a31d1d;
  color: #ffffff;
  border: 1px solid #ffd700;
}

.slogan-km-item .item-text {
  font-family: var(--font-khmer-title);
  color: #a31d1d;
  font-weight: 700;
  font-size: 0.94rem;
  letter-spacing: normal !important;
}

/* Slogan English Style */
.slogan-en-item .item-pill {
  background: #002d5c;
  color: #ffd700;
  border: 1px solid rgba(255, 215, 0, 0.4);
}

.slogan-en-item .item-text {
  font-family: var(--font-eng-title);
  color: #002d5c;
  font-weight: 700;
  font-size: 0.92rem;
  letter-spacing: 0.2px;
}

/* Motto Item Style */
.motto-item .item-pill {
  background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.4);
}

.motto-item .item-text {
  font-family: var(--font-khmer-title);
  color: #0369a1;
  font-weight: 700;
  font-size: 0.94rem;
}

/* Other Items Style */
.announcement-item .item-pill {
  background: #f1f5f9;
  color: #002d5c;
}

.announcement-item .item-text {
  font-family: var(--font-body);
  color: #334155;
  font-weight: 600;
  font-size: 0.9rem;
}

.event-item .item-pill {
  background: #fef3c7;
  color: #92400e;
}

.event-item .item-text {
  font-family: var(--font-body);
  color: #334155;
  font-weight: 600;
  font-size: 0.9rem;
}

.welcome-item .item-pill {
  background: #e0f2fe;
  color: #0369a1;
}

.welcome-item .item-text {
  font-family: var(--font-body);
  color: #0284c7;
  font-weight: 600;
  font-size: 0.9rem;
}

.ticker-sep {
  color: #d97706;
  font-size: 0.85rem;
  margin: 0 16px;
  display: inline-block;
  opacity: 0.85;
}

@media (max-width: 768px) {
  .news-ticker-bar {
    padding: 5px 0;
  }
  .ticker-content {
    gap: 8px;
  }
  .ticker-label {
    font-size: 0.76rem;
    padding: 3px 8px;
  }
  .slogan-km-item .item-text {
    font-size: 0.86rem;
  }
  .slogan-en-item .item-text {
    font-size: 0.84rem;
  }
  .announcement-item .item-text,
  .event-item .item-text,
  .welcome-item .item-text {
    font-size: 0.82rem;
  }
  .ticker-sep {
    margin: 0 10px;
  }
}
</style>


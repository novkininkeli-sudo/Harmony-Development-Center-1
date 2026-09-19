<template>
  <div class="news-ticker-bar">
    <div class="container ticker-content">
      <!-- Standard Institutional Label -->
      <div class="ticker-label">
        <Volume2 size="14" class="ticker-icon" />
        <span>{{ lang === 'km' ? 'សេចក្តីជូនដំណឹង' : 'ANNOUNCEMENTS' }}</span>
      </div>

      <!-- Clean Scrolling News Text -->
      <div class="ticker-text">
        <marquee behavior="scroll" direction="left" scrollamount="4" onmouseover="this.stop();" onmouseout="this.start();">
          <template v-for="(item, index) in combinedNews" :key="index">
            <span class="ticker-item">{{ item }}</span>
            <span class="ticker-dot">•</span>
          </template>
        </marquee>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import { Volume2 } from 'lucide-vue-next';

const { t, lang } = useLanguage();

const combinedNews = computed(() => {
  const motto = lang.value === 'km' 
    ? 'បាវចនា HDC ៖ « គ្រួសារតែមួយ សុខដុមរមនាតែមួយ » (One Family, One Harmony)' 
    : 'Motto of HDC: "One Family, One Harmony"';

  const announcements = t.value.events.announcements.map(a => a.title);
  const events = t.value.events.mainEvents.map(e => `${e.title} (${e.date})`);
  const welcome = lang.value === 'km' 
    ? 'ស្វាគមន៍ការចុះឈ្មោះចូលរួមវគ្គបណ្តុះបណ្តាល «គូជីវិតឥតគណនា» និង «Transforming Life» ជំនាន់ថ្មី' 
    : 'Welcome applications for the new cohort of Priceless Couples and Transforming Life programs.';

  return [motto, ...announcements, ...events, welcome];
});
</script>

<style scoped>
.news-ticker-bar {
  background: #ffffff;
  border-top: 1px solid #f1f5f9;
  border-bottom: 1px solid #e2e8f0;
  padding: 6px 0;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
}

.ticker-content {
  display: flex;
  align-items: center;
  gap: 12px;
}

.ticker-label {
  background: #a31d1d;
  color: #ffffff;
  font-family: var(--font-khmer-title);
  font-size: 0.82rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  gap: 5px;
  flex-shrink: 0;
  letter-spacing: normal !important;
  line-height: 1.35;
  white-space: nowrap;
}

.ticker-icon {
  flex-shrink: 0;
}

.ticker-text {
  flex: 1;
  overflow: hidden;
  font-family: var(--font-body);
  font-size: 0.9rem;
  line-height: 1.5;
  white-space: nowrap;
}

.ticker-item {
  color: #002d5c;
  font-weight: 600;
  letter-spacing: normal !important;
}

.ticker-dot {
  color: #d97706;
  font-weight: 700;
  margin: 0 16px;
}

@media (max-width: 768px) {
  .news-ticker-bar {
    padding: 5px 0;
  }
  .ticker-label {
    font-size: 0.76rem;
    padding: 3px 8px;
  }
  .ticker-text {
    font-size: 0.82rem;
  }
  .ticker-dot {
    margin: 0 10px;
  }
}
</style>


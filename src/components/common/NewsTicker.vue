<template>
  <div class="news-ticker-bar">
    <div class="container ticker-content">
      <div class="ticker-label">
        <Flame size="14" class="flame-icon" />
        <span>{{ lang === 'km' ? 'បាវចនា & ដំណឹង' : 'MOTTO & NEWS' }}</span>
      </div>
      <div class="ticker-text">
        <marquee behavior="scroll" direction="left" scrollamount="5" onmouseover="this.stop();" onmouseout="this.start();">
          <!-- Motto of HDC (Highlighted) -->
          <span class="ticker-motto-badge">
            <Sparkles size="13" class="motto-star" />
            <strong class="motto-text">{{ mottoText }}</strong>
          </span>
          <span class="ticker-spacer">&nbsp;&nbsp;&nbsp;&nbsp;✦&nbsp;&nbsp;&nbsp;&nbsp;</span>

          <!-- News & Announcements -->
          <template v-for="(item, index) in tickerItems" :key="index">
            <span class="ticker-item-inline">
              {{ item }}
            </span>
            <span class="ticker-spacer">&nbsp;&nbsp;&nbsp;&nbsp;✦&nbsp;&nbsp;&nbsp;&nbsp;</span>
          </template>
        </marquee>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import { Flame, Sparkles } from 'lucide-vue-next';

const { t, lang } = useLanguage();

const mottoText = computed(() => {
  return lang.value === 'km' 
    ? 'Motto of HDC: One Family, One Harmony (បាវចនា HDC ៖ គ្រួសារតែមួយ សុខដុមរមនាតែមួយ)'
    : 'Motto of HDC: One Family, One Harmony';
});

const tickerItems = computed(() => {
  return [
    ...t.value.events.announcements.map(a => a.title),
    ...t.value.events.mainEvents.map(e => `${e.title} (${e.date})`),
    lang.value === 'km' 
      ? 'ស្វាគមន៍ការចុះឈ្មោះចូលរួមវគ្គបណ្តុះបណ្តាល «គូជីវិតឥតគណនា» និង «Transforming Life» ជំនាន់ថ្មី' 
      : 'Welcome applications for the new cohort of Priceless Couples and Transforming Life programs.'
  ];
});
</script>

<style scoped>
.ticker-motto-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: linear-gradient(135deg, #083b66 0%, #042442 100%);
  color: #ffea79;
  padding: 2px 10px;
  border-radius: 4px;
  font-weight: 700;
  border: 1px solid rgba(229, 169, 27, 0.5);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
}

.motto-star {
  color: #ffea79;
}

.motto-text {
  letter-spacing: 0.3px;
}

.ticker-spacer {
  color: var(--accent-gold);
  font-weight: 700;
}

.ticker-item-inline {
  font-weight: 600;
  color: var(--primary-blue);
}

.flame-icon {
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.15); opacity: 0.85; }
  100% { transform: scale(1); opacity: 1; }
}
</style>


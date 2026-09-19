<template>
  <aside ref="sidebarRef" @scroll="onSidebarScroll" class="sidebar-panel right-sidebar">
    <!-- 1. Dedicated Language Selector Widget (Right Bar) -->
    <div class="sidebar-card lang-switcher-card">
      <div class="sidebar-card-header">
        <Languages size="16" />
        <h4>{{ lang === 'km' ? 'ជ្រើសរើសភាសា (LANGUAGES)' : 'SELECT LANGUAGE' }}</h4>
      </div>
      <div class="sidebar-card-body lang-body-box">
        <div class="lang-toggle-grid-row">
          <button 
            @click="setLanguage('km')" 
            :class="['lang-choice-card', { active: lang === 'km' }]"
          >
            <span class="flag-emoji-big">🇰🇭</span>
            <div class="lang-text-under">
              <strong class="lang-name-primary">ភាសាខ្មែរ</strong>
              <span class="lang-name-secondary">Khmer</span>
            </div>
            <div v-if="lang === 'km'" class="lang-active-pill">
              <CheckCircle2 size="14" />
            </div>
          </button>

          <button 
            @click="setLanguage('en')" 
            :class="['lang-choice-card', { active: lang === 'en' }]"
          >
            <span class="flag-emoji-big">🇬🇧</span>
            <div class="lang-text-under">
              <strong class="lang-name-primary">English</strong>
              <span class="lang-name-secondary">អង់គ្លេស</span>
            </div>
            <div v-if="lang === 'en'" class="lang-active-pill">
              <CheckCircle2 size="14" />
            </div>
          </button>
        </div>
      </div>
    </div>

    <!-- 2. Upcoming Events Spotlight -->
    <div class="sidebar-card">
      <div class="sidebar-card-header">
        <Calendar size="16" />
        <h4>{{ lang === 'km' ? 'កម្មវិធីធំៗខាងមុខ' : 'Upcoming Summits' }}</h4>
      </div>
      <div class="sidebar-card-body events-body-box">
        <div v-for="event in t.events.mainEvents" :key="event.id" class="event-side-item">
          <div class="event-date-badge">
            <span class="event-month">{{ formatEventDate(event.date).month }}</span>
            <span class="event-day">{{ formatEventDate(event.date).day }}</span>
          </div>
          <div class="event-side-info">
            <h6>{{ event.title }}</h6>
            <span class="event-loc"><MapPin size="11" /> {{ event.location }}</span>
          </div>
        </div>
        <router-link to="/events" class="side-view-all">
          <span>{{ lang === 'km' ? 'មើលកាលវិភាគទាំងអស់' : 'View Full Schedule' }}</span>
          <ArrowRight size="12" />
        </router-link>
      </div>
    </div>

    <!-- 3. Latest Official Announcements -->
    <div class="sidebar-card">
      <div class="sidebar-card-header">
        <Bell size="16" />
        <h4>{{ lang === 'km' ? 'សេចក្តីជូនដំណឹង' : 'Announcements' }}</h4>
      </div>
      <div class="sidebar-card-body annos-body-box">
        <div v-for="anno in t.events.announcements" :key="anno.id" class="anno-side-item">
          <span class="anno-category-tag">{{ anno.category }}</span>
          <h6>{{ anno.title }}</h6>
          <span class="anno-date"><Clock size="10" /> {{ anno.date }}</span>
        </div>
        <router-link to="/events" class="side-view-all">
          <span>{{ lang === 'km' ? 'អានសេចក្តីប្រកាសទាំងអស់' : 'View All Notices' }}</span>
          <ArrowRight size="12" />
        </router-link>
      </div>
    </div>

    <!-- 4. Kou PrenGPret Badge Widget -->
    <div class="sidebar-card kou-badge-card">
      <div class="kou-badge-inner">
        <Sparkles size="26" class="kou-star-icon" />
        <h5>{{ lang === 'km' ? 'បណ្តាញ «គូព្រេងព្រឹទ្ធ»' : 'Kou PrenGPret Network' }}</h5>
        <p>{{ lang === 'km' ? 'សហគមន៍គំរូនៃគូជីវិត និងសហគ្រិនឆ្នើមជាង ៥០០ នាក់' : 'Over 500 elite couples and entrepreneurs transforming lives.' }}</p>
        <button @click="openInquiryModal({ title: lang === 'km' ? 'ចុះឈ្មោះសមាជិកគូព្រេងព្រឹទ្ធ' : 'Apply for Kou PrenGPret Membership', type: 'kou-prengpret' })" class="kou-join-btn">
          {{ lang === 'km' ? 'ចុះឈ្មោះចូលរួម' : 'Join Kou PrenGPret' }}
        </button>
      </div>
    </div>
  </aside>
</template>

<script>
// Module-level variable to persist scroll position across route changes and component remounts
let savedRightSidebarScroll = 0;
</script>

<script setup>
import { ref, onMounted, onBeforeUnmount, nextTick, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useLanguage } from '../../composables/useLanguage';
import { 
  Languages,
  CheckCircle2,
  Calendar, 
  Bell, 
  MapPin, 
  Clock, 
  ArrowRight, 
  Sparkles 
} from 'lucide-vue-next';

const { t, lang, setLanguage, openInquiryModal } = useLanguage();
const route = useRoute();
const sidebarRef = ref(null);

const onSidebarScroll = (e) => {
  if (e?.target) {
    savedRightSidebarScroll = e.target.scrollTop;
  }
};

const restoreScroll = () => {
  if (sidebarRef.value && savedRightSidebarScroll > 0) {
    sidebarRef.value.scrollTop = savedRightSidebarScroll;
  }
};

onMounted(() => {
  nextTick(() => {
    restoreScroll();
    setTimeout(restoreScroll, 50);
  });
});

onBeforeUnmount(() => {
  if (sidebarRef.value) {
    savedRightSidebarScroll = sidebarRef.value.scrollTop;
  }
});

watch(() => route.fullPath, () => {
  nextTick(() => {
    restoreScroll();
  });
});

const formatEventDate = (dateStr) => {
  if (!dateStr) return { month: '2026', day: '25' };
  if (lang.value === 'km') {
    const parts = dateStr.split(' ');
    const day = parts[1] || '២៥';
    const month = parts[3] ? `ខែ${parts[3]}` : 'តុលា';
    return { month, day };
  } else {
    const parts = dateStr.replace(/,/g, '').split(' ');
    const rawMonth = parts[0] || 'Oct';
    const month = rawMonth.slice(0, 3).toUpperCase();
    const day = parts[1] || '25';
    return { month, day };
  }
};
</script>

<style scoped>
/* Language Switcher Card in Right Sidebar */
.lang-switcher-card {
  border-top: 3px solid var(--accent-gold);
}

.lang-body-box {
  padding: 10px;
}

.lang-toggle-grid-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.lang-choice-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 12px 6px 10px;
  border-radius: var(--radius-sm);
  border: 1.5px solid #e2e8f0;
  background: #f8fafc;
  cursor: pointer;
  transition: all 0.2s ease;
  box-sizing: border-box;
  width: 100%;
}

.lang-choice-card:hover {
  background: #ffffff;
  border-color: var(--primary-blue);
  transform: translateY(-2px);
  box-shadow: 0 4px 10px rgba(8, 59, 102, 0.1);
}

.lang-choice-card.active {
  background: linear-gradient(180deg, #083b66 0%, #042442 100%);
  border-color: var(--accent-gold);
  color: #ffffff;
  box-shadow: 0 4px 12px rgba(8, 59, 102, 0.25);
}

.flag-emoji-big {
  font-size: 1.75rem;
  line-height: 1;
  margin-bottom: 6px;
  display: block;
}

.lang-text-under {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  width: 100%;
}

.lang-name-primary {
  font-size: 0.86rem;
  font-weight: 700;
  line-height: 1.3;
}

.lang-name-secondary {
  font-size: 0.72rem;
  opacity: 0.85;
  line-height: 1.35;
}

.lang-choice-card.active .lang-name-secondary {
  color: #ffea79;
  opacity: 1;
}

.lang-active-pill {
  position: absolute;
  top: 5px;
  right: 5px;
  color: var(--accent-gold);
  line-height: 1;
}

/* Event side item */
.event-side-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid #f1f5f9;
}

.event-date-badge {
  background: linear-gradient(180deg, #083b66 0%, #042442 100%);
  color: #ffffff;
  border-radius: 6px;
  padding: 5px 6px;
  text-align: center;
  width: 52px;
  min-width: 52px;
  height: 52px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-top: 2.5px solid var(--accent-gold);
  box-shadow: 0 2px 6px rgba(0, 45, 92, 0.15);
  box-sizing: border-box;
}

.event-month {
  font-size: 0.62rem;
  font-weight: 700;
  text-transform: uppercase;
  color: #ffea79;
  letter-spacing: 0.5px;
  line-height: 1.1;
  margin-bottom: 2px;
  white-space: nowrap;
}

.event-day {
  font-size: 0.95rem;
  font-weight: 800;
  color: #ffffff;
  line-height: 1;
}

.event-side-info {
  flex: 1;
  overflow: hidden;
}

.event-side-info h6 {
  font-size: 0.8rem;
  font-weight: 600;
  line-height: 1.35;
  color: var(--text-main);
  margin-bottom: 3px;
}

.event-loc {
  font-size: 0.7rem;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  gap: 3px;
}

.anno-side-item {
  padding: 8px 0;
  border-bottom: 1px dashed #e2e8f0;
}

.anno-category-tag {
  background: #f1f5f9;
  color: var(--primary-blue);
  font-size: 0.65rem;
  padding: 2px 6px;
  border-radius: 2px;
  font-weight: 600;
}

.anno-side-item h6 {
  font-size: 0.78rem;
  color: var(--text-main);
  margin: 4px 0 2px;
  line-height: 1.3;
}

.anno-date {
  font-size: 0.68rem;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  gap: 3px;
}

.events-body-box,
.annos-body-box {
  padding: 12px 14px 14px;
}

.side-view-all {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--primary-blue);
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  border-radius: var(--radius-sm);
  padding: 9px 12px;
  margin-top: 12px;
  text-decoration: none;
  transition: all 0.2s ease;
  line-height: 1.5;
  box-sizing: border-box;
  width: 100%;
}

.side-view-all:hover {
  background: #e0edfa;
  border-color: var(--primary-blue);
  color: #042442;
  transform: translateY(-1px);
}

.kou-badge-card {
  background: radial-gradient(circle at top right, #e5a91b 0%, #083b66 80%);
  color: #fff;
  border: 1px solid var(--accent-gold);
}

.kou-badge-inner {
  padding: 16px;
  text-align: center;
}

.kou-star-icon {
  color: var(--accent-gold-light);
  margin-bottom: 6px;
}

.kou-badge-inner h5 {
  font-size: 0.95rem;
  color: #fff;
  font-weight: 700;
  margin-bottom: 6px;
}

.kou-badge-inner p {
  font-size: 0.76rem;
  color: #f1f5f9;
  line-height: 1.4;
  margin-bottom: 12px;
}

.kou-join-btn {
  background: var(--accent-gold);
  color: var(--primary-dark);
  font-weight: 700;
  font-size: 0.8rem;
  padding: 8px 16px;
  border-radius: var(--radius-sm);
  width: 100%;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  transition: all 0.2s ease;
}

.kou-join-btn:hover {
  background: #fff;
  transform: translateY(-1px);
}
</style>

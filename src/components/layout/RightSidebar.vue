<template>
  <aside class="sidebar-panel right-sidebar">
    <!-- 1. Dedicated Language Selector Widget (Right Bar) -->
    <div class="sidebar-card lang-switcher-card">
      <div class="sidebar-card-header compact-header">
        <Languages size="15" />
        <h4>{{ lang === 'km' ? 'ជ្រើសរើសភាសា (LANGUAGES)' : 'SELECT LANGUAGE' }}</h4>
      </div>
      <div class="sidebar-card-body lang-body-box">
        <div class="lang-toggle-grid-row">
          <button 
            @click="setLanguage('km')" 
            :class="['lang-choice-card', { active: lang === 'km' }]"
          >
            <span class="flag-emoji-compact">🇰🇭</span>
            <div class="lang-text-inline">
              <strong class="lang-name-primary">ភាសាខ្មែរ</strong>
              <span class="lang-name-secondary">Khmer</span>
            </div>
            <div v-if="lang === 'km'" class="lang-active-pill">
              <CheckCircle2 size="12" />
            </div>
          </button>

          <button 
            @click="setLanguage('en')" 
            :class="['lang-choice-card', { active: lang === 'en' }]"
          >
            <span class="flag-emoji-compact">🇬🇧</span>
            <div class="lang-text-inline">
              <strong class="lang-name-primary">English</strong>
              <span class="lang-name-secondary">អង់គ្លេស</span>
            </div>
            <div v-if="lang === 'en'" class="lang-active-pill">
              <CheckCircle2 size="12" />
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
        <div v-for="event in t.events.mainEvents.slice(0, 3)" :key="event.id" class="event-side-item">
          <div class="event-date-badge">
            <div class="date-badge-top">{{ formatEventDate(event.date).month }}</div>
            <div class="date-badge-bottom">{{ formatEventDate(event.date).day }}</div>
          </div>
          <div class="event-side-info">
            <h6 :title="event.title">{{ event.title }}</h6>
            <span class="event-loc" :title="event.location"><MapPin size="11" /> <span class="event-loc-text">{{ event.location }}</span></span>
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

<script setup>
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

const formatEventDate = (dateStr) => {
  if (!dateStr) return { month: 'វិច្ឆិកា', day: '២៥' };
  if (lang.value === 'km') {
    let day = '';
    let month = '';
    const dayMatch = dateStr.match(/ថ្ងៃទី\s*([^\s]+)/);
    const monthMatch = dateStr.match(/ខែ\s*([^\s]+)/);
    if (dayMatch && dayMatch[1]) day = dayMatch[1];
    if (monthMatch && monthMatch[1]) month = monthMatch[1];
    if (!day || !month) {
      const parts = dateStr.replace(/,/g, '').trim().split(/\s+/);
      if (parts[0] === 'ថ្ងៃទី') {
        day = parts[1] || '០១';
        month = parts[3] || 'វិច្ឆិកា';
      } else {
        day = parts[0] || '០១';
        month = parts[1] || 'វិច្ឆិកា';
      }
    }
    return { month, day };
  } else {
    const parts = dateStr.replace(/,/g, '').trim().split(/\s+/);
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

.lang-switcher-card .compact-header {
  padding: 7px 12px;
}

.lang-switcher-card .compact-header h4 {
  font-size: 0.82rem;
  font-weight: 700;
}

.lang-body-box {
  padding: 8px 10px;
}

.lang-toggle-grid-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.lang-choice-card {
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
  gap: 7px;
  padding: 8px 10px;
  border-radius: 8px;
  border: none;
  background: #ffffff;
  box-shadow: 0 1px 4px rgba(0, 45, 92, 0.05);
  cursor: pointer;
  transition: all 0.2s ease;
  box-sizing: border-box;
  width: 100%;
}

.lang-choice-card:hover {
  background: #f8fafc;
  transform: translateY(-1px);
}

.lang-choice-card.active {
  background: linear-gradient(180deg, #083b66 0%, #042442 100%);
  border: none;
  color: #ffffff;
  box-shadow: 0 2px 8px rgba(8, 59, 102, 0.2);
}

.flag-emoji-compact {
  font-size: 1.25rem;
  line-height: 1;
  flex-shrink: 0;
}

.lang-text-inline {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
}

.lang-name-primary {
  font-size: 0.9rem;
  font-weight: 700;
  line-height: 1.2;
}

.lang-name-secondary {
  font-size: 0.78rem;
  opacity: 0.85;
  line-height: 1.1;
}

.lang-choice-card.active .lang-name-secondary {
  color: #ffea79;
  opacity: 1;
}

.lang-active-pill {
  position: absolute;
  top: 3px;
  right: 3px;
  color: var(--accent-gold);
  line-height: 1;
}

/* Event side item */
.event-side-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px;
  border-radius: 8px;
  background: #ffffff;
  margin-bottom: 8px;
  box-shadow: 0 1px 4px rgba(0, 45, 92, 0.04);
  transition: all 0.2s ease;
}

.event-side-item:hover {
  transform: translateY(-1px);
  box-shadow: 0 3px 8px rgba(0, 45, 92, 0.08);
}

.event-date-badge {
  width: 52px;
  min-width: 52px;
  border-radius: 8px;
  overflow: hidden;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  box-shadow: 0 2px 8px rgba(0, 45, 92, 0.08);
  display: flex;
  flex-direction: column;
  text-align: center;
  flex-shrink: 0;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.event-side-item:hover .event-date-badge {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 45, 92, 0.14);
}

.date-badge-top {
  background: linear-gradient(135deg, #a31d1d 0%, #881337 100%);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 3px 2px;
  line-height: 1.25;
  letter-spacing: 0.3px;
  text-transform: uppercase;
}

.date-badge-bottom {
  background: #ffffff;
  color: var(--primary-dark);
  font-size: 1.25rem;
  font-weight: 800;
  line-height: 1.15;
  padding: 4px 2px 5px;
  font-family: var(--font-khmer-title);
}

.event-side-info {
  flex: 1;
  min-width: 0;
}

.event-side-info h6 {
  font-size: 0.85rem;
  font-weight: 600;
  line-height: 1.4;
  color: #0f172a;
  margin-bottom: 4px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.event-loc {
  font-size: 0.76rem;
  color: #64748b;
  display: flex;
  align-items: center;
  gap: 4px;
  line-height: 1.35;
}

.event-loc-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.event-loc svg {
  color: #94a3b8;
  flex-shrink: 0;
}

.anno-side-item {
  padding: 12px;
  border-radius: 8px;
  background: #ffffff;
  margin-bottom: 8px;
  box-shadow: 0 1px 4px rgba(0, 45, 92, 0.04);
  transition: all 0.2s ease;
}

.anno-side-item:hover {
  transform: translateY(-1px);
  box-shadow: 0 3px 8px rgba(0, 45, 92, 0.08);
}

.anno-category-tag {
  background: #e0f2fe;
  color: #0369a1;
  font-size: 0.72rem;
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: 600;
  display: inline-block;
}

.anno-side-item h6 {
  font-size: 0.88rem;
  font-weight: 600;
  color: #0f172a;
  margin: 4px 0 3px;
  line-height: 1.4;
}

.anno-date {
  font-size: 0.76rem;
  color: #94a3b8;
  display: flex;
  align-items: center;
  gap: 4px;
}

.events-body-box,
.annos-body-box {
  padding: 10px;
}

.side-view-all {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--primary-blue);
  background: #ffffff;
  border: none;
  border-radius: 6px;
  padding: 9px 12px;
  margin-top: 6px;
  text-decoration: none;
  box-shadow: 0 1px 4px rgba(0, 45, 92, 0.04);
  transition: all 0.2s ease;
  line-height: 1.4;
  box-sizing: border-box;
  width: 100%;
}

.side-view-all:hover {
  background: var(--primary-blue);
  color: #ffffff;
  box-shadow: 0 3px 8px rgba(8, 59, 102, 0.15);
}

.kou-badge-card {
  background: radial-gradient(circle at top right, var(--hdc-gold, #BD9350) 0%, var(--hdc-navy, #162646) 85%);
  color: #fff;
  border: none;
}

.kou-badge-inner {
  padding: 18px;
  text-align: center;
}

.kou-star-icon {
  color: var(--accent-gold-light);
  margin-bottom: 6px;
}

.kou-badge-inner h5 {
  font-size: 1.05rem;
  color: #fff;
  font-weight: 700;
  margin-bottom: 6px;
}

.kou-badge-inner p {
  font-size: 0.86rem;
  color: #f1f5f9;
  line-height: 1.5;
  margin-bottom: 12px;
}

.kou-join-btn {
  background: var(--accent-gold);
  color: var(--primary-dark);
  font-weight: 700;
  font-size: 0.88rem;
  padding: 9px 16px;
  border-radius: var(--radius-sm);
  width: 100%;
  border: none;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  transition: all 0.2s ease;
}

.kou-join-btn:hover {
  background: #fff;
  transform: translateY(-1px);
}
</style>


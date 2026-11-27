<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <div class="content-box">
        <div class="breadcrumb-trail">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span>/</span>
          <span class="active-crumb">J. {{ t.events.title }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">{{ t.events.title }}</h1>
          <p class="section-sub-title">{{ t.events.subtitle }}</p>
        </div>
      </div>

      <!-- Quick Sub-navigation Cards -->
      <div class="content-box">
        <div class="sub-nav-grid">
          <router-link to="/events/main-events" class="sub-nav-card">
            <Calendar size="22" class="card-ico" />
            <div class="card-info">
              <strong>{{ lang === 'km' ? '១. កម្មវិធីធំៗប្រចាំឆ្នាំ' : '1. Annual Main Events' }}</strong>
              <small>{{ lang === 'km' ? 'សន្និសីទ និងព្រឹត្តិការណ៍ធំៗ' : 'Main Events & Conferences' }}</small>
            </div>
          </router-link>
          <router-link to="/events/announcements" class="sub-nav-card">
            <Bell size="22" class="card-ico" />
            <div class="card-info">
              <strong>{{ lang === 'km' ? '២. សេចក្តីជូនដំណឹង និងព័ត៌មាន' : '2. Announcements & News' }}</strong>
              <small>{{ lang === 'km' ? 'សេចក្តីប្រកាសព័ត៌មានផ្លូវការ' : 'Official Announcements' }}</small>
            </div>
          </router-link>
          <router-link to="/events/mou" class="sub-nav-card">
            <FileSignature size="22" class="card-ico" />
            <div class="card-info">
              <strong>{{ lang === 'km' ? '៣. អនុស្សរណៈយោគយល់ (MOU)' : '3. MOU & Partnerships' }}</strong>
              <small>{{ lang === 'km' ? 'ក្រសួងព័ត៌មាន វប្បធម៌ និងរដ្ឋបាលខេត្ត' : 'Ministries & Provincial Gov' }}</small>
            </div>
          </router-link>
        </div>
      </div>

      <!-- Main Events Section -->
      <section id="main-events" class="content-box">
        <div class="detail-header">
          <Calendar size="20" class="header-icon" />
          <h3>{{ lang === 'km' ? 'កម្មវិធីធំៗប្រចាំឆ្នាំ (Main Events)' : 'Main Events & Conferences' }}</h3>
          <router-link to="/events/main-events" class="view-detail-link">
            <span>{{ lang === 'km' ? 'មើលទំព័រដាច់ដោយឡែក' : 'View Page' }} &rarr;</span>
          </router-link>
        </div>

        <div class="events-list-grid">
          <div v-for="ev in t.events.mainEvents" :key="ev.id" class="event-featured-card">
            <div class="event-image-wrap">
              <img :src="ev.image" :alt="ev.title" class="ev-img" />
              <span class="ev-tag">{{ ev.tag }}</span>
            </div>
            <div class="event-card-content">
              <h4>{{ ev.title }}</h4>
              <div class="event-meta-info">
                <span>📅 {{ ev.date }}</span>
                <span>⏰ {{ ev.time }}</span>
                <span>📍 {{ ev.location }}</span>
              </div>
              <p class="event-desc">{{ ev.desc }}</p>
              <div class="event-card-actions">
                <router-link to="/events/main-events" class="btn-view-gallery">
                  {{ lang === 'km' ? 'កម្រងរូបភាព & ព័ត៌មាន' : 'View Gallery & Details' }}
                </router-link>
                <button @click="openInquiryModal({ title: ev.title, type: 'event' })" class="btn-register-event">
                  {{ lang === 'km' ? 'ចុះឈ្មោះចូលរួម' : 'Register for Event' }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Announcements Section -->
      <section id="announcements" class="content-box">
        <div class="detail-header">
          <Bell size="20" class="header-icon" />
          <h3>{{ lang === 'km' ? 'សេចក្តីជូនដំណឹង និងសេចក្តីប្រកាស (Announcements)' : 'Official Announcements' }}</h3>
          <router-link to="/events/announcements" class="view-detail-link">
            <span>{{ lang === 'km' ? 'មើលទំព័រដាច់ដោយឡែក' : 'View Page' }} &rarr;</span>
          </router-link>
        </div>

        <div class="announcements-list-wrap">
          <div v-for="anno in t.events.announcements" :key="anno.id" class="announcement-item-row">
            <div class="anno-date-badge">
              <span class="anno-cat">{{ anno.category }}</span>
              <small>{{ anno.date }}</small>
            </div>
            <div class="anno-body">
              <h4>{{ anno.title }}</h4>
              <p>{{ anno.desc }}</p>
            </div>
          </div>
        </div>
      </section>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { Calendar, Bell, FileSignature } from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();
</script>

<style scoped>
.breadcrumb-trail {
  display: flex;
  gap: 8px;
  font-size: 0.8rem;
  color: var(--text-muted);
}
.breadcrumb-trail a {
  color: var(--primary-blue);
  font-weight: 600;
}
.active-crumb {
  color: var(--accent-red);
  font-weight: 600;
}
.sub-nav-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}
.sub-nav-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  background: #f8fafc;
  border: none;
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
}
.sub-nav-card:hover {
  background: #ffffff;
  border-color: var(--accent-gold);
  transform: translateY(-2px);
  box-shadow: var(--shadow-sm);
}
.sub-nav-card .card-ico {
  color: var(--accent-gold);
  flex-shrink: 0;
}
.sub-nav-card .card-info strong {
  font-size: 0.88rem;
  color: var(--primary-blue);
}
.sub-nav-card .card-info small {
  font-size: 0.75rem;
  color: var(--text-muted);
}
.view-detail-link {
  margin-left: auto;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--accent-gold);
  text-decoration: none;
}
.view-detail-link:hover {
  text-decoration: underline;
  color: var(--primary-blue);
}
.events-list-grid {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.event-featured-card {
  display: flex;
  gap: 20px;
  padding: 18px;
  background: #f8fafc;
  border: none;
  border-radius: var(--radius-sm);
}
.event-image-wrap {
  width: 220px;
  height: 160px;
  flex-shrink: 0;
  position: relative;
  border-radius: var(--radius-sm);
  overflow: hidden;
}
.ev-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.ev-tag {
  position: absolute;
  top: 8px;
  left: 8px;
  background: var(--accent-red);
  color: #fff;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 4px;
}
.event-card-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.event-card-content h4 {
  font-size: 1.05rem;
  color: var(--primary-blue);
  margin-bottom: 8px;
}
.event-meta-info {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 0.78rem;
  color: var(--text-muted);
  margin-bottom: 10px;
}
.event-desc {
  font-size: 0.85rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 14px;
  flex: 1;
}
.event-card-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  align-items: center;
  margin-top: auto;
}
.btn-view-gallery {
  display: inline-flex;
  align-items: center;
  padding: 6px 14px;
  background: #f1f5f9;
  color: var(--primary-blue);
  border: 1px solid #cbd5e1;
  border-radius: var(--radius-sm);
  font-size: 0.8rem;
  font-weight: 700;
  text-decoration: none;
  transition: all var(--transition-fast);
}
.btn-view-gallery:hover {
  background: var(--primary-blue);
  color: #fff;
  border-color: var(--primary-blue);
}
.btn-register-event {
  display: inline-flex;
  align-items: center;
  padding: 6px 14px;
  background: var(--primary-blue);
  color: #fff;
  border: none;
  border-radius: var(--radius-sm);
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
}
.btn-register-event:hover {
  background: var(--accent-red);
}
.announcements-list-wrap {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.announcement-item-row {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 14px 18px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
  border-left: none;
}
.anno-date-badge {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 110px;
}
.anno-cat {
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--primary-blue);
}
.anno-date-badge small {
  font-size: 0.72rem;
  color: var(--text-muted);
}
.anno-body h4 {
  font-size: 0.92rem;
  color: var(--primary-blue);
  margin-bottom: 4px;
}
.anno-body p {
  font-size: 0.82rem;
  color: var(--text-secondary);
  margin: 0;
  line-height: 1.5;
}

@media (max-width: 768px) {
  .sub-nav-grid {
    grid-template-columns: 1fr;
  }
  .event-featured-card {
    flex-direction: column;
  }
  .event-image-wrap {
    width: 100%;
    height: 180px;
  }
  .announcement-item-row {
    flex-direction: column;
  }
}
</style>

<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <div class="content-box">
        <div class="breadcrumb-trail">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span>/</span>
          <router-link to="/events">{{ t.events.title }}</router-link>
          <span>/</span>
          <span class="active-crumb">{{ lang === 'km' ? '១. កម្មវិធីធំៗប្រចាំឆ្នាំ' : '1. Annual Main Events & Conferences' }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">{{ lang === 'km' ? '១. កម្មវិធីធំៗប្រចាំឆ្នាំ (Main Events & Conferences)' : '1. Annual Main Events & Conferences' }}</h1>
          <p class="section-sub-title">{{ lang === 'km' ? 'សន្និសីទជាតិ សិក្ខាសាលាធុរកិច្ច និងការជួបជុំសមាជិកប្រចាំឆ្នាំរបស់ HDC' : 'Annual National Conferences, Summits & Institutional Expos' }}</p>
        </div>
      </div>

      <section class="content-box">
        <div class="events-detailed-stack">
          <div v-for="ev in t.events.mainEvents" :key="ev.id" class="ev-stack-card">
            <div class="ev-stack-img-box">
              <img :src="ev.image" :alt="ev.title" class="ev-stack-img" />
              <span class="ev-stack-badge">{{ ev.tag }}</span>
            </div>
            <div class="ev-stack-body">
              <h3>{{ ev.title }}</h3>
              <div class="ev-stack-meta">
                <span>📅 <strong>{{ ev.date }}</strong></span>
                <span>⏰ <strong>{{ ev.time }}</strong></span>
                <span>📍 <strong>{{ ev.location }}</strong></span>
              </div>
              <p class="ev-stack-desc">{{ ev.desc }}</p>

              <div class="ev-stack-action">
                <button @click="openInquiryModal({ title: ev.title, type: 'event' })" class="btn-book-ticket">
                  <Send size="14" />
                  <span>{{ lang === 'km' ? 'ចុះឈ្មោះចូលរួមកម្មវិធី' : 'Book Ticket / Register' }}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { Send } from 'lucide-vue-next';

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
.events-detailed-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.ev-stack-card {
  display: flex;
  gap: 22px;
  padding: 20px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
  border: none;
  transition: all var(--transition-fast);
}
.ev-stack-card:hover {
  background: #ffffff;
  border-color: var(--accent-gold);
  box-shadow: var(--shadow-sm);
}
.ev-stack-img-box {
  width: 260px;
  height: 190px;
  flex-shrink: 0;
  position: relative;
  border-radius: var(--radius-sm);
  overflow: hidden;
}
.ev-stack-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.ev-stack-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: var(--accent-red);
  color: #fff;
  font-size: 0.72rem;
  font-weight: 800;
  padding: 3px 8px;
  border-radius: 4px;
}
.ev-stack-body {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.ev-stack-body h3 {
  font-size: 1.15rem;
  color: var(--primary-blue);
  margin-bottom: 8px;
}
.ev-stack-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  font-size: 0.82rem;
  color: var(--text-secondary);
  margin-bottom: 12px;
  padding-bottom: 10px;
  border-bottom: none;
}
.ev-stack-desc {
  font-size: 0.88rem;
  line-height: 1.6;
  color: var(--text-secondary);
  margin-bottom: 16px;
  flex: 1;
}
.btn-book-ticket {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 18px;
  background: var(--primary-blue);
  color: #fff;
  border: none;
  border-radius: var(--radius-sm);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
}
.btn-book-ticket:hover {
  background: var(--accent-red);
}

@media (max-width: 768px) {
  .ev-stack-card {
    flex-direction: column;
  }
  .ev-stack-img-box {
    width: 100%;
    height: 180px;
  }
}
</style>

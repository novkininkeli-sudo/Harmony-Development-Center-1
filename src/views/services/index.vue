<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <div class="content-box">
        <div class="breadcrumb-trail">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span>/</span>
          <span class="active-crumb">B. {{ t.revenue.title }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">B. {{ t.revenue.title }}</h1>
          <p class="section-sub-title">{{ t.revenue.subtitle }}</p>
        </div>
      </div>

      <!-- Quick Sub-navigation Cards -->
      <div class="content-box">
        <div class="sub-nav-grid">
          <router-link to="/services/coaching-counselling" class="sub-nav-card">
            <MessageSquareHeart size="20" class="card-ico" />
            <div class="card-info">
              <strong>1. Coaching & Counseling</strong>
              <small>{{ lang === 'km' ? 'ការបង្វឹក និងប្រឹក្សាយោបល់' : 'Clinical & Marital Therapy' }}</small>
            </div>
          </router-link>
          <router-link to="/services/capacity-building" class="sub-nav-card">
            <GraduationCap size="20" class="card-ico" />
            <div class="card-info">
              <strong>2. Capacity Building & Education</strong>
              <small>{{ lang === 'km' ? 'កសាងសមត្ថភាព និងការអប់រំ' : 'Leadership & Soft Skills' }}</small>
            </div>
          </router-link>
          <router-link to="/services/matchmaking" class="sub-nav-card">
            <Sparkles size="20" class="card-ico" />
            <div class="card-info">
              <strong>3. Matchmaking & Relationship Preparation</strong>
              <small>{{ lang === 'km' ? 'ការផ្គូផ្គង និងរៀបចំទំនាក់ទំនង' : 'Soulmate Matching' }}</small>
            </div>
          </router-link>
          <router-link to="/services/recruitment" class="sub-nav-card">
            <UserCheck size="20" class="card-ico" />
            <div class="card-info">
              <strong>4. Recruitment & Talent Development</strong>
              <small>{{ lang === 'km' ? 'ការជ្រើសរើស និងអភិវឌ្ឍទេពកោសល្យ' : 'Talent & Executive Search' }}</small>
            </div>
          </router-link>
          <router-link to="/services/networking-events" class="sub-nav-card">
            <Share2 size="20" class="card-ico" />
            <div class="card-info">
              <strong>5. Networking & Events</strong>
              <small>{{ lang === 'km' ? 'បណ្តាញទំនាក់ទំនង និងព្រឹត្តិការណ៍' : 'Executive Business Hub' }}</small>
            </div>
          </router-link>
        </div>
      </div>

      <!-- Revenue Streams Grid -->
      <div class="revenue-streams-container">
        <div v-for="(item, idx) in t.revenue.list" :key="item.id" class="content-box revenue-stream-card">
          <div class="stream-header">
            <div class="stream-icon-badge">
              <component :is="getIcon(item.id)" size="24" />
            </div>
            <div class="stream-title-box">
              <h3>{{ item.title }}</h3>
              <span class="stream-badge">Stream 0{{ idx + 1 }}</span>
            </div>
            <router-link :to="`/services/${item.id === 'counselling' ? 'coaching-counselling' : item.id === 'networking' ? 'networking-events' : item.id}`" class="view-stream-link">
              {{ lang === 'km' ? 'មើលទំព័រ' : 'View Page' }} &rarr;
            </router-link>
          </div>

          <p class="stream-desc">{{ item.desc }}</p>

          <div class="stream-footer">
            <button @click="openInquiryModal({ title: item.title, type: item.id })" class="stream-btn">
              <span>{{ item.action }}</span>
              <ArrowRight size="14" />
            </button>
          </div>
        </div>
      </div>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { MessageSquareHeart, Share2, UserCheck, GraduationCap, Sparkles, ArrowRight } from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const getIcon = (id) => {
  switch (id) {
    case 'counselling': return MessageSquareHeart;
    case 'networking': return Share2;
    case 'recruitment': return UserCheck;
    case 'capacity-building': return GraduationCap;
    case 'matchmaking': return Sparkles;
    default: return Sparkles;
  }
};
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
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  gap: 12px;
}
.sub-nav-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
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
  font-size: 0.85rem;
  color: var(--primary-blue);
  display: block;
}
.sub-nav-card .card-info small {
  font-size: 0.72rem;
  color: var(--text-muted);
}
.revenue-streams-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.revenue-stream-card {
  border-left: none;
}
.stream-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 12px;
}
.stream-icon-badge {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  background: #eff6ff;
  color: var(--primary-blue);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.stream-title-box {
  flex: 1;
}
.stream-title-box h3 {
  font-size: 1.05rem;
  color: var(--primary-blue);
  margin: 0 0 2px;
}
.stream-badge {
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--accent-gold);
  text-transform: uppercase;
}
.view-stream-link {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--accent-gold);
  text-decoration: none;
  padding: 4px 10px;
  border: none;
  border-radius: var(--radius-sm);
}
.view-stream-link:hover {
  background: var(--accent-gold);
  color: #fff;
}
.stream-desc {
  font-size: 0.9rem;
  line-height: 1.7;
  color: var(--text-secondary);
  margin-bottom: 16px;
}
.stream-footer {
  display: flex;
  justify-content: flex-end;
}
.stream-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: var(--primary-blue);
  color: #fff;
  border: none;
  border-radius: var(--radius-sm);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
}
.stream-btn:hover {
  background: var(--accent-red);
}
</style>

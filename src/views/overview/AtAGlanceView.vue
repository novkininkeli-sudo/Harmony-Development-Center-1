<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box glance-main-card">
        
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/overview">{{ t.overview.title }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ t.overview.atAGlance.title }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="glance-header">
          <div class="header-badge">
            <Eye size="14" />
            <span>{{ t.overview.atAGlance.badge }}</span>
          </div>
          <h1 class="glance-title">{{ t.overview.atAGlance.title }}</h1>
          <div class="glance-motto-wrap">
            <Quote size="16" class="motto-quote-ico" />
            <p class="glance-motto">“{{ t.overview.atAGlance.motto }}”</p>
          </div>
          <p class="glance-intro">{{ t.overview.atAGlance.intro }}</p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Accordion Controls Bar -->
        <div class="glance-controls-bar">
          <div class="controls-left">
            <span class="controls-hint">{{ lang === 'km' ? 'ចុចលើប្រអប់នីមួយៗ ដើម្បីពង្រីក ឬបង្រួមព័ត៌មានលម្អិត' : 'Click any section to expand or collapse details' }}</span>
          </div>
          <div class="controls-right">
            <button 
              type="button" 
              class="control-action-btn"
              @click="toggleAllSections"
            >
              <span>{{ allOpen ? (lang === 'km' ? 'បង្រួមទាំងអស់' : 'Collapse All') : (lang === 'km' ? 'ពង្រីកទាំងអស់' : 'Expand All') }}</span>
            </button>
          </div>
        </div>

        <!-- 4. Collapsible Accordion Sections (TRAINING, RETREATS, MICE, WEDDINGS) -->
        <div class="glance-accordion-list">
          <div 
            v-for="(item, idx) in t.overview.atAGlance.services" 
            :key="item.id"
            class="glance-accordion-card"
            :class="[`theme-${item.color}`, { 'is-open': openItems[item.id] }]"
          >
            <!-- Card Header (Clickable to collapse/expand) -->
            <button 
              type="button"
              class="glance-accordion-header"
              @click="toggleItem(item.id)"
              :aria-expanded="openItems[item.id]"
            >
              <div class="card-header-left">
                <span class="card-number">{{ item.number }}</span>
                <div class="card-icon-pill" :class="`pill-${item.color}`">
                  <component :is="getServiceIcon(item.id)" size="18" />
                </div>
                <div class="card-title-group">
                  <h3 class="card-service-title">{{ item.title }}</h3>
                  <span class="card-service-tagline">{{ item.tagline }}</span>
                </div>
              </div>

              <div class="card-header-right">
                <span class="toggle-status-text">
                  {{ openItems[item.id] ? (lang === 'km' ? 'បង្រួម' : 'Collapse') : (lang === 'km' ? 'ពង្រីក' : 'Expand') }}
                </span>
                <div class="chevron-circle" :class="{ 'rotated': openItems[item.id] }">
                  <ChevronDown size="16" />
                </div>
              </div>
            </button>

            <!-- Card Body / Detail View (Smooth collapse transition) -->
            <transition name="glance-expand">
              <div v-show="openItems[item.id]" class="glance-accordion-body">
                <div class="accordion-body-inner">
                  <div class="detail-description-box">
                    <p class="detail-desc-text">{{ item.desc }}</p>
                  </div>

                  <!-- Action Link to related full section/package -->
                  <div class="detail-action-row">
                    <router-link :to="item.link" class="service-detail-link">
                      <span>{{ item.linkText }}</span>
                      <ArrowRight size="14" />
                    </router-link>
                  </div>
                </div>
              </div>
            </transition>
          </div>
        </div>

        <!-- 5. Bottom Quick Actions Toolbar -->
        <section class="glance-quick-actions-bar">
          <div class="quick-actions-title">
            <Sparkles size="15" class="qa-sparkle" />
            <span>{{ lang === 'km' ? 'ផ្លូវកាត់ និងសកម្មភាពរហ័ស' : 'Explore & Connect' }}</span>
          </div>
          <div class="quick-actions-grid">
            <router-link 
              v-for="(qa, qIdx) in t.overview.atAGlance.quickActions" 
              :key="qIdx"
              :to="qa.link"
              class="quick-action-pill"
            >
              <span>{{ qa.label }}</span>
              <ArrowRight size="13" />
            </router-link>
          </div>
        </section>

        <!-- 6. Footer Consultation CTA Banner -->
        <div class="glance-cta-banner">
          <div class="cta-text">
            <h3>{{ lang === 'km' ? 'ចាប់ផ្តើមដំណើរការផ្លាស់ប្តូរជីវិតរបស់អ្នកជាមួយយើង' : 'Start Your Transformational Journey Today' }}</h3>
            <p>{{ lang === 'km' ? 'ទាក់ទងមកកាន់ HDC ដើម្បីទទួលបានព័ត៌មានលម្អិត និងការប្រឹក្សាស្របតាមតម្រូវការជាក់ស្តែងរបស់អ្នក' : 'Connect with HDC team to explore customized programs designed for your life goals.' }}</p>
          </div>
          <button 
            type="button"
            @click="openInquiryModal({ title: t.overview.atAGlance.title, type: 'at-a-glance' })" 
            class="glance-cta-button"
          >
            <Send size="15" />
            <span>{{ lang === 'km' ? 'ស្នើសុំការប្រឹក្សា' : 'Request Consultation' }}</span>
          </button>
        </div>

      </article>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { 
  Eye,
  Quote,
  ChevronDown,
  GraduationCap,
  Compass,
  Users,
  HeartHandshake,
  ArrowRight,
  Sparkles,
  Send
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

// Default: all 4 items open for immediate reading and easy collapse
const openItems = ref({
  training: true,
  retreats: true,
  mice: true,
  weddings: true
});

const toggleItem = (id) => {
  openItems.value[id] = !openItems.value[id];
};

const allOpen = computed(() => {
  return Object.values(openItems.value).every(Boolean);
});

const toggleAllSections = () => {
  const target = !allOpen.value;
  openItems.value = {
    training: target,
    retreats: target,
    mice: target,
    weddings: target
  };
};

const getServiceIcon = (id) => {
  switch (id) {
    case 'training': return GraduationCap;
    case 'retreats': return Compass;
    case 'mice': return Users;
    case 'weddings': return HeartHandshake;
    default: return Sparkles;
  }
};
</script>

<style scoped>
.page-layout-grid {
  display: grid;
  grid-template-columns: 240px 1fr 280px;
  gap: 16px;
  align-items: start;
  margin-top: 14px;
  margin-bottom: 30px;
}

.main-content-pane {
  min-width: 0;
}

.glance-main-card {
  background: #ffffff;
  border-radius: 12px;
  padding: 24px 28px 30px;
  box-shadow: 0 4px 18px rgba(0, 45, 92, 0.05);
  border: 1px solid #e2e8f0;
}

/* 1. Breadcrumbs */
.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.82rem;
  color: #64748b;
  margin-bottom: 18px;
  flex-wrap: wrap;
}
.breadcrumb-trail a {
  color: var(--primary-blue);
  text-decoration: none;
  font-weight: 600;
  transition: color 0.2s;
}
.breadcrumb-trail a:hover {
  color: var(--accent-red);
}
.crumb-sep {
  color: #94a3b8;
}
.active-crumb {
  color: var(--accent-red);
  font-weight: 700;
}

/* 2. Header */
.glance-header {
  margin-bottom: 22px;
}
.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(189, 147, 80, 0.12);
  border: 1px solid rgba(189, 147, 80, 0.35);
  color: #936a24;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  margin-bottom: 10px;
}
.glance-title {
  font-family: var(--font-khmer-title);
  font-size: 1.55rem;
  font-weight: 800;
  color: #0f172a;
  line-height: 1.35;
  margin: 0 0 10px;
}
.glance-motto-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, rgba(22, 38, 70, 0.05) 0%, rgba(189, 147, 80, 0.08) 100%);
  border-left: 3px solid var(--hdc-gold, #BD9350);
  border-radius: 6px;
  padding: 8px 14px;
  margin-bottom: 12px;
}
.motto-quote-ico {
  color: var(--hdc-gold, #BD9350);
  flex-shrink: 0;
}
.glance-motto {
  font-family: var(--font-khmer-title);
  font-size: 0.92rem;
  font-weight: 700;
  color: #162646;
  margin: 0;
  line-height: 1.45;
}
.glance-intro {
  font-size: 0.94rem;
  line-height: 1.7;
  color: #334155;
  margin: 0 0 14px;
}
.gold-divider {
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg, var(--hdc-gold, #BD9350), rgba(189, 147, 80, 0.2), transparent);
}

/* 3. Controls Bar */
.glance-controls-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 8px 14px;
  margin-bottom: 14px;
  flex-wrap: wrap;
}
.controls-hint {
  font-size: 0.78rem;
  color: #64748b;
  font-style: italic;
}
.control-action-btn {
  background: #ffffff;
  border: 1px solid #cbd5e1;
  color: var(--primary-blue);
  padding: 4px 12px;
  border-radius: 6px;
  font-size: 0.76rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: var(--font-khmer-title);
}
.control-action-btn:hover {
  background: var(--primary-blue);
  color: #ffffff;
  border-color: var(--primary-blue);
}

/* 4. Accordion List */
.glance-accordion-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
}

.glance-accordion-card {
  background: #ffffff;
  border: 1.5px solid #e2e8f0;
  border-radius: 10px;
  overflow: hidden;
  transition: all 0.22s ease;
  box-shadow: 0 2px 8px rgba(0, 45, 92, 0.03);
}

.glance-accordion-card:hover {
  border-color: #cbd5e1;
  box-shadow: 0 4px 14px rgba(0, 45, 92, 0.07);
}

.glance-accordion-card.is-open {
  box-shadow: 0 6px 18px rgba(0, 45, 92, 0.08);
}

.glance-accordion-card.theme-crimson.is-open { border-color: rgba(129, 24, 47, 0.4); }
.glance-accordion-card.theme-navy.is-open    { border-color: rgba(22, 38, 70, 0.4); }
.glance-accordion-card.theme-gold.is-open    { border-color: rgba(189, 147, 80, 0.5); }
.glance-accordion-card.theme-green.is-open   { border-color: rgba(18, 85, 53, 0.4); }

/* Header button */
.glance-accordion-header {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 18px;
  background: #ffffff;
  border: none;
  cursor: pointer;
  text-align: left;
  transition: background 0.2s ease;
}

.glance-accordion-card.is-open .glance-accordion-header {
  background: #fcfcfd;
  border-bottom: 1px solid #f1f5f9;
}

.glance-accordion-header:hover {
  background: #f8fafc;
}

.card-header-left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  flex: 1;
}

.card-number {
  font-size: 0.78rem;
  font-weight: 800;
  color: #94a3b8;
  font-family: var(--font-khmer-title);
}

.card-icon-pill {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: #ffffff;
}

.pill-crimson { background: linear-gradient(135deg, #a31d1d, #81182F); }
.pill-navy    { background: linear-gradient(135deg, #162646, #0d3472); }
.pill-gold    { background: linear-gradient(135deg, #BD9350, #966f2a); }
.pill-green   { background: linear-gradient(135deg, #16a34a, #125535); }

.card-title-group {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.card-service-title {
  font-family: var(--font-khmer-title);
  font-size: 0.98rem;
  font-weight: 800;
  color: #0f172a;
  margin: 0 0 2px;
  line-height: 1.35;
}

.card-service-tagline {
  font-size: 0.74rem;
  color: #64748b;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.card-header-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.toggle-status-text {
  font-size: 0.72rem;
  color: #94a3b8;
  font-weight: 600;
  font-family: var(--font-khmer-title);
}

.chevron-circle {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: #f1f5f9;
  color: #475569;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.25s ease, background 0.2s, color 0.2s;
}

.chevron-circle.rotated {
  transform: rotate(180deg);
  background: var(--primary-blue);
  color: #ffffff;
}

/* Accordion body */
.glance-accordion-body {
  overflow: hidden;
}

.accordion-body-inner {
  padding: 16px 18px 20px 66px;
  background: #ffffff;
}

.detail-description-box {
  background: #f8fafc;
  border-left: 3px solid #cbd5e1;
  padding: 12px 16px;
  border-radius: 0 6px 6px 0;
  margin-bottom: 14px;
}

.glance-accordion-card.theme-crimson .detail-description-box { border-left-color: #81182F; }
.glance-accordion-card.theme-navy .detail-description-box    { border-left-color: #162646; }
.glance-accordion-card.theme-gold .detail-description-box    { border-left-color: #BD9350; }
.glance-accordion-card.theme-green .detail-description-box   { border-left-color: #125535; }

.detail-desc-text {
  font-size: 0.94rem;
  color: #1e293b;
  line-height: 1.7;
  margin: 0;
}

.detail-action-row {
  display: flex;
  align-items: center;
}

.service-detail-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 16px;
  border-radius: 6px;
  font-size: 0.82rem;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.2s ease;
  font-family: var(--font-khmer-title);
  background: #f1f5f9;
  color: var(--primary-blue);
  border: 1px solid #cbd5e1;
}

.service-detail-link:hover {
  background: var(--primary-blue);
  color: #ffffff;
  border-color: var(--primary-blue);
  transform: translateX(2px);
}

/* Accordion Transition */
.glance-expand-enter-active,
.glance-expand-leave-active {
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  max-height: 500px;
}

.glance-expand-enter-from,
.glance-expand-leave-to {
  max-height: 0;
  opacity: 0;
}

/* 5. Quick Actions Toolbar */
.glance-quick-actions-bar {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 14px 18px;
  margin-bottom: 24px;
}

.quick-actions-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.76rem;
  font-weight: 800;
  color: var(--hdc-navy, #162646);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 10px;
  font-family: var(--font-khmer-title);
}

.qa-sparkle {
  color: var(--hdc-gold, #BD9350);
}

.quick-actions-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.quick-action-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 999px;
  color: var(--primary-blue);
  font-size: 0.8rem;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.2s ease;
  font-family: var(--font-khmer-title);
}

.quick-action-pill:hover {
  background: var(--primary-blue);
  color: #ffffff;
  border-color: var(--primary-blue);
  transform: translateY(-1px);
}

/* 6. CTA Banner */
.glance-cta-banner {
  background: linear-gradient(135deg, var(--hdc-navy, #162646) 0%, #0d1a33 100%);
  border: 1px solid rgba(189, 147, 80, 0.35);
  border-radius: 10px;
  padding: 20px 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  color: #ffffff;
}

.cta-text h3 {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--hdc-gold, #BD9350);
  margin: 0 0 6px;
}

.cta-text p {
  font-size: 0.84rem;
  color: #e2e8f0;
  margin: 0;
  line-height: 1.5;
}

.glance-cta-button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: linear-gradient(135deg, var(--hdc-gold, #BD9350), #a27a38);
  color: #ffffff;
  font-family: var(--font-khmer-title);
  font-size: 0.84rem;
  font-weight: 700;
  padding: 10px 18px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: all 0.2s ease;
  box-shadow: 0 3px 10px rgba(189, 147, 80, 0.35);
}

.glance-cta-button:hover {
  background: #ffffff;
  color: var(--primary-dark);
  transform: translateY(-1px);
}

/* Responsive */
@media (max-width: 991px) {
  .page-layout-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .glance-main-card {
    padding: 16px 14px 22px;
  }
  .glance-title {
    font-size: 1.25rem;
  }
  .card-header-left {
    gap: 8px;
  }
  .accordion-body-inner {
    padding: 12px 12px 16px 12px;
  }
  .toggle-status-text {
    display: none;
  }
  .glance-cta-banner {
    flex-direction: column;
    align-items: flex-start;
  }
  .glance-cta-button {
    width: 100%;
    justify-content: center;
  }
}
</style>

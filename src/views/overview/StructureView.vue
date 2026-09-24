<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box structure-main-card">
        <!-- 1. Page Header -->
        <header class="structure-page-header">
          <nav class="breadcrumb-trail" aria-label="Breadcrumb">
            <router-link to="/">{{ t.nav.home }}</router-link>
            <span class="crumb-sep">/</span>
            <router-link to="/overview">{{ t.overview.title }}</router-link>
            <span class="crumb-sep">/</span>
            <span class="active-crumb">{{ lang === 'km' ? '៦. ' : '6. ' }}{{ t.overview.structure.title }}</span>
          </nav>

          <div class="header-badge-row">
            <div class="header-badge">
              <Network size="14" />
              <span>{{ lang === 'km' ? 'ឋានានុក្រម និងរចនាសម្ព័ន្ធគ្រប់គ្រង' : 'GOVERNANCE & LEADERSHIP' }}</span>
            </div>
          </div>
          <h1 class="structure-main-heading">{{ lang === 'km' ? '៦. ' : '6. ' }}{{ t.overview.structure.title }}</h1>
          <p class="structure-sub-heading">{{ lang === 'km' ? 'រចនាសម្ព័ន្ធដឹកនាំ គណៈគ្រប់គ្រង និងថ្នាក់ដឹកនាំស្ថាប័ន HDC ទាំង ៥ រូប' : 'Institutional Leadership Team & Governance Structure' }}</p>
          <div class="structure-header-line"></div>
        </header>

        <!-- 2. Organizational Members (Full Width Photos, Clean, Flat, Interactive Full Screen) -->
        <div class="members-rows-container">
          <div 
            v-for="(member, idx) in t.overview.structure.levels" 
            :key="idx" 
            class="member-row-card"
          >
            <!-- Card Body Content -->
            <div class="card-inner">
              <div class="card-centered-content">
                <!-- Large Rectangular Photo (Full Width, Fills Frame, Click to Open Full Screen) -->
                <div 
                  class="centered-photo-frame"
                  @click="openFullScreen(idx)"
                  :title="lang === 'km' ? 'ចុចដើម្បីមើលពេញអេក្រង់' : 'Click to View Full Screen'"
                  role="button"
                  tabindex="0"
                  @keydown.enter="openFullScreen(idx)"
                  @keydown.space.prevent="openFullScreen(idx)"
                >
                  <img :src="getMemberImage(idx, member.image)" :alt="member.name" class="centered-photo-img" />

                  <!-- Permanent Floating Full Screen Badge -->
                  <button 
                    type="button" 
                    class="photo-fullscreen-trigger" 
                    @click.stop="openFullScreen(idx)"
                    :title="lang === 'km' ? 'ពង្រីកពេញអេក្រង់' : 'View Full Screen'"
                  >
                    <Maximize2 :size="14" />
                    <span>{{ lang === 'km' ? 'ពេញអេក្រង់' : 'Full Screen' }}</span>
                  </button>

                  <!-- Hover Expand Overlay -->
                  <div class="photo-expand-overlay">
                    <div class="expand-icon-badge">
                      <Maximize2 :size="24" />
                    </div>
                    <span class="expand-label">{{ lang === 'km' ? 'ចុចដើម្បីមើលពេញអេក្រង់' : 'Click to View Full Screen' }}</span>
                  </div>
                </div>

                <!-- Position Tag, Name & Role, and Description (NO CARD FOOTER) -->
                <div class="centered-text-block">
                  <div class="centered-pos-wrapper">
                    <span class="centered-pos-pill" :class="getPosPillClass(idx)">
                      {{ member.position }}
                    </span>
                  </div>
                  <h3 class="centered-member-name">
                    {{ member.name }} <span class="name-role-sep">–</span> <span class="role-highlight">{{ member.role }}</span>
                  </h3>
                  <p class="centered-desc">{{ member.desc }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Reusable Fullscreen Lightbox Modal -->
        <LeaderPhotoModal 
          :is-open="isModalOpen"
          :initial-index="selectedMemberIdx"
          :members="t.overview.structure.levels"
          :member-images="memberImages"
          @close="closeFullScreen"
          @change="(newIdx) => selectedMemberIdx = newIdx"
        />
      </article>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import LeaderPhotoModal from '../../components/common/LeaderPhotoModal.vue';
import { Network, Maximize2 } from 'lucide-vue-next';

import member1Img from '../../assets/members/1.jpg';
import member2Img from '../../assets/members/2.png';
import member3Img from '../../assets/members/3.jpg';
import member4Img from '../../assets/members/4.jpg';
import member5Img from '../../assets/members/5.jpg';

const memberImages = [member1Img, member2Img, member3Img, member4Img, member5Img];

const getMemberImage = (idx, fallback) => {
  return memberImages[idx] || fallback;
};

const { t, lang } = useLanguage();

const isModalOpen = ref(false);
const selectedMemberIdx = ref(0);

const openFullScreen = (idx) => {
  selectedMemberIdx.value = idx;
  isModalOpen.value = true;
};

const closeFullScreen = () => {
  isModalOpen.value = false;
};

const getPosPillClass = (idx) => {
  const posPills = ['gold-pill', 'blue-pill-tag', 'emerald-pill', 'amber-pill', 'teal-pill'];
  return posPills[idx % posPills.length];
};
</script>

<style scoped>
.structure-main-card {
  padding: 30px 34px 44px;
  background: #ffffff;
  border-radius: var(--radius-md);
  border: 1px solid #e2e8f0;
  box-shadow: none;
}

/* Page Header */
.structure-page-header {
  margin-bottom: 26px;
}

.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: #64748b;
  margin-bottom: 14px;
}

.breadcrumb-trail a {
  color: var(--primary-blue);
  font-weight: 600;
  text-decoration: none;
}

.crumb-sep {
  color: #cbd5e1;
}

.active-crumb {
  color: var(--accent-red);
  font-weight: 600;
}

.header-badge-row {
  margin-bottom: 8px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f0f7ff;
  color: var(--primary-blue);
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.5px;
}

.structure-main-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  line-height: 1.4;
  margin: 0 0 4px 0;
}

.structure-sub-heading {
  font-size: 0.92rem;
  color: #64748b;
  margin: 0 0 14px 0;
  font-weight: 500;
}

.structure-header-line {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}

/* Members Row Container: 1 Member per Row */
.members-rows-container {
  display: flex;
  flex-direction: column;
  gap: 28px;
  width: 100%;
  margin-top: 18px;
}

/* Clean, Flat Card (No Shadow, No Border) */
.member-row-card {
  position: relative;
  background: #ffffff;
  border-radius: 16px;
  border: none;
  box-shadow: none;
  overflow: hidden;
  width: 100%;
}

/* Card Body Content */
.card-inner {
  padding: 28px 24px 32px;
}

.card-centered-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

/* Large Centered Rectangular Photo (Full Width, Fills Frame Edge-to-Edge) */
.centered-photo-frame {
  width: 100%;
  max-width: 100%;
  aspect-ratio: 4 / 5;
  max-height: 600px;
  height: auto;
  border-radius: 16px;
  overflow: hidden;
  position: relative;
  margin: 0 auto 24px auto;
  background: #0f172a;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #e2e8f0;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
}

.centered-photo-frame:hover {
  transform: translateY(-2px);
  border-color: #93c5fd;
  box-shadow: 0 12px 30px rgba(8, 59, 102, 0.12);
}

.centered-photo-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  display: block;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.centered-photo-frame:hover .centered-photo-img {
  transform: scale(1.025);
}

/* Floating Full Screen Trigger Badge */
.photo-fullscreen-trigger {
  position: absolute;
  top: 14px;
  right: 14px;
  z-index: 5;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(15, 23, 42, 0.78);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.22);
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.22s ease;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.25);
}

.photo-fullscreen-trigger:hover {
  background: #2563eb;
  border-color: #60a5fa;
  transform: scale(1.05);
}

/* Hover Expand Overlay */
.photo-expand-overlay {
  position: absolute;
  inset: 0;
  z-index: 4;
  background: linear-gradient(180deg, rgba(15, 23, 42, 0.05) 0%, rgba(15, 23, 42, 0.65) 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
}

.centered-photo-frame:hover .photo-expand-overlay {
  opacity: 1;
}

.expand-icon-badge {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.95);
  color: var(--primary-blue);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
  transform: scale(0.9);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.centered-photo-frame:hover .expand-icon-badge {
  transform: scale(1);
}

.expand-label {
  color: #ffffff;
  font-size: 0.88rem;
  font-weight: 600;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.6);
  letter-spacing: 0.02em;
}

/* Centered Text Elements (No Footer Below) */
.centered-text-block {
  max-width: 720px;
  margin: 0 auto;
}

.centered-pos-wrapper {
  margin-bottom: 10px;
}

.centered-pos-pill {
  display: inline-block;
  font-size: 0.82rem;
  font-weight: 700;
  padding: 4px 16px;
  border-radius: 6px;
  letter-spacing: 0.02em;
}

.gold-pill {
  background: #fef3c7;
  color: #92400e;
  border: 1px solid #fde68a;
}

.blue-pill-tag {
  background: #e0edfa;
  color: var(--primary-blue);
  border: 1px solid #bae6fd;
}

.emerald-pill {
  background: #dcfce7;
  color: #166534;
  border: 1px solid #bbf7d0;
}

.amber-pill {
  background: #fef3c7;
  color: #92400e;
  border: 1px solid #fde68a;
}

.teal-pill {
  background: #ccfbf1;
  color: #115e59;
  border: 1px solid #99f6e4;
}

.centered-member-name {
  font-family: var(--font-khmer-title);
  font-size: 1.35rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0 0 10px 0;
  line-height: 1.4;
}

.name-role-sep {
  color: #94a3b8;
  font-weight: 400;
  margin: 0 4px;
}

.role-highlight {
  font-weight: 600;
  color: var(--primary-blue);
}

.centered-desc {
  font-size: 0.95rem;
  color: #475569;
  line-height: 1.7;
  max-width: 680px;
  margin: 0 auto;
}

/* Responsive */
@media (max-width: 640px) {
  .structure-main-card {
    padding: 20px 16px 32px;
  }

  .card-inner {
    padding: 20px 14px 24px;
  }

  .card-header-strip {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    padding: 12px 16px;
  }

  .centered-photo-frame {
    max-width: 100%;
    aspect-ratio: 4 / 5;
    max-height: 480px;
    border-radius: 12px;
  }

  .photo-fullscreen-trigger {
    top: 10px;
    right: 10px;
    padding: 5px 10px;
    font-size: 0.72rem;
  }

  .centered-member-name {
    font-size: 1.18rem;
  }
}
</style>


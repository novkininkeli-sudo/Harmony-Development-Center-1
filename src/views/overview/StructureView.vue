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
            <span class="active-crumb">{{ pageNumber }}{{ pageTitle }}</span>
          </nav>

          <h1 class="structure-main-heading">{{ pageNumber }}{{ pageTitle }}</h1>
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
                  :title="lang === 'km' ? 'ចុចដើម្បីមើលព័ត៌មានលម្អិត' : 'Click to View Profile'"
                  role="button"
                  tabindex="0"
                  @keydown.enter="openFullScreen(idx)"
                  @keydown.space.prevent="openFullScreen(idx)"
                >
                  <img :src="getMemberImage(idx, member.image)" :alt="member.name" class="centered-photo-img" />

                  <!-- Elegant Hover Action Pill -->
                  <div class="photo-hover-pill">
                    <Eye :size="16" />
                    <span>{{ lang === 'km' ? 'មើលព័ត៌មានលម្អិត' : 'View Profile' }}</span>
                  </div>
                </div>

                <!-- Position Tag & Name (Clean, Focused, Minimalist) -->
                <div class="centered-text-block">
                  <div class="centered-pos-wrapper">
                    <span class="centered-pos-pill" :class="getPosPillClass(idx)">
                      {{ member.position }}
                    </span>
                  </div>
                  <h3 class="centered-member-name">
                    {{ member.name }}
                  </h3>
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
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import LeaderPhotoModal from '../../components/common/LeaderPhotoModal.vue';
import { Eye } from 'lucide-vue-next';

import member1Img from '../../assets/members/1.webp';
import member3Img from '../../assets/members/3.webp';
import member4Img from '../../assets/members/4.webp';
import member5Img from '../../assets/members/5.webp';
import member6Img from '../../assets/members/6.webp';
// Hidden per request: H.E. Sary Bothchakrya
// import member7Img from '../../assets/members/2.webp';
import member8Img from '../../assets/members/7.webp';


const memberImages = [ member8Img, member1Img, member6Img, member3Img, member4Img, member5Img];

const getMemberImage = (idx, fallback) => {
  return memberImages[idx] || fallback;
};

const route = useRoute();
const { t, lang } = useLanguage();

const isBiographyRoute = computed(() => {
  return route.path.includes('biography');
});

const pageNumber = computed(() => {
  return isBiographyRoute.value ? (lang.value === 'km' ? '១១. ' : '11. ') : (lang.value === 'km' ? '០៨. ' : '08. ');
});

const pageTitle = computed(() => {
  if (isBiographyRoute.value) {
    return lang.value === 'km'
      ? 'ជីវប្រវត្តិស្ថាបនិក និងក្រុមប្រឹក្សាភិបាល'
      : 'Biography of Founder & Board of Directors';
  }
  return t.value.overview.structure.title;
});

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

.structure-main-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  line-height: 1.4;
  margin: 0 0 14px 0;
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

/* Elegant Hover Action Pill */
.photo-hover-pill {
  position: absolute;
  bottom: 20px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(8, 59, 102, 0.9);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: #ffffff;
  padding: 8px 20px;
  border-radius: 30px;
  font-size: 0.88rem;
  font-weight: 600;
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.28);
  border: 1px solid rgba(255, 255, 255, 0.25);
  opacity: 0;
  transform: translateY(8px);
  transition: all 0.25s ease;
  pointer-events: none;
}

.centered-photo-frame:hover .photo-hover-pill {
  opacity: 1;
  transform: translateY(0);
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


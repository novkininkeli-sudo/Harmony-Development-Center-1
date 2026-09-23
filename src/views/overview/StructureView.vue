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

        <!-- 2. Organizational Members (1 Card Per Row, Clean, Flat, No Shadow, No Footer, No Header) -->
        <div class="members-rows-container">
          <div 
            v-for="(member, idx) in t.overview.structure.levels" 
            :key="idx" 
            class="member-row-card"
          >
            <!-- Card Body Content -->
            <div class="card-inner">
              <div class="card-centered-content">
                <!-- Large Rectangular Photo (Clean & No Shadow) -->
                <div class="centered-photo-frame">
                  <img :src="getMemberImage(idx, member.image)" :alt="member.name" class="centered-photo-img" />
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
      </article>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { Network } from 'lucide-vue-next';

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

/* Large Centered Rectangular Photo (Clean, Flat, No Shadow) */
.centered-photo-frame {
  width: 100%;
  max-width: 440px;
  aspect-ratio: 3 / 4;
  max-height: 580px;
  height: auto;
  border-radius: 14px;
  overflow: hidden;
  position: relative;
  margin: 0 auto 22px auto;
  box-shadow: none;
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #e2e8f0;
}

.centered-photo-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
  display: block;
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
    aspect-ratio: 3 / 4;
  }

  .centered-member-name {
    font-size: 1.18rem;
  }
}
</style>


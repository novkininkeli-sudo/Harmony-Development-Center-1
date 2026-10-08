<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box core-main-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/overview">{{ t.overview.title }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? '៤. ' : '4. ' }}{{ t.overview.coreValues.title }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="core-header-section">
          <div class="header-badge">
            <HeartHandshake size="14" />
            <span>{{ lang === 'km' ? 'គុណតម្លៃគ្រឹះស្ថាប័ន' : 'CORE INSTITUTIONAL VALUES' }}</span>
          </div>
          <h1 class="core-title">{{ lang === 'km' ? '៤. គុណតម្លៃស្នូល' : '4. Core Values' }}</h1>
          <p class="core-subtitle">{{ lang === 'km' ? 'គុណតម្លៃគ្រឹះដែលដឹកនាំសកម្មភាព ក្រមសីលធម៌ និងសេវាកម្មទាំងអស់' : 'Core Values Guiding All Actions, Professional Ethics, and Services' }}</p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Core Values Image Showcase (Single Image Presentation) -->
        <div class="core-image-wrapper">
          <div 
            class="core-image-frame"
            @click="isModalOpen = true"
            :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពធំ' : 'Click to view full image'"
            role="button"
            tabindex="0"
            @keydown.enter="isModalOpen = true"
            @keydown.space.prevent="isModalOpen = true"
          >
            <img :src="coreImg" alt="HDC Core Values" class="core-showcase-img" />
            
            <div class="image-hover-action">
              <ZoomIn size="18" />
              <span>{{ lang === 'km' ? 'ពង្រីករូបភាពធំ' : 'View Full Image' }}</span>
            </div>
          </div>
        </div>
      </article>

      <!-- Lightbox Modal for Full Image View -->
      <Teleport to="body">
        <Transition name="fade">
          <div 
            v-if="isModalOpen" 
            class="image-modal-backdrop" 
            @click="isModalOpen = false"
          >
            <div class="modal-content-wrapper" @click.stop>
              <button 
                class="modal-close-btn" 
                @click="isModalOpen = false" 
                :title="lang === 'km' ? 'បិទ' : 'Close'"
              >
                <X size="22" />
              </button>
              <img :src="coreImg" alt="HDC Core Values" class="modal-full-img" />
            </div>
          </div>
        </Transition>
      </Teleport>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { HeartHandshake, ZoomIn, X } from 'lucide-vue-next';
import coreImg from '../../assets/images/core.jpg';

const { t, lang } = useLanguage();
const isModalOpen = ref(false);
</script>

<style scoped>
.core-main-card {
  padding: 30px 34px 38px;
  background: #ffffff;
  border-radius: var(--radius-md);
  border: none;
  box-shadow: 0 2px 12px rgba(0, 45, 92, 0.06);
}

.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: #64748b;
  margin-bottom: 18px;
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

.core-header-section {
  margin-bottom: 24px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f0f7ff;
  color: var(--primary-blue);
  border: none;
  padding: 3px 10px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}

.core-title {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
  line-height: 1.35;
}

.core-subtitle {
  font-size: 0.92rem;
  color: #64748b;
  margin: 0 0 14px 0;
  line-height: 1.5;
}

.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}

/* Image Showcase */
.core-image-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.core-image-frame {
  position: relative;
  width: 100%;
  max-width: 900px;
  border-radius: 16px;
  overflow: hidden;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  cursor: pointer;
  box-shadow: 0 4px 20px rgba(0, 45, 92, 0.06);
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
  display: flex;
  justify-content: center;
  align-items: center;
}

.core-image-frame:hover {
  transform: translateY(-2px);
  border-color: #93c5fd;
  box-shadow: 0 12px 30px rgba(8, 59, 102, 0.12);
}

.core-showcase-img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: contain;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.core-image-frame:hover .core-showcase-img {
  transform: scale(1.015);
}

/* Hover Action Pill */
.image-hover-action {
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
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.25);
  opacity: 0;
  transform: translateY(8px);
  transition: all 0.25s ease;
  pointer-events: none;
}

.core-image-frame:hover .image-hover-action {
  opacity: 1;
  transform: translateY(0);
}

/* Lightbox Modal */
.image-modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 20px;
}

.modal-content-wrapper {
  position: relative;
  max-width: 95vw;
  max-height: 92vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-full-img {
  max-width: 100%;
  max-height: 90vh;
  object-fit: contain;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
}

.modal-close-btn {
  position: absolute;
  top: -16px;
  right: -16px;
  background: #ffffff;
  color: #1e293b;
  border: none;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  transition: transform 0.2s ease, background 0.2s ease;
  z-index: 10;
}

.modal-close-btn:hover {
  transform: scale(1.1);
  background: #f1f5f9;
}

/* Transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 768px) {
  .core-main-card {
    padding: 20px 16px 28px;
  }
  .modal-close-btn {
    top: 8px;
    right: 8px;
  }
}
</style>

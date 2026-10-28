<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <div class="bio-page-wrapper">
        <!-- Top Action Bar (Breadcrumbs & PDF Download) -->
        <div class="bio-top-bar">
          <nav class="breadcrumb-trail" aria-label="Breadcrumb">
            <router-link to="/">{{ t.nav.home }}</router-link>
            <span class="crumb-sep">/</span>
            <router-link to="/overview">{{ t.overview.title }}</router-link>
            <span class="crumb-sep">/</span>
            <span class="active-crumb">
              {{ lang === 'km' ? '១១. ' + bio.title : '11. ' + bio.title }}
            </span>
          </nav>

          <a 
            :href="pdfDownloadUrl" 
            target="_blank" 
            class="download-pdf-btn"
            :title="lang === 'km' ? 'ទាញយកឯកសារជីវប្រវត្តិផ្លូវការ (PDF)' : 'Download Official Biography PDF'"
          >
            <FileDown size="16" />
            <span>{{ lang === 'km' ? 'ឯកសារ PDF ផ្លូវការ' : 'Download Official PDF' }}</span>
          </a>
        </div>

        <!-- Official Biography Document Sheet (Faithful to the original PDF) -->
        <article class="bio-document-sheet">
          <!-- Top Gold Document Rule -->
          <div class="doc-top-rule"></div>

          <!-- Document Header Block with Large Portrait -->
          <header class="doc-header-row">
            <div class="doc-title-block">
              <h1 class="person-name">{{ bio.name }}</h1>
              <p class="person-roles">{{ bio.subtitle }}</p>

              <!-- Document Subheading -->
              <h2 class="doc-subheading">{{ bio.title }}</h2>

              <!-- Business Focus -->
              <div class="business-focus-row">
                <span class="focus-label">{{ bio.focusLabel }}</span>
                <span class="focus-text">{{ bio.focus }}</span>
              </div>
            </div>

            <!-- Portrait Photo (Large) -->
            <div class="portrait-container">
              <div 
                class="portrait-frame" 
                @click="isPhotoModalOpen = true"
                role="button"
                tabindex="0"
                @keydown.enter="isPhotoModalOpen = true"
                @keydown.space.prevent="isPhotoModalOpen = true"
                :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពពេញ' : 'Click to view full portrait'"
              >
                <img 
                  :src="pichChetraImg" 
                  :alt="bio.name" 
                  class="portrait-img"
                  loading="eager"
                />
                <div class="portrait-zoom-pill">
                  <Maximize2 size="14" />
                  <span>{{ lang === 'km' ? 'ពង្រីករូបភាព' : 'View Full Portrait' }}</span>
                </div>
              </div>
            </div>
          </header>

          <!-- Introduction Paragraph -->
          <p class="bio-text-para bio-intro-para">
            {{ bio.intro }}
          </p>

          <!-- Sections -->
          <section 
            v-for="(section, sIdx) in bio.sections" 
            :key="sIdx" 
            class="bio-section-block"
          >
            <h3 class="section-title">{{ section.title }}</h3>
            <p 
              v-for="(para, pIdx) in section.paragraphs" 
              :key="pIdx" 
              class="bio-text-para"
            >
              {{ para }}
            </p>
          </section>

          <!-- Document Footer -->
          <footer class="doc-footer">
            <div class="doc-bottom-rule"></div>
            <div class="doc-footer-meta">
              <span class="footer-title">{{ bio.footer }}</span>
              <span class="footer-page-num">1</span>
            </div>
          </footer>
        </article>
      </div>

      <!-- Photo Lightbox Modal -->
      <Teleport to="body">
        <div 
          v-if="isPhotoModalOpen" 
          class="photo-lightbox-overlay" 
          @click.self="isPhotoModalOpen = false"
        >
          <div class="photo-lightbox-content">
            <button 
              class="photo-lightbox-close" 
              @click="isPhotoModalOpen = false"
              :aria-label="lang === 'km' ? 'បិទ' : 'Close'"
            >
              <X size="22" />
            </button>
            <img 
              :src="pichChetraImg" 
              :alt="bio.name" 
              class="lightbox-full-img"
            />
            <div class="lightbox-caption">
              <strong>{{ bio.name }}</strong>
              <span>{{ bio.subtitle }}</span>
            </div>
          </div>
        </div>
      </Teleport>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { FileDown, Maximize2, X } from 'lucide-vue-next';
import pichChetraImg from '../../assets/members/7.webp';

const { t, lang } = useLanguage();

// Current biography object according to active language
const bio = computed(() => {
  return t.value?.overview?.biography || {
    name: lang.value === 'km' ? 'ពេជ្រ ចិត្រា' : 'PICH CHETRA',
    subtitle: lang.value === 'km' 
      ? 'សហគ្រិន | ផលិតករ | អ្នកជំរុញការអភិវឌ្ឍសង្គម | ពិធីករ' 
      : 'Entrepreneur | Producer | Advocate | Host',
    title: lang.value === 'km' ? 'ជីវប្រវត្តិវិជ្ជាជីវៈសង្ខេប' : 'Professional Biography',
    focusLabel: lang.value === 'km' ? 'វិស័យអាជីវកម្ម៖' : 'Business Focus:',
    focus: lang.value === 'km' 
      ? 'នវានុវត្តន៍ផ្នែកបដិសណ្ឋារកិច្ច និងទេសចរណ៍ | សុខុមាលភាព | ការអប់រំ | ភាពយន្ត ប្រព័ន្ធផ្សព្វផ្សាយ និងការកម្សាន្ត' 
      : 'Hospitality & Tourism Innovation | Wellness | Education | Film, Media & Entertainment',
    intro: '',
    sections: [],
    footer: lang.value === 'km' ? 'ពេជ្រ ចិត្រា | ជីវប្រវត្តិវិជ្ជាជីវៈសង្ខេប' : 'PICH CHETRA | PROFESSIONAL BIOGRAPHY'
  };
});

// PDF download URL mapped to respective language
const pdfDownloadUrl = computed(() => {
  return lang.value === 'km'
    ? '/documents/Pich_Chetra_Professional_Biography_KH_Updated.pdf'
    : '/documents/Pich_Chetra_Professional_Biography_EN.pdf';
});

// Portrait modal state
const isPhotoModalOpen = ref(false);

const handleKeyDown = (e) => {
  if (e.key === 'Escape' && isPhotoModalOpen.value) {
    isPhotoModalOpen.value = false;
  }
};

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown);
});
</script>

<style scoped>
.bio-page-wrapper {
  max-width: 900px;
  margin: 0 auto;
}

/* 1. Top Action Bar */
.bio-top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 18px;
}

.download-pdf-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #ffffff;
  color: var(--primary-blue, #002d5c);
  border: 1.5px solid var(--accent-gold, #c59b27);
  border-radius: 8px;
  padding: 8px 16px;
  font-size: 0.85rem;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 2px 8px rgba(197, 155, 39, 0.15);
  transition: all 0.2s ease;
  white-space: nowrap;
}

.download-pdf-btn:hover {
  background: var(--primary-blue, #002d5c);
  color: #ffffff;
  border-color: var(--primary-blue, #002d5c);
  transform: translateY(-1px);
  box-shadow: 0 4px 14px rgba(0, 45, 92, 0.2);
}

/* 2. Document Sheet - Authentic & Elegant */
.bio-document-sheet {
  background: #ffffff;
  border-radius: 8px;
  padding: 44px 52px 48px;
  box-shadow: 0 4px 24px rgba(0, 45, 92, 0.06), 0 1px 3px rgba(0, 0, 0, 0.04);
  border: 1px solid #e8ecf1;
  position: relative;
}

/* Gold Top Rule from PDF */
.doc-top-rule {
  height: 2px;
  background: #c59b27;
  width: 100%;
  margin-bottom: 32px;
}

/* Header Row */
.doc-header-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 28px;
  margin-bottom: 24px;
}

.doc-title-block {
  flex: 1;
}

.person-name {
  font-family: var(--font-khmer-title, inherit);
  font-size: 2.35rem;
  font-weight: 800;
  color: #123e35; /* Dark teal / pine tone matching the PDF header */
  line-height: 1.25;
  margin: 0 0 10px 0;
  letter-spacing: 0.5px;
}

.person-roles {
  font-size: 1.02rem;
  font-weight: 600;
  color: #b5852a; /* Warm golden-brown matching the PDF role line */
  line-height: 1.45;
  margin: 0;
}

/* Portrait Frame (Large & Executive) */
.portrait-container {
  flex-shrink: 0;
}

.portrait-frame {
  width: 270px;
  aspect-ratio: 3 / 4;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 12px 36px rgba(0, 45, 92, 0.18), 0 4px 12px rgba(0, 0, 0, 0.08);
  border: 3.5px solid #ffffff;
  outline: 1.5px solid rgba(197, 155, 39, 0.5);
  cursor: pointer;
  position: relative;
  background: #021a30;
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
}

.portrait-frame:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 44px rgba(0, 45, 92, 0.25);
  outline-color: #c59b27;
}

.portrait-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease;
}

.portrait-frame:hover .portrait-img {
  transform: scale(1.03);
}

.portrait-zoom-pill {
  position: absolute;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(2, 26, 48, 0.88);
  backdrop-filter: blur(6px);
  color: #ffffff;
  font-size: 0.74rem;
  font-weight: 700;
  padding: 5px 12px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  gap: 6px;
  opacity: 0;
  transition: opacity 0.25s ease, transform 0.25s ease;
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.portrait-frame:hover .portrait-zoom-pill {
  opacity: 1;
  transform: translateX(-50%) translateY(-2px);
}

/* Subheading */
.doc-subheading {
  font-family: var(--font-khmer-title, inherit);
  font-size: 1.32rem;
  font-weight: 800;
  color: #123e35;
  margin: 18px 0 10px 0;
  line-height: 1.35;
}

/* Business Focus */
.business-focus-row {
  font-size: 0.94rem;
  line-height: 1.65;
  color: #1e293b;
  margin-bottom: 0;
}

.focus-label {
  font-weight: 800;
  color: #0f2e27;
  margin-right: 6px;
}

.focus-text {
  color: #334155;
}

/* Paragraphs */
.bio-text-para {
  font-size: 0.96rem;
  line-height: 1.82;
  color: #243242;
  margin: 0 0 16px 0;
  text-align: justify;
}

.bio-intro-para {
  margin-bottom: 24px;
}

/* Sections */
.bio-section-block {
  margin-bottom: 24px;
}

.section-title {
  font-family: var(--font-khmer-title, inherit);
  font-size: 1.2rem;
  font-weight: 800;
  color: #123e35;
  margin: 0 0 10px 0;
  line-height: 1.35;
}

/* Document Footer */
.doc-footer {
  margin-top: 40px;
}

.doc-bottom-rule {
  height: 1px;
  background: #cbd5e1;
  width: 100%;
  margin-bottom: 12px;
}

.doc-footer-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.78rem;
  font-weight: 600;
  color: #64748b;
  letter-spacing: 0.5px;
}

.footer-title {
  text-transform: uppercase;
}

.footer-page-num {
  font-weight: 700;
  color: #475569;
}

/* 3. Photo Lightbox Modal */
.photo-lightbox-overlay {
  position: fixed;
  inset: 0;
  background: rgba(2, 22, 41, 0.88);
  backdrop-filter: blur(6px);
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  animation: fadeIn 0.2s ease;
}

.photo-lightbox-content {
  position: relative;
  max-width: 520px;
  width: 100%;
  background: #021a30;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.15);
}

.photo-lightbox-close {
  position: absolute;
  top: 12px;
  right: 12px;
  background: rgba(0, 0, 0, 0.6);
  border: none;
  color: #ffffff;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s ease;
  z-index: 10;
}

.photo-lightbox-close:hover {
  background: rgba(197, 155, 39, 0.9);
}

.lightbox-full-img {
  width: 100%;
  height: auto;
  max-height: 75vh;
  object-fit: cover;
  display: block;
}

.lightbox-caption {
  padding: 16px 20px;
  background: #03213e;
  color: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.lightbox-caption strong {
  font-size: 1.1rem;
  color: #ffffff;
}

.lightbox-caption span {
  font-size: 0.82rem;
  color: #f7d57f;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .bio-document-sheet {
    padding: 24px 20px 32px;
  }

  .doc-header-row {
    flex-direction: column-reverse;
    align-items: center;
    text-align: center;
    gap: 18px;
  }

  .person-name {
    font-size: 1.85rem;
  }

  .person-roles {
    font-size: 0.92rem;
  }

  .portrait-frame {
    width: 240px;
    max-width: 80vw;
  }

  .doc-subheading {
    text-align: center;
    font-size: 1.2rem;
  }

  .business-focus-row {
    text-align: left;
    font-size: 0.88rem;
  }

  .bio-text-para {
    font-size: 0.92rem;
    line-height: 1.75;
  }
}
</style>

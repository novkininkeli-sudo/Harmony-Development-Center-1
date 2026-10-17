<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <div class="content-box">
        <div class="breadcrumb-trail">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span>/</span>
          <router-link to="/kou-prengpret">{{ t.kouPrenGPret.title }}</router-link>
          <span>/</span>
          <span class="active-crumb">H. {{ t.kouPrenGPret.listTitle }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">H. {{ t.kouPrenGPret.listTitle }}</h1>
          <p class="section-sub-title">{{ lang === 'km' ? 'បញ្ជីរាយនាមគូស្វាមីភរិយាគំរូ គូព្រេងព្រឹទ្ធ' : 'Senior Kou PrenGPret Exemplary Member Couples' }}</p>
        </div>
      </div>

      <section class="content-box roster-section">
        <!-- Senior Kou PrenGPret Header -->
        <div id="senior" class="roster-header-card">
          <div class="roster-title-area">
            <div class="roster-icon-wrap">
              <Award size="22" class="award-icon" />
            </div>
            <div>
              <h2 class="roster-heading">
                Senior Kou PrenGPret
                <span class="roster-heading-km">(គូព្រេងព្រឹទ្ធ ជំនាន់រៀមច្បង)</span>
              </h2>
              <p class="roster-sub-desc">
                {{ lang === 'km' ? 'បញ្ជីរាយនាមគូស្វាមីភរិយាគំរូ ៣២ គូ ដែលជាគំរូនៃសុភមង្គល ការយល់ចិត្ត និងសាមគ្គីភាពក្នុងគ្រួសារ' : '32 exemplary senior couple role models exhibiting enduring harmony, understanding, and unity' }}
              </p>
            </div>
          </div>
          <div class="roster-badge-count">
            <span class="count-pill">{{ seniorList.length }} {{ lang === 'km' ? 'គូ' : 'Couples' }}</span>
          </div>
        </div>

        <!-- Filter & Search Bar -->
        <div class="roster-search-bar">
          <div class="search-input-box">
            <Search size="17" class="search-icon" />
            <input 
              v-model="searchQuery" 
              type="text" 
              :placeholder="lang === 'km' ? 'ស្វែងរកតាមឈ្មោះស្វាមី ឬភរិយា...' : 'Search by husband or wife name...'"
              class="search-input"
            />
            <button 
              v-if="searchQuery" 
              @click="searchQuery = ''" 
              class="clear-search-btn"
              :title="lang === 'km' ? 'សម្អាត' : 'Clear search'"
            >
              <X size="14" />
            </button>
          </div>
          <div class="search-result-hint">
            {{ lang === 'km' ? `បង្ហាញ ${filteredSeniorList.length} ក្នុងចំណោម ${seniorList.length} គូ` : `Showing ${filteredSeniorList.length} of ${seniorList.length} couples` }}
          </div>
        </div>

        <!-- Empty search state -->
        <div v-if="filteredSeniorList.length === 0" class="empty-search-state">
          <p>{{ lang === 'km' ? 'រកមិនឃើញគូស្វាមីភរិយាដែលត្រូវនឹងការស្វែងរកទេ' : 'No couples found matching your search' }}</p>
          <button @click="searchQuery = ''" class="reset-search-btn">
            {{ lang === 'km' ? 'បង្ហាញទាំងអស់' : 'Show All' }}
          </button>
        </div>

        <!-- Senior Couples Card Grid -->
        <div v-else class="senior-couples-grid">
          <div 
            v-for="(couple, idx) in filteredSeniorList" 
            :key="couple.id || idx" 
            class="senior-couple-card"
          >
            <!-- Photo Frame with Ambient Blur & Contain to guarantee NO HEADS ARE CUT OFF -->
            <div 
              class="couple-photo-frame"
              @click="openModalByItem(couple)"
              :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពពេញ' : 'Click to view full photo'"
              role="button"
              tabindex="0"
              @keydown.enter="openModalByItem(couple)"
              @keydown.space.prevent="openModalByItem(couple)"
            >
              <!-- Ambient Blurred Backdrop -->
              <img 
                :src="couple.image" 
                class="photo-ambient-blur" 
                alt="" 
                aria-hidden="true" 
              />

              <!-- Foreground Uncropped Image -->
              <img 
                :src="couple.image" 
                :alt="`${couple.husband} & ${couple.wife}`" 
                class="couple-photo-img" 
                loading="lazy"
              />
              
              <!-- Number Pill -->
              <div class="couple-number-pill">
                <span>#{{ String(findOriginalIndex(couple) + 1).padStart(2, '0') }}</span>
              </div>

              <!-- Exemplary Badge Tag -->
              <div class="couple-badge-tag">
                <Heart size="12" class="heart-ico" />
                <span>{{ lang === 'km' ? 'គូស្វាមីភរិយាគំរូ' : 'Exemplary Couple' }}</span>
              </div>

              <!-- Hover Pill -->
              <div class="photo-hover-pill">
                <ZoomIn size="15" />
                <span>{{ lang === 'km' ? 'ពង្រីករូបភាព' : 'View Full Image' }}</span>
              </div>
            </div>

            <!-- Couple Info Body -->
            <div class="couple-info-body">
              <div class="couple-names-card">
                <!-- Husband -->
                <div class="name-entry husband-entry">
                  <span class="role-pill husband-pill">
                    {{ lang === 'km' ? 'ស្វាមី' : 'Husband' }}
                  </span>
                  <div class="name-text husband-name">{{ couple.husband }}</div>
                </div>

                <!-- Subtle Connector -->
                <div class="names-connector">
                  <span class="connector-line"></span>
                  <span class="connector-heart">❤</span>
                  <span class="connector-line"></span>
                </div>

                <!-- Wife -->
                <div class="name-entry wife-entry">
                  <span class="role-pill wife-pill">
                    {{ lang === 'km' ? 'ភរិយា' : 'Wife' }}
                  </span>
                  <div class="name-text wife-name">{{ couple.wife }}</div>
                </div>
              </div>

              <div class="card-gold-divider"></div>

              <!-- Role / Cohort Tag -->
              <div class="couple-role-pill">
                <Sparkles size="13" class="role-icon" />
                <span class="role-label">{{ couple.role }}</span>
              </div>

              <!-- Highlight Quote if exists -->
              <p v-if="couple.highlight" class="couple-highlight-text">
                {{ couple.highlight }}
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Junior Kou PrenGPret Section -->
      <section id="junior" class="content-box roster-section" style="margin-top: 24px;">
        <div class="roster-header-card">
          <div class="roster-title-area">
            <div class="roster-icon-wrap" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%);">
              <Sparkles size="22" class="award-icon" style="color: #ffffff;" />
            </div>
            <div>
              <h2 class="roster-heading">
                Junior Kou PrenGPret
                <span class="roster-heading-km">(គូព្រេងព្រឹទ្ធ យុវវ័យ)</span>
              </h2>
              <p class="roster-sub-desc">
                {{ lang === 'km' ? 'បញ្ជីរាយនាមយុវជនឆ្នើម និងគូយុវវ័យដែលកំពុងទទួលការបណ្តុះបណ្តាលត្រៀមខ្លួនសម្រាប់អាជីព និងគ្រួសារ' : 'Junior cohorts preparing for personal leadership, thriving careers, and harmonious family foundation' }}
              </p>
            </div>
          </div>
          <div class="roster-badge-count">
            <span class="count-pill">{{ lang === 'km' ? 'ជំនាន់យុវវ័យ' : 'Junior Cohorts' }}</span>
          </div>
        </div>

        <div class="junior-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px; margin-top: 18px;">
          <div v-for="(jnr, jIdx) in t.kouPrenGPret.junior" :key="jIdx" class="junior-card" style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 18px; border-left: 4px solid #10b981;">
            <h4 style="font-size: 1rem; color: #063158; margin-bottom: 6px; font-weight: 700;">{{ jnr.name }}</h4>
            <div v-if="jnr.count" style="display: inline-block; background: #e6fcf5; color: #059669; font-size: 0.82rem; font-weight: 700; padding: 2px 10px; border-radius: 20px; margin-bottom: 10px;">
              {{ jnr.count }}
            </div>
            <p style="font-size: 0.88rem; color: #475569; line-height: 1.5; margin: 0;">{{ jnr.highlight }}</p>
          </div>
        </div>
      </section>

      <!-- Lightbox Modal for Fullscreen Gallery -->
      <Teleport to="body">
        <Transition name="fade">
          <div 
            v-if="isModalOpen" 
            class="lightbox-backdrop" 
            @click="closeModal"
            role="dialog"
            aria-modal="true"
          >
            <div class="lightbox-container" @click.stop>
              <!-- Close Button -->
              <button 
                class="lightbox-btn close-btn" 
                @click="closeModal" 
                :title="lang === 'km' ? 'បិទ' : 'Close'"
                aria-label="Close"
              >
                <X size="22" />
              </button>

              <!-- Prev Button -->
              <button 
                v-if="seniorList.length > 1"
                class="lightbox-btn nav-btn prev-btn" 
                @click="prevImage" 
                :title="lang === 'km' ? 'រូបមុន' : 'Previous'"
                aria-label="Previous image"
              >
                <ChevronLeft size="26" />
              </button>

              <!-- Image Display -->
              <div class="lightbox-image-wrap">
                <img 
                  :src="seniorList[currentIdx]?.image" 
                  :alt="`${seniorList[currentIdx]?.husband} & ${seniorList[currentIdx]?.wife}`" 
                  class="lightbox-full-img" 
                />
                
                <!-- Couple Name Caption in Modal -->
                <div class="lightbox-caption-bar">
                  <div class="caption-counter">
                    #{{ String(currentIdx + 1).padStart(2, '0') }} / {{ seniorList.length }}
                  </div>
                  <div class="caption-names">
                    <span class="caption-h">{{ seniorList[currentIdx]?.husband }}</span>
                    <span class="caption-sep">&</span>
                    <span class="caption-w">{{ seniorList[currentIdx]?.wife }}</span>
                  </div>
                </div>
              </div>

              <!-- Next Button -->
              <button 
                v-if="seniorList.length > 1"
                class="lightbox-btn nav-btn next-btn" 
                @click="nextImage" 
                :title="lang === 'km' ? 'រូបបន្ទាប់' : 'Next'"
                aria-label="Next image"
              >
                <ChevronRight size="26" />
              </button>
            </div>
          </div>
        </Transition>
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
import { Award, Sparkles, Heart, ZoomIn, X, ChevronLeft, ChevronRight, Search } from 'lucide-vue-next';

const { t, lang } = useLanguage();

const seniorList = computed(() => {
  return t.value.kouPrenGPret?.senior || [];
});

const searchQuery = ref('');

const filteredSeniorList = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();
  if (!query) return seniorList.value;
  return seniorList.value.filter(couple => {
    const h = (couple.husband || '').toLowerCase();
    const w = (couple.wife || '').toLowerCase();
    const r = (couple.role || '').toLowerCase();
    return h.includes(query) || w.includes(query) || r.includes(query);
  });
});

const findOriginalIndex = (couple) => {
  return seniorList.value.findIndex(item => item.id === couple.id || (item.husband === couple.husband && item.wife === couple.wife));
};

const isModalOpen = ref(false);
const currentIdx = ref(0);

const openModalByItem = (couple) => {
  const origIdx = findOriginalIndex(couple);
  if (origIdx !== -1) {
    currentIdx.value = origIdx;
  } else {
    currentIdx.value = 0;
  }
  isModalOpen.value = true;
};

const closeModal = () => {
  isModalOpen.value = false;
};

const nextImage = () => {
  if (seniorList.value.length === 0) return;
  currentIdx.value = (currentIdx.value + 1) % seniorList.value.length;
};

const prevImage = () => {
  if (seniorList.value.length === 0) return;
  currentIdx.value = (currentIdx.value - 1 + seniorList.value.length) % seniorList.value.length;
};

const handleKeyDown = (e) => {
  if (!isModalOpen.value) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowRight') nextImage();
  if (e.key === 'ArrowLeft') prevImage();
};

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown);
});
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

.roster-section {
  padding: 24px;
}

/* Header Banner */
.roster-header-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 22px;
  background: linear-gradient(135deg, #f0f7ff 0%, #ffffff 60%, #fefce8 100%);
  border: 1px solid #dbeafe;
  border-radius: 14px;
  margin-bottom: 20px;
  box-shadow: 0 2px 10px rgba(8, 59, 102, 0.04);
}

.roster-title-area {
  display: flex;
  align-items: center;
  gap: 14px;
}

.roster-icon-wrap {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: linear-gradient(135deg, #083b66 0%, #0c4a6e 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fbbf24;
  box-shadow: 0 4px 10px rgba(8, 59, 102, 0.2);
  flex-shrink: 0;
}

.roster-heading {
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--primary-blue);
  margin: 0;
  line-height: 1.3;
}

.roster-heading-km {
  font-size: 0.95rem;
  font-weight: 600;
  color: #475569;
  margin-left: 6px;
}

.roster-sub-desc {
  font-size: 0.82rem;
  color: #64748b;
  margin: 4px 0 0;
  line-height: 1.45;
}

.count-pill {
  background: #083b66;
  color: #ffffff;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 0.84rem;
  font-weight: 700;
  letter-spacing: 0.3px;
  box-shadow: 0 2px 8px rgba(8, 59, 102, 0.2);
  white-space: nowrap;
}

/* Search Bar */
.roster-search-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 22px;
  flex-wrap: wrap;
}

.search-input-box {
  position: relative;
  flex: 1;
  min-width: 240px;
  max-width: 420px;
  display: flex;
  align-items: center;
}

.search-icon {
  position: absolute;
  left: 12px;
  color: #94a3b8;
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding: 9px 36px 9px 36px;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  font-size: 0.88rem;
  background: #ffffff;
  color: #1e293b;
  transition: all 0.2s ease;
  outline: none;
}

.search-input:focus {
  border-color: #0284c7;
  box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.15);
}

.clear-search-btn {
  position: absolute;
  right: 10px;
  background: none;
  border: none;
  color: #94a3b8;
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}

.clear-search-btn:hover {
  color: #475569;
  background: #f1f5f9;
}

.search-result-hint {
  font-size: 0.82rem;
  color: #64748b;
  font-weight: 500;
}

/* Empty State */
.empty-search-state {
  text-align: center;
  padding: 40px 20px;
  background: #f8fafc;
  border: 1px dashed #cbd5e1;
  border-radius: 14px;
  color: #64748b;
}

.reset-search-btn {
  margin-top: 10px;
  background: #083b66;
  color: #ffffff;
  border: none;
  padding: 6px 16px;
  border-radius: 8px;
  font-size: 0.84rem;
  cursor: pointer;
}

/* 2-Column Responsive Card Grid */
.senior-couples-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
  width: 100%;
}

@media (max-width: 680px) {
  .senior-couples-grid {
    grid-template-columns: 1fr;
    gap: 18px;
  }
}

/* Premium Couple Card */
.senior-couple-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(8, 59, 102, 0.05), 0 1px 3px rgba(0, 0, 0, 0.03);
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  display: flex;
  flex-direction: column;
}

.senior-couple-card:hover {
  transform: translateY(-4px);
  border-color: #93c5fd;
  box-shadow: 0 14px 30px rgba(8, 59, 102, 0.12), 0 2px 6px rgba(0, 0, 0, 0.04);
}

/* Photo Frame with Dual-Layer: Ambient Blur + Contain */
.couple-photo-frame {
  position: relative;
  width: 100%;
  height: 250px;
  overflow: hidden;
  background: #091224;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.photo-ambient-blur {
  position: absolute;
  inset: -18px;
  width: calc(100% + 36px);
  height: calc(100% + 36px);
  object-fit: cover;
  filter: blur(22px) brightness(0.42) saturate(1.25);
  transform: scale(1.15);
  pointer-events: none;
}

.couple-photo-img {
  position: relative;
  z-index: 1;
  max-width: 100%;
  max-height: 100%;
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  filter: drop-shadow(0 4px 14px rgba(0, 0, 0, 0.4));
}

.couple-photo-frame:hover .couple-photo-img {
  transform: scale(1.035);
}

/* Top Badge Overlay */
.couple-number-pill {
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 2;
  background: rgba(15, 23, 42, 0.82);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: #fbbf24;
  font-weight: 800;
  font-size: 0.76rem;
  padding: 3px 9px;
  border-radius: 8px;
  border: 1px solid rgba(251, 191, 36, 0.4);
  letter-spacing: 0.5px;
}

.couple-badge-tag {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 2;
  background: rgba(15, 23, 42, 0.82);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: #ffffff;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.72rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 5px;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.heart-ico {
  color: #f43f5e;
}

.photo-hover-pill {
  position: absolute;
  bottom: 12px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(8, 59, 102, 0.92);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: #ffffff;
  padding: 5px 13px;
  border-radius: 30px;
  font-size: 0.76rem;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.25);
  opacity: 0;
  transform: translateY(6px);
  transition: all 0.25s ease;
  pointer-events: none;
}

.couple-photo-frame:hover .photo-hover-pill {
  opacity: 1;
  transform: translateY(0);
}

/* Card Body */
.couple-info-body {
  padding: 16px 18px 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex-grow: 1;
}

.couple-names-card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.name-entry {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.role-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 6px;
  white-space: nowrap;
  flex-shrink: 0;
  margin-top: 2px;
}

.husband-pill {
  background: #eff6ff;
  color: #1e40af;
  border: 1px solid #bfdbfe;
}

.wife-pill {
  background: #fdf2f8;
  color: #9d174d;
  border: 1px solid #fbcfe8;
}

.name-text {
  font-size: 0.95rem;
  line-height: 1.45;
  font-weight: 700;
}

.husband-name {
  color: #083b66;
}

.wife-name {
  color: #831843;
}

.names-connector {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin: -2px 0;
}

.connector-line {
  flex: 1;
  height: 1px;
  background: #e2e8f0;
}

.connector-heart {
  color: #f43f5e;
  font-size: 0.72rem;
  line-height: 1;
}

.card-gold-divider {
  height: 1px;
  background: linear-gradient(90deg, transparent 0%, rgba(212, 175, 55, 0.45) 50%, transparent 100%);
  width: 100%;
}

.couple-role-pill {
  display: flex;
  align-items: center;
  gap: 7px;
  background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%);
  border: 1px solid #fde68a;
  border-radius: 8px;
  padding: 6px 10px;
  color: #92400e;
  font-size: 0.76rem;
  font-weight: 700;
}

.role-icon {
  color: #d97706;
  flex-shrink: 0;
}

.role-label {
  line-height: 1.35;
}

.couple-highlight-text {
  font-size: 0.8rem;
  color: #64748b;
  line-height: 1.5;
  margin: 0;
  padding: 6px 10px;
  background: #f8fafc;
  border-left: 2px solid #cbd5e1;
  border-radius: 4px;
}

/* Lightbox Modal */
.lightbox-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.92);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 20px;
}

.lightbox-container {
  position: relative;
  max-width: 95vw;
  max-height: 92vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.lightbox-image-wrap {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.lightbox-full-img {
  max-width: 90vw;
  max-height: 80vh;
  object-fit: contain;
  border-radius: 12px;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.6);
}

.lightbox-caption-bar {
  margin-top: 14px;
  background: rgba(15, 23, 42, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #ffffff;
  padding: 8px 20px;
  border-radius: 30px;
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 0.92rem;
}

.caption-counter {
  color: #fbbf24;
  font-weight: 700;
  font-size: 0.82rem;
  padding-right: 10px;
  border-right: 1px solid rgba(255, 255, 255, 0.2);
}

.caption-names {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
}

.caption-h {
  color: #93c5fd;
}

.caption-sep {
  color: #f43f5e;
}

.caption-w {
  color: #f472b6;
}

/* Lightbox Buttons */
.lightbox-btn {
  background: #ffffff;
  color: #1e293b;
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
  transition: transform 0.2s ease, background 0.2s ease;
  z-index: 10;
}

.lightbox-btn:hover {
  transform: scale(1.1);
  background: #f1f5f9;
}

.close-btn {
  position: absolute;
  top: -20px;
  right: -20px;
  width: 42px;
  height: 42px;
}

.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 48px;
  height: 48px;
}

.nav-btn:hover {
  transform: translateY(-50%) scale(1.1);
}

.prev-btn {
  left: -28px;
}

.next-btn {
  right: -28px;
}

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 768px) {
  .roster-header-card {
    flex-direction: column;
    align-items: flex-start;
  }
  .close-btn {
    top: 8px;
    right: 8px;
  }
  .prev-btn {
    left: 8px;
  }
  .next-btn {
    right: 8px;
  }
  .lightbox-full-img {
    max-width: 95vw;
    max-height: 72vh;
  }
  .lightbox-caption-bar {
    font-size: 0.8rem;
    padding: 6px 14px;
    flex-direction: column;
    gap: 4px;
  }
  .caption-counter {
    padding-right: 0;
    border-right: none;
  }
}
</style>

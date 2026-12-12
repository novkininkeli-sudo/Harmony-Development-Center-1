<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <!-- Page Breadcrumb & Title Header -->
      <div class="content-box">
        <div class="breadcrumb-trail">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span>/</span>
          <span class="active-crumb">A. {{ t.overview.title }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">{{ t.overview.title }}</h1>
          <p class="section-sub-title">{{ t.overview.subtitle }}</p>
        </div>
      </div>

      <!-- Overview Quick Navigation Sub-grid (01 to 11) -->
      <div class="content-box sub-nav-grid-box">
        <div class="sub-nav-grid">
          <router-link to="/overview/at-a-glance" class="sub-nav-card glance-highlight-nav">
            <Eye size="20" class="card-ico" />
            <div class="card-info">
              <strong>{{ lang === 'km' ? 'ស្វែងយល់ក្នុងមួយភ្លែត' : 'KouPrenGPret at a Glance' }}</strong>
              <small>{{ lang === 'km' ? 'សេចក្តីសង្ខេបស្ថាប័ន' : 'Institutional summary' }}</small>
            </div>
          </router-link>
          <router-link to="/overview/logo" class="sub-nav-card">
            <Sparkles size="20" class="card-ico" />
            <div class="card-info">
              <strong>{{ lang === 'km' ? '០១. អត្ថន័យនៃនិមិត្តសញ្ញា' : '01 Our Logo & Its Meaning' }}</strong>
              <small>{{ lang === 'km' ? 'និមិត្តសញ្ញា KouPrenGPret' : 'KouPrenGPret Symbol' }}</small>
            </div>
          </router-link>
          <router-link to="/overview/president" class="sub-nav-card">
            <Award size="20" class="card-ico" />
            <div class="card-info">
              <strong>{{ lang === 'km' ? '០២. សារស្វាគមន៍របស់អគ្គនាយិកា' : "02. President’s Message" }}</strong>
              <small>{{ lang === 'km' ? 'សារស្វាគមន៍របស់អគ្គនាយិកា' : 'Welcome message' }}</small>
            </div>
          </router-link>
          <router-link to="/overview/purpose" class="sub-nav-card">
            <Target size="20" class="card-ico" />
            <div class="card-info">
              <strong>{{ lang === 'km' ? '០៣. គោលបំណងរបស់យើង' : '03 Our Purposes' }}</strong>
              <small>{{ lang === 'km' ? 'គោលបំណងយុទ្ធសាស្ត្រ' : 'Strategic purposes' }}</small>
            </div>
          </router-link>
          <router-link to="/overview/vmg" class="sub-nav-card">
            <Compass size="20" class="card-ico" />
            <div class="card-info">
              <strong>{{ lang === 'km' ? '០៤. ចក្ខុវិស័យ បេសកកម្ម និងគោលដៅ' : '04 Vision, Mission & Goals' }}</strong>
              <small>{{ lang === 'km' ? 'ចក្ខុវិស័យ បេសកកម្ម គោលដៅ' : 'Vision, Mission, Goals' }}</small>
            </div>
          </router-link>
          <router-link to="/overview/csr" class="sub-nav-card">
            <HeartHandshake size="20" class="card-ico" />
            <div class="card-info">
              <strong>{{ lang === 'km' ? '០៥. ទំនួលខុសត្រូវសង្គម (CSR)' : '05 CSR (Social Responsibility)' }}</strong>
              <small>{{ lang === 'km' ? 'សកម្មភាពសង្គម និងការអភិវឌ្ឍសហគមន៍' : 'Social impact & community welfare' }}</small>
            </div>
          </router-link>
          <router-link to="/overview/core-values" class="sub-nav-card">
            <ShieldCheck size="20" class="card-ico" />
            <div class="card-info">
              <strong>{{ lang === 'km' ? '០៦. គុណតម្លៃស្នូល' : '06 Our Core Values' }}</strong>
              <small>{{ lang === 'km' ? 'គុណតម្លៃទាំង ៤ យ៉ាង' : '4 Core institutional values' }}</small>
            </div>
          </router-link>
          <router-link to="/overview/history-location" class="sub-nav-card">
            <MapPin size="20" class="card-ico" />
            <div class="card-info">
              <strong>{{ lang === 'km' ? '០៧. ប្រវត្តិ និងទីតាំង' : '07 Our History & Location' }}</strong>
              <small>{{ lang === 'km' ? 'ប្រវត្តិបង្កើត និងទីតាំង' : 'Establishment & Address' }}</small>
            </div>
          </router-link>
          <router-link to="/overview/structure" class="sub-nav-card">
            <GitFork size="20" class="card-ico" />
            <div class="card-info">
              <strong>{{ lang === 'km' ? '០៨. រចនាសម្ព័ន្ធដឹកនាំ' : '08 Organizational Structure' }}</strong>
              <small>{{ lang === 'km' ? 'រចនាសម្ព័ន្ធស្ថាប័ន' : 'Institutional structure' }}</small>
            </div>
          </router-link>
          <router-link to="/overview/why-hdc" class="sub-nav-card">
            <CheckCircle2 size="20" class="card-ico" />
            <div class="card-info">
              <strong>{{ lang === 'km' ? '០៩. ហេតុអ្វីជ្រើសរើស គូព្រេងព្រឹទ្ធ?' : '09 Why Choose KouPrenGPret?' }}</strong>
              <small>{{ lang === 'km' ? 'ឧត្តមភាព និងអត្ថប្រយោជន៍' : 'Key competitive advantages' }}</small>
            </div>
          </router-link>
          <router-link to="/overview/why-exist" class="sub-nav-card">
            <HelpCircle size="20" class="card-ico" />
            <div class="card-info">
              <strong>{{ lang === 'km' ? '១០. ហេតុអ្វី KouPrenGPret & HDC កកើតឡើង?' : '10 Why Do KouPrenGPret & HDC Exist?' }}</strong>
              <small>{{ lang === 'km' ? 'ការកសាងជីវិតដោយការយល់ដឹង' : 'Building a Life in Harmony' }}</small>
            </div>
          </router-link>
          <router-link to="/overview/biography" class="sub-nav-card">
            <Users size="20" class="card-ico" />
            <div class="card-info">
              <strong>{{ lang === 'km' ? '១១. ជីវប្រវត្តិស្ថាបនិក និងក្រុមប្រឹក្សាភិបាល' : '11 Biography of Founder & Board' }}</strong>
              <small>{{ lang === 'km' ? 'ក្រុមប្រឹក្សាភិបាល និងគណៈគ្រប់គ្រង' : 'Board of Directors & Founders' }}</small>
            </div>
          </router-link>
        </div>
      </div>

      <!-- 01. Official KouPrenGPret Symbol Section (Our Logo & Its Meaning) -->
      <section id="logo-meaning" class="content-box section-anchor">
        <div class="detail-header">
          <Sparkles size="20" class="header-icon" />
          <h3>{{ lang === 'km' ? '០១. អត្ថន័យនៃនិមិត្តសញ្ញា KouPrenGPret' : '01. Our Logo & Its Meaning' }}</h3>
          <router-link to="/overview/logo" class="view-detail-link">
            <span>{{ lang === 'km' ? 'មើលទំព័រដាច់ដោយឡែក' : 'View Full Page' }} &rarr;</span>
          </router-link>
        </div>
        <div class="overview-symbol-spotlight">
          <div class="overview-symbol-media">
            <img 
              :src="logoImg" 
              alt="KouPrenGPret Symbol" 
              class="overview-symbol-img"
            />
          </div>
          <div class="overview-symbol-body">
            <p class="overview-symbol-lead">{{ t.overview.logo?.inspirationIntro }}</p>
            <div class="overview-symbol-chips">
              <span class="symbol-pill-tag red-tag">Couple • ស្វាមីភរិយា</span>
              <span class="symbol-pill-tag blue-tag">Career • អាជីព</span>
              <span class="symbol-pill-tag green-tag">Family • គ្រួសារ</span>
            </div>
            <blockquote class="overview-symbol-motto">
              {{ t.overview.logo?.summary?.motto }}
            </blockquote>
          </div>
        </div>
      </section>

      <!-- 02. Messages from President -->
      <section id="president" class="content-box section-anchor">
        <div class="detail-header">
          <Award size="20" class="header-icon" />
          <h3>{{ lang === 'km' ? '០២. សារស្វាគមន៍របស់អគ្គនាយិកា' : "02. President’s Message" }}</h3>
          <router-link to="/overview/president" class="view-detail-link">
            <span>{{ lang === 'km' ? 'មើលទំព័រដាច់ដោយឡែក' : 'View Page' }} &rarr;</span>
          </router-link>
        </div>
        <div class="president-full-speech">
          <div class="speech-media">
            <img 
              :src="presidentAvatarSrc" 
              :alt="t.overview.presidentMessage.speaker || (lang === 'km' ? 'អ្នកស្រី ចាន់ ដាវី' : 'Mrs. Chan Davy')" 
              class="pres-full-img" 
              @error="onPresidentImgError"
            />
            <div class="pres-speech-caption">
              <strong>{{ t.overview.presidentMessage.speaker }}</strong>
              <span>{{ lang === 'km' ? 'អគ្គនាយិកា គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា' : 'President, KouPrenGPret Harmony Development Center' }}</span>
            </div>
          </div>

          <div class="speech-text-content">
            <p>{{ t.overview.presidentMessage.content }}</p>
          </div>
        </div>
      </section>

      <!-- 03. Purpose -->
      <section id="purpose" class="content-box section-anchor">
        <div class="detail-header">
          <Target size="20" class="header-icon" />
          <h3>{{ lang === 'km' ? '០៣. គោលបំណងរបស់យើង' : '03. Our Purposes' }}</h3>
          <router-link to="/overview/purpose" class="view-detail-link">
            <span>{{ lang === 'km' ? 'មើលទំព័រដាច់ដោយឡែក' : 'View Page' }} &rarr;</span>
          </router-link>
        </div>
        <ul class="purpose-checklist">
          <li v-for="(point, idx) in (t.overview.purpose.objectives || t.overview.purpose.points || [])" :key="idx">
            <div class="bullet-badge">{{ point.number || (idx + 1) }}</div>
            <p><strong>{{ point.title ? point.title + ': ' : '' }}</strong>{{ point.desc || point }}</p>
          </li>
        </ul>
      </section>

      <!-- 04. Mission, Vision, and Goal (VMG) -->
      <section id="vmg" class="content-box section-anchor">
        <div class="detail-header">
          <Compass size="20" class="header-icon" />
          <h3>{{ lang === 'km' ? '០៤. ចក្ខុវិស័យ បេសកកម្ម និងគោលដៅ' : '04. Vision, Mission & Goals' }}</h3>
          <router-link to="/overview/vmg" class="view-detail-link">
            <span>{{ lang === 'km' ? 'មើលទំព័រដាច់ដោយឡែក' : 'View Page' }} &rarr;</span>
          </router-link>
        </div>
        <div class="vmg-cards-grid">
          <div class="vmg-card v-card">
            <div class="vmg-icon"><Eye size="24" /></div>
            <h4>{{ lang === 'km' ? 'ចក្ខុវិស័យ (Vision)' : 'Vision' }}</h4>
            <p>{{ t.overview.vmg.vision }}</p>
          </div>
          <div class="vmg-card m-card">
            <div class="vmg-icon"><Rocket size="24" /></div>
            <h4>{{ lang === 'km' ? 'បេសកកម្ម (Mission)' : 'Mission' }}</h4>
            <p>{{ t.overview.vmg.mission }}</p>
          </div>
          <div class="vmg-card g-card">
            <div class="vmg-icon"><Flag size="24" /></div>
            <h4>{{ lang === 'km' ? 'គោលដៅ (Goal)' : 'Goal' }}</h4>
            <p>{{ t.overview.vmg.goal }}</p>
          </div>
        </div>

        <!-- Mottos Strip -->
        <div v-if="t.overview.vmg?.mottos" class="vmg-motto-overview-strip">
          <div class="motto-overview-top">
            <div class="motto-overview-tag">
              <Award size="15" />
              <span>{{ lang === 'km' ? 'បាវចនាស្ថាប័ន' : 'INSTITUTIONAL MOTTOS' }}</span>
            </div>
          </div>
          <div class="motto-overview-grid">
            <div v-for="(m, mIdx) in t.overview.vmg.mottos" :key="mIdx" class="motto-overview-item">
              <span class="motto-overview-num">0{{ mIdx + 1 }}</span>
              <div class="motto-overview-text">
                <strong class="motto-overview-khmer">{{ m.khmer }}</strong>
                <span class="motto-overview-eng">{{ m.english }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 05. Corporate Social Responsibility (CSR) -->
      <section id="csr" class="content-box section-anchor">
        <div class="detail-header">
          <HeartHandshake size="20" class="header-icon" />
          <h3>{{ lang === 'km' ? '០៥. ទំនួលខុសត្រូវសង្គម (CSR)' : '05. Corporate Social Responsibility (CSR)' }}</h3>
          <router-link to="/overview/csr" class="view-detail-link">
            <span>{{ lang === 'km' ? 'មើលទំព័រដាច់ដោយឡែក' : 'View Page' }} &rarr;</span>
          </router-link>
        </div>
        <p class="history-body">{{ t.overview.csr.subtitle }}</p>
        <div class="vmg-cards-grid">
          <div v-for="(item, cIdx) in (t.overview.csr.initiatives || []).slice(0, 3)" :key="cIdx" class="vmg-card v-card">
            <div class="vmg-icon"><HeartHandshake size="24" /></div>
            <h4>{{ item.title }}</h4>
            <p>{{ item.desc }}</p>
          </div>
        </div>
      </section>

      <!-- 06. Core Values -->
      <section id="core-values" class="content-box section-anchor">
        <div class="detail-header">
          <ShieldCheck size="20" class="header-icon" />
          <h3>{{ lang === 'km' ? '០៦. គុណតម្លៃស្នូល' : '06. Our Core Values' }}</h3>
          <router-link to="/overview/core-values" class="view-detail-link">
            <span>{{ lang === 'km' ? 'មើលទំព័រដាច់ដោយឡែក' : 'View Page' }} &rarr;</span>
          </router-link>
        </div>
        <div class="core-values-grid">
          <div v-for="(val, idx) in t.overview.coreValues.values" :key="idx" class="core-val-card">
            <span class="val-number">0{{ idx + 1 }}</span>
            <h4>{{ val.title }}</h4>
            <p>{{ val.desc }}</p>
          </div>
        </div>
      </section>

      <!-- 07. History & Location -->
      <section id="history" class="content-box section-anchor">
        <div class="detail-header">
          <MapPin size="20" class="header-icon" />
          <h3>{{ lang === 'km' ? '០៧. ប្រវត្តិ និងទីតាំង' : '07. Our History & Location' }}</h3>
          <router-link to="/overview/history-location" class="view-detail-link">
            <span>{{ lang === 'km' ? 'មើលទំព័រដាច់ដោយឡែក' : 'View Page' }} &rarr;</span>
          </router-link>
        </div>
        <p class="history-body">{{ t.overview.history.origin ? t.overview.history.origin.p1 : t.overview.history.content }}</p>
        <div class="location-visual-row">
          <div class="loc-badge">
            <strong>{{ lang === 'km' ? '📍 ទីតាំង ១ (Koh Slaket):' : '📍 Location 1 (Koh Slaket):' }}</strong>
            <span>{{ lang === 'km' ? 'កោះស្លាកែត ស្ទូឌីយោ និងសាលប្រជុំ' : 'Koh Slaket Studios & Meeting Hall' }}</span>
          </div>
          <div class="loc-badge">
            <strong>{{ lang === 'km' ? '📍 ទីតាំង ២ (Accommodation):' : '📍 Location 2 (Accommodation):' }}</strong>
            <span>{{ lang === 'km' ? 'ការស្នាក់នៅ HDC (វីឡា និងផ្ទះស្នាក់)' : 'HDC Accommodation & Guest Villas' }}</span>
          </div>
        </div>
      </section>

      <!-- 08. Organizational Structure -->
      <section id="structure" class="content-box section-anchor">
        <div class="detail-header">
          <GitFork size="20" class="header-icon" />
          <h3>{{ lang === 'km' ? '០៨. រចនាសម្ព័ន្ធដឹកនាំ' : '08. Organizational Structure' }}</h3>
          <router-link to="/overview/structure" class="view-detail-link">
            <span>{{ lang === 'km' ? 'មើលទំព័រដាច់ដោយឡែក' : 'View Page' }} &rarr;</span>
          </router-link>
        </div>
        <div class="structure-timeline">
          <div v-for="(item, idx) in t.overview.structure.levels" :key="idx" class="structure-node">
            <div 
              class="node-photo-wrapper clickable-leader-photo" 
              @click="openLeaderFullScreen(idx)"
              :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពពេញអេក្រង់' : 'Click to view full screen'"
              role="button"
              tabindex="0"
              @keydown.enter="openLeaderFullScreen(idx)"
              @keydown.space.prevent="openLeaderFullScreen(idx)"
            >
              <img :src="item.image" :alt="item.name" class="node-member-photo" />
              <div class="node-badge-mini">{{ idx + 1 }}</div>
              <div class="node-photo-zoom-icon">
                <Maximize2 size="11" />
              </div>
            </div>
            <div class="node-info">
              <div class="node-name-row">
                <h4 class="node-member-name">{{ item.name }}</h4>
                <span class="node-member-pos">{{ item.position }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 09. Why Choose KouPrenGPret? -->
      <section id="why-hdc" class="content-box section-anchor">
        <div class="detail-header">
          <CheckCircle2 size="20" class="header-icon" />
          <h3>{{ lang === 'km' ? '០៩. ហេតុអ្វីជ្រើសរើស គូព្រេងព្រឹទ្ធ?' : '09. Why Choose KouPrenGPret?' }}</h3>
          <router-link to="/overview/why-hdc" class="view-detail-link">
            <span>{{ lang === 'km' ? 'មើលទំព័រដាច់ដោយឡែក' : 'View Page' }} &rarr;</span>
          </router-link>
        </div>
        <div class="why-grid">
          <div v-for="(reason, idx) in (t.overview.whyHDC?.reasons || t.overview.whyHdc.reasons)" :key="idx" class="why-card">
            <div class="why-num">0{{ idx + 1 }}</div>
            <h4 v-if="reason.title">{{ reason.title }}</h4>
            <p v-if="reason.desc" class="why-desc-short">{{ reason.desc }}</p>
          </div>
        </div>
      </section>

      <!-- 10. Why Do KouPrenGPret and Harmony Development Center Exist? -->
      <section id="why-exist" class="content-box section-anchor">
        <div class="detail-header">
          <HelpCircle size="20" class="header-icon" />
          <h3>{{ lang === 'km' ? '១០. ហេតុអ្វី KouPrenGPret និង Harmony Development Center កកើតឡើង?' : '10. Why Do KouPrenGPret & HDC Exist?' }}</h3>
          <router-link to="/overview/why-exist" class="view-detail-link">
            <span>{{ lang === 'km' ? 'មើលទំព័រដាច់ដោយឡែក' : 'View Page' }} &rarr;</span>
          </router-link>
        </div>
        <div class="why-exist-narrative">
          <div v-for="(reason, idx) in t.overview.whyHdc.reasons" :key="idx" class="why-exist-card">
            <div class="why-paragraphs-body">
              <p
                v-for="(para, pIdx) in getReasonParagraphs(reason)"
                :key="pIdx"
                class="why-body-para"
                :class="{
                  'lead-para': pIdx === 0,
                  'pillar-para': para.includes('Couple • Career • Family'),
                  'slogan-para': para.includes('Harmony in Life') || para.includes('ភាពសុខដុមរមនាក្នុងជីវិត')
                }"
              >
                {{ para }}
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- 11. Biography of Founder & Board of Directors -->
      <section id="biography" class="content-box section-anchor">
        <div class="detail-header">
          <Users size="20" class="header-icon" />
          <h3>{{ lang === 'km' ? '១១. ជីវប្រវត្តិស្ថាបនិក និងក្រុមប្រឹក្សាភិបាល' : '11. Biography of Founder & Board of Directors' }}</h3>
          <router-link to="/overview/biography" class="view-detail-link">
            <span>{{ lang === 'km' ? 'មើលទំព័រដាច់ដោយឡែក' : 'View Page' }} &rarr;</span>
          </router-link>
        </div>
        <p class="history-body">
          {{ lang === 'km' ? 'ស្គាល់ស្ថាបនិក និងថ្នាក់ដឹកនាំជាន់ខ្ពស់នៃ KouPrenGPret Harmony Development Center ដែលមានបទពិសោធន៍យូរអង្វែងក្នុងការកសាងភាពសុខដុមរមនាជូនសង្គមជាតិ។ ចុចលើរូបថតដើម្បីមើលព័ត៌មានលម្អិតពេញអេក្រង់។' : 'Meet the visionary founders and esteemed board of directors of KouPrenGPret Harmony Development Center. Click any portrait to view detailed biographies in full screen.' }}
        </p>
        <div class="structure-timeline">
          <div v-for="(item, idx) in t.overview.structure.levels" :key="idx" class="structure-node">
            <div 
              class="node-photo-wrapper clickable-leader-photo" 
              @click="openLeaderFullScreen(idx)"
              :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពពេញអេក្រង់' : 'Click to view full screen'"
              role="button"
              tabindex="0"
              @keydown.enter="openLeaderFullScreen(idx)"
              @keydown.space.prevent="openLeaderFullScreen(idx)"
            >
              <img :src="item.image" :alt="item.name" class="node-member-photo" />
              <div class="node-badge-mini">{{ idx + 1 }}</div>
              <div class="node-photo-zoom-icon">
                <Maximize2 size="11" />
              </div>
            </div>
            <div class="node-info">
              <div class="node-name-row">
                <h4 class="node-member-name">{{ item.name }}</h4>
                <span class="node-member-pos">{{ item.position }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Reusable Fullscreen Lightbox Modal -->
      <LeaderPhotoModal 
        :is-open="isLeaderModalOpen"
        :initial-index="activeLeaderIdx"
        :members="t.overview.structure.levels"
        @close="closeLeaderFullScreen"
        @change="(newIdx) => activeLeaderIdx = newIdx"
      />
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import LeaderPhotoModal from '../../components/common/LeaderPhotoModal.vue';
import { Award, Target, Compass, ShieldCheck, MapPin, GitFork, CheckCircle2, Quote, Eye, Rocket, Flag, Maximize2, HeartHandshake, Sparkles, History, HelpCircle, Users } from 'lucide-vue-next';
import presidentImg from '../../assets/president.webp';
import logoImg from '../../assets/images/logo/logo.png';

const { t, lang } = useLanguage();

const presidentAvatarSrc = computed(() => {
  return presidentImg;
});

function onPresidentImgError(e) {
  e.target.src = presidentImg;
}

const isLeaderModalOpen = ref(false);
const activeLeaderIdx = ref(0);

const openLeaderFullScreen = (idx) => {
  activeLeaderIdx.value = idx;
  isLeaderModalOpen.value = true;
};

const closeLeaderFullScreen = () => {
  isLeaderModalOpen.value = false;
};

const getReasonParagraphs = (reason) => {
  if (reason?.paragraphs && Array.isArray(reason.paragraphs) && reason.paragraphs.length > 0) {
    return reason.paragraphs;
  }
  if (typeof reason?.desc === 'string') {
    return reason.desc.split('\n\n').map(p => p.trim()).filter(Boolean);
  }
  return [];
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
.sub-nav-grid-box {
  background: var(--bg-surface);
}
.sub-nav-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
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
.sub-nav-card .card-info {
  display: flex;
  flex-direction: column;
}
.sub-nav-card .card-info strong {
  font-size: 0.82rem;
  color: var(--primary-blue);
}
.sub-nav-card .card-info small {
  font-size: 0.72rem;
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
.president-full-speech {
  display: flex;
  gap: 24px;
}
.speech-media {
  width: 180px;
  flex-shrink: 0;
  text-align: center;
}
.pres-full-img {
  width: 100%;
  height: 220px;
  object-fit: cover;
  object-position: center 15%;
  border-radius: var(--radius-sm);
  border: none;
}
.pres-speech-caption {
  margin-top: 8px;
  display: flex;
  flex-direction: column;
}
.pres-speech-caption strong {
  font-size: 0.85rem;
  color: var(--primary-blue);
}
.pres-speech-caption span {
  font-size: 0.75rem;
  color: var(--text-muted);
}
.speech-text-content {
  flex: 1;
}
.speech-text-content p {
  line-height: 1.8;
  color: var(--text-secondary);
  font-size: 0.95rem;
}
.president-blockquote {
  margin: 16px 0;
  padding: 14px 18px;
  background: #f8fafc;
  border-left: none;
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--primary-blue);
  font-weight: 600;
  font-style: italic;
}
.purpose-checklist {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.purpose-checklist li {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 12px 16px;
  background: #f8fafc;
  border: none;
  border-radius: var(--radius-sm);
}
.bullet-badge {
  width: 24px;
  height: 24px;
  background: var(--primary-blue);
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: bold;
  flex-shrink: 0;
}
.purpose-checklist p {
  margin: 0;
  line-height: 1.6;
  color: var(--text-secondary);
  font-size: 0.9rem;
}
.vmg-cards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.vmg-card {
  padding: 20px;
  border-radius: var(--radius-md);
  border: none;
  background: #ffffff;
}
.vmg-card h4 {
  font-size: 1rem;
  color: var(--primary-blue);
  margin: 10px 0 8px;
}
.vmg-card p {
  font-size: 0.85rem;
  line-height: 1.6;
  color: var(--text-secondary);
}
.vmg-icon {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.v-card .vmg-icon { background: #e0f2fe; color: #0284c7; }
.m-card .vmg-icon { background: #fef3c7; color: #d97706; }
.g-card .vmg-icon { background: #dcfce7; color: #16a34a; }

/* Motto Overview Strip */
.vmg-motto-overview-strip {
  margin-top: 18px;
  padding: 16px 20px;
  background: linear-gradient(135deg, #f0f7ff 0%, #ffffff 100%);
  border-radius: 12px;
  border: 1px solid rgba(2, 132, 199, 0.15);
}
.motto-overview-top {
  margin-bottom: 12px;
}
.motto-overview-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #e0edfa;
  color: var(--primary-blue);
  padding: 3px 10px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.5px;
}
.motto-overview-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 12px;
}
.motto-overview-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  background: #ffffff;
  padding: 14px 16px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.03);
}
.motto-overview-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  background: var(--accent-gold);
  color: var(--primary-blue);
  border-radius: 6px;
  font-weight: 800;
  font-size: 0.78rem;
  flex-shrink: 0;
}
.motto-overview-text {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.motto-overview-khmer {
  font-family: var(--font-khmer-title);
  color: var(--primary-blue);
  font-size: 0.95rem;
  line-height: 1.45;
}
.motto-overview-eng {
  font-family: var(--font-eng-title);
  color: #64748b;
  font-size: 0.82rem;
  font-style: italic;
  line-height: 1.35;
}

.core-values-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}
.core-val-card {
  padding: 18px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
  border: none;
  position: relative;
}
.val-number {
  position: absolute;
  right: 14px;
  top: 14px;
  font-size: 1.5rem;
  font-weight: 800;
  color: #e2e8f0;
}
.core-val-card h4 {
  font-size: 0.95rem;
  color: var(--primary-blue);
  margin-bottom: 6px;
}
.core-val-card p {
  font-size: 0.85rem;
  color: var(--text-secondary);
  line-height: 1.5;
}
.history-body {
  line-height: 1.8;
  color: var(--text-secondary);
  font-size: 0.95rem;
}
.location-visual-row {
  margin-top: 16px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}
.loc-badge {
  padding: 12px 16px;
  background: #f8fafc;
  border: none;
  border-radius: var(--radius-sm);
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.loc-badge strong {
  font-size: 0.85rem;
  color: var(--primary-blue);
}
.loc-badge span {
  font-size: 0.8rem;
  color: var(--text-secondary);
}
.structure-timeline {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.structure-node {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 18px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
  border: 1px solid #e2e8f0;
  transition: all 0.2s ease;
}
.structure-node:hover {
  background: #ffffff;
  border-color: #cbd5e1;
  box-shadow: 0 4px 14px rgba(8, 59, 102, 0.06);
}
.node-photo-wrapper {
  position: relative;
  width: 62px;
  height: 62px;
  flex-shrink: 0;
}
.clickable-leader-photo {
  cursor: pointer;
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}
.clickable-leader-photo:hover {
  transform: scale(1.08);
}
.clickable-leader-photo:hover .node-member-photo {
  border-color: #2563eb;
  box-shadow: 0 4px 14px rgba(37, 99, 235, 0.35);
}
.node-photo-zoom-icon {
  position: absolute;
  top: -4px;
  left: -4px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #2563eb;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transform: scale(0.6);
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  border: 1.5px solid #fff;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
.clickable-leader-photo:hover .node-photo-zoom-icon {
  opacity: 1;
  transform: scale(1);
}
.node-member-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 12px;
  border: 2px solid var(--primary-blue);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}
.node-badge-mini {
  position: absolute;
  bottom: -4px;
  right: -4px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--primary-blue);
  color: #fff;
  font-size: 0.68rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #fff;
}
.node-name-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 2px;
}
.node-member-name {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
}
.node-member-pos {
  font-size: 0.72rem;
  font-weight: 700;
  color: #92400e;
  background: #fef3c7;
  padding: 2px 8px;
  border-radius: 10px;
}
.node-role-title {
  font-size: 0.82rem;
  font-weight: 600;
  color: #64748b;
  margin: 0 0 4px 0;
}
.node-info p {
  font-size: 0.85rem;
  color: var(--text-muted);
  margin: 0;
}
.why-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}
.why-grid.single-item {
  grid-template-columns: 1fr;
}
.why-card {
  padding: 24px 28px;
  background: #f8fafc;
  border: none;
  border-radius: var(--radius-sm);
}
.why-grid.single-item .why-card {
  background: #f8fafc;
  border: none;
  box-shadow: 0 2px 12px rgba(8, 59, 102, 0.03);
}
.why-num {
  font-weight: 800;
  font-size: 1.2rem;
  color: var(--accent-gold);
  margin-bottom: 8px;
}
.why-card h4 {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  color: var(--primary-blue);
  margin-bottom: 14px;
  font-weight: 700;
}
.why-paragraphs-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.why-card .why-body-para {
  font-size: 0.95rem;
  color: #334155;
  line-height: 1.9;
  margin: 0;
  text-align: left;
  text-align-last: left;
  word-break: normal;
  overflow-wrap: break-word;
}
.why-card .why-body-para.lead-para {
  font-size: 1rem;
  font-weight: 500;
  color: #1e293b;
  line-height: 1.85;
}
.why-card .why-body-para.pillar-para {
  background: #edf2f7;
  padding: 12px 16px;
  border-radius: 8px;
  font-weight: 500;
  color: #0f172a;
}
.why-card .why-body-para.slogan-para {
  margin-top: 4px;
  padding: 14px 18px;
  background: linear-gradient(135deg, rgba(8, 59, 102, 0.05), rgba(212, 175, 55, 0.12));
  border-radius: 10px;
  font-weight: 600;
  color: var(--primary-blue);
  white-space: pre-line;
  line-height: 1.7;
}

@media (max-width: 900px) {
  .president-full-speech {
    flex-direction: column;
  }
  .speech-media {
    width: 100%;
  }
  .vmg-cards-grid,
  .core-values-grid,
  .location-visual-row,
  .why-grid {
    grid-template-columns: 1fr;
  }
}

/* Overview Symbol Spotlight */
.overview-symbol-spotlight {
  display: flex;
  align-items: center;
  gap: 24px;
  background: linear-gradient(135deg, #fdfbf7 0%, #f7f2e7 100%);
  border: 1px solid #ebdcc4;
  border-radius: var(--radius-sm);
  padding: 20px 24px;
}
.overview-symbol-media {
  flex-shrink: 0;
  width: 110px;
  height: 110px;
  background: #ffffff;
  border-radius: 50%;
  border: 2px solid #e2d2b5;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  box-shadow: 0 4px 14px rgba(189, 147, 80, 0.12);
}
.overview-symbol-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.overview-symbol-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.overview-symbol-lead {
  font-size: 0.95rem;
  color: var(--text-main);
  line-height: 1.75;
  margin: 0;
}
.overview-symbol-chips {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.symbol-pill-tag {
  font-size: 0.78rem;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 12px;
}
.symbol-pill-tag.red-tag {
  background: #faedf0;
  color: var(--hdc-crimson);
  border: 1px solid #f1c0cb;
}
.symbol-pill-tag.blue-tag {
  background: #edf2fa;
  color: var(--hdc-navy);
  border: 1px solid #bfd3ee;
}
.symbol-pill-tag.green-tag {
  background: #ebf5f0;
  color: var(--hdc-green);
  border: 1px solid #bce1ce;
}
.overview-symbol-motto {
  font-family: var(--font-khmer-title);
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--hdc-navy);
  margin: 0;
  border-left: 3px solid var(--accent-gold);
  padding-left: 10px;
}
.why-desc-short {
  font-size: 0.85rem;
  color: #64748b;
  line-height: 1.6;
  margin: 6px 0 0 0;
}
.why-exist-narrative {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.why-exist-card {
  padding: 24px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
  border: 1px solid #e2e8f0;
}
.why-exist-card .why-paragraphs-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.why-exist-card .why-body-para {
  font-size: 0.95rem;
  line-height: 1.8;
  color: #334155;
  margin: 0;
}
.why-exist-card .why-body-para.lead-para {
  font-size: 1.02rem;
  font-weight: 500;
  color: var(--primary-blue);
}
.why-exist-card .why-body-para.pillar-para {
  background: #edf2f7;
  padding: 12px 16px;
  border-radius: 8px;
  font-weight: 500;
  color: #0f172a;
}
.why-exist-card .why-body-para.slogan-para {
  margin-top: 4px;
  padding: 14px 18px;
  background: linear-gradient(135deg, rgba(8, 59, 102, 0.05), rgba(212, 175, 55, 0.12));
  border-radius: 10px;
  font-weight: 600;
  color: var(--primary-blue);
  white-space: pre-line;
  line-height: 1.7;
}
@media (max-width: 640px) {
  .overview-symbol-spotlight {
    flex-direction: column;
    text-align: center;
  }
  .overview-symbol-motto {
    border-left: none;
    border-top: 2px solid var(--accent-gold);
    padding-top: 8px;
    padding-left: 0;
  }
  .overview-symbol-chips {
    justify-content: center;
  }
}
</style>

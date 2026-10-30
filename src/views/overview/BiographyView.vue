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
            <router-link to="/overview/biography" class="parent-crumb">
              {{ lang === 'km' ? '១១. ជីវប្រវត្តិស្ថាបនិក និងក្រុមប្រឹក្សាភិបាល' : '11. Biography of Founder & Board' }}
            </router-link>
            <template v-if="activeMember && activeMember.slug !== 'founder'">
              <span class="crumb-sep">/</span>
              <span class="active-crumb">{{ activeMember.position }}</span>
            </template>
          </nav>

          <!-- PDF Download Button (Available for Founder) -->
          <a 
            v-if="activeMember?.pdfUrl" 
            :href="activeMember.pdfUrl" 
            target="_blank" 
            class="bio-pdf-btn"
            :title="lang === 'km' ? 'ទាញយកឯកសារជីវប្រវត្តិផ្លូវការ (PDF)' : 'Download Official Biography (PDF)'"
          >
            <FileDown size="14" />
            <span>{{ lang === 'km' ? 'ទាញយក PDF' : 'Download PDF' }}</span>
          </a>
        </div>

        <!-- 7 Board Members Quick Navigation Tabs -->
        <div class="board-tabs-bar" role="tablist" :aria-label="lang === 'km' ? 'បញ្ជីថ្នាក់ដឹកនាំ' : 'Board Members'">
          <router-link 
            v-for="member in memberProfiles" 
            :key="member.slug"
            :to="'/overview/biography/' + member.slug"
            class="board-tab-item"
            :class="{ 'is-active': activeMember.slug === member.slug }"
            role="tab"
            :aria-selected="activeMember.slug === member.slug"
          >
            <div class="tab-avatar-wrap">
              <img :src="member.image" :alt="member.name" class="tab-avatar-img" />
            </div>
            <div class="tab-meta">
              <span class="tab-pos">{{ member.position }}</span>
              <span class="tab-name">{{ member.name }}</span>
            </div>
          </router-link>
        </div>

        <!-- Official Biography Document Sheet (Faithful to the Executive Styling) -->
        <article class="bio-document-sheet">
          <!-- Top Gold Document Rule -->
          <div class="doc-top-rule"></div>

          <!-- Document Header Block with Large Portrait -->
          <header class="doc-header-row">
            <div class="doc-title-block">
              <div class="role-badge-row">
                <span class="executive-pos-badge">{{ activeMember.position }}</span>
              </div>
              <h1 class="person-name">{{ activeMember.name }}</h1>
              <p class="person-roles">{{ activeMember.subtitle }}</p>

              <!-- Document Subheading -->
              <h2 class="doc-subheading">{{ activeMember.title }}</h2>

              <!-- Business / Leadership Focus -->
              <div class="business-focus-row">
                <span class="focus-label">{{ activeMember.focusLabel }}</span>
                <span class="focus-text">{{ activeMember.focus }}</span>
              </div>
            </div>

            <!-- Portrait Photo (Large & Executive) -->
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
                  :src="activeMember.image" 
                  :alt="activeMember.name" 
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
            {{ activeMember.intro }}
          </p>

          <!-- Sections -->
          <section 
            v-for="(section, sIdx) in activeMember.sections" 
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
              <span class="footer-title">{{ activeMember.footer }}</span>
              <span class="footer-page-num">{{ activeMemberIndex + 1 }} / {{ memberProfiles.length }}</span>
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
              :src="activeMember.image" 
              :alt="activeMember.name" 
              class="lightbox-full-img"
            />
            <div class="lightbox-caption">
              <strong>{{ activeMember.name }}</strong>
              <span>{{ activeMember.position }}</span>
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
import { useRoute } from 'vue-router';
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { Maximize2, X, FileDown } from 'lucide-vue-next';

import pichChetraImg from '../../assets/man-president.jpg';
import chanDavyImg from '../../assets/president.webp';
import member6Img from '../../assets/members/6.webp';
import member7Img from '../../assets/members/2.webp';
import member3Img from '../../assets/members/3.webp';
import member4Img from '../../assets/members/4.webp';
import member5Img from '../../assets/members/5.webp';

const { t, lang } = useLanguage();
const route = useRoute();

// All 7 Founder & Board of Directors Member Profiles
const memberProfiles = computed(() => {
  const isKh = lang.value === 'km';
  return [
    {
      slug: 'founder',
      aliases: ['founder-board-of-directors'],
      name: isKh ? 'លោក ពេជ្រ ចិត្រា' : 'Mr. PICH CHETRA',
      position: isKh ? 'ស្ថាបនិក និងក្រុមប្រឹក្សាភិបាល' : 'Founder & Board of Directors',
      subtitle: isKh ? 'សហគ្រិន | ផលិតករ | អ្នកជំរុញការអភិវឌ្ឍសង្គម | ពិធីករ' : 'Entrepreneur | Producer | Advocate | Host',
      title: isKh ? 'ជីវប្រវត្តិវិជ្ជាជីវៈសង្ខេប' : 'Professional Biography',
      focusLabel: isKh ? 'វិស័យអាជីវកម្ម៖' : 'Business Focus:',
      focus: isKh 
        ? 'នវានុវត្តន៍ផ្នែកបដិសណ្ឋារកិច្ច និងទេសចរណ៍ | សុខុមាលភាព | ការអប់រំ | ភាពយន្ត ប្រព័ន្ធផ្សព្វផ្សាយ និងការកម្សាន្ត' 
        : 'Hospitality & Tourism Innovation | Wellness | Education | Film, Media & Entertainment',
      image: pichChetraImg,
      pdfUrl: isKh ? '/documents/Pich_Chetra_Professional_Biography_KH_Updated.pdf' : '/documents/Pich_Chetra_Professional_Biography_EN.pdf',
      intro: t.value?.overview?.biography?.intro || (isKh 
        ? 'លោក ពេជ្រ ចិត្រា ជាសហគ្រិន ផលិតករ អ្នកជំរុញការអភិវឌ្ឍសង្គម និងពិធីករជនជាតិខ្មែរ ដែលមានបទពិសោធន៍វិជ្ជាជីវៈជាង ៣០ ឆ្នាំ ក្នុងវិស័យបដិសណ្ឋារកិច្ច ការដឹកនាំសាជីវកម្ម ការគ្រប់គ្រង និងអភិវឌ្ឍម៉ាកយីហោ ព្រមទាំងឧស្សាហកម្មច្នៃប្រឌិត។ ការងាររបស់លោកផ្សារភ្ជាប់នវានុវត្តន៍អាជីវកម្មជាមួយការអភិរក្សវប្បធម៌ខ្មែរ ការអប់រំ និងការលើកកម្ពស់សុខដុមរមនារបស់គូស្វាមីភរិយា អាជីព គ្រួសារ និងសហគមន៍។'
        : 'Mr. PICH CHETRA is a Cambodian entrepreneur, producer, advocate, and host with over 30 years of professional experience across hospitality, corporate leadership, brand building, and creative industries. His work integrates business innovation with cultural preservation, education, and marital, career, and family harmony.'),
      sections: t.value?.overview?.biography?.sections || [],
      footer: isKh ? 'លោក ពេជ្រ ចិត្រា | ជីវប្រវត្តិវិជ្ជាជីវៈសង្ខេប' : 'PICH CHETRA | PROFESSIONAL BIOGRAPHY'
    },
    {
      slug: 'co-founder-president',
      aliases: ['president'],
      name: isKh ? 'លោកស្រី  ច័ន្ទ ដាវី' : 'Mrs. CHAN DAVY',
      position: isKh ? 'សហស្ថាបនិក និងអគ្គនាយិកា' : 'Co-Founder & President',
      subtitle: isKh ? 'សហស្ថាបនិក និងអគ្គនាយិកា គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា' : 'Co-Founder & President, KouPrenGPret Harmony Development Center',
      title: isKh ? 'ជីវប្រវត្តិ និងទស្សនវិស័យដឹកនាំ' : 'Leadership Profile & Biography',
      focusLabel: isKh ? 'វិស័យអាទិភាព៖' : 'Strategic Focus:',
      focus: isKh 
        ? 'ភាពសុខដុមរមនាជីវិតគូ អាជីព គ្រួសារ | ការដឹកនាំស្ថាប័ន និងការអភិវឌ្ឍសមត្ថភាព' 
        : 'Couple, Career & Family Harmony | Institutional Leadership & Capacity Building',
      image: chanDavyImg,
      intro: isKh
        ? 'លោកស្រី ច័ន្ទ ដាវី ជាសហស្ថាបនិក និងជាអគ្គនាយិកានៃមជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា គូព្រេងព្រឹទ្ធ (HDC)។ លោកស្រីជាថ្នាក់ដឹកនាំស្ត្រីដ៏ឆ្នើម ដែលបានលះបង់កម្លាំងកាយចិត្តក្នុងការកសាងគ្រឹះសុភមង្គលគូជីវិត អាជីព និងគ្រួសារ ដោយផ្សារភ្ជាប់ទំនៀមទម្លាប់ប្រពៃណីខ្មែរជាមួយវិទ្យាសាស្ត្រចិត្តវិទ្យាសម័យទំនើប។'
        : 'Mrs. CHAN DAVY is the Co-Founder and President of KouPrenGPret Harmony Development Center (HDC). An inspiring executive leader, she dedicates her vision to building solid foundations for couples, empowering careers, and strengthening family harmony.',
      sections: [
        {
          title: isKh ? 'ទស្សនវិស័យ និងការប្តេជ្ញាចិត្តស្ថាប័ន' : 'Institutional Vision & Commitment',
          paragraphs: [
            isKh
              ? '«ស្វាមីភរិយារឹងមាំ អាជីពរីកចម្រើន គ្រួសាររុងរឿង និងសហគមន៍មានសុខដុមរមនា» គឺជាបេសកកម្មដ៏មុតមាំដែលលោកស្រី ច័ន្ទ ដាវី តែងតែលើកតម្កើង។ លោកស្រីជឿជាក់ថា សង្គមមួយរឹងមាំទៅបាន លុះត្រាតែចាប់ផ្តើមពីបុគ្គល និងគ្រួសារដែលមានសុខុមាលភាពផ្លូវចិត្ត និងទំនាក់ទំនងរឹងមាំ។'
              : '“Strong Couples, Thriving Careers, Prosperous Families, and Harmonious Communities.” This foundational mission guides Mrs. Chan Davy’s institutional leadership and dedication to social empowerment.',
            isKh
              ? 'ក្រោមការដឹកនាំរបស់លោកស្រី មជ្ឈមណ្ឌល HDC បានពង្រីកសេវាកម្មប្រឹក្សា ការអភិវឌ្ឍសមត្ថភាព ការផ្គូផ្គង និងបណ្តុះបណ្តាលយ៉ាងទូលំទូលាយ ប្រកបដោយក្រមសីលធម៌ និងការសម្ងាត់ខ្ពស់បំផុត។'
              : 'Under her leadership, HDC has expanded its specialized counseling, capacity building, matchmaking, and education programs to reach families and professionals across Cambodia.'
          ]
        },
        {
          title: isKh ? 'ការដឹកនាំកម្មវិធីសង្គម និងគូព្រេងព្រឹទ្ធ' : 'Social Programs & KouPrenGPret Initiatives',
          paragraphs: [
            isKh
              ? 'លោកស្រីជាសហស្ថាបនិកកម្មវិធី «គូព្រេងព្រឹទ្ធ» ដែលជាកម្មវិធីអប់រំ និងកម្សាន្តជីវិតពិតរបស់គូស្វាមីភរិយា លើកកម្ពស់គុណតម្លៃគ្រួសារ និងការយោគយល់គ្នាទៅវិញទៅមក ដែលទទួលបានការគាំទ្រយ៉ាងខ្លាំងពីក្រសួងព័ត៌មាន និងក្រសួងវប្បធម៌ និងវិចិត្រសិល្បៈ។'
              : 'She co-founded the KouPrenGPret educational and cultural series, championing family values and mutual understanding, fully endorsed by the Ministry of Information and the Ministry of Culture and Fine Arts.'
          ]
        }
      ],
      footer: isKh ? 'លោកស្រី ច័ន្ទ ដាវី | សហស្ថាបនិក និងអគ្គនាយិកា' : 'Mrs. CHAN DAVY | CO-FOUNDER & PRESIDENT'
    },
    {
      slug: 'board-sg-spokesperson',
      aliases: ['spokesperson'],
      name: isKh ? 'លោកស្រី ឌុច លីនដា' : 'Mrs. DUCH LINDA',
      position: isKh ? 'ក្រុមប្រឹក្សាភិបាល អគ្គលេខាធិការ និងអ្នកនាំពាក្យ' : 'Board, SG & Spokesperson',
      subtitle: isKh ? 'សមាជិកក្រុមប្រឹក្សាភិបាល និងអគ្គលេខាធិការ និងអ្នកនាំពាក្យ HDC' : 'Board Member, Secretary General & Spokesperson, HDC',
      title: isKh ? 'ជីវប្រវត្តិវិជ្ជាជីវៈសង្ខេប' : 'Professional Biography',
      focusLabel: isKh ? 'វិស័យអាទិភាព៖' : 'Focus Areas:',
      focus: isKh 
        ? 'អភិបាលកិច្ចស្ថាប័ន | កិច្ចការលេខាធិការដ្ឋានទូទៅ | ទំនាក់ទំនងសាធារណៈ និងអ្នកនាំពាក្យ' 
        : 'Institutional Governance | General Secretariat | Strategic Communications & Spokesperson',
      image: member6Img,
      intro: isKh
        ? 'លោកស្រី ឌុច លីនដា 担任សមាជិកក្រុមប្រឹក្សាភិបាល អគ្គលេខាធិការ និងជាអ្នកនាំពាក្យផ្លូវការនៃមជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (HDC)។ លោកស្រីទទួលបន្ទុកសម្របសម្រួលកិច្ចការយុទ្ធសាស្ត្រ អភិបាលកិច្ច និងការទំនាក់ទំនងព័ត៌មានផ្លូវការរបស់ស្ថាប័នជូនសាធារណជន និងដៃគូជាតិ-អន្តរជាតិ។'
        : 'Mrs. DUCH LINDA serves as Board Member, Secretary General, and official Spokesperson for the Harmony Development Center (HDC). She oversees institutional affairs, governance coordination, and public communications.',
      sections: [
        {
          title: isKh ? 'ការគ្រប់គ្រងកិច្ចការទូទៅ និងលេខាធិការដ្ឋាន' : 'Secretariat & Institutional Coordination',
          paragraphs: [
            isKh
              ? 'ដឹកនាំ និងធានានូវភាពរលូននៃកិច្ចការរដ្ឋបាលយុទ្ធសាស្ត្រ កិច្ចប្រជុំក្រុមប្រឹក្សាភិបាល ការតាមដានការអនុវត្តសេចក្តីសម្រេចចិត្ត និងការតភ្ជាប់រវាងគណៈគ្រប់គ្រងនិងក្រុមប្រឹក្សាភិបាល។'
              : 'Directing strategic administrative operations, board proceedings, resolution implementation, and inter-departmental alignment.'
          ]
        },
        {
          title: isKh ? 'ទំនាក់ទំនងសាធារណៈ និងតួនាទីអ្នកនាំពាក្យ' : 'Public Relations & Spokesperson Stewardship',
          paragraphs: [
            isKh
              ? 'តំណាងឱ្យស្ថាប័នក្នុងការពន្យល់ ផ្សព្វផ្សាយ និងឆ្លើយតបព័ត៌មានផ្លូវការស្តីពីកម្មវិធី គោលនយោបាយ និងសមិទ្ធផលនានារបស់ HDC ដល់ប្រព័ន្ធផ្សព្វផ្សាយ និងសាធារណជនទូទៅ។'
              : 'Serving as the institutional voice to communicate HDC policies, milestones, and community impact to media and national partners.'
          ]
        }
      ],
      footer: isKh ? 'លោកស្រី ឌុច លីនដា | ជីវប្រវត្តិវិជ្ជាជីវៈសង្ខេប' : 'Mrs. DUCH LINDA | PROFESSIONAL BIOGRAPHY'
    },
    {
      slug: 'board-legal-advisor',
      aliases: ['legal-advisor'],
      name: isKh ? 'លោកស្រី សារីបុត្រ ចរិយា' : 'Mrs. SARYBOT CHAKRYA',
      position: isKh ? 'ក្រុមប្រឹក្សាភិបាល និងទីប្រឹក្សាច្បាប់' : 'Board & Legal Advisor',
      subtitle: isKh ? 'សមាជិកក្រុមប្រឹក្សាភិបាល និងទីប្រឹក្សាច្បាប់ HDC' : 'Board Member & Legal Advisor, HDC',
      title: isKh ? 'ជីវប្រវត្តិវិជ្ជាជីវៈសង្ខេប' : 'Professional Biography',
      focusLabel: isKh ? 'វិស័យជំនាញ៖' : 'Specialization:',
      focus: isKh 
        ? 'ច្បាប់សាជីវកម្ម | ក្របខ័ណ្ឌអនុលោមភាពផ្លូវច្បាប់ | ការការពារសិទ្ធិ និងកិច្ចសន្យា' 
        : 'Corporate Law | Regulatory Compliance | Contractual Governance & Ethics',
      image: member7Img,
      intro: isKh
        ? 'លោកស្រី សារីបុត្រ ចរិយា ជាសមាជិកក្រុមប្រឹក្សាភិបាល និងជាទីប្រឹក្សាច្បាប់នៃ HDC។ លោកស្រីផ្តល់ការប្រឹក្សាផ្នែកច្បាប់សាជីវកម្ម ធានាការអនុលោមតាមច្បាប់ជាធរមាននៃព្រះរាជាណាចក្រកម្ពុជា និងការពារផលប្រយោជន៍ស្របច្បាប់របស់ស្ថាប័ន សមាជិក និងដៃគូសហការ។'
        : 'Mrs. SARYBOT CHAKRYA serves as Board Member and Legal Advisor to HDC, ensuring rigorous compliance with Cambodian laws, corporate governance, and contractual integrity.',
      sections: [
        {
          title: isKh ? 'ការប្រឹក្សាផ្នែកច្បាប់ និងអនុលោមភាព' : 'Legal Advisory & Regulatory Compliance',
          paragraphs: [
            isKh
              ? 'ផ្តល់ការពិគ្រោះយោបល់ និងរៀបចំក្របខ័ណ្ឌច្បាប់សម្រាប់គ្រប់កិច្ចព្រមព្រៀងសហប្រតិបត្តិការ អាជីវកម្ម ព្រមទាំងការការពារសិទ្ធិ និងទិន្នន័យឯកជនភាពរបស់អតិថិជន។'
              : 'Structuring legal frameworks for partnerships, commercial services, intellectual property, and client data privacy.'
          ]
        }
      ],
      footer: isKh ? 'លោកស្រី សារីបុត្រ ចរិយា | ជីវប្រវត្តិវិជ្ជាជីវៈសង្ខេប' : 'Mrs. SARYBOT CHAKRYA | PROFESSIONAL BIOGRAPHY'
    },
    {
      slug: 'board-ceo',
      aliases: ['ceo'],
      name: isKh ? 'លោកជំទាវ ឌី រដ្ឋា' : 'H.E. DY RATHA',
      position: isKh ? 'ក្រុមប្រឹក្សាភិបាល និងអគ្គនាយិកាប្រតិបត្តិ' : 'Board & CEO',
      subtitle: isKh ? 'សមាជិកក្រុមប្រឹក្សាភិបាល និងអគ្គនាយិកាប្រតិបត្តិ (CEO) HDC' : 'Board Member & Chief Executive Officer (CEO), HDC',
      title: isKh ? 'ជីវប្រវត្តិវិជ្ជាជីវៈ និងការដឹកនាំប្រតិបត្តិការ' : 'Executive Leadership Profile',
      focusLabel: isKh ? 'វិស័យអាទិភាព៖' : 'Executive Focus:',
      focus: isKh 
        ? 'ការគ្រប់គ្រងប្រតិបត្តិការទូទៅ | យុទ្ធសាស្ត្រកំណើន | ការពង្រីកសេវាកម្ម និងប្រសិទ្ធភាពស្ថាប័ន' 
        : 'Executive Management | Operational Strategy | Service Expansion & Excellence',
      image: member3Img,
      intro: isKh
        ? 'លោកជំទាវ ឌី រដ្ឋា 担任សមាជិកក្រុមប្រឹក្សាភិបាល និងជាអគ្គនាយិកាប្រតិបត្តិ (CEO) នៃមជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (HDC)។ លោកជំទាវដឹកនាំការអនុវត្តយុទ្ធសាស្ត្ររួម ប្រតិបត្តិការប្រចាំថ្ងៃ និងការពង្រីកវិសាលភាពសេវាកម្មស្នូលទាំង ៥ របស់ HDC ប្រកបដោយប្រសិទ្ធភាពខ្ពស់។'
        : 'H.E. DY RATHA is Board Member and Chief Executive Officer (CEO) of HDC. She drives executive operations, daily execution of institutional goals, and nationwide service deployment across the 5 Core Service Areas.',
      sections: [
        {
          title: isKh ? 'ការគ្រប់គ្រងប្រតិបត្តិការ និងការអភិវឌ្ឍស្ថាប័ន' : 'Operational Management & Growth Execution',
          paragraphs: [
            isKh
              ? 'ដឹកនាំក្រុមការងារប្រតិបត្តិ គ្រប់គ្រងគម្រោងយុទ្ធសាស្ត្រ និងធានាថាគ្រប់សេវាកម្មរបស់ HDC ឆ្លើយតបទៅនឹងស្តង់ដារគុណភាពខ្ពស់បំផុត និងបង្កើតផលជះវិជ្ជមានជាក់ស្តែងដល់សហគមន៍។'
              : 'Managing executive operations, project execution, quality assurance, and delivering tangible social and community impact.'
          ]
        }
      ],
      footer: isKh ? 'លោកជំទាវ ឌី រដ្ឋា | ជីវប្រវត្តិវិជ្ជាជីវៈសង្ខេប' : 'H.E. DY RATHA | EXECUTIVE BIOGRAPHY'
    },
    {
      slug: 'board-senior-business-advisor',
      aliases: ['senior-business-advisor'],
      name: isKh ? 'លោកស្រី ស៊ីណេត ស៊ុម' : 'Mrs. SYNETH SOUM',
      position: isKh ? 'ក្រុមប្រឹក្សាភិបាល និងទីប្រឹក្សាធុរកិច្ចជាន់ខ្ពស់' : 'Board & Senior Business Advisor',
      subtitle: isKh ? 'សមាជិកក្រុមប្រឹក្សាភិបាល និងទីប្រឹក្សាធុរកិច្ចជាន់ខ្ពស់ HDC' : 'Board Member & Senior Business Advisor, HDC',
      title: isKh ? 'ជីវប្រវត្តិវិជ្ជាជីវៈសង្ខេប' : 'Professional Biography',
      focusLabel: isKh ? 'វិស័យជំនាញ៖' : 'Core Expertise:',
      focus: isKh 
        ? 'យុទ្ធសាស្ត្រធុរកិច្ច | ភាពជាដៃគូវិនិយោគ | ការគ្រប់គ្រងហិរញ្ញវត្ថុ និងការអភិវឌ្ឍប្រកបដោយចីរភាព' 
        : 'Business Strategy | Commercial Partnerships | Financial Planning & Sustainable Enterprise',
      image: member4Img,
      intro: isKh
        ? 'លោកស្រី ស៊ីណេត ស៊ុម ជាសមាជិកក្រុមប្រឹក្សាភិបាល និងជាទីប្រឹក្សាធុរកិច្ចជាន់ខ្ពស់នៃ HDC។ លោកស្រីមានបទពិសោធន៍ទូលំទូលាយក្នុងការរៀបចំផែនការធុរកិច្ច ការកសាងគំរូហិរញ្ញវត្ថុប្រកបដោយនិរន្តរភាព និងការតភ្ជាប់ដៃគូយុទ្ធសាស្ត្រដើម្បីជំរុញការរីកចម្រើននៃគម្រោងនានារបស់ស្ថាប័ន។'
        : 'Mrs. SYNETH SOUM serves as Board Member and Senior Business Advisor at HDC, bringing deep commercial expertise in sustainable business modeling and strategic partnerships.',
      sections: [
        {
          title: isKh ? 'យុទ្ធសាស្ត្រធុរកិច្ច និងនិរន្តរភាពស្ថាប័ន' : 'Strategic Business Advisory & Sustainability',
          paragraphs: [
            isKh
              ? 'ផ្តល់ការតម្រង់ទិសផ្នែកយុទ្ធសាស្ត្រពាណិជ្ជកម្ម គំរូភាពជាដៃគូសេដ្ឋកិច្ច និងការធានាថា HDC រីកចម្រើនប្រកបដោយស្ថិរភាព និងវិជ្ជាជីវៈខ្ពស់។'
              : 'Guiding corporate strategy, partnership models, and financial sustainability for the institutional ecosystem.'
          ]
        }
      ],
      footer: isKh ? 'លោកស្រី ស៊ីណេត ស៊ុម | ជីវប្រវត្តិវិជ្ជាជីវៈសង្ខេប' : 'Mrs. SYNETH SOUM | PROFESSIONAL BIOGRAPHY'
    },
    {
      slug: 'board-director-community-development',
      aliases: ['board-community-development'],
      name: isKh ? 'លោកស្រី ពុធ មរកត' : 'Mrs. PUTH MORKOTH',
      position: isKh ? 'ក្រុមប្រឹក្សាភិបាល និងប្រធានផ្នែកអភិវឌ្ឍន៍សហគមន៍' : 'Board & Director of Community Development',
      subtitle: isKh ? 'សមាជិកក្រុមប្រឹក្សាភិបាល និងប្រធានផ្នែកអភិវឌ្ឍន៍សហគមន៍ HDC' : 'Board Member & Director of Community Development, HDC',
      title: isKh ? 'ជីវប្រវត្តិវិជ្ជាជីវៈសង្ខេប' : 'Professional Biography',
      focusLabel: isKh ? 'វិស័យអាទិភាព៖' : 'Focus Areas:',
      focus: isKh 
        ? 'ការងារសង្គម | ការអភិវឌ្ឍសហគមន៍ | កម្មវិធីលើកកម្ពស់សុខុមាលភាព និងសមភាពគ្រួសារ' 
        : 'Community Outreach | Grassroots Social Welfare | Family Empowerment Programs',
      image: member5Img,
      intro: isKh
        ? 'លោកស្រី ពុធ មរកត 担任សមាជិកក្រុមប្រឹក្សាភិបាល និងជាប្រធានផ្នែកអភិវឌ្ឍន៍សហគមន៍នៃ HDC។ លោកស្រីផ្តោតលើការកសាង និងអនុវត្តកម្មវិធីសង្គម ការចុះជួបផ្ទាល់ជាមួយសហគមន៍ និងការរៀបចំព្រឹត្តិការណ៍នានាដើម្បីពង្រឹងសុខដុមរមនាក្នុងចំណោមគ្រួសារ និងយុវជនកម្ពុជា។'
        : 'Mrs. PUTH MORKOTH is Board Member and Director of Community Development at HDC, spearheading grassroots engagement, family welfare initiatives, and community events.',
      sections: [
        {
          title: isKh ? 'ការចូលរួមសហគមន៍ និងផលជះសង្គម' : 'Community Engagement & Social Impact',
          paragraphs: [
            isKh
              ? 'ជំរុញកម្មវិធីគាំទ្រគ្រួសារ សិក្ខាសាលាសហគមន៍ និងការកសាងបណ្តាញស្ម័គ្រចិត្តដើម្បីពង្រីកឥទ្ធិពលវិជ្ជមាននៃសសរស្តម្ភទាំងបីរបស់ HDC ទៅកាន់មូលដ្ឋានទូទាំងប្រទេស។'
              : 'Directing community outreach, grassroots forums, and educational workshops that uplift couples and families.'
          ]
        }
      ],
      footer: isKh ? 'លោកស្រី ពុធ មរកត | ជីវប្រវត្តិវិជ្ជាជីវៈសង្ខេប' : 'Mrs. PUTH MORKOTH | PROFESSIONAL BIOGRAPHY'
    }
  ];
});

// Active Leader based on route param
const activeMember = computed(() => {
  const slug = route.params.memberSlug;
  if (!slug) return memberProfiles.value[0];
  const found = memberProfiles.value.find(m => m.slug === slug || m.aliases?.includes(slug));
  return found || memberProfiles.value[0];
});

const activeMemberIndex = computed(() => {
  return memberProfiles.value.findIndex(m => m.slug === activeMember.value.slug);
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
  max-width: 960px;
  margin: 0 auto;
}

/* 1. Top Action Bar */
.bio-top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

.parent-crumb {
  color: #64748b;
  text-decoration: none;
  transition: color 0.15s ease;
}

.parent-crumb:hover {
  color: var(--primary-blue, #002d5c);
}

.bio-pdf-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  color: #1e293b;
  font-size: 0.8rem;
  font-weight: 700;
  padding: 6px 14px;
  border-radius: 6px;
  text-decoration: none;
  transition: all 0.2s ease;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.bio-pdf-btn:hover {
  background: var(--primary-blue, #002d5c);
  color: #ffffff;
  border-color: var(--primary-blue, #002d5c);
  transform: translateY(-1px);
}

/* 2. 7 Board Members Quick Navigation Tabs */
.board-tabs-bar {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 8px;
  margin-bottom: 18px;
  scrollbar-width: thin;
  scrollbar-color: #cbd5e1 transparent;
}

.board-tabs-bar::-webkit-scrollbar {
  height: 5px;
}

.board-tabs-bar::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 4px;
}

.board-tab-item {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 6px 14px 6px 8px;
  text-decoration: none;
  transition: all 0.2s ease;
  min-width: 170px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.03);
}

.board-tab-item:hover {
  border-color: var(--primary-blue, #002d5c);
  background: #f8fafc;
  transform: translateY(-1px);
}

.board-tab-item.is-active {
  background: #021a30;
  border-color: #c59b27;
  box-shadow: 0 4px 14px rgba(2, 26, 48, 0.18);
}

.tab-avatar-wrap {
  width: 38px;
  height: 38px;
  border-radius: 6px;
  overflow: hidden;
  flex-shrink: 0;
  background: #021a30;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.board-tab-item.is-active .tab-avatar-wrap {
  border-color: #c59b27;
}

.tab-avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.tab-meta {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.tab-pos {
  font-size: 0.72rem;
  font-weight: 700;
  color: #64748b;
  line-height: 1.25;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.board-tab-item.is-active .tab-pos {
  color: #c59b27;
}

.tab-name {
  font-size: 0.84rem;
  font-weight: 800;
  color: #0f172a;
  line-height: 1.35;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.board-tab-item.is-active .tab-name {
  color: #ffffff;
}

/* 3. Document Sheet - Authentic & Elegant */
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
  margin-bottom: 26px;
}

/* Executive Role Pill */
.role-badge-row {
  margin-bottom: 8px;
}

.executive-pos-badge {
  display: inline-block;
  background: rgba(197, 155, 39, 0.12);
  color: #8c6812;
  border: 1px solid rgba(197, 155, 39, 0.35);
  font-size: 0.76rem;
  font-weight: 800;
  padding: 3px 12px;
  border-radius: 20px;
  letter-spacing: 0.3px;
  text-transform: uppercase;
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
  font-size: clamp(1.75rem, 2.4vw, 2.2rem);
  font-weight: 800;
  color: #123e35; /* Dark teal / pine tone matching the PDF header */
  line-height: 1.75;
  margin: 0 0 8px 0;
  letter-spacing: 0.5px;
}

.person-roles {
  font-size: 1.02rem;
  font-weight: 600;
  color: #b5852a; /* Warm golden-brown matching the PDF role line */
  line-height: 1.65;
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
  line-height: 1.65;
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
  text-align: left;
  text-align-last: left;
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
  line-height: 1.65;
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

/* 4. Photo Lightbox Modal */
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
}

.photo-lightbox-content {
  position: relative;
  max-width: 90vw;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.photo-lightbox-close {
  position: absolute;
  top: -44px;
  right: 0;
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: #ffffff;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.photo-lightbox-close:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: rotate(90deg);
}

.lightbox-full-img {
  max-width: 82vw;
  max-height: 76vh;
  object-fit: contain;
  border-radius: 12px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  border: 2px solid rgba(197, 155, 39, 0.4);
}

.lightbox-caption {
  margin-top: 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  color: #ffffff;
  text-align: center;
}

.lightbox-caption strong {
  font-size: 1.15rem;
  color: #ffffff;
}

.lightbox-caption span {
  font-size: 0.88rem;
  color: #c59b27;
}

/* Responsive adjustments */
@media (max-width: 840px) {
  .bio-document-sheet {
    padding: 30px 24px 34px;
  }

  .doc-header-row {
    flex-direction: column-reverse;
    align-items: flex-start;
    text-align: left;
  }

  .doc-title-block {
    width: 100%;
    text-align: left;
  }

  .portrait-container {
    align-self: center;
    margin-bottom: 18px;
  }

  .portrait-frame {
    width: 220px;
  }

  .business-focus-row {
    text-align: left;
  }
}
</style>

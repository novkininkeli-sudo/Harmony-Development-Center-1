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
              <div v-if="activeMember.position && activeMember.slug !== 'founder' && activeMember.slug !== 'board-sg-spokesperson'" class="role-badge-row">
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

          <!-- Full-width Inline Share Bar Anchor (kept outside 2-column header flex row) -->
          <div data-hdc-share-anchor class="bio-share-anchor"></div>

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
            <h3 v-if="section.title" class="section-title">{{ section.title }}</h3>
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

      <!-- Leader Photo Modal (Standardized BaseModal Design) -->
      <LeaderPhotoModal
        :is-open="isPhotoModalOpen"
        :members="memberProfiles"
        :initial-index="activeMemberIndex"
        @close="isPhotoModalOpen = false"
      />
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import LeaderPhotoModal from '../../components/common/LeaderPhotoModal.vue';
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
      subtitle: isKh ? 'ស្ថាបនិក និងប្រធានក្រុមប្រឹក្សាភិបាល' : 'Founder & Chairman of the Board of Directors',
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
      aliases: ['president', 'chan-davy'],
      name: isKh ? 'លោកស្រី ចន្ទ័ ដាវី' : 'Ms. CHAN DAVY',
      position: isKh ? 'សហស្ថាបនិក និងប្រធាន' : 'Co-Founder & President',
      subtitle: isKh 
        ? 'សហគ្រិន | ថ្នាក់ដឹកនាំប្រតិបត្តិ | ដៃគូសហគ្រិនជីវិត | អ្នកប្រឹក្សាណែនាំអាជីវកម្ម | អ្នកលើកកម្ពស់សុខដុមរមនាគ្រួសារ' 
        : 'Entrepreneur | Executive Leader | Couplepreneur | Business Mentor | Advocate for Family Harmony',
      title: isKh ? 'ជីវប្រវត្តិសង្ខេប' : 'Professional Biography',
      focusLabel: isKh ? 'វិស័យជំនាញ និងបទពិសោធន៍៖' : 'Professional Focus:',
      focus: isKh 
        ? 'ការដឹកនាំសាជីវកម្ម | ការអភិវឌ្ឍអាជីវកម្ម | ប្រព័ន្ធផ្សព្វផ្សាយ | បដិសណ្ឋារកិច្ច និងសហគ្រិនភាព' 
        : 'Corporate Leadership | Business Development | Media | Hospitality & Entrepreneurship',
      image: chanDavyImg,
      intro: isKh
        ? 'លោកស្រី ចន្ទ័ ដាវី គឺជាសហគ្រិន និងថ្នាក់ដឹកនាំប្រតិបត្តិជនជាតិខ្មែរ ដែលមានបទពិសោធន៍វិជ្ជាជីវៈជាង ៣០ឆ្នាំ លើវិស័យគ្រប់គ្រងសាជីវកម្ម អភិវឌ្ឍន៍អាជីវកម្ម ប្រព័ន្ធផ្សព្វផ្សាយ បដិសណ្ឋារកិច្ច និងសហគ្រិនភាព។'
        : 'Chan Davy is an accomplished Cambodian entrepreneur and executive leader with more than 30 years of professional experience spanning corporate leadership, business development, media, hospitality, and entrepreneurship.',
      sections: [
        {
          title: isKh ? 'ការអប់រំ និងមូលដ្ឋានគ្រឹះវិជ្ជាជីវៈ' : 'Education & Professional Foundations',
          paragraphs: [
            isKh
              ? 'លោកស្រីទទួលបាន សញ្ញាបត្រថ្នាក់អនុបណ្ឌិតផ្នែកគ្រប់គ្រងអាជីវកម្ម ព្រមទាំងបានឆ្លងកាត់បទពិសោធន៍ការងារ និងការបណ្តុះបណ្តាលអន្តរជាតិជាច្រើន ដែលបានក្លាយជាមូលដ្ឋានដ៏រឹងមាំសម្រាប់ភាពជាអ្នកដឹកនាំ សហគ្រិនភាព និងការបន្តសិក្សាអភិវឌ្ឍសមត្ថភាពពេញមួយជីវិត។'
              : 'She holds a Master’s Degree in Business Management, complemented by extensive professional experience and international training, providing a strong foundation for her leadership, entrepreneurship, and commitment to lifelong learning.'
          ]
        },
        {
          title: isKh ? 'បទពិសោធន៍ក្នុងវិស័យប្រព័ន្ធផ្សព្វផ្សាយ និងការងារអភិវឌ្ឍន៍' : 'Media Industry & Early Career Initiatives',
          paragraphs: [
            isKh
              ? 'ក្នុងដំណើរអាជីពរបស់លោកស្រី លោកស្រីមានបទពិសោធន៍យ៉ាងទូលំទូលាយក្នុងវិស័យប្រព័ន្ធផ្សព្វផ្សាយ ដោយធ្លាប់បានទទួលតំណែងជាន់ខ្ពស់ផ្នែកពាណិជ្ជកម្ម និងការគ្រប់គ្រងប្រតិបត្តិ នៅតាមស្ថាប័នសារព័ត៌មានភាសាអង់គ្លេសល្បីៗក្នុងប្រទេសកម្ពុជា រួមមាន The Cambodia Daily, The Phnom Penh Post និង Khmer Times។ ជំនាញវិជ្ជាជីវៈរបស់លោកស្រីគ្របដណ្តប់លើការគ្រប់គ្រងពាណិជ្ជកម្ម ការអភិវឌ្ឍអាជីវកម្ម យុទ្ធសាស្ត្រទីផ្សារ ភាពជាអ្នកដឹកនាំសាជីវកម្ម និងការគ្រប់គ្រងប្រតិបត្តិការ។'
              : 'Throughout her distinguished career, Davy has built extensive experience in the media industry, holding senior commercial and executive leadership positions with prominent English-language newspapers in Cambodia, including The Cambodia Daily, The Phnom Penh Post, and Khmer Times. Her professional expertise spans commercial management, business development, strategic marketing, corporate leadership, and executive operations.',
            isKh
              ? 'នៅដំណាក់កាលដំបូងនៃអាជីព ក្នុងឆ្នាំ១៩៩៨ លោកស្រីក៏បានចូលរួមសហការជាមួយ គណៈកម្មាធិការជាតិរៀបចំការបោះឆ្នោត ទីប្រឹក្សាជនជាតិកាណាដា និងសហគមអឺរ៉ុប ក្នុងការរៀបចំសៀវភៅណែនាំសម្រាប់ការបណ្តុះបណ្តាល និងកម្មវិធីបណ្តុះបណ្តាលគ្រូបង្គោល (Training of Trainers – ToT) ដើម្បីគាំទ្រដល់យុទ្ធនាការចុះឈ្មោះបោះឆ្នោត។'
              : 'Her early professional experience also included collaboration with Cambodia’s National Election Committee, Canadian advisors, and the European Commission in 1998, contributing to the development of electoral training manuals and Training of Trainers (ToT) programs for voter registration initiatives.'
          ]
        },
        {
          title: isKh ? 'សហគ្រិនភាព ការលើកកម្ពស់ស្ត្រី និងពានរង្វាន់អាស៊ាន' : 'Entrepreneurship, Women’s Empowerment & ASEAN Recognition',
          paragraphs: [
            isKh
              ? 'ការប្តេជ្ញាចិត្តរបស់លោកស្រីចំពោះការអភិវឌ្ឍសហគ្រិនភាព និងការពង្រឹងសមត្ថភាពសេដ្ឋកិច្ចរបស់ស្ត្រី ត្រូវបានបង្ហាញយ៉ាងច្បាស់តាមរយៈតួនាទីជា នាយិកាប្រតិបត្តិនៃ WECREATE Cambodia ដែលលោកស្រីបានចូលរួមគាំទ្រសហគ្រិនថ្មីៗ និងជួយពង្រឹងសមត្ថភាពអាជីវកម្ម។ ក្នុងនាមជាអ្នកប្រឹក្សាណែនាំអាជីវកម្ម និងគ្រូបណ្តុះបណ្តាលសហគ្រិនភាព លោកស្រីបានចែករំលែកចំណេះដឹង និងបទពិសោធន៍លើការលក់ ការធ្វើទីផ្សារ ការអភិវឌ្ឍអាជីវកម្ម និងការគ្រប់គ្រងអាជីវកម្មថ្មី។'
              : 'Her commitment to entrepreneurship and women’s economic empowerment was further demonstrated through her leadership as Executive Director of WECREATE Cambodia, where she contributed to supporting aspiring entrepreneurs and strengthening business capabilities. As an experienced Business Mentor and Entrepreneurship Trainer, she has shared her knowledge in sales, marketing, business development, and startup management.',
            isKh
              ? 'បទពិសោធន៍វិជ្ជាជីវៈរបស់លោកស្រីក៏បានពង្រីកទៅកាន់វិស័យអាជីវកម្មអន្តរជាតិ និងការអភិវឌ្ឍសុខុមាលភាព តាមរយៈការចូលរួមជាមួយស្ថាប័ន Elken International និង ZÉLL-V ដែលបានពង្រឹងចំណេះដឹង និងទស្សនវិស័យរបស់លោកស្រីលើសហគ្រិនភាព ភាពជាអ្នកដឹកនាំ ការអភិវឌ្ឍខ្លួន និងសុខុមាលភាពបែបរួម។'
              : 'Her professional journey also extends to international business and wellness development through her engagement with Elken International and ZÉLL-V, further enriching her perspectives on entrepreneurship, leadership, personal development, and holistic well-being.',
            isKh
              ? 'លោកស្រីទទួលបាន ពានរង្វាន់សហគ្រិនឆ្នើមអាស៊ាន ឆ្នាំ២០២៤ (ASEAN Outstanding Entrepreneur Award 2024) ដែលឆ្លុះបញ្ចាំងពីការប្តេជ្ញាចិត្តយូរអង្វែងរបស់លោកស្រីចំពោះឧត្តមភាពអាជីវកម្ម ភាពជាអ្នកដឹកនាំ និងការចូលរួមអភិវឌ្ឍសហគមន៍។'
              : 'Recognized with the ASEAN Outstanding Entrepreneur Award 2024, Davy has demonstrated a longstanding commitment to business excellence, leadership, and community development.'
          ]
        },
        {
          title: isKh ? 'កោះស្លាកែត ស្ទូឌីយោ និងស្មារតីសហគ្រិនជីវិត (Couplepreneurship)' : 'Koh Slaket Studios & Couplepreneurship',
          paragraphs: [
            isKh
              ? 'ក្នុងនាមជា សហស្ថាបនិក និងនាយិកាគ្រប់គ្រងនៃ Koh Slaket Studios & Resort លោកស្រីបានដើរតួនាទីស្នូលក្នុងការអភិវឌ្ឍគោលដៅទេសចរណ៍ និងបដិសណ្ឋារកិច្ចដ៏មានអត្តសញ្ញាណមួយរបស់កម្ពុជា ដែលរួមបញ្ចូលធម្មជាតិ វប្បធម៌ បទពិសោធន៍ម្ហូបអាហារ ការកម្សាន្ត និងសុខុមាលភាព។'
              : 'As Co-Founder and Managing Director of Koh Slaket Studios & Resort, she has played a central role in developing a distinctive Cambodian destination that integrates hospitality, nature, culture, culinary experiences, and wellness.',
            isKh
              ? 'ក្រៅពីសមិទ្ធផលក្នុងអាជីព និងអាជីវកម្ម លោកស្រី ដាវី ក៏មានភាពជាដៃគូដ៏រឹងមាំទាំងក្នុងជីវិតគ្រួសារ និងការងារជាមួយស្វាមី គឺ លោក ពេជ្រ ចិត្រា ដែលជាសហគ្រិន អ្នកជំនាញយុទ្ធសាស្ត្រម៉ាកយីហោ ផលិតករច្នៃប្រឌិត និងជាប្រធានក្រុមប្រឹក្សាភិបាលក្រុមហ៊ុន Koh Slaket Studios។'
              : 'Beyond her corporate and entrepreneurial achievements, Davy shares a remarkable personal and professional partnership with her husband, Pich Chetra, an accomplished entrepreneur, branding strategist, creative producer, and Chairman of Koh Slaket Studios.',
            isKh
              ? 'អ្នកទាំងពីរបានរួមគ្នាកសាងអាជីវកម្មជាច្រើន ព្រមទាំងចិញ្ចឹមបីបាច់ និងអប់រំកូនចំនួនប្រាំមួយនាក់។ ដំណើរជីវិតរបស់អ្នកទាំងពីរឆ្លុះបញ្ចាំងពីស្មារតីពិតប្រាកដនៃ ភាពជាដៃគូសហគ្រិនរវាងស្វាមីភរិយា (Couplepreneurship) ដែលមនុស្សពីរនាក់បានរួមបញ្ចូលសមត្ថភាព ចែករំលែកការទទួលខុសត្រូវ ជម្នះឧបសគ្គ និងរីកចម្រើនជាមួយគ្នា ទាំងក្នុងជីវិតអាពាហ៍ពិពាហ៍ និងអាជីវកម្ម។'
              : 'Together, they have built several businesses while raising a family of six children. Their journey embodies the true spirit of couplepreneurship—two individuals combining their strengths, sharing responsibilities, overcoming challenges, and growing together in both marriage and business.',
            isKh
              ? 'ខណៈដែលលោក ពេជ្រ ចិត្រា មានភាពលេចធ្លោលើចក្ខុវិស័យយុទ្ធសាស្ត្រ ការកសាងម៉ាកយីហោ និងការច្នៃប្រឌិត លោកស្រី ដាវី មានភាពរឹងមាំលើការដឹកនាំប្រតិបត្តិ ការគ្រប់គ្រងប្រតិបត្តិការ និងការអភិវឌ្ឍអាជីវកម្ម។ ភាពជាដៃគូរបស់អ្នកទាំងពីរត្រូវបានកសាងឡើងលើមូលដ្ឋាននៃការគោរពគ្នាទៅវិញទៅមក ទំនុកចិត្ត គុណតម្លៃរួម និងការប្តេជ្ញាចិត្តគាំទ្រក្តីប្រាថ្នា និងភាពជោគជ័យរបស់គ្នាទៅវិញទៅមក។'
              : 'While Chetra contributes strategic vision, branding expertise, and creative innovation, Davy brings executive leadership, operational management, and business development experience. Their partnership is built upon mutual respect, trust, shared values, and a deep commitment to supporting one another’s aspirations and achievements.'
          ]
        },
        {
          title: isKh ? 'ការបង្កើតគូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា' : 'Kou Preng Pret & Harmony Development Center',
          paragraphs: [
            isKh
              ? 'អ្នកទាំងពីរក៏ជាសហស្ថាបនិកនៃកម្មវិធី គូព្រេងព្រឹទ្ធ (Kou Preng Pret) ដែលជាកម្មវិធីអប់រំបែបកម្សាន្តរបស់កម្ពុជា មានគោលបំណងលើកកម្ពស់ទំនាក់ទំនងគូស្រករ ការរៀបអាពាហ៍ពិពាហ៍ប្រកបដោយការទទួលខុសត្រូវ និងសុខដុមរមនាក្នុងគ្រួសារ។'
              : 'Together, they co-founded Kou Preng Pret, a Cambodian educational and entertainment program dedicated to promoting stronger relationships, responsible marriage, and family harmony.',
            isKh
              ? 'ក្នុងនាមជា សហស្ថាបនិក និងប្រធានមជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (HDC) លោកស្រី ដាវី បាននាំយកបទពិសោធន៍វិជ្ជាជីវៈដ៏ទូលំទូលាយ ចំណេះដឹងផ្នែកប្រឹក្សាអាជីវកម្ម និងបទពិសោធន៍ជីវិតផ្ទាល់ខ្លួន មករួមចំណែកអនុវត្តបេសកកម្មដ៏មានអត្ថន័យមួយ គឺការពង្រឹងសមត្ថភាពបុគ្គល ការកសាងទំនាក់ទំនងគូស្រករឱ្យរឹងមាំ ការលើកកម្ពស់សុខដុមរមនាគ្រួសារ និងការជំរុញទឹកចិត្តដល់មនុស្សជំនាន់ក្រោយ។'
              : 'As Co-Founder and President of Harmony Development Center (HDC), Davy brings together her extensive professional experience, business mentorship, and personal journey to advance a meaningful mission: empowering individuals, strengthening couples, nurturing harmonious families, and inspiring future generations.'
          ]
        },
        {
          title: isKh ? 'ទស្សនវិជ្ជាដឹកនាំ និងជំនឿស្នូល' : 'Leadership Philosophy & Core Beliefs',
          paragraphs: [
            isKh
              ? 'ទស្សនវិជ្ជាដឹកនាំរបស់លោកស្រីផ្អែកលើជំនឿថា ភាពជោគជ័យក្នុងអាជីព និងសុភមង្គលគ្រួសារ មិនគួរជាគោលដៅដែលប្រកួតប្រជែងគ្នានោះទេ ប៉ុន្តែគួរជាមូលដ្ឋានដែលបំពេញគ្នាទៅវិញទៅមក ដើម្បីបង្កើតជីវិតមួយប្រកបដោយអត្ថន័យ និងភាពពេញលេញ។'
              : 'Her leadership philosophy reflects a belief that professional achievement and family happiness should not be competing priorities, but complementary foundations of a meaningful and fulfilling life.',
            isKh
              ? 'លោកស្រីជឿជាក់ថា ភាពជោគជ័យដែលមានតម្លៃ និងស្ថិតស្ថេរយូរអង្វែង មិនត្រូវបានវាស់វែងត្រឹមតែសមិទ្ធផលក្នុងអាជីព និងអាជីវកម្មប៉ុណ្ណោះទេ ប៉ុន្តែថែមទាំងត្រូវបានវាស់វែងតាមរយៈសេចក្តីស្រឡាញ់ ទំនុកចិត្ត ការគាំទ្រគ្នាទៅវិញទៅមក និងគោលបំណងរួមដែលបានកសាងឡើងក្នុងគ្រួសារ។'
              : 'Her guiding belief is that lasting success is measured not only by professional achievements, but also by the love, trust, mutual support, and shared purpose cultivated within a family.'
          ]
        }
      ],
      footer: isKh ? 'លោកស្រី ចន្ទ័ ដាវី | សហស្ថាបនិក និងប្រធាន HDC' : 'CHAN DAVY | CO-FOUNDER & PRESIDENT, HDC'
    },
    {
      slug: 'board-sg-spokesperson',
      aliases: ['spokesperson'],
      name: isKh ? 'លោកស្រី ឌុច លីនដា' : 'Ms. DUCH LINDA',
      position: isKh ? 'ក្រុមប្រឹក្សាភិបាល អគ្គលេខាធិការ និងអ្នកនាំពាក្យ' : 'Board & Secretary General',
      subtitle: isKh ? 'សមាជិកក្រុមប្រឹក្សាភិបាល និងអគ្គលេខាធិការ' : 'Board and Secretary General',
      title: isKh ? 'ជីវប្រវត្តិវិជ្ជាជីវៈសង្ខេប' : 'Professional Biography',
      focusLabel: isKh ? 'វិស័យអាទិភាព៖' : 'Focus Areas:',
      focus: isKh 
        ? 'ភាពជាសហគ្រិន និងអាជីវកម្ម | ការដឹកនាំស្ថាប័ន និងសមាគម | ការរៀបចំព្រឹត្តិការណ៍ និងមង្គលការ | អាកាសចរណ៍ ទេសចរណ៍ និងភាពជាអ្នកដឹកនាំត្រជាក់' 
        : 'Entrepreneurship & Business | Institutional & Association Leadership | Events & Wedding Planning | Aviation, Tourism & Cool Leadership',
      image: member6Img,
      intro: isKh
        ? 'លោកស្រី ឌុច លីនដា គឺជាសហគ្រិនថ្នាក់ដឹកនាំស្ថាប័ន និងជាអ្នកអនុវត្តការដឹកនាំបែបស្ងប់ស្ងាត់ ប្រកបដោយបទពិសោធន៍វិជ្ជាជីវៈចម្រុះជាង ៣០ ឆ្នាំ ក្នុងវិស័យអាកាសចរណ៍ ទេសចរណ៍ អាជីវកម្ម និងការដឹកនាំសមាគម។ តាមរយៈបទពិសោធន៍ដ៏សម្បូរបែប លោកស្រី បានស្តែងចេញនូវភាពជាអ្នកដឹកនាំដ៏ឆ្នើម ការគ្រប់គ្រងយុទ្ធសាស្ត្រ ការសម្របសម្រួលស្ថាប័ន និងការទំនាក់ទំនងសាធារណៈប្រកបដោយវិជ្ជាជីវៈ។'
        : 'Ms. Duch Linda is an institutional leader and entrepreneur with more than 30 years of diverse professional experience in aviation, tourism, business, and association leadership. Known for a calm and composed leadership style, she brings strong expertise in strategic management, institutional coordination, and professional public relations.',
      sections: isKh
        ? [
            {
              title: '',
              paragraphs: [
                'បច្ចុប្បន្ន លោកស្រីបំពេញតួនាទីជា សមាជិកក្រុមប្រឹក្សាភិបាល និងអគ្គលេខាធិការ នៃគូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា ព្រមទាំងជាសមាជិកក្រុមប្រឹក្សាភិបាល ទទួលបន្ទុករៀបចំព្រឹត្តិការណ៍ និងមង្គលការ។ ស្របពេលជាមួយគ្នានេះ ក្នុងវិស័យសហគ្រិនភាពស្ត្រី លោកស្រីកំពុងកាន់តួនាទីជាអគ្គលេខាធិការ នៃសមាគមសហគ្រិនស្ត្រីកម្ពុជា (CWEA) ចាប់ពីឆ្នាំ ២០២៤ ដោយបានចូលរួមយ៉ាងសកម្មតាំងពីឆ្នាំ ២០១៧។',
                'ក្រៅពីការងារសង្គម និងស្ថាប័ន លោកស្រី គឺជាស្ថាបនិកនៃហាង រ៉ូយ៉ាល់ វាំងនន (Royal Curtain) ដែលបានបង្កើតឡើងតាំងពីឆ្នាំ ២០០០ ដោយផ្តល់ជូននូវសេវាកម្មប្រឹក្សាយោបល់ រចនា និងផ្គត់ផ្គង់វាំងនន ព្រមទាំងសម្ភារៈតុបតែងផ្ទៃខាងក្នុងប្រកបដោយគុណភាព សោភណភាព និងប្រណីតភាពខ្ពស់។ មុនពេលប្រឡូកពេញលេញក្នុងវិស័យអាជីវកម្ម និងសមាគម លោកស្រីបានចំណាយពេលជាង ១ ទសវត្សរ៍ក្នុងវិស័យអាកាសចរណ៍ និងទេសចរណ៍ ដោយបានកាន់តួនាទីគ្រប់គ្រងសំខាន់ៗ ចាប់ពីការងារប្រតិបត្តិការទេសចរណ៍ ការគ្រប់គ្រងសេវាកម្មសំបុត្រយន្តហោះ រហូតដល់ការដឹកនាំ និងសម្របសម្រួលក្រុមបុគ្គលិកបម្រើការលើយន្តហោះ (Cabin Crew)។ លោកស្រីក៏ជាសិក្ខាកាមដែលបានឆ្លងកាត់ការបណ្តុះបណ្តាលយ៉ាងតឹងរ៉ឹងពី Malaysia Airlines Academy (MAA) ក្នុងឆ្នាំ ១៩៩៥ លើផ្នែកនីតិវិធីសុវត្ថិភាពអាកាសចរណ៍ សង្គ្រោះបន្ទាន់ ការគ្រប់គ្រងវិបត្តិជម្លោះ ព្រមទាំងរបៀបរបបនៃការរៀបចំខ្លួន និងឥរិយាបថវិជ្ជាជីវៈ (Grooming & Etiquette)។',
                'ជាអ្នកដឹកនាំដែលជឿជាក់លើ «ភាពជាអ្នកដឹកនាំត្រជាក់» តាមរយៈការបណ្តុះស្មារតីយល់ដឹងពីខាងក្នុង លោកស្រីជាអ្នកអនុវត្តព្រះធម៌ និងសមាធិយ៉ាងទៀងទាត់ចាប់តាំងពីឆ្នាំ ២០០៨ មកទល់បច្ចុប្បន្ន ដែលជាមូលដ្ឋានគ្រឹះដ៏សំខាន់ក្នុងការសម្រេចចិត្តដោយស្ងប់ស្ងាត់ ប្រកបដោយ វុឌ្ឍិភាព ខ្ពស់ និងការគ្រប់គ្រងអារម្មណ៍ក្នុងកាលៈទេសៈដ៏លំបាក។ លោកស្រីក៏បានអភិវឌ្ឍសមត្ថភាពជាបន្តបន្ទាប់តាមរយៈកម្មវិធីថ្នាក់តំបន់ និងអន្តរជាតិ រួមមានកម្មវិធីអភិវឌ្ឍន៍ថ្នាក់ដឹកនាំស្ត្រី CIPE - Power in Her (ខែវិច្ឆិកា ឆ្នាំ ២០២៤) និងកម្មវិធី EXCEL Master Class Program (First Cohort, ថ្ងៃទី ២១–២៣ ខែតុលា ឆ្នាំ ២០២៦) នៅប្រទេសហ្វីលីពីន ផងដែរ។'
              ]
            },
            {
              title: 'បទពិសោធន៍ការងារ និងតួនាទីដឹកនាំ (Key Leadership & Experience)',
              paragraphs: [
                '១. ការដឹកនាំស្ថាប័ន និងសមាគម (Institutional & Association Leadership)',
                '• សមាជិកក្រុមប្រឹក្សាភិបាល និងអគ្គលេខាធិការ | គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា',
                '• សមាជិកក្រុមប្រឹក្សាភិបាល ទទួលបន្ទុករៀបចំព្រឹត្តិការណ៍ និងមង្គលការ | គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា',
                '• អគ្គលេខាធិការ | សមាគមសហគ្រិនស្ត្រីកម្ពុជា (២០២៤ – បច្ចុប្បន្ន) សមាជិកសកម្មតាំងពីឆ្នាំ ២០១៧',
                '២. ភាពជាសហគ្រិន និងអាជីវកម្ម (Entrepreneurship)',
                '• ស្ថាបនិក (Founder) | ហាង រ៉ូយ៉ាល់ វាំងនន - Royal Curtain (ថ្ងៃទី ៣១ ខែសីហា ឆ្នាំ ២០០០)',
                '៣. បទពិសោធន៍វិជ្ជាជីវៈមុនៗ (Aviation & Tourism Background)',
                '• Cabin Crew Coordinator | Mekong Airlines (២០០២ – ២០០៣)',
                '• Leading Crew | Royal Air Cambodge (១៩៩៥ – ២០០២)',
                '• Inbound Tour Operation Executive | JHC Angkor Tours Cambodia (១៩៩៤ – ១៩៩៥)',
                '• Ticketing & Reservation Supervisor | SK Air (១៩៩២ – ១៩៩៤)'
              ]
            },
            {
              title: 'ការអភិវឌ្ឍសមត្ថភាព និងការបណ្តុះបណ្តាលអន្តរជាតិ (International Training & Executive Development)',
              paragraphs: [
                '• EXCEL Master Class Program - First Cohort | Center for International Private Enterprise (CIPE), ប្រទេសហ្វីលីពីន (ថ្ងៃទី ២១–២៣ ខែតុលា ឆ្នាំ ២០២៦)',
                '• "Power in Her" Women\'s Leadership Program | Center for International Private Enterprise (CIPE), ប្រទេសហ្វីលីពីន (ខែវិច្ឆិកា ឆ្នាំ ២០២៤)',
                '• Cabin Crew & In-Flight Leadership Training | Malaysia Airlines Academy (MAA) (ឆ្នាំ ១៩៩៥) (Safety & Emergency Procedures, Conflict Resolution, Grooming & Etiquette, Aviation Medicine & Crew Resource Management)',
                '• Mindfulness & Cool Leadership: ការអនុវត្តសមាធិ និងការដឹកនាំដោយស្មារតីស្ងប់ស្ងាត់ (តាំងពីឆ្នាំ ២០០៨)',
                '• Leadership & Managing Solutions: ភាពជាអ្នកដឹកនាំ និងការដោះស្រាយវិបត្តិ',
                '• Public Speaking & Communication: ជំនាញនិយាយជាសាធារណៈ និងការទំនាក់ទំនងផ្លូវការ',
                '• Professional Networking: ការកសាង និងពង្រីកបណ្តាញទំនាក់ទំនងអាជីវកម្ម',
                '• KAIZEN (Japan) for Business Improvement: ប្រព័ន្ធគ្រប់គ្រង និងអភិវឌ្ឍអាជីវកម្មតាមស្តង់ដាជប៉ុន (ឆ្នាំ ២០២៦)',
                '• វគ្គអ្នកដឹកនាំត្រជាក់ (Cool Leadership Course): ឆ្នាំ ២០២៤'
              ]
            },
            {
              title: 'ទស្សនវិជ្ជាដឹកនាំ',
              paragraphs: [
                'ក្នុងនាមជា សមាជិកក្រុមប្រឹក្សាភិបាល និងអគ្គលេខាធិការ នៃគូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា លោកស្រី ឌុច លីនដា បាននាំយកបទពិសោធន៍វិជ្ជាជីវៈ និងការដឹកនាំជាង ៣០ ឆ្នាំ ព្រមទាំងស្មារតីសហគ្រិនភាព និងភាពជាអ្នកដឹកនាំប្រកបដោយ «វុឌ្ឍិភាព» មករួមចំណែកយ៉ាងសកម្មក្នុងការជួយជំរុញបេសកកម្មរបស់គូព្រេងព្រឹទ្ធ ឱ្យសម្រេចបាននូវផលវិជ្ជមាន។',
                'ទស្សនវិជ្ជាដឹកនាំរបស់លោកស្រី ត្រូវបានស្ដែងចេញតាមរយៈ «ភាពជាអ្នកដឹកនាំត្រជាក់» (Cool Leadership) ដែលផ្អែកលើការអនុវត្តព្រះធម៌ និងសមាធិដើម្បីបណ្តុះស្មារតីយល់ដឹងពីខាងក្នុង ភាពស្ងប់ស្ងាត់ និងការគ្រប់គ្រងអារម្មណ៍ប្រកបដោយចីរភាព។ លោកស្រីជឿជាក់យ៉ាងមុតមាំថា សុខដុមរមនាពិតប្រាកដក្នុងគ្រួសារ និងសង្គម ផ្តើមចេញពីការបណ្តុះសន្តិភាព និងភាពស្ងប់ស្ងាត់ក្នុងចិត្តនៃបុគ្គលម្នាក់ៗ រួមជាមួយនឹងការបំពេញភារកិច្ចប្រកបដោយការទទួលខុសត្រូវ ភាពស្មោះត្រង់ និងការផ្តល់កិត្តិយសឱ្យគ្នាទៅវិញទៅមក។',
                'ជាមួយនឹងបទពិសោធន៍ជាក់ស្តែងក្នុងការដោះស្រាយវិបត្តិ ការសម្របសម្រួលស្ថាប័ន និងការលើកកម្ពស់សហគ្រិនភាពស្ត្រី លោកស្រីប្តេជ្ញាចិត្តយ៉ាងមុតមាំក្នុងការចូលរួមបង្កើតបរិយាកាសនៃការលូតលាស់ដោយក្តីស្រឡាញ់ ទំនុកចិត្ត និងការយោគយល់គ្នា ដើម្បីកសាងគ្រួសារប្រកបដោយសុភមង្គល និងសង្គមមួយដែលមានសុខដុមរមនាយ៉ាងពិតប្រាកដ។'
              ]
            }
          ]
        : [
            {
              title: '',
              paragraphs: [
                'She currently serves as Board and Secretary General of the KouPrenGPret Harmony Development Center, and as a Board Member and Events & Wedding Planner. In the field of women’s entrepreneurship, she has served as Secretary General of the Cambodian Women Entrepreneurs Association (CWEA) since 2024, having been an active member since 2017.',
                'Beyond her social and institutional work, Ms. Duch Linda is the founder of Royal Curtain, established in 2000, which provides curtain consultation, design, and supply, together with interior decor materials of high quality, elegance, and refinement. Before devoting herself fully to business and association work, she spent more than a decade in aviation and tourism, holding key management roles ranging from tour operations and airline ticketing and reservations management to leading and coordinating cabin crew. She completed intensive training at Malaysia Airlines Academy (MAA) in 1995, covering aviation safety and emergency procedures, conflict resolution, grooming, and etiquette.',
                'A leader who believes in “Cool Leadership,” Ms. Duch Linda has practiced Dhamma and meditation consistently since 2008. This practice is the foundation of her calm decision-making, strong personal maturity, and ability to manage emotions in difficult circumstances. She continues to develop her capabilities through regional and international programs, including the CIPE “Power in Her” women’s leadership program (November 2024) and the EXCEL Master Class Program, First Cohort (21–23 October 2026), in the Philippines.'
              ]
            },
            {
              title: 'Key Leadership & Experience',
              paragraphs: [
                '1. Institutional & Association Leadership',
                '• Board and Secretary General | KouPrenGPret Harmony Development Center',
                '• Board Member – Events & Wedding Planner | KouPrenGPret Harmony Development Center',
                '• Secretary General | Cambodian Women Entrepreneurs Association (CWEA), 2024 – present (active member since 2017)',
                '2. Entrepreneurship',
                '• Founder | Royal Curtain (established 31 August 2000)',
                '3. Aviation & Tourism Background',
                '• Cabin Crew Coordinator | Mekong Airlines (2002 – 2003)',
                '• Leading Crew | Royal Air Cambodge (1995 – 2002)',
                '• Inbound Tour Operation Executive | JHC Angkor Tours Cambodia (1994 – 1995)',
                '• Ticketing & Reservation Supervisor | SK Air (1992 – 1994)'
              ]
            },
            {
              title: 'International Training & Executive Development',
              paragraphs: [
                '• EXCEL Master Class Program – First Cohort | Center for International Private Enterprise (CIPE), Philippines (21–23 October 2026)',
                '• “Power in Her” Women’s Leadership Program | Center for International Private Enterprise (CIPE), Philippines (November 2024)',
                '• Cabin Crew & In-Flight Leadership Training | Malaysia Airlines Academy (MAA), 1995 – Safety & Emergency Procedures, Conflict Resolution, Grooming & Etiquette, Aviation Medicine & Crew Resource Management',
                '• Mindfulness & Cool Leadership: meditation practice and mindful leadership (since 2008)',
                '• Cool Leadership Course (2024)',
                '• Leadership & Managing Solutions: leadership and problem resolution',
                '• Public Speaking & Communication: public speaking and formal communication skills',
                '• Professional Networking: building and expanding professional business networks',
                '• KAIZEN (Japan) for Business Improvement (2026): Japanese-style management and business development systems'
              ]
            },
            {
              title: 'Leadership Philosophy',
              paragraphs: [
                'As Board and Secretary General of the KouPrenGPret Harmony Development Center, Ms. Duch Linda brings more than 30 years of professional and leadership experience, together with an entrepreneurial spirit and a mature, principled approach to leadership, to actively support the Center’s mission and deliver positive, measurable results.',
                'Her leadership philosophy is expressed through “Cool Leadership,” grounded in Dhamma and meditation practice to cultivate inner awareness, calm, and sustainable emotional management. She firmly believes that genuine harmony in the family and in society begins with cultivating peace and calm within each individual, combined with responsible conduct, integrity, and mutual respect.',
                'Drawing on hands-on experience in problem resolution, institutional coordination, and the advancement of women’s entrepreneurship, she is deeply committed to fostering an environment of growth built on love, trust, and mutual understanding, in order to build happy families and a truly harmonious society.'
              ]
            }
          ],
      footer: isKh ? 'លោកស្រី ឌុច លីនដា | ជីវប្រវត្តិវិជ្ជាជីវៈសង្ខេប' : 'Ms. DUCH LINDA | PROFESSIONAL BIOGRAPHY'
    },
    {
      slug: 'board-legal-advisor',
      aliases: ['legal-advisor'],
      name: isKh ? 'លោកស្រី សារី បុត្រចរិយា' : 'Ms. SARY BOTHCHAKRYA',
      position: isKh ? 'ក្រុមប្រឹក្សាភិបាល និងទីប្រឹក្សាច្បាប់' : 'Board & Legal Advisor',
      subtitle: isKh ? 'សមាជិកក្រុមប្រឹក្សាភិបាល និងទីប្រឹក្សាច្បាប់ | មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (HDC)' : 'Board Member & Legal Advisor | Harmony Development Center (HDC)',
      title: isKh ? 'ជីវប្រវត្តិវិជ្ជាជីវៈ និងបទពិសោធន៍ផ្នែកច្បាប់' : 'Professional Legal Biography & Background',
      focusLabel: isKh ? 'វិស័យជំនាញ៖' : 'Areas of Expertise:',
      focus: isKh 
        ? 'វិវាទរដ្ឋប្បវេណី និងព្រហ្មទណ្ឌ | ច្បាប់គ្រួសារ និងសន្តតិកម្ម | ច្បាប់ការងារ | កិច្ចការពាណិជ្ជកម្ម និងកិច្ចសន្យា | ការដោះស្រាយវិវាទក្រៅប្រព័ន្ធតុលាការ (ADR)' 
        : 'Civil & Criminal Litigation | Family Law & Succession | Labour Law | Commercial & Contractual Matters | ADR',
      image: member7Img,
      intro: isKh
        ? 'លោកស្រី សារី បុត្រចរិយា គឺជាមេធាវីកម្ពុជា ដែលបានចុះឈ្មោះជាសមាជិកនៃគណៈមេធាវីនៃព្រះរាជាណាចក្រកម្ពុជា និងមានបទពិសោធន៍វិជ្ជាជីវៈផ្នែកច្បាប់ជាង ១០ ឆ្នាំ។ លោកស្រីមានមូលដ្ឋានជំនាញ និងបទពិសោធន៍យ៉ាងទូលំទូលាយក្នុងវិស័យវិវាទតុលាការ ការដោះស្រាយវិវាទ ការប្រឹក្សាយោបល់ផ្នែកច្បាប់ និងការតំណាងឱ្យអតិថិជន ដោយផ្តល់សេវាច្បាប់ជូនបុគ្គល សហគ្រាស និងអង្គការនានា ក្នុងកិច្ចការផ្លូវច្បាប់ជាច្រើនប្រភេទ។'
        : 'Ms. SARY BOTHCHAKRYA is a Cambodian lawyer admitted to the Bar Association of the Kingdom of Cambodia, with more than 10 years of professional legal experience. She has developed substantial expertise in litigation, dispute resolution, legal advisory, and client representation, serving individuals, businesses, and organizations in complex legal matters.',
      sections: [
        {
          title: isKh ? 'វិស័យជំនាញ និងការអនុវត្តច្បាប់ស្នូល' : 'Principal Areas of Legal Practice',
          paragraphs: [
            isKh
              ? 'វិស័យជំនាញសំខាន់ៗរបស់លោកស្រីរួមមាន៖ វិវាទរដ្ឋប្បវេណី និងព្រហ្មទណ្ឌ ច្បាប់គ្រួសារ និងសន្តតិកម្ម ច្បាប់ការងារ និងទំនាក់ទំនងការងារ កិច្ចការពាណិជ្ជកម្ម និងកិច្ចសន្យា ព្រមទាំងការដោះស្រាយវិវាទក្រៅប្រព័ន្ធតុលាការ (ADR)។'
              : 'Her principal areas of practice include civil and criminal litigation, family law and succession matters, labour and employment law, commercial and contractual matters, and alternative dispute resolution (ADR).'
          ]
        },
        {
          title: isKh ? 'បទពិសោធន៍ការពារសិទ្ធិមនុស្ស និងជំនួយផ្នែកច្បាប់' : 'Human Rights Advocacy & Legal Aid Experience',
          paragraphs: [
            isKh
              ? 'ក្នុងដំណើរអាជីពវិជ្ជាជីវៈ លោកស្រីបានរួមបញ្ចូលបទពិសោធន៍នៃការអនុវត្តវិជ្ជាជីវៈមេធាវីឯកជន ជាមួយនឹងការងារការពារសិទ្ធិមនុស្ស និងការផ្តល់ជំនួយផ្នែកច្បាប់។ លោកស្រីធ្លាប់បំពេញការងាររយៈពេល ៣ ឆ្នាំ នៅមជ្ឈមណ្ឌលសម្ព័ន្ធភាពការងារ និងសិទ្ធិមនុស្ស (CENTRAL) ដោយទទួលបន្ទុកលើការដោះស្រាយវិវាទការងារតាមផ្លូវតុលាការ និងការសម្របសម្រួលដោះស្រាយវិវាទក្រៅប្រព័ន្ធតុលាការ។'
              : 'Prior to and alongside her private legal practice, Ms. SARY gained valuable experience working with prominent Cambodian human rights and legal aid organizations. She served for three years at the Center for Alliance of Labor and Human Rights (CENTRAL), where she handled labour-related litigation and alternative dispute resolution.',
            isKh
              ? 'មុនពេលនោះ លោកស្រីក៏ធ្លាប់បម្រើការងារនៅមជ្ឈមណ្ឌលអប់រំច្បាប់សម្រាប់សហគមន៍ (CLEC) និងអង្គការការពារសិទ្ធិមនុស្សកម្ពុជា (CDP) ដោយបានចូលរួមតំណាង និងការពារក្តីជូនប្រជាពលរដ្ឋដែលរងការរំលោភបំពានសិទ្ធិ និងមិនទទួលបានការការពារស្របតាមច្បាប់។'
              : 'Previously, she worked with the Community Legal Education Center (CLEC) and Cambodian Defenders Project (CDP), representing and defending individuals whose fundamental rights and legal protections had been abused or violated.'
          ]
        },
        {
          title: isKh ? 'ការដឹកនាំការិយាល័យមេធាវី VIKNES AND ASSOCIATES' : 'Managing Partner at VIKNES AND ASSOCIATES Law Office',
          paragraphs: [
            isKh
              ? 'បច្ចុប្បន្ន លោកស្រីជាម្ចាស់ និងជាដៃគូគ្រប់គ្រងនៃ ការិយាល័យមេធាវី VIKNES AND ASSOCIATES ដោយទទួលខុសត្រូវលើការដឹកនាំ ការកំណត់ទិសដៅយុទ្ធសាស្ត្រ និងការគ្រប់គ្រងការអនុវត្តវិជ្ជាជីវៈច្បាប់របស់ការិយាល័យ។ លោកស្រីផ្តោតលើការផ្តល់សេវាតំណាងផ្លូវច្បាប់ ការប្រឹក្សាយោបល់ និងដំណោះស្រាយផ្នែកច្បាប់ដែលមានលក្ខណៈជាក់ស្តែង ស្របតាមច្បាប់ និងគិតគូរដល់ផលប្រយោជន៍អាជីវកម្ម ដើម្បីការពារសិទ្ធិ ផលប្រយោជន៍ និងគោលដៅរយៈពេលវែងរបស់អតិថិជន។'
              : 'As the Owner and Managing Partner of VIKNES AND ASSOCIATES LAW OFFICE, she leads the firm’s legal practice and strategic direction, providing legal representation, advisory services, and practical solutions tailored to clients’ legal and business interests.'
          ]
        },
        {
          title: isKh ? 'ការចូលរួមបម្រើសេវាច្បាប់ជូនសង្គម និងកម្រិតវប្បធម៌អប់រំ' : 'Public Legal Service & Academic Credentials',
          paragraphs: [
            isKh
              ? 'ក្រៅពីការអនុវត្តវិជ្ជាជីវៈមេធាវីក្នុងវិស័យឯកជន លោកស្រីក៏ជាសមាជិកក្រុមមេធាវីស្ម័គ្រចិត្តរបស់សម្តេចតេជោ ហ៊ុន សែន និងជាសមាជិកក្រុមអ្នកច្បាប់របស់សម្តេចធិបតី ហ៊ុន ម៉ាណែត ផងដែរ។ ការចូលរួមក្នុងកិច្ចការទាំងនេះបង្ហាញពីការបន្តប្តេជ្ញាចិត្តរបស់លោកស្រីចំពោះការបម្រើសេវាច្បាប់ជូនសង្គម និងការចូលរួមចំណែកក្នុងការអភិវឌ្ឍវិស័យច្បាប់នៅកម្ពុជា។'
              : 'Beyond her private legal practice, Ms. SARY is a member of Samdech Techo Hun Sen’s Voluntary Lawyers Group and a member of Samdech Thipadei Hun Manet’s Jurist Team, reflecting her continued engagement in public legal service.',
            isKh
              ? 'កម្រិតវប្បធម៌ និងការអប់រំ៖ លោកស្រីបានបញ្ចប់ការសិក្សាថ្នាក់បរិញ្ញាបត្រនីតិសាស្ត្រ (LL.B.) នៅសាកលវិទ្យាល័យភូមិន្ទនីតិសាស្ត្រ និងវិទ្យាសាស្ត្រសេដ្ឋកិច្ច (RULE) ក្នុងឆ្នាំ ២០០៤ និងទទួលបានសញ្ញាបត្រអនុបណ្ឌិតគ្រប់គ្រងពាណិជ្ជកម្ម (MBA) ដែលសិក្សាជាភាសាអង់គ្លេស ពីសាកលវិទ្យាល័យបច្ចេកវិទ្យាកម្ពុជា។'
              : 'Academic Qualifications: Ms. SARY holds a Bachelor of Laws (LL.B.) from the Royal University of Law and Economics (RULE), obtained in 2004, and a Master of Business Administration (MBA), with studies in English, from the University of Technology of Cambodia.'
          ]
        }
      ],
      footer: isKh ? 'លោកស្រី សារី បុត្រចរិយា | ជីវប្រវត្តិវិជ្ជាជីវៈផ្នែកច្បាប់' : 'Ms. SARY BOTHCHAKRYA | PROFESSIONAL LEGAL BACKGROUND'
    },
    {
      slug: 'board-ceo',
      aliases: ['ceo'],
      name: isKh ? 'លោកជំទាវ ឌី រដ្ឋា' : 'H.E. DY RATHA',
      position: isKh ? 'ក្រុមប្រឹក្សាភិបាល និងអគ្គនាយិកាប្រតិបត្តិ' : 'Board & CEO',
      subtitle: isKh ? 'អគ្គនាយិកាប្រតិបត្តិ និងក្រុមប្រឹក្សាភិបាល | មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (HDC)' : 'Chief Executive Officer & Board Member | Harmony Development Center (HDC)',
      title: isKh ? 'ជីវប្រវត្តិវិជ្ជាជីវៈ និងការដឹកនាំប្រតិបត្តិការ' : 'Executive Leadership Profile',
      focusLabel: isKh ? 'វិស័យអាទិភាព៖' : 'Executive Focus:',
      focus: isKh 
        ? 'ការដឹកនាំប្រតិបត្តិ | ការគ្រប់គ្រងគ្រឹះស្ថានអប់រំ | បដិសណ្ឋារកិច្ច និងសហគ្រិនភាព | ការអភិវឌ្ឍវិស័យធានារ៉ាប់រង និងស្ថាប័ន' 
        : 'Executive Leadership | Educational Administration | Hospitality & Entrepreneurship | Insurance & Institutional Development',
      image: member3Img,
      intro: isKh
        ? 'លោកជំទាវ ឌី រដ្ឋា គឺជាថ្នាក់ដឹកនាំប្រតិបត្តិ អ្នកគ្រប់គ្រងផ្នែកអប់រំ និងជាសហគ្រិនកម្ពុជាដ៏មានសមត្ថភាពខ្ពស់ ដែលមានបទពិសោធន៍វិជ្ជាជីវៈជិត ៣០ ឆ្នាំ គ្របដណ្តប់លើការគ្រប់គ្រងគ្រឹះស្ថានអប់រំ ការងារវិស័យសាធារណៈ ការគ្រប់គ្រងបដិសណ្ឋារកិច្ច ការអភិវឌ្ឍវិស័យធានារ៉ាប់រងជីវិត និងការធ្វើអាជីវកម្មផ្ទាល់ខ្លួន។ លោកជំទាវទទួលបានបរិញ្ញាបត្រអប់រំ ពីសាកលវិទ្យាល័យប៊ែលធី អន្តរជាតិ ដែលជាគ្រឹះស្ថានមួយទទួលស្គាល់ពីរាជរដ្ឋាភិបាល និងគណៈកម្មការការអប់រំនៅកម្ពុជា។'
        : 'H.E. Dy Ratha is an accomplished Cambodian executive, educational manager, and entrepreneur with nearly three decades of professional experience spanning academic administration, public sector service, hospitality management, life insurance development, and business ownership. She holds a Bachelor of Education in Arts and Humanities from BELTEI International University, providing a strong academic foundation for her lifelong dedication to leadership excellence, quality education, and organizational growth.',
      sections: [
        {
          title: isKh ? 'បទពិសោធន៍វិជ្ជាជីវៈលម្អិត' : 'Detailed Professional Experience',
          paragraphs: [
            isKh
              ? 'អ្នកគ្រប់គ្រងការអភិវឌ្ឍ | ក្រុមហ៊ុន Fortune Life Insurance (មករា ២០២៤ - កញ្ញា ២០២៤)៖ នៅក្នុងឆ្នាំ ២០២៤ លោកជំទាវ ឌី រដ្ឋា បានបំពេញភារកិច្ចជាអ្នកគ្រប់គ្រងការអភិវឌ្ឍសាខា (ADM) នៅក្រុមហ៊ុន Fortune Life Insurance។ ក្នុងតួនាទីជាថ្នាក់ដឹកនាំប្រតិបត្តិនេះ លោកជំទាវបានដឹកនាំការអភិវឌ្ឍកម្លាំងលក់ ការជ្រើសរើសបុគ្គលិកតំណាងសាខា និងយុទ្ធសាស្ត្រគ្រប់គ្រងទំនាក់ទំនងអតិថិជន។ ការចង្អុលបង្ហាញផ្លូវប្រកបដោយយុទ្ធសាស្ត្ររបស់លោកជំទាវ បានពង្រឹងសមត្ថភាពប្រឹក្សាហិរញ្ញវត្ថុ បង្កើនផលិតភាពក្រុមការងារ និងពង្រីកការជ្រៀតចូលទីផ្សារធានារ៉ាប់រងសាជីវកម្មនៅក្នុងផ្នែកទីផ្សារដែលមានការប្រកួតប្រជែងខ្ពស់។'
              : 'Agency Development Manager | Fortune Life Insurance (Jan 2024 – Sep 2024): During 2024, Dy Ratha served as Agency Development Manager (ADM) at Fortune Life Insurance. In this executive capacity, she spearheaded sales force development, agency recruitment, and client relationship management strategies. Her strategic guidance empowered financial advisors, enhanced team productivity, and expanded corporate insurance penetration within competitive market segments.',
            isKh
              ? 'សហគ្រិន និងម្ចាស់គ្រប់គ្រង | អាជីវកម្មហាងកាហ្វេផ្ទាល់ខ្លួន (២០២០ - ២០២៤)៖ តាមរយៈការបង្ហាញពីស្មារតីសហគ្រិនភាពដ៏រស់រវើក និងភាពប៉ិនប្រសប់ខាងពាណិជ្ជកម្ម លោកជំទាវ ឌី រដ្ឋា បានបង្កើត ម្ចាស់គ្រប់គ្រង និងប្រតិបត្តិការអាជីវកម្មហាងកាហ្វេផ្ទាល់ខ្លួនក្នុងរយៈពេល ៤ ឆ្នាំ។ លោកជំទាវបានមើលការខុសត្រូវលើគ្រប់ទិដ្ឋភាពនៃការរៀបចំផែនការអាជីវកម្ម ការគ្រប់គ្រងហិរញ្ញវត្ថុ ការកំណត់ទីតាំងម៉ាកសញ្ញា ការគ្រប់គ្រងស្តុក និងស្តង់ដារសេវាកម្មអតិថិជន ដោយបានបង្កើតក្រុមការងារដែលមានសមត្ថភាពខ្ពស់ និងបង្កើតអាជីវកម្មផ្តោតលើសហគមន៍ដ៏មានកិត្យានុភាព។'
              : 'Entrepreneur & Managing Owner | Private Café Enterprise (2020 – 2024): Demonstrating dynamic entrepreneurial spirit and business acumen, Dy Ratha established, owned, and managed her private café venture over a four-year period. She oversaw all aspects of business planning, financial management, brand positioning, inventory control, and customer service standards, building a high-performing team and establishing a reputable community-focused business.',
            isKh
              ? 'ប្រឹក្សាផ្នែកលក់ | ក្រុមហ៊ុន Manulife Cambodia (២០១៧ - ២០២០)៖ លោកជំទាវ ឌី រដ្ឋា បានបម្រើការជាអ្នកប្រឹក្សាហិរញ្ញវត្ថុ និងផ្នែកលក់នៅក្រុមហ៊ុន Manulife Cambodia ដោយលោកជំទាវបានផ្តល់នូវផែនការហិរញ្ញវត្ថុតម្រូវតាមតម្រូវការ ការគ្រប់គ្រងហានិភ័យ និងដំណោះស្រាយធានារ៉ាប់រងជីវិតដល់បុគ្គល និងអតិថិជនស្ថាប័នចម្រុះ។ ជំនាញទំនាក់ទំនងអន្តរបុគ្គលដ៏គំរូ វិធីសាស្រ្តផ្តោតលើអតិថិជនជាស្នូល និងការយល់ដឹងស៊ីជម្រៅអំពីការការពារហិរញ្ញវត្ថុ បានរួមចំណែកដល់ការរីកចម្រើននៃផលប័ត្រអតិថិជនប្រកបដោយស្ថិរភាព និងការកសាងទំនុកចិត្តពីអតិថិជន។'
              : 'Sales Consultant | Manulife Cambodia (2017 – 2020): Dy Ratha served as a Financial & Sales Consultant at Manulife Cambodia, where she delivered customized financial planning, risk management, and life insurance solutions to diverse individuals and institutional clients. Her exemplary interpersonal skills, client-centric approach, and deep understanding of financial protection contributed to steady portfolio growth and client trust.',
            isKh
              ? 'នាយិការងកម្មវិធី ESL | សាលាអន្តរជាតិ ប៊ែលធី (២០០៧ - ២០១៧)៖ ក្នុងរយៈពេលមួយទសវត្សរ៍នៃការបម្រើការងារដ៏លេចធ្លោ លោកជំទាវ ឌី រដ្ឋា បានកាន់តួនាទីដឹកនាំសំខាន់ជានាយិការងកម្មវិធីភាសាអង់គ្លេសជាភាសាទីពីរ (ESL) នៅសាលាអន្តរជាតិ ប៊ែលធី។ លោកជំទាវបានដើរតួនាទីយ៉ាងសំខាន់ក្នុងការដឹកនាំកម្មវិធីភាសាអង់គ្លេស ការត្រួតពិនិត្យស្តង់ដារសិក្សា ការវាយតម្លៃប្រសិទ្ធភាពគ្រូបង្រៀន និងការផ្តល់ការប្រឹក្សាណែនាំដល់គណៈគ្រូ។ ការប្តេជ្ញាចិត្តរបស់លោកជំទាវចំពោះឧត្តមភាពនៃការអប់រំ បានធានានូវការអនុវត្តកម្មវិធីសិក្សាប្រកបដោយប្រសិទ្ធភាព និងជំរុញសមិទ្ធផលសិក្សាដ៏រឹងមាំនៅទូទាំងសាខាជាច្រើន។'
              : 'ESL Deputy Manager | BELTEI International School (2007 – 2017): Across a distinguished decade of service, Dy Ratha held key leadership as ESL Deputy Manager at BELTEI International School. She played a pivotal role in directing English language programs, overseeing academic standards, evaluating teacher performance, and mentoring faculty. Her commitment to educational excellence ensured effective curriculum deployment and fostered strong academic achievements across multiple campuses.',
            isKh
              ? 'ជំនួយការនាយកសាលា | មជ្ឈមណ្ឌលភាសា Paradise (២០០២ - ២០០៥)៖ នៅក្នុងដំណាក់កាលដំបូងនៃអាជីពគ្រប់គ្រងការអប់រំ លោកជំទាវ ឌី រដ្ឋា បានបម្រើការជាជំនួយការនាយកសាលានៅមជ្ឈមណ្ឌលភាសា Paradise។ លោកជំទាវបានគ្រប់គ្រងប្រតិបត្តិការរដ្ឋបាលប្រចាំថ្ងៃ សម្របសម្រួលការទំនាក់ទំនងស្ថាប័ន រៀបចំកាលវិភាគកម្មវិធីភាសា និងជួយលើកកម្ពស់យុទ្ធសាស្ត្រចុះឈ្មោះសិស្ស ដែលបានបង្កើតជាមូលដ្ឋានគ្រឹះប្រតិបត្តិការដ៏រឹងមាំសម្រាប់តួនាទីគ្រប់គ្រងការសិក្សានាពេលអនាគត។'
              : 'Assistant to School Director | Paradise Language Center (2002 – 2005): Earlier in her educational administrative career, Dy Ratha served as Assistant to the School Director at Paradise Language Center. She managed daily administrative operations, coordinated institutional communication, scheduled language programs, and assisted in student enrollment strategies, laying a strong operational foundation for her future roles in academic management.',
            isKh
              ? 'ជំនួយការរដ្ឋបាល | ក្រសួងទេសចរណ៍កម្ពុជា (១៩៩៦ - ២០០៤)៖ លោកជំទាវ ឌី រដ្ឋា បានចាប់ផ្តើមអាជីពក្នុងវិស័យសាធារណៈដោយបម្រើការជាជំនួយការនៅក្រសួងទេសចរណ៍នៃព្រះរាជាណាចក្រកម្ពុជា។ ក្នុងរយៈពេល ៨ ឆ្នាំ លោកជំទាវបានផ្តល់ការគាំទ្រផ្នែករដ្ឋបាលយ៉ាងសំខាន់ដល់មន្ត្រីក្រសួង សម្របសម្រួលគំនិតផ្តួចផ្តើមលើកកម្ពស់វិស័យទេសចរណ៍ និងសម្រួលដល់ការទំនាក់ទំនងផ្លូវការ ដោយបានរួមចំណែកយ៉ាងសំខាន់ដល់ប្រតិបត្តិការសេវាសាធារណៈក្នុងអំឡុងពេលនៃការរីកចម្រើនទេសចរណ៍ជាតិ។'
              : 'Administrative Assistant | Ministry of Tourism, Cambodia (1996 – 2004): Dy Ratha began her career within the public sector serving as an Assistant in the Ministry of Tourism of Cambodia. Over eight years, she provided vital administrative support to ministerial officials, coordinated tourism promotion initiatives, and facilitated official communications, contributing significantly to public service operations during a formative period of national tourism growth.'
          ]
        },
        {
          title: isKh ? 'Fresh Face of Revlon Company ក្នុងឆ្នាំ ២០១៣' : 'Fresh Face of Revlon Company in 2013',
          paragraphs: [
            isKh
              ? 'នៅក្នុងឆ្នាំ ២០១៣ លោកជំទាវ ឌី រដ្ឋា ត្រូវបានជ្រើសរើសជា Fresh Face នៃក្រុមហ៊ុន Revlon Company ក្នុងឆ្នាំ ២០១៣ ដែលជាព្រឹត្តិការណ៍ដ៏សំខាន់មួយក្នុងដំណើរជីវិត និងការងារលើវិស័យសម្ផស្ស និងគ្រឿងសម្អាង។ ការទទួលស្គាល់នេះបានបង្ហាញពីភាពលេចធ្លោលើរូបភាពផ្ទាល់ខ្លួន ភាពជឿជាក់ និងសក្តានុពលក្នុងនាមជាតំណាងម៉ាកយីហោសម្រស់។ លើសពីសមិទ្ធផលដ៏រឹងមាំលើការគ្រប់គ្រងការអប់រំ និងការដឹកនាំស្ថាប័ន ជំពូកជីវិតដ៏ពិសេសនេះបានរំលេចនូវភាពទន់ភ្លន់ ភាពថ្លៃថ្នូរ និងភាពស្រស់ស្អាតប្រកបដោយមន្តស្នេហ៍មិនចេះរីងស្ងួត។ ក្នុងនាមជាគំរូភាពដ៏អស្ចារ្យ វត្តមានដ៏ស្រស់បំព្រង និងភាពទាក់ទាញដ៏ប្រណីតរបស់លោកជំទាវក្នុងកិច្ចសហការនេះ បានបន្សល់ទុកនូវចំណាប់អារម្មណ៍យ៉ាងជ្រាលជ្រៅ ដែលឆ្លុះបញ្ចាំងពីភាពចម្រុះនៃសមត្ថភាព ភាពអង់អាច និងភាពថ្លៃថ្នូរដែលបានរួមចំណែកបំពេញបន្ថែមដល់ដំណើរជីវិតដ៏គួរឱ្យកោតសរសើររបស់លោកជំទាវ។'
              : 'In 2013, Dy Ratha was selected as the Fresh Face of Revlon Company in 2013, marking an important milestone in her career in the beauty and cosmetics industry. This recognition highlighted her personal image, confidence, and potential as a beauty brand representative. Beyond her formidable achievements in educational administration and corporate leadership, this prestigious chapter illuminates her captivating grace, poise, and timeless elegance. Serving as an extraordinary role model, her radiant presence and sophisticated charm during this collaboration left an indelible mark, reflecting the inspiring versatility, empowerment, and refined distinction that enrich her remarkable journey.'
          ]
        },
        {
          title: isKh ? 'ការអប់រំ សមិទ្ធផល និងវិញ្ញាបនបត្រ' : 'Education, High-Level Achievements & Certifications',
          paragraphs: [
            isKh
              ? 'លោកជំទាវ ឌី រដ្ឋា បានបញ្ចប់ការសិក្សាថ្នាក់បរិញ្ញាបត្រអប់រំ នៅសាកលវិទ្យាល័យប៊ែលធី អន្តរជាតិ (២០០៩-២០១៣) បន្ទាប់ពីទទួលបានសញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិពីវិទ្យាល័យព្រះស៊ីសុវត្ថិ (១៩៩៣-១៩៩៥) និងវិញ្ញាបនបត្រជំនាញគ្រឹះកុំព្យូទ័រ (១៩៩៦)។'
              : 'Dy Ratha completed her Bachelor of Education in Arts and Humanities at BELTEI International University (2009–2013), following her High School Diploma from Sisowath High School (1993–1995) and foundational computer qualifications (1996).',
            isKh
              ? 'បើតាមវិជ្ជាជីវៈ លោកជំទាវ ឌី រដ្ឋា បានចូលរួមយ៉ាងសកម្មនៅក្នុងសិក្ខាសាលាអន្តរជាតិ និងវេទិកាអប់រំថ្នាក់ជាតិ។ នៅក្នុងខែតុលា ឆ្នាំ ២០១៧ លោកជំទាវបានបញ្ចប់ដោយជោគជ័យនូវសិក្ខាសាលាស្តីពី "ភាពជាអ្នកដឹកនាំ ធ្វើការងារជាក្រុម និងការគ្រប់គ្រង (Leadership, Teamwork, and Stewardship)" ដែលរៀបចំដោយអង្គការ EQUIP។ នៅក្នុងខែឧសភា ឆ្នាំ ២០១៧ លោកជំទាវបានដឹកនាំគណៈប្រតិភូសិស្សចូលរួមក្នុងកម្មវិធី IFY World Camp ថ្នាក់អន្តរជាតិ។ នៅក្នុងដំណាក់កាលមុននៃអាជីព លោកជំទាវបានចូលរួមវេទិកាស្រាវជ្រាវអប់រំកម្ពុជាលើកទី ១ (First Cambodia Education Research Forum - CERF) ដែលរៀបចំរួមគ្នាដោយ CHEA, UNESCO និង MoEYS នៅក្នុងខែកុម្ភៈ ឆ្នាំ ២០១៤ និងបានធ្វើជាអ្នកសម្របសម្រួល (Convener) នៅក្នុងសន្និសីទ CamTESOL ប្រចាំឆ្នាំលើកទី ៧ នៅក្នុងខែកុម្ភៈ ឆ្នាំ ២០១១។ បន្ថែមពីនេះ លោកជំទាវបានបញ្ចប់វគ្គបណ្តុះបណ្តាលកម្រិតខ្ពស់ស្តីពី "ជំនាញទំនាក់ទំនងអាជីវកម្មសម្រាប់មន្ត្រីទេសចរណ៍" នៅមជ្ឈមណ្ឌលបណ្តុះបណ្តាលអន្តរជាតិ Raffles ក្នុងប្រទេសសិង្ហបុរី (១៩៩៦ និង ២០០៦)។'
              : 'Throughout her professional trajectory, Dy Ratha has actively engaged in international workshops and national educational forums. In October 2017, she successfully completed the Leadership, Teamwork, and Stewardship workshop conducted by EQUIP. In May 2017, she led a delegation of students to participate in the international IFY World Camp. Earlier in her career, she attended the First Cambodia Education Research Forum (CERF) co-organized by CHEA, UNESCO, and MoEYS in February 2014, and served as a Convener at the 7th Annual CamTESOL Conference in February 2011. Additionally, she completed advanced training in Business Communication Skills for Tourism Officials at the Raffles International Training Centre in Singapore (1996 & 2006).'
          ]
        },
        {
          title: isKh ? 'លក្ខណៈសម្បត្តិវិជ្ជាជីវៈ និងសមត្ថភាពស្នូល' : 'Professional Qualifications & Core Competencies',
          paragraphs: [
            isKh
              ? 'លោកជំទាវ ឌី រដ្ឋា នាំមកនូវបទពិសោធន៍ប្រកបដោយការកសាង និងការប្តេជ្ញាចិត្តលើសពី ១០ ឆ្នាំ ជាអ្នកអប់រំកម្រិតប្រតិបត្តិ អ្នកគ្រប់គ្រងកម្មវិធីសិក្សា និងជាអ្នកផ្តល់ការប្រឹក្សាដល់គណៈគ្រូ បូករួមនឹងបទពិសោធន៍ឯកទេសលើសពី ១០ ឆ្នាំ ក្នុងការគ្រប់គ្រងបដិសណ្ឋារកិច្ច ឧត្តមភាពនៃសេវាកម្មអតិថិជន និងការកសាងភ្នាក់ងារសាជីវកម្ម។ លោកជំទាវគឺជាអ្នកនិយាយភាសាខ្មែរដើមដែលមានជំនាញស្ទាត់ជំនាញកម្រិតវិជ្ជាជីវៈទាំងការនិយាយ និងការសរសេរភាសាអង់គ្លេស ហើយត្រូវបានទទួលស្គាល់ចំពោះភាពជាអ្នកដឹកនាំប្រតិបត្តិ កម្លាំងនៃការទំនាក់ទំនង និងការគ្រប់គ្រងស្ថាប័នប្រកបដោយទំនួលខុសត្រូវ។'
              : 'Dy Ratha brings over ten years of dedicated experience as an executive educator, curriculum administrator, and faculty mentor, combined with more than ten years of specialized expertise in hospitality management, customer service excellence, and corporate agency building. She is a native Khmer speaker with professional fluency in spoken and written English, recognized for her executive leadership, communication strength, and organizational stewardship.'
          ]
        },
        {
          title: isKh ? 'ការចូលរួមសិក្ខាសាលា «អ្នកដឹកនាំចិត្តត្រជាក់» (សមត្ថភាពភាពជាអ្នកដឹកនាំសម័យថ្មី)' : '“Cool-Minded Leader” Workshop & Modern Leadership Excellence',
          paragraphs: [
            isKh
              ? 'លោកជំទាវ ឌី រដ្ឋា បានអញ្ជើញចូលរួមក្នុងសិក្ខាសាលា «អ្នកដឹកនាំចិត្តត្រជាក់» ដែលជាព្រឹត្តិការណ៍បណ្តុះបណ្តាលដ៏មានអត្ថន័យ និងជាសក្ខីភាពមួយបង្ហាញយ៉ាងច្បាស់ពីស្មារតីអភិវឌ្ឍន៍ខ្លួនឥតឈប់ឈរ ព្រមទាំងការយកចិត្តទុកដាក់ខ្ពស់របស់លោកជំទាវលើការលើកកម្ពស់សមត្ថភាពភាពជាអ្នកដឹកនាំសម័យថ្មី។ នៅក្នុងបរិបទនៃការងារ និងសង្គមនាពេលបច្ចុប្បន្ន ការដឹកនាំប្រកបដោយប្រសិទ្ធភាពទាមទារមិនត្រឹមតែចំណេះដឹង និងបទពិសោធន៍ប៉ុណ្ណោះទេ ប៉ុន្តែថែមទាំងត្រូវការជាចាំបាច់នូវភាពវៃឆ្លាតខាងផ្លូវចិត្ត (Emotional Intelligence) និងការគ្រប់គ្រងអារម្មណ៍បានយ៉ាងរឹងមាំ។ ការក្រេបជញ្ជក់ចំណេះដឹងពីវគ្គសិក្ខាសាលានេះ បានបំពាក់បំប៉ននូវទស្សនវិស័យថ្មីៗក្នុងការរក្សាភាពស្ងប់ស្ងាត់ ម្ចាស់ការ និងការសម្រេចចិត្តប្រកបដោយប្រាជ្ញាញាណ សូម្បីតែស្ថិតនៅក្រោមសម្ពាធ ឬក្នុងស្ថានភាពប្រឈមខ្លាំងយ៉ាងណាក៏ដោយ។'
              : 'H.E. Dy Ratha actively participated in the "Cool-Minded Leader" executive workshop, a transformative leadership initiative reflecting her dedication to continuous self-development and modern executive excellence. In today’s dynamic organizational landscape, effective stewardship requires not only expertise and strategic vision, but also robust emotional intelligence and inner resilience. This advanced program equipped her with enhanced frameworks for maintaining composure, strategic clarity, and wise decision-making under high-pressure scenarios.',
            isKh
              ? 'ការប្រកាន់ខ្ជាប់នូវគោលការណ៍ «ចិត្តត្រជាក់» នឹងក្លាយជាដើមទុនដ៏មានតម្លៃសម្រាប់លោកជំទាវក្នុងការបង្កើតបរិយាកាសការងារប្រកបដោយថាមពលវិជ្ជមាន ការយោគយល់ និងការកសាងទំនុកចិត្តយ៉ាងស៊ីជម្រៅជាមួយសហការី និងក្រុមការងារគ្រប់លំដាប់ថ្នាក់។ ភាពទន់ភ្លន់ប៉ុន្តែស្ទាត់ជំនាញក្នុងការដោះស្រាយវិបត្តិ នឹងជួយបង្វែរសម្ពាធទាំងឡាយឲ្យទៅជាឱកាសក្នុងការអភិវឌ្ឍ និងជំរុញស្មារតីរួមសាមគ្គីដើម្បីសម្រេចបាននូវគោលដៅរួមដ៏ត្រចះត្រចង់។ សកម្មភាពនៃការខិតខំរៀនសូត្រ និងការបើកចិត្តទូលាយទទួលយកចំណេះដឹងថ្មីៗយ៉ាងសកម្មរបស់ លោកជំទាវ ឌី រដ្ឋា មិនត្រឹមតែបញ្ជាក់ពីការទទួលខុសត្រូវខ្ពស់ក្នុងតួនាទីជាថ្នាក់ដឹកនាំប៉ុណ្ណោះទេ ប៉ុន្តែថែមទាំងជាគំរូដ៏ប្រពៃ និងជាប្រភពកម្លាំងចិត្តយ៉ាងសំខាន់ដល់អ្នកជុំវិញខ្លួន ក្នុងការអភិវឌ្ឍសមត្ថភាពខ្លួនឯងជាប្រចាំ ដើម្បីរួមចំណែកដល់ការរីកចម្រើនប្រកបដោយចីរភាពសម្រាប់អង្គភាព និងសង្គមជាតិទាំងមូល។'
              : 'Embracing cool-minded leadership principles enables her to cultivate a positive workplace culture grounded in empathy, mutual respect, and trust across all organizational tiers. Her poised and empathetic approach to crisis management turns challenges into opportunities for growth, strengthening collective solidarity. Her proactive pursuit of continuous learning serves as an inspiring example and catalyst for organizational excellence, contributing to the sustainable development of both HDC and the broader community.'
          ]
        },
        {
          title: isKh ? 'វិញ្ញាបនបត្របញ្ជាក់ការសិក្សាលើវគ្គបណ្តុះបណ្តាល «ក្រសួងគ្រួសារ»' : 'Family Ministries Training Certification',
          paragraphs: [
            isKh
              ? 'បន្ថែមលើការអភិវឌ្ឍសមត្ថភាពផ្នែកភាពជាអ្នកដឹកនាំ លោកជំទាវ ឌី រដ្ឋា បានបញ្ចប់ដោយជោគជ័យនូវវគ្គបណ្តុះបណ្តាល «ក្រសួងគ្រួសារ» (Family Ministries Training) ដែលបានប្រារព្ធធ្វើឡើងនាថ្ងៃទី២០ ខែកញ្ញា ឆ្នាំ២០២៦ នៅមជ្ឈមណ្ឌលបណ្តុះបណ្តាលរាជធានីភ្នំពេញ (Phnom Penh Training Center)។ នៅក្នុងវគ្គសិក្សានេះ លោកជំទាវបានក្រេបជញ្ជក់នូវចំណេះដឹង និងបទពិសោធន៍យ៉ាងស៊ីជម្រៅលើប្រធានបទសំខាន់ៗចំនួនបី រួមមាន៖ ការយល់ដឹងអំពីអាពាហ៍ពិពាហ៍ និងភាពខុសគ្នាតាមបែបបទរបស់ព្រះជាម្ចាស់ (Understanding Marriage and Differences: God\'s Way), សិល្បៈនៃការសួរសុខទុក្ខ និងការទទួលបដិសណ្ឋារកិច្ច (Greeting & Hospitality), ព្រមទាំង ការយល់ដឹងអំពីវប្បធម៌គ្រីស្ទានខ្មែរ (Understanding Khmer Christian Culture)។ ការចូលរួមរៀនសូត្រ និងទទួលបានវិញ្ញាបនបត្រនាពេលនេះ មិនត្រឹមតែស្តែងឲ្យឃើញពីការបើកចិត្តទូលាយក្នុងការស្វែងយល់ពីសាសនា និងវប្បធម៌គ្រីស្ទានប៉ុណ្ណោះទេ ប៉ុន្តែថែមទាំងជាការឆ្លុះបញ្ចាំងពីការយកចិត្តទុកដាក់ខ្ពស់របស់លោកជំទាវលើការពង្រឹងគ្រឹះទំនាក់ទំនងគ្រួសារ សីលធម៌រស់នៅ និងការបង្កើតបរិយាកាសស្វាគមន៍ប្រកបដោយក្តីស្រឡាញ់ និងការយោគយល់គ្នានៅក្នុងសង្គម។ ចំណេះដឹងទាំងអស់នេះនឹងក្លាយជាទុនផ្លូវចិត្ត និងជាវិភាគទានយ៉ាងសំខាន់ក្នុងការរួមចំណែកកសាងគ្រួសារ និងសហគមន៍ឲ្យកាន់តែមានសុភមង្គល និងភាពសុខសាន្ត។'
              : 'Further enriching her leadership profile, H.E. Dy Ratha successfully completed the intensive Family Ministries Training held on September 20, 2026, at the Phnom Penh Training Center. Through this specialized program, she gained deep insights across three key thematic areas: Understanding Marriage and Differences: God\'s Way, Greeting & Hospitality Excellence, and Understanding Khmer Christian Culture. This certification demonstrates her open-minded engagement with cultural and faith-based values and underscores her profound commitment to strengthening family bonds, community ethics, and a culture of warmth, care, and mutual understanding. These insights provide vital foundations for advancing HDC\'s mission of nurturing harmonious families and thriving communities.'
          ]
        }
      ],
      footer: isKh ? 'លោកជំទាវ ឌី រដ្ឋា | ជីវប្រវត្តិវិជ្ជាជីវៈ និងការដឹកនាំប្រតិបត្តិការ' : 'H.E. DY RATHA | EXECUTIVE LEADERSHIP BIOGRAPHY'
    },
    {
      slug: 'board-senior-business-advisor',
      aliases: ['senior-business-advisor'],
      name: isKh ? 'លោកស្រី ស៊ុំ សុីណែត' : 'Mrs. SYNETH SOUM',
      position: isKh ? 'ក្រុមប្រឹក្សាភិបាល និងទីប្រឹក្សាធុរកិច្ចជាន់ខ្ពស់' : 'Board & Senior Business Advisor',
      subtitle: isKh ? 'ទីប្រឹក្សាជាន់ខ្ពស់ផ្នែកធុរកិច្ច | មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (HDC)' : 'Senior Business Advisor | Harmony Development Center (HDC)',
      title: isKh ? 'ជីវប្រវត្តិវិជ្ជាជីវៈ និងការប្រឹក្សាយុទ្ធសាស្ត្រ' : 'Professional Biography & Strategic Advisory',
      focusLabel: isKh ? 'វិស័យជំនាញស្នូល៖' : 'Core Expertise & Focus:',
      focus: isKh 
        ? 'យុទ្ធសាស្ត្រធនធានមនុស្ស | ការស្វែងរក និងជ្រើសរើសថ្នាក់ដឹកនាំ | ការអភិវឌ្ឍភាពជាអ្នកដឹកនាំ | យុទ្ធសាស្ត្រអភិវឌ្ឍស្ថាប័ន' 
        : 'Strategic Advisor | Executive Search Pioneer | Human Capital & Growth Strategist | Leadership Mentor',
      image: member4Img,
      intro: isKh
        ? 'លោកស្រី ស៊ុំ សុីណែត គឺជាស្រ្តីខ្មែរមួយរូបដែលមានកិត្តិនាមក្នុងវិស័យធុរកិច្ច ជាអ្នកត្រួសត្រាយផ្លូវក្នុងវិស័យធនធានមនុស្ស និងជាទីប្រឹក្សាយុទ្ធសាស្ត្រ ដែលមានបទពិសោធន៍ទូលំទូលាយ។ តាមរយៈអាជីពការងារ លោកស្រីបានចូលរួមចំណែកក្នុងការអភិវឌ្ឍ និងលើកកម្ពស់ទិដ្ឋភាពវិជ្ជាជីវៈសម័យទំនើបនៅកម្ពុជា។ ស្នាដៃការងាររបស់លោកស្រីផ្តោតសំខាន់លើការយល់ដឹង និងការអភិវឌ្ឍសក្តានុពលរបស់មនុស្ស។ លោកស្រីមានបទពិសោធន៍វិជ្ជាជីវៈការងារជាង ៣០ ឆ្នាំ ក្នុងនោះមានបទពិសោធន៍ជំនាញច្បាស់លាស់រយៈពេល ២៥ ឆ្នាំ លើវិស័យគ្រប់គ្រងធនធានមនុស្ស ការស្វែងរក និងជ្រើសរើសថ្នាក់ដឹកនាំជាន់ខ្ពស់ ការទាក់ទាញ និងជ្រើសរើសធនធានមនុស្ស ការអភិវឌ្ឍភាពជាអ្នកដឹកនាំ និងការរៀបចំយុទ្ធសាស្ត្រអភិវឌ្ឍស្ថាប័ន។'
        : 'Mrs. Syneth Soum is a distinguished Cambodian business leader, human capital pioneer, and strategic advisor whose career helped shape the country’s modern professional landscape—and whose life’s work centers on understanding, empowering, and developing people. She brings over 30 years of professional experience, including 25 years of specialized expertise in human resources, executive search, talent acquisition, leadership development, and organizational strategy.',
      sections: [
        {
          title: isKh ? 'មូលដ្ឋានគ្រឹះវិជ្ជាជីវៈ និងការដឹកនាំក្រុមហ៊ុន Great Alliances' : 'Professional Foundations & Leadership of Great Alliances',
          paragraphs: [
            isKh
              ? 'លោកស្រីបានកសាងមូលដ្ឋានគ្រឹះនៃអាជីពវិជ្ជាជីវៈជាមួយស្ថាប័ន និងក្រុមហ៊ុនជាតិ អន្តរជាតិល្បីៗ រួមមាន Bates Asia, Century 21 Real Estate (នៅសហរដ្ឋអាមេរិក) និង PwC Cambodia។ តាមរយៈការបណ្តុះបណ្តាល និងការអភិវឌ្ឍសមត្ថភាពស្របតាមស្តង់ដារសាជីវកម្មអន្តរជាតិ ព្រមទាំងការអនុវត្តល្អៗលើការគ្រប់គ្រងមនុស្ស និងវប្បធម៌ស្ថាប័ន លោកស្រីបានបង្កើតក្រុមហ៊ុន Great Alliances និងដឹកនាំក្រុមហ៊ុនក្នុងតួនាទីជានាយកប្រតិបត្តិ (CEO) អស់រយៈពេលជាង ១៥ ឆ្នាំ។'
              : 'She built her professional foundation with respected global brands and firms, including Bates Asia, Century 21 (United States), and PwC Cambodia. Equipping herself with international corporate standards and people & culture practices, Syneth founded Great Alliances and led it as CEO for over 15 years.',
            isKh
              ? 'ក្នុងអំឡុងពេលដែលទីផ្សារជ្រើសរើសបុគ្គលិក និងធនធានមនុស្សត្រូវបានគ្របដណ្តប់ដោយភ្នាក់ងារអន្តរជាតិឯកទេសជាច្រើន លោកស្រីបានបង្កើតកេរ្តិ៍ឈ្មោះជានាយកប្រតិបត្តិស្ត្រីខ្មែរដ៏ឆ្នើមមួយរូប ដែលបានបង្ហាញឱ្យឃើញថា ក្រុមហ៊ុនក្នុងស្រុកដែលមានជំនាញឯកទេស និងចក្ខុវិស័យច្បាស់លាស់ ក៏អាចប្រកួតប្រជែង និងទទួលបានជោគជ័យក្នុងកម្រិតស្តង់ដារអន្តរជាតិខ្ពស់បំផុតផងដែរ។'
              : 'At a time when the recruitment landscape was dominated by niche international agencies, she established herself as a formidable local female CEO who proved a homegrown boutique firm could compete—and win—at the highest global standards.'
          ]
        },
        {
          title: isKh ? 'ដំណាក់កាលថ្មីនៃការចូលនិវត្តន៍ និងការងារប្រឹក្សាយោបល់ប្រកបដោយអត្ថន័យ' : 'A Fulfilling New Chapter & Impactful Advisory Engagement',
          paragraphs: [
            isKh
              ? 'បន្ទាប់ពីបានបញ្ចប់តួនាទីជានាយកប្រតិបត្តិដ៏មមាញឹក និងឈានចូលដំណាក់កាលនៃការចូលនិវត្តន៍ប្រកបដោយភាពសក្តិសម លោកស្រី ស៊ុំ សុីណែត បានបន្តជ្រើសរើសការងារប្រឹក្សាយោបល់ជាផ្នែកមួយនៃជីវិតថ្មីដែលពោរពេញដោយភាពរីករាយ និងមានអត្ថន័យបំផុត ("fun hustle")។ ក្នុងដំណាក់កាលថ្មីនេះ លោកស្រីបានផ្តោតពេលវេលា បទពិសោធន៍ ប្រាជ្ញា និងថាមពលរបស់ខ្លួនលើគំនិតផ្តួចផ្តើមនានា ដែលមានគោលបំណងអភិវឌ្ឍបុគ្គល ពង្រឹងចំណងគ្រួសារ និងកសាងសហគមន៍ឱ្យមានភាពរីកចម្រើនប្រកបដោយចីរភាព។'
              : 'Having successfully stepped back from her high-powered CEO role into a well-deserved retirement, Syneth now approaches advisory work as a deeply fulfilling "fun hustle." In this vibrant next chapter, she focuses her time, wisdom, and energy on impactful initiatives that nurture individuals, strengthen families, and build thriving communities.'
          ]
        },
        {
          title: isKh ? 'តួនាទីជាទីប្រឹក្សាជាន់ខ្ពស់ផ្នែកធុរកិច្ចនៅមជ្ឈមណ្ឌល HDC' : 'Senior Business Advisory Role at HDC & Strategic Partnerships',
          paragraphs: [
            isKh
              ? 'ដោយមានចំណង់ចំណូលចិត្តយ៉ាងជ្រាលជ្រៅចំពោះការអភិវឌ្ឍសក្តានុពលរបស់មនុស្ស លោកស្រីបានចូលរួមបម្រើការងារនៅ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (Harmony Development Center – HDC) ក្នុងតួនាទីជា ទីប្រឹក្សាជាន់ខ្ពស់ផ្នែកធុរកិច្ច (Senior Business Advisor)។ នៅ HDC លោកស្រីបានប្រើប្រាស់បទពិសោធន៍ដ៏ទូលំទូលាយជាច្រើនឆ្នាំកន្លងមក ដើម្បីផ្តល់ការណែនាំ និងគាំទ្រដល់ដំណើរអភិវឌ្ឍអាជីព និងភាពជាអ្នកដឹកនាំ ស្របតាមបេសកកម្មស្នូលរបស់មជ្ឈមណ្ឌល ដែលផ្តោតលើការលើកកម្ពស់សុខុមាលភាពផ្ទាល់ខ្លួន ការពង្រឹងទំនាក់ទំនងជីវិតគូ ភាពច្បាស់លាស់ក្នុងការកំណត់ទិសដៅអាជីព និងការកសាងភាពសុខដុមរមនានៅក្នុងគ្រួសារ និងសហគមន៍។'
              : 'Her passion for human potential led her to join Harmony Development Center (HDC) as a Senior Business Advisor. At HDC, Syneth leverages her decades of experience guiding careers and leadership journeys to support the center’s core mission: fostering personal well-being, couples\' relationships, career clarity, and total family harmony.',
            isKh
              ? 'តាមរយៈបទពិសោធន៍ក្នុងការផ្តល់ការណែនាំ និងអភិវឌ្ឍសមត្ថភាពដល់អ្នកជំនាញជាច្រើនជំនាន់ ព្រមទាំងសមត្ថភាពក្នុងការធ្វើឱ្យមានតុល្យភាពរវាងភាពជាអ្នកដឹកនាំក្នុងការងារដែលមានការទទួលខុសត្រូវខ្ពស់ និងជីវិតផ្ទាល់ខ្លួន លោកស្រីបាននាំមកនូវទស្សនៈប្រកបដោយភាពយោគយល់ ការយល់ដឹងស៊ីជម្រៅ និងភាពប្រាកដនិយម ដើម្បីចូលរួមគាំទ្រការអភិវឌ្ឍតាមដំណាក់កាលជីវិត ការរីកចម្រើនផ្ទាល់ខ្លួន និងសុខដុមរមនាក្នុងទំនាក់ទំនងគ្រួសារ។'
              : 'Having mentored generations of professionals and balanced high-stakes leadership with personal life, she brings a uniquely empathetic and grounded perspective to life-stage coaching, personal growth, and family dynamics.',
            isKh
              ? 'ទន្ទឹមនឹងការបំពេញតួនាទីនៅ HDC លោកស្រីក៏បន្តចែករំលែកចំណេះដឹង និងបទពិសោធន៍ក្នុងកម្រិតថ្នាក់ដឹកនាំ តាមរយៈតួនាទីជាទីប្រឹក្សានៅក្រុមហ៊ុនបច្ចេកវិទ្យាឌីជីថល BizDimension ព្រមទាំងក្រុមហ៊ុនផ្តល់សេវាកម្មវិជ្ជាជីវៈ DFC ដោយចូលរួមចំណែកក្នុងការរៀបចំយុទ្ធសាស្ត្រប្រកបដោយចីរភាព និងការអភិវឌ្ឍភាពជាអ្នកដឹកនាំ។'
              : 'Alongside her work with HDC, she continues to share her executive wisdom as an Advisor to the digital transformation firm BizDimension and professional services firm DFC, helping shape sustainable strategy and leadership growth.'
          ]
        },
        {
          title: isKh ? 'ទស្សនវិជ្ជាដឹកនាំ និងជំនឿស្នូល' : 'Core Philosophy & Guiding Belief',
          paragraphs: [
            isKh
              ? 'ពេញមួយដំណើរអាជីព និងស្នាដៃការងាររបស់លោកស្រី ទស្សនវិជ្ជាស្នូលដែលលោកស្រីប្រកាន់ខ្ជាប់នៅតែមានភាពច្បាស់លាស់៖ «ភាពជោគជ័យពិតប្រាកដ ចាប់ផ្តើមចេញពីសុខុមាលភាពរបស់បុគ្គលម្នាក់ៗ និងភាពរឹងមាំនៃគ្រួសារ»។'
              : 'Throughout her legacy, Syneth’s core philosophy remains clear: true success begins with the well-being of the individual and the strength of the family.',
            isKh
              ? 'មិនថាជាការជួយណែនាំអ្នកដឹកនាំឱ្យកំណត់ទិសដៅ និងអភិវឌ្ឍអាជីព ការគាំទ្រដល់គូស្វាមីភរិយា និងគ្រួសារក្នុងការកសាងជីវិតប្រកបដោយសុខដុមរមនា ឬការផ្តល់ប្រឹក្សាដល់អង្គភាពនានាលើការរៀបចំយុទ្ធសាស្ត្រមនុស្ស និងការអភិវឌ្ឍស្ថាប័នក៏ដោយ ក៏លោកស្រីតែងតែជឿជាក់ថា៖ «នៅពេលដែលមនុស្សម្នាក់ៗរីកចម្រើន និងមានសុភមង្គលទាំងក្នុងជីវិតផ្ទាល់ខ្លួន និងជីវិតវិជ្ជាជីវៈ នោះសហគមន៍ទាំងមូលក៏នឹងរីកចម្រើន និងមានភាពរុងរឿងផងដែរ»។'
              : 'Whether helping a leader navigate their career path, supporting couples and families in building harmonious lives, or advising organizations on people strategy, her guiding belief is that when people thrive in both their personal and professional lives, entire communities flourish.'
          ]
        }
      ],
      footer: isKh ? 'លោកស្រី ស៊ុំ សុីណែត | ជីវប្រវត្តិវិជ្ជាជីវៈសង្ខេប' : 'Mrs. SYNETH SOUM | PROFESSIONAL BIOGRAPHY'
    },
    {
      slug: 'board-director-community-development',
      aliases: ['board-community-development'],
      name: isKh ? 'លោកស្រី ពុធ មរកត' : 'Mrs. PUTH MORKOTH',
      position: isKh ? 'ក្រុមប្រឹក្សាភិបាល និងនាយិកាផ្នែកអភិវឌ្ឍន៍សហគមន៍' : 'Board & Director of Community Development',
      subtitle: isKh ? 'នាយិកាផ្នែកអភិវឌ្ឍន៍សហគមន៍ | មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (HDC)' : 'Director of Community Development | Harmony Development Center (HDC)',
      title: isKh ? 'ជីវប្រវត្តិសង្ខេប និងការងារអភិវឌ្ឍន៍សហគមន៍' : 'Executive Biography & Community Leadership',
      focusLabel: isKh ? 'វិស័យអាទិភាព៖' : 'Focus Areas:',
      focus: isKh 
        ? 'ការអភិវឌ្ឍសហគមន៍ | សហគ្រិនភាព និងសិល្បៈធ្វើម្ហូប | ការលើកកម្ពស់អក្សរសាស្ត្រខ្មែរ | ការងារមនុស្សធម៌ និងសុខដុមរមនាគ្រួសារ' 
        : 'Community Development | Culinary Arts & Entrepreneurship | Khmer Literature Promotion | Philanthropy & Family Harmony',
      image: member5Img,
      intro: isKh
        ? 'លោកស្រី ពុធ មរកត ជានាយិកាផ្នែកអភិវឌ្ឍន៍សហគមន៍ និងជាសមាជិកក្រុមប្រឹក្សាភិបាលនៃមជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (HDC)។ លោកស្រីជាស្ត្រីឆ្នើមដ៏មានឥទ្ធិពលក្នុងវិស័យដឹកនាំ សហគ្រិនភាព និងសង្គម ព្រមទាំងត្រូវបានគេស្គាល់យ៉ាងច្បាស់ថាជា «រាជនីចង្ក្រាននៅកោះស្លាកែត» ដែលជាតំណាងឱ្យមោទនភាព ទេពកោសល្យដ៏ប៉ិនប្រសព្វ និងបេះដូងដ៏ទូលំទូលាយក្នុងការចែករំលែកចំណេះដឹង និងការកសាងសហគមន៍ប្រកបដោយក្តីស្រឡាញ់។'
        : 'Mrs. Puth Morkoth serves as Director of Community Development and Board Member at Harmony Development Center (HDC). An accomplished leader, entrepreneur, and community builder, she is widely celebrated as the "Kitchen Queen of Koh Sla Ket"—a symbol of culinary excellence, philanthropic leadership, and enduring dedication to empowering younger generations and fostering harmonious families.',
      sections: [
        {
          title: isKh ? 'ប្រវត្តិការសិក្សា និងការចាប់ផ្តើមអាជីពដំបូង' : 'Education & Early Career',
          paragraphs: [
            isKh
              ? 'លោកស្រី ពុធ មរកត ធ្លាប់ជាសិស្សវិទ្យាល័យភ្នំដូនពេញ ក្នុងចន្លោះឆ្នាំ១៩៨៧ ដល់ ១៩៨៩។ លោកស្រីបានចាប់ផ្តើមអាជីពការងារដំបូងជាជំនួយការ និងជាអ្នកចាត់ការទូទៅរបស់ផលិតកម្ម «សាយន័តារាភាពយន្ត» ដែលជាផលិតកម្មភាពយន្តដ៏ល្បីល្បាញ និងឈានមុខគេមួយក្នុងកំឡុងទសវត្សរ៍ទី៨០ អស់រយៈពេល ៥ ឆ្នាំ ចាប់ពីឆ្នាំ១៩៩១ ដល់ ១៩៩៦។ បន្ទាប់មក លោកស្រីបានបន្តការសិក្សាវគ្គបណ្តុះបណ្តាលជំនាញវិជ្ជាជីវៈម្ហូបអាហារ (CAHATA) ជំនាន់ទី ៤ នៅក្នុងឆ្នាំ ២០០៤។'
              : 'Mrs. Puth Morkoth was a student at Phnom Don Penh High School from 1987 to 1989. She served as an Assistant and General Manager for "Sainet Dara Movie Production," a leading film production company of the 1980s, for 5 years from 1991 to 1996. Following that, she completed the 4th-generation professional culinary training course (CAHATA) in 2004.'
          ]
        },
        {
          title: isKh ? 'បទពិសោធន៍សហគ្រិនភាព និងសកម្មភាពសង្គម' : 'Entrepreneurship & Community Leadership',
          paragraphs: [
            isKh
              ? 'ចាប់ពីឆ្នាំ ២០០៥ ដល់ ២០២២ លោកស្រីគឺជាម្ចាស់ និងជាអ្នកគ្រប់គ្រងភោជនីយដ្ឋាន «បុប្ផាព្រែកឯង» អស់រយៈពេល ១៧ ឆ្នាំ ដោយបានបណ្តុះបណ្តាលដោយផ្ទាល់ដល់បុគ្គលិកជាច្រើននាក់ឱ្យចេះជំនាញម្ហូបអាហារយ៉ាងស្ទាត់ជំនាញ ដើម្បីអាចយកទៅប្រកបរបរចិញ្ចឹមជីវិត និងទ្រទ្រង់គ្រួសារបាន។'
              : 'From 2005 to 2022, she was the owner of "Bopha Prek Eng" Restaurant for 17 years, where she directly trained numerous staff members in culinary skills, enabling them to earn a living and support their families.',
            isKh
              ? 'ក្នុងនាមជាសមាជិកសកម្មរបស់សហគ្រិនស្ត្រី CWEA អាណត្តិទី ៥ លោកស្រីបានចូលរួមយ៉ាងសកម្មគ្រប់សកម្មភាព និងជាគំរូដ៏ល្អក្នុងសង្គម ដូចជាការបង្ហាញពីភាពជាស្វាមីភរិយាគំរូ ការបង្ហាញក្តីស្រឡាញ់ ភាពស្មោះស្ម័គ្រ ការថែរក្សាជីវិតគូឱ្យរឹងមាំនិងអមតៈ ព្រមទាំងការចូលរួមជួយដល់មនុស្សជាតិ និងសង្គមជាតិ តាមរយៈការចែករំលែកចំណេះដឹង និងបទពិសោធន៍ដែលធ្លាប់បានឆ្លងកាត់ ដើម្បីរួមចំណែកថែរក្សាជីវិតគ្រួសារប្រកបដោយសុភមង្គល និងសុខដុមរមនាពេញលេញ។'
              : 'As an active member of the Cambodian Women Entrepreneurs Association (CWEA) 5th Mandate, she participated in all activities and served as a role model in various aspects—such as demonstrating an exemplary marital partnership, showing true love and loyalty, maintaining a strong and enduring relationship, and dedicating her career to helping humanity and society by sharing her knowledge and accumulated experiences to help foster completely happy and harmonious family lives.'
          ]
        },
        {
          title: isKh ? '«រាជនីចង្ក្រាន នៅកោះស្លាកែត» និងជាគ្រូបណ្តុះបណ្តាលដ៏ចំណាន' : 'The Kitchen Queen of Koh Sla Ket and Distinguished Trainer',
          paragraphs: [
            isKh
              ? 'លោកស្រី ពុធ មរកត មិនត្រឹមតែជាស្ត្រីឆ្នើមដ៏មានឥទ្ធិពលក្នុងវិស័យដឹកនាំ និងសង្គមប៉ុណ្ណោះទេ ប៉ុន្តែលោកស្រីក៏ត្រូវបានគេស្គាល់យ៉ាងច្បាស់ថាជា «រាជនីចង្ក្រាន នៅកោះស្លាកែត» ដែលជាតំណាងឱ្យមោទនភាព ទេពកោសល្យដ៏ប៉ិនប្រសព្វ និងបេះដូងដ៏ទូលំទូលាយក្នុងការចែករំលែកចំណេះដឹងដល់ក្មេងៗ និងយុវជនជំនាន់ក្រោយ។'
              : 'Mrs. Puth Morkoth is not only an outstanding and influential woman in leadership and society, but she is also widely recognized as the "Kitchen Queen of Koh Sla Ket"—a symbol of pride, exceptional talent, and a generous heart dedicated to sharing knowledge with the younger generation.',
            isKh
              ? '១. និមិត្តសញ្ញា «រាជនីចង្ក្រាន នៅកោះស្លាកែត» និងមហាវិថីសិល្បៈធ្វើម្ហូប៖ ក្នុងនាមជាអតីតចុងភៅដ៏ចំណាន និងជាម្ចាស់ភោជនីយដ្ឋាន «បុប្ផាព្រែកឯង» អស់រយៈពេល ១៧ ឆ្នាំពេញ (២០០៥ - ២០២២) បន្ទាប់ពីបានបញ្ចប់ការសិក្សាវគ្គបណ្តុះបណ្តាលជំនាញវិជ្ជាជីវៈម្ហូបអាហារ (CAHATA) ជំនាន់ទី ៤ ក្នុងឆ្នាំ ២០០៤ លោកស្រីបានប្តេជ្ញាចិត្តយ៉ាងមុតមាំក្នុងការលើកស្ទួយវិស័យម្ហូបអាហារខ្មែរ។ ភាពប៉ិនប្រសព្វ ទេពកោសល្យដ៏វិសេសវិសាល និងការយកចិត្តទុកដាក់លើសោភ័ណភាពព្រមទាំងរសជាតិដ៏ឆ្ងាញ់ពិសា បានធ្វើឱ្យស្នាដៃរបស់លោកស្រីល្បីល្បាញរន្ទឺ និងទទួលបានការគោរពស្រឡាញ់យ៉ាងខ្លាំង រហូតទទួលបាននូវងារដ៏ខ្ពង់ខ្ពស់ និងគួរឱ្យមោទនភាពក្រៃលែងថាជា «រាជនីចង្ក្រាន នៅកោះស្លាកែត»។'
              : '1. The Symbol of the "Kitchen Queen of Koh Sla Ket" & Culinary Mastery: As an accomplished culinary master and owner of the "Bopha Prek Eng" restaurant for 17 full years (2005–2022), following her completion of the CAHATA vocational course in 2004, she demonstrated a steadfast commitment to promoting authentic Khmer cuisine. Her profound capability, meticulous attention to aesthetic presentation, and exquisite flavors earned her deep respect and the proud title of the "Kitchen Queen of Koh Sla Ket."',
            isKh
              ? '២. ភ្នាក់ងារបណ្តុះបណ្តាល និងជា «គ្រូជីវិត» ដ៏មានព្រហ្មវិហារធម៌៖ ភាពអស្ចារ្យរបស់លោកស្រី ពុធ មរកត មិនត្រឹមតែឈប់ត្រឹមការជាម្ចាស់អាជីវកម្មជោគជ័យនោះទេ ប៉ុន្តែលោកស្រីបានខិតខំប្រឹងប្រែងយកអស់កម្លាំងកាយចិត្ត និងពេលវេលាដ៏មានតម្លៃ ដើម្បីបណ្តុះបណ្តាលដោយផ្ទាល់ដល់ក្មេងៗ បុគ្គលិក និងយុវជនជំនាន់ក្រោយជាច្រើនរូប។ ការបណ្តុះបណ្តាលនេះ មិនគ្រាន់តែជាការបង្រៀនមុខវិជ្ជាជីវៈធម្មតានោះឡើយ ប៉ុន្តែវាគឺជាការផ្តល់នូវ «ឱកាសមាស និងអនាគតដ៏ភ្លឺស្វាង» ដល់យុវជនជើងថ្មី ដែលជួយឱ្យពួកគេមានជំនាញជាប់ខ្លួន អាចយកទៅប្រកបរបរចិញ្ចឹមជីវិតដោយម្ចាស់ការ និងអាចទ្រទ្រង់ជីវភាពគ្រួសារឱ្យមានភាពរឹងមាំ សុខដុមរមនា និងចាកចេញពីភាពក្រីក្រ។'
              : '2. A Training Catalyst & Compassionate "Life Mentor": The remarkable impact of Mrs. Puth Morkoth extends far beyond business ownership. She dedicated her energy, mentorship, and precious time to personally train numerous young individuals, staff members, and future culinary talents. This training provided a "golden opportunity and bright future," equipping them with practical skills to earn independent livelihoods and sustainably support their families.',
            isKh
              ? '៣. បេះដូងសប្បុរស និងកេរ្តិ៍ឈ្មោះដ៏ក្រអូបសាយភាយ៖ កេរ្តិ៍ឈ្មោះ និងសមិទ្ធផលរបស់លោកស្រី ពុធ មរកត ក្នុងនាមជា «រាជនីចង្ក្រាន នៅកោះស្លាកែត» នឹងស្ថិតនៅជាប់ក្នុងចិត្តរបស់កូនសិស្ស និងមនុស្សជំនាន់ក្រោយជានិច្ច។ លោកស្រីគឺជាគំរូដ៏ល្អឥតខ្ចោះនៃការរួមបញ្ចូលគ្នារវាងទេពកោសល្យ សហគ្រិនភាព និងក្តីស្រឡាញ់ដែលមិនចេះរីងស្ងួតក្នុងការចែករំលែក ដោយបានចូលរួមចំណែកយ៉ាងសំខាន់ក្នុងការកសាងធនធានមនុស្ស និងការអភិវឌ្ឍសង្គមកម្ពុជាឥតឈប់ឈរ។'
              : '3. A Generous Heart & Inspiring Legacy: Her renown and achievements as the "Kitchen Queen of Koh Sla Ket" will forever remain etched in the hearts of her students and the community. She stands as an inspiring exemplar integrating culinary artistry, entrepreneurship, and generous mentorship, significantly contributing to human resource development in Cambodian society.'
          ]
        },
        {
          title: isKh ? 'ការលើកកម្ពស់អក្សរសាស្ត្រខ្មែរ និងការងារមនុស្សធម៌' : 'Advocacy for Literature & Humanitarian Initiatives',
          paragraphs: [
            isKh
              ? 'បន្ថែមពីលើនេះ លោកស្រីគឺជាទីប្រឹក្សា «គ្រឹះស្ថានបោះពុម្ពស្រឡាញ់សៀវភៅ» និងជាម្ចាស់ហាងសៀវភៅដែលលក់ និងចែកចាយស្នាដៃល្អៗរបស់អ្នកនិពន្ធខ្មែរ។ នេះគឺជាគ្រឹះស្ថានដំបូងគេដែលផ្សារភ្ជាប់ជាមួយតន្ត្រី និងឈានមុខគេក្នុងប្រទេសកម្ពុជា ដែលបានបណ្តុះបណ្តាលអ្នកនិពន្ធជំនាន់ថ្មីជាច្រើននាក់ ព្រមទាំងធ្លាប់បានទទួលពានរង្វាន់សហគ្រិនវ័យក្មេងឆ្នាំ ២០២៤ ផងដែរ។'
              : 'Furthermore, she serves as an Advisor to the "Srolanh Serep Publishing House" and owns a bookstore that sells and distributes fine works by Cambodian authors. It is the pioneering and leading publishing establishment in Cambodia closely associated with music, having trained many new-generation authors, and was honored with the Young Entrepreneur Award in 2024.',
            isKh
              ? 'លោកស្រី ពុធ មរកត ក៏ជាបេសកជនពិសេសលើកកម្ពស់វិស័យអំណាន និងអក្សរសាស្ត្រខ្មែរនៅកម្ពុជា អស់រយៈពេល ១០ ឆ្នាំ ព្រមទាំងបានចូលរួមជួយការងារសង្គមជាច្រើន ដូចជាការផ្តល់អំណោយជាទឹកប្រាក់មួយចំនួនជូនដល់មន្ទីរពេទ្យគន្ធបុប្ផា និងមន្ទីរពេទ្យកុមារអង្គរ ខេត្តសៀមរាប ដែលទទួលបានពីប្រាក់ចំណេញនៃការលក់សៀវភៅ ក្នុងនាមជាការចូលរួមចំណែកមួយក្នុងនាមជាកូនខ្មែរប្រកបដោយស្មារតី និងឆន្ទៈខ្ពស់បំផុត។'
              : 'Mrs. Puth Morkoth has also served as a Special Envoy for Promoting Literacy and Khmer Literature in Cambodia for 10 years, alongside participating in numerous social welfare initiatives, such as donating a portion of book sales proceeds to the Kantha Bopha Hospital and the Angkor Hospital for Children in Siem Reap Province, reflecting her profound spirit and dedication as a Cambodian citizen.'
          ]
        },
        {
          title: isKh ? 'ការចូលរួមសិក្ខាសាលា «អ្នកដឹកនាំចិត្តត្រជាក់» (សមត្ថភាពភាពជាអ្នកដឹកនាំសម័យថ្មី)' : '“Cool-Minded Leader” Workshop & Modern Leadership',
          paragraphs: [
            isKh
              ? 'លោកស្រី ពុធ មរកត បានអញ្ជើញចូលរួមក្នុងសិក្ខាសាលា «អ្នកដឹកនាំចិត្តត្រជាក់» ដែលជាព្រឹត្តិការណ៍បណ្តុះបណ្តាលដ៏មានអត្ថន័យ និងជាសក្ខីភាពមួយបង្ហាញយ៉ាងច្បាស់ពីស្មារតីអភិវឌ្ឍន៍ខ្លួនឥតឈប់ឈរ ព្រមទាំងការយកចិត្តទុកដាក់ខ្ពស់របស់លោកស្រីលើការលើកកម្ពស់សមត្ថភាពភាពជាអ្នកដឹកនាំសម័យថ្មី។ នៅក្នុងបរិបទនៃការងារ និងសង្គមនាពេលបច្ចុប្បន្ន ការដឹកនាំប្រកបដោយប្រសិទ្ធភាពទាមទារមិនត្រឹមតែចំណេះដឹង និងបទពិសោធន៍ប៉ុណ្ណោះទេ ប៉ុន្តែថែមទាំងត្រូវការជាចាំបាច់នូវភាពវៃឆ្លាតខាងផ្លូវចិត្ត (Emotional Intelligence) និងការគ្រប់គ្រងអារម្មណ៍បានយ៉ាងរឹងមាំ។ ការក្រេបជញ្ជក់ចំណេះដឹងពីវគ្គសិក្ខាសាលានេះ បានបំពាក់បំប៉ននូវទស្សនវិស័យថ្មីៗក្នុងការរក្សាភាពស្ងប់ស្ងាត់ ម្ចាស់ការ និងការសម្រេចចិត្តប្រកបដោយប្រាជ្ញាញាណ សូម្បីតែស្ថិតនៅក្រោមសម្ពាធ ឬក្នុងស្ថានភាពប្រឈមខ្លាំងយ៉ាងណាក៏ដោយ។'
              : 'Mrs. Puth Morkoth actively participated in the "Cool-Minded Leader" leadership workshop, an enriching executive program demonstrating her dedication to continuous self-improvement and modern leadership capabilities. In modern community and institutional work, effective leadership demands emotional intelligence and resilient composure alongside professional expertise. This training equipped her with fresh perspectives on remaining calm, grounded, and decisive even in high-pressure or challenging situations.',
            isKh
              ? 'ការប្រកាន់ខ្ជាប់នូវគោលការណ៍ «ចិត្តត្រជាក់» នឹងក្លាយជាដើមទុនដ៏មានតម្លៃសម្រាប់លោកស្រីក្នុងការបង្កើតបរិយាកាសការងារប្រកបដោយថាមពលវិជ្ជមាន ការយោគយល់ និងការកសាងទំនុកចិត្តយ៉ាងស៊ីជម្រៅជាមួយសហការី និងក្រុមការងារគ្រប់លំដាប់ថ្នាក់។ ភាពទន់ភ្លន់ប៉ុន្តែស្ទាត់ជំនាញក្នុងការដោះស្រាយវិបត្តិ នឹងជួយបង្វែរសម្ពាធទាំងឡាយឲ្យទៅជាឱកាសក្នុងការអភិវឌ្ឍ និងជំរុញស្មារតីរួមសាមគ្គីដើម្បីសម្រេចបាននូវគោលដៅរួមដ៏ត្រចះត្រចង់។ សកម្មភាពនៃការខិតខំរៀនសូត្រ និងការបើកចិត្តទូលាយទទួលយកចំណេះដឹងថ្មីៗយ៉ាងសកម្មរបស់ លោកស្រី ពុធ មរកត មិនត្រឹមតែបញ្ជាក់ពីការទទួលខុសត្រូវខ្ពស់ក្នុងតួនាទីជាថ្នាក់ដឹកនាំប៉ុណ្ណោះទេ ប៉ុន្តែថែមទាំងជាគំរូដ៏ប្រពៃ និងជាប្រភពកម្លាំងចិត្តយ៉ាងសំខាន់ដល់អ្នកជុំវិញខ្លួន ក្នុងការអភិវឌ្ឍសមត្ថភាពខ្លួនឯងជាប្រចាំ ដើម្បីរួមចំណែកដល់ការរីកចម្រើនប្រកបដោយចីរភាពសម្រាប់អង្គភាព និងសង្គមជាតិទាំងមូល។'
              : 'Upholding the principles of a "cool-minded leader" serves as a foundational asset in cultivating an uplifting, empathetic workplace environment that fosters profound trust with colleagues and community teams. Her blend of gentleness and adept crisis resolution turns challenges into development opportunities, fostering unity to achieve overarching goals. Her proactive pursuit of lifelong learning reflects her deep accountability as a leader and inspires those around her to continually develop for the sustainable growth of HDC and the community.'
          ]
        },
        {
          title: isKh ? 'វិញ្ញាបនបត្របញ្ជាក់ការសិក្សាលើវគ្គបណ្តុះបណ្តាល «ក្រសួងគ្រួសារ»' : 'Family Ministries Training Certification',
          paragraphs: [
            isKh
              ? 'បន្ថែមលើការអភិវឌ្ឍសមត្ថភាពផ្នែកភាពជាអ្នកដឹកនាំ លោកស្រី ពុធ មរកត បានបញ្ចប់ដោយជោគជ័យនូវវគ្គបណ្តុះបណ្តាល «ក្រសួងគ្រួសារ» (Family Ministries Training) ដែលបានប្រារព្ធធ្វើឡើងនាថ្ងៃទី២០ ខែកញ្ញា ឆ្នាំ២០២៦ នៅមជ្ឈមណ្ឌលបណ្តុះបណ្តាលរាជធានីភ្នំពេញ (Phnom Penh Training Center)។ នៅក្នុងវគ្គសិក្សានេះ លោកស្រីបានក្រេបជញ្ជក់នូវចំណេះដឹង និងបទពិសោធន៍យ៉ាងស៊ីជម្រៅលើប្រធានបទសំខាន់ៗចំនួនបី រួមមាន៖ ការយល់ដឹងអំពីអាពាហ៍ពិពាហ៍ និងភាពខុសគ្នាតាមបែបបទរបស់ព្រះជាម្ចាស់ (Understanding Marriage and Differences: God\'s Way), សិល្បៈនៃការសួរសុខទុក្ខ និងការទទួលបដិសណ្ឋារកិច្ច (Greeting & Hospitality), ព្រមទាំង ការយល់ដឹងអំពីវប្បធម៌គ្រីស្ទានខ្មែរ (Understanding Khmer Christian Culture)។ ការចូលរួមរៀនសូត្រ និងទទួលបានវិញ្ញាបនបត្រនាពេលនេះ មិនត្រឹមតែស្តែងឲ្យឃើញពីការបើកចិត្តទូលាយក្នុងការស្វែងយល់ពីសាសនា និងវប្បធម៌គ្រីស្ទានប៉ុណ្ណោះទេ ប៉ុន្តែថែមទាំងជាការឆ្លុះបញ្ចាំងពីការយកចិត្តទុកដាក់ខ្ពស់របស់លោកស្រីលើការពង្រឹងគ្រឹះទំនាក់ទំនងគ្រួសារ សីលធម៌រស់នៅ និងការបង្កើតបរិយាកាសស្វាគមន៍ប្រកបដោយក្តីស្រឡាញ់ និងការយោគយល់គ្នានៅក្នុងសង្គម។ ចំណេះដឹងទាំងអស់នេះនឹងក្លាយជាទុនផ្លូវចិត្ត និងជាវិភាគទានយ៉ាងសំខាន់ក្នុងការរួមចំណែកកសាងគ្រួសារ និងសហគមន៍ឲ្យកាន់តែមានសុភមង្គល និងភាពសុខសាន្ត។'
              : 'Complementing her executive and community expertise, Mrs. Puth Morkoth successfully completed the Family Ministries Training held on September 20, 2026, at the Phnom Penh Training Center. Through this program, she deepened her insights across three core themes: Understanding Marriage and Differences: God\'s Way, Greeting & Hospitality Excellence, and Understanding Khmer Christian Culture. This certification demonstrates her open-minded engagement in cross-cultural understanding and highlights her profound commitment to strengthening family bonds, community ethics, and a culture of warmth, hospitality, and mutual care, significantly contributing to HDC\'s vision of family harmony.'
          ]
        }
      ],
      footer: isKh ? 'លោកស្រី ពុធ មរកត | ជីវប្រវត្តិវិជ្ជាជីវៈសង្ខេប' : 'Mrs. PUTH MORKOTH | EXECUTIVE BIOGRAPHY'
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
  padding: 40px 44px 48px;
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
  gap: 24px;
  margin-bottom: 18px;
}

.doc-title-block {
  flex: 1;
  min-width: 0;
  text-align: left;
}

.bio-share-anchor {
  margin: 0 0 24px 0;
  padding-bottom: 18px;
  border-bottom: 1px solid #edf2f7;
}

.person-name {
  font-family: var(--font-khmer-title, inherit);
  font-size: clamp(1.45rem, 1.9vw, 1.85rem);
  font-weight: 800;
  color: #123e35; /* Dark teal / pine tone matching the PDF header */
  line-height: 1.5;
  margin: 0 0 8px 0;
  letter-spacing: 0.3px;
  text-align: left;
  white-space: nowrap;
}

.person-roles {
  font-size: clamp(0.95rem, 1.08vw, 1.08rem);
  font-weight: 600;
  color: #b5852a; /* Warm golden-brown matching the PDF role line */
  line-height: 1.6;
  margin: 0;
  text-align: left;
}

/* Portrait Frame (Large & Executive) */
.portrait-container {
  flex-shrink: 0;
}

.portrait-frame {
  width: 235px;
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
  font-size: 1.55rem;
  font-weight: 800;
  color: #123e35;
  margin: 18px 0 10px 0;
  line-height: 1.65;
  text-align: left;
}

/* Business Focus */
.business-focus-row {
  font-size: 1.25rem;
  line-height: 1.85;
  color: #1e293b;
  margin-bottom: 0;
  text-align: left;
}

.focus-label {
  font-weight: 800;
  color: #0f2e27;
  font-size: 1.25rem;
  margin-right: 6px;
}

.focus-text {
  color: #334155;
  font-size: 1.25rem;
}

/* Paragraphs */
.bio-text-para {
  font-size: 1.32rem !important;
  line-height: 2.05 !important;
  color: #243242;
  margin: 0 0 18px 0;
  text-align: left !important;
  text-align-last: left !important;
}

.bio-intro-para {
  font-size: 1.36rem !important;
  line-height: 2.1 !important;
  color: #1e293b;
  margin-bottom: 28px;
  text-align: left !important;
  text-align-last: left !important;
}

/* Sections */
.bio-section-block {
  margin-bottom: 28px;
  text-align: left;
}

.section-title {
  font-family: var(--font-khmer-title, inherit);
  font-size: 1.48rem;
  font-weight: 800;
  color: #123e35;
  margin: 0 0 12px 0;
  line-height: 1.65;
  text-align: left;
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
    font-size: 1.15rem;
    text-align: left;
  }

  .focus-label,
  .focus-text {
    font-size: 1.15rem;
  }

  .person-roles {
    font-size: 1.08rem;
    text-align: left;
  }

  .person-name {
    white-space: normal;
  }

  .doc-subheading {
    font-size: 1.35rem;
    text-align: left;
  }

  .section-title {
    font-size: 1.32rem;
    text-align: left;
  }

  .bio-text-para {
    font-size: 1.18rem !important;
    line-height: 1.95 !important;
    text-align: left !important;
    text-align-last: left !important;
  }

  .bio-intro-para {
    font-size: 1.22rem !important;
    line-height: 2.0 !important;
    text-align: left !important;
    text-align-last: left !important;
  }
}
</style>

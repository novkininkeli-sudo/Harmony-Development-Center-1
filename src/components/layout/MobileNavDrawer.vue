<template>
  <div class="mobile-drawer-root" :class="{ 'drawer-visible': isDrawerOpen }">
    <!-- Backdrop Overlay -->
    <div 
      class="mobile-drawer-backdrop" 
      @click="closeDrawer"
      :class="{ 'backdrop-open': isDrawerOpen }"
    ></div>

    <!-- Direct Flat Slide-out Drawer Panel (No Collapse) -->
    <div class="mobile-drawer-panel" :class="{ 'panel-open': isDrawerOpen }">
      <!-- 1. Drawer Header -->
      <div class="drawer-header">
        <div class="drawer-brand-block">
          <img src="/images/logo.png" alt="HDC Logo" class="drawer-logo" />
          <div class="drawer-brand-info">
            <h4>{{ lang === 'km' ? 'មជ្ឈមណ្ឌល HDC' : 'Harmony Dev Center' }}</h4>
            <span>{{ lang === 'km' ? 'មាតិកាស្ថាប័ន' : 'Institutional Directory' }}</span>
          </div>
        </div>
        <button 
          @click="closeDrawer" 
          class="drawer-close-btn"
          :aria-label="lang === 'km' ? 'បិទម៉ឺនុយ' : 'Close Menu'"
        >
          <X size="18" />
        </button>
      </div>

      <!-- 2. Segmented Language Switcher -->
      <div class="drawer-lang-strip">
        <div class="lang-segmented-control">
          <button 
            @click="setLanguage('km')" 
            :class="['drawer-lang-btn', { active: lang === 'km' }]"
          >
            <span>🇰🇭 ភាសាខ្មែរ</span>
          </button>
          <button 
            @click="setLanguage('en')" 
            :class="['drawer-lang-btn', { active: lang === 'en' }]"
          >
            <span>🇬🇧 English</span>
          </button>
        </div>
      </div>

      <!-- 3. Slim Search Box -->
      <div class="drawer-search-box">
        <Search size="13" class="search-icon" />
        <input 
          v-model="searchFilter" 
          type="text" 
          :placeholder="lang === 'km' ? 'ស្វែងរកមាតិកា...' : 'Search directory...'"
          class="drawer-search-input"
        />
        <button v-if="searchFilter" @click="searchFilter = ''" class="clear-search-btn">
          <X size="12" />
        </button>
      </div>

      <!-- 4. Scrollable Full Navigation Directory (Direct & Open - No Collapse) -->
      <div class="drawer-nav-scrollable">
        <!-- Home Link -->
        <router-link to="/" class="drawer-direct-link home-link" @click="onNavClick">
          <div class="item-left">
            <Home size="15" class="item-icon gold" />
            <span class="item-title">{{ t.nav.home }}</span>
          </div>
          <ChevronRight size="13" class="arrow-icon" />
        </router-link>

        <!-- Overview (1-7) -->
        <div v-show="matchesSection('overview')" class="drawer-direct-group">
          <router-link to="/overview" class="drawer-group-head" @click="onNavClick">
            <Award size="15" class="item-icon gold" />
            <span class="group-title-text">{{ lang === 'km' ? 'ទិដ្ឋភាពទូទៅ' : 'Overview' }}</span>
          </router-link>
          <div class="drawer-group-sublinks">
            <router-link to="/overview/logo" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'អត្ថន័យនៃនិមិត្តសញ្ញា' : "Logo & Symbol Meaning" }}</span>
            </router-link>
            <router-link to="/overview/history" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'ប្រវត្តិនៃការកកើត' : "History & Inception" }}</span>
            </router-link>
            <router-link to="/overview/president" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'សារពីអគ្គនាយិកា' : "President’s Message" }}</span>
            </router-link>
            <router-link to="/overview/purpose" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'គោលបំណង' : 'Purpose' }}</span>
            </router-link>
            <router-link to="/overview/vmg" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'ចក្ខុវិស័យ បេសកកម្ម គោលដៅ' : 'VMG' }}</span>
            </router-link>
            <router-link to="/overview/csr" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'ទំនួលខុសត្រូវសង្គមរបស់អាជីវកម្ម' : 'CSR' }}</span>
            </router-link>
            <router-link to="/overview/core-values" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'គុណតម្លៃស្នូល' : 'Core Values' }}</span>
            </router-link>
            <router-link to="/overview/history-location" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'ប្រវត្តិ និងទីតាំង' : 'History & Location' }}</span>
            </router-link>
            <router-link to="/overview/structure" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'រចនាសម្ព័ន្ធដឹកនាំ' : 'Organizational Structure' }}</span>
            </router-link>
            <router-link to="/overview/why-hdc" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'ហេតុអ្វីជ្រើសរើស HDC?' : 'Why Choose HDC?' }}</span>
            </router-link>
          </div>
        </div>

        <!-- 3 Main Pillars -->
        <div v-show="matchesSection('pillars')" class="drawer-direct-group">
          <router-link to="/pillars" class="drawer-group-head" @click="onNavClick">
            <Columns size="15" class="item-icon gold" />
            <span class="group-title-text">{{ lang === 'km' ? 'សរសរស្ដម្ភទាំង ៣' : '3 Main Pillars' }}</span>
          </router-link>
          <div class="drawer-group-sublinks">
            <router-link to="/pillars/priceless-couples" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'គូជីវិត' : 'Couples' }}</span>
            </router-link>
            <router-link to="/pillars/great-careers" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'អាជីព' : 'Careers' }}</span>
            </router-link>
            <router-link to="/pillars/wonderful-families" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'គ្រួសារ' : 'Families' }}</span>
            </router-link>
          </div>
        </div>

        <!-- 3. Core Service Areas -->
        <div v-show="matchesSection('services') || matchesSection('revenue')" class="drawer-direct-group">
          <router-link to="/services" class="drawer-group-head" @click="onNavClick">
            <Sparkles size="15" class="item-icon gold" />
            <span class="group-title-text">{{ lang === 'km' ? 'វិសាលភាពសេវាកម្មស្នូល' : 'Core Service Areas' }}</span>
          </router-link>
          <div class="drawer-group-sublinks">
            <router-link to="/services/coaching-counselling" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'ការបណ្តុះបណ្តាល និងការប្រឹក្សា' : 'Coaching & Counselling' }}</span>
            </router-link>
            <router-link to="/services/capacity-building" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'ការកសាងសមត្ថភាព និងការអប់រំ' : 'Capacity Building & Education' }}</span>
            </router-link>
            <router-link to="/services/recruitment" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'ការជ្រើសរើសបុគ្គលិក និងអភិវឌ្ឍ' : 'Recruitment & Talent Development' }}</span>
            </router-link>
            <router-link to="/services/matchmaking" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'ការត្រៀមខ្លួនសម្រាប់ការទំនាក់ទំនង' : 'Matchmaking & Relationship Preparation ' }}</span>
            </router-link>
            <router-link to="/services/networking-events" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'បណ្ដាញទំនាក់ទំនង និងព្រឹត្តិការណ៍' : 'Networking & Events' }}</span>
            </router-link>
          </div>
        </div>

        <!-- 4. Recognition -->
        <div v-show="matchesSection('recognition')" class="drawer-direct-group">
          <router-link to="/recognition" class="drawer-group-head" @click="onNavClick">
            <Globe size="15" class="item-icon gold" />
            <span class="group-title-text">{{ lang === 'km' ? 'ការទទួលស្គាល់' : 'Recognition' }}</span>
          </router-link>
          <div class="drawer-group-sublinks">
            <router-link to="/recognition" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'ការទទួលស្គាល់' : 'Recognition' }}</span>
            </router-link>
            <router-link to="/recognition/national" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'កិច្ចសហការថ្នាក់ជាតិ' : 'National Collaborations' }}</span>
            </router-link>
            <router-link to="/recognition/international" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'កិច្ចសហការអន្តរជាតិ' : 'International Collaborations' }}</span>
            </router-link>
          </div>
        </div>

        <!-- 5. Facilities -->
        <div v-show="matchesSection('facilities')" class="drawer-direct-group">
          <router-link to="/facilities" class="drawer-group-head" @click="onNavClick">
            <Building size="15" class="item-icon gold" />
            <span class="group-title-text">{{ lang === 'km' ? 'ហេដ្ឋារចនាសម្ព័ន្ធ' : 'Facilities' }}</span>
          </router-link>
          <div class="drawer-group-sublinks">
            <router-link to="/facilities/koh-slaket" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'កោះស្លាកែត ស្ទូឌីយោ' : 'Koh Slaket Studios' }}</span>
            </router-link>
            <router-link to="/facilities/wellness/swimming-pool" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'អាងហែលទឹក និងក្លឹបហាត់ប្រាណ' : 'Swimming Pool & Gym' }}</span>
            </router-link>
            <router-link to="/facilities/restaurant-cafe/the-shore-cafe" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? '. The Shore Café ហាងកាហ្វេឌឺហ្សរ' : '. The Shore Café' }}</span>
            </router-link>
            <router-link to="/facilities/restaurant-cafe/lotus-pond" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? '. The Lotus Pond ភោជនីយដ្ឋានស្រះឈូក' : '. The Lotus Pond Restaurant' }}</span>
            </router-link>
            <router-link to="/facilities/restaurant-cafe/komping-pouy-ler" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? '. Komping Pouy Ler ភោជនីយដ្ឋានកំពីងពួយលើ' : '. Komping Pouy Ler' }}</span>
            </router-link>
            <router-link to="/facilities/restaurant-cafe/komping-pouy-krom" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? '. Komping Pouy Krom ភោជនីយដ្ឋានកំពីងពួយក្រោម' : '. Komping Pouy Krom' }}</span>
            </router-link>
            <router-link to="/facilities/restaurant-cafe/tilean-bokleak" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? '. Tilean Bokleak ទីលានបុកល័ក្ខ' : '. Tilean Bokleak' }}</span>
            </router-link>
            <router-link to="/facilities/restaurant-cafe/cc-mart" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? '. C&C Mart ម៉ាត C&C' : '. C&C Mart' }}</span>
            </router-link>
            <router-link to="/facilities/meeting-hall" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'សាលប្រជុំ' : 'Meeting Hall' }}</span>
            </router-link>
            <router-link to="/facilities/recording-studios" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'បន្ទប់ថតសម្លេង' : 'Recording Studios' }}</span>
            </router-link>
          </div>
        </div>

        <!-- 6. Accommodation (Replacing Lveng Chan House) -->
        <div v-show="matchesSection('accommodation') || matchesSection('facilities')" class="drawer-direct-group">
          <router-link to="/accommodation" class="drawer-group-head" @click="onNavClick">
            <BedDouble size="15" class="item-icon gold" />
            <span class="group-title-text">{{ lang === 'km' ? 'ការស្នាក់នៅ' : 'Accommodation' }}</span>
          </router-link>
          <div class="drawer-group-sublinks">
            <router-link to="/accommodation/khmer-house" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? '.  ផ្ទះខ្មែរ' : '. The Khmer House' }}</span>
            </router-link>
            <router-link to="/accommodation/longvek-house" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? '. ផ្ទះលង្វែក' : '. The Longvek House' }}</span>
            </router-link>
            <router-link to="/accommodation/chic-house" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? '. ផ្ទះឈីក' : '. The Chic House' }}</span>
            </router-link>
            <router-link to="/accommodation/japanese-house" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? '. ផ្ទះជប៉ុន' : '. The Japanese House' }}</span>
            </router-link>
            <router-link to="/accommodation/french-house" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? '. ផ្ទះបារាំង' : '. The French House' }}</span>
            </router-link>
          </div>
        </div>

        <!-- 7. Package Product -->
        <div v-show="matchesSection('packages')" class="drawer-direct-group">
          <router-link to="/packages" class="drawer-group-head" @click="onNavClick">
            <Package size="15" class="item-icon gold" />
            <span class="group-title-text">{{ lang === 'km' ? 'កញ្ចប់ផលិតផល' : 'Package Products' }}</span>
          </router-link>
          <div class="drawer-group-sublinks">
            <router-link to="/packages/micro-wedding" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'មង្គលការខ្នាតតូចបំផុត' : 'Micro Wedding' }}</span>
            </router-link>
            <router-link to="/packages/a-phear-pi-phea-kou-pren-pret" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'មង្គលការខ្នាតតូចគូព្រេងព្រឹទ្ធ' : 'Small Wedding' }}</span>
            </router-link>
            <router-link to="/packages/large-wedding" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'មង្គលការខ្នាតធំ' : 'Large-scale Wedding' }}</span>
            </router-link>
            <router-link to="/packages/macro-wedding" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'មង្គលការអធិកអធមគូព្រេងព្រឹទ្ធ' : 'Grand Wedding' }}</span>
            </router-link>
            <router-link to="/packages/mean-sambok-tae-rongiea" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'មានសំបុកតែរងារ' : 'Having a nest, but feeling cold.' }}</span>
            </router-link>
            <router-link to="/packages/liberation-package" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'រំដោះខ្លួនចេញពីភាពកំសាក' : 'Free yourself from cowardice' }}</span>
            </router-link>
          </div>
        </div>

        <!-- 8. Kou PrenGPret Activities -->
        <div v-show="matchesSection('kouprengpret') || matchesSection('activities')" class="drawer-direct-group">
          <router-link to="/kou-prengpret/activities" class="drawer-group-head" @click="onNavClick">
            <Activity size="15" class="item-icon gold" />
            <span class="group-title-text">{{ lang === 'km' ? 'សកម្មភាពគូព្រេងព្រឹទ្ធ' : 'KouPrenGPret Activities' }}</span>
          </router-link>
          <div class="drawer-group-sublinks">
            <router-link 
              to="/kou-prengpret/activities#role-models" 
              :class="['drawer-sub-link', { active: isHashActive('/kou-prengpret/activities', '#role-models') }]" 
              exact-active-class=""
              @click="onNavClick"
            >
              <span>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធគំរូ' : 'Role Models of KouPrenGPret' }}</span>
            </router-link>
            <router-link 
              to="/kou-prengpret/activities#new-couples" 
              :class="['drawer-sub-link', { active: isHashActive('/kou-prengpret/activities', '#new-couples') }]" 
              exact-active-class=""
              @click="onNavClick"
            >
              <span>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធថ្មីៗ' : 'New couples of KouPrenGPret' }}</span>
            </router-link>
            <router-link 
              to="/kou-prengpret/activities#workshops" 
              :class="['drawer-sub-link', { active: isHashActive('/kou-prengpret/activities', '#workshops') }]" 
              exact-active-class=""
              @click="onNavClick"
            >
              <span>{{ lang === 'km' ? 'សិក្ខាសាលា និងការបណ្តុះបណ្តាល' : 'Workshops & Training' }}</span>
            </router-link>
          </div>
        </div>

        <!-- 10. HDC Merchandise -->
        <div v-show="matchesSection('merchandise')" class="drawer-direct-group single-link-group">
          <router-link to="/merchandise" class="drawer-direct-link" @click="onNavClick">
            <div class="item-left">
              <ShoppingBag size="15" class="item-icon gold" />
              <span class="item-title">{{ lang === 'km' ? 'ទំនិញអនុស្សាវរីយ៍ HDC' : 'HDC Merchandise' }}</span>
            </div>
            <ChevronRight size="13" class="arrow-icon" />
          </router-link>
        </div>

        <!-- 11. Main Event -->
        <div v-show="matchesSection('events')" class="drawer-direct-group">
          <router-link to="/events" class="drawer-group-head" @click="onNavClick">
            <Calendar size="15" class="item-icon gold" />
            <span class="group-title-text">{{ lang === 'km' ? 'កម្មវិធីធំៗ' : 'Main Events' }}</span>
          </router-link>
          <div class="drawer-group-sublinks">
            <router-link to="/events/upcoming-events" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'កម្មវិធីខាងមុខ' : 'Upcoming Events' }}</span>
            </router-link>
            <router-link to="/events/announcements" class="drawer-sub-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'សេចក្តីជូនដំណឹង' : 'Announcements' }}</span>
            </router-link>
          </div>
        </div>

        <!-- 12. Public Training & Education (Goal 4 & Goal 5) -->
        <div v-show="matchesSection('training') || matchesSection('workshops')" class="drawer-direct-group single-link-group">
          <router-link to="/training" class="drawer-direct-link" @click="onNavClick">
            <div class="item-left">
              <GraduationCap size="15" class="item-icon gold" />
              <span class="item-title">{{ lang === 'km' ? 'បណ្តុះបណ្តាលសាធារណជន' : 'Public Training & Resources' }}</span>
            </div>
            <ChevronRight size="13" class="arrow-icon" />
          </router-link>
        </div>

        <!-- Contact Link -->
        <div v-show="matchesSection('contact')" class="drawer-direct-group single-link-group">
          <router-link to="/contact" class="drawer-direct-link" @click="onNavClick">
            <div class="item-left">
              <PhoneCall size="15" class="item-icon gold" />
              <span class="item-title">{{ t.nav.contact }}</span>
            </div>
            <ChevronRight size="13" class="arrow-icon" />
          </router-link>
        </div>
      </div>

      <!-- 5. Compact Bottom Actions Bar -->
      <div class="drawer-bottom-actions">
        <button @click="openApply" class="drawer-apply-btn">
          <Send size="12" />
          <span>{{ lang === 'km' ? 'ចុះឈ្មោះ / កក់សេវា' : 'Apply Now' }}</span>
        </button>
        <a :href="'tel:' + t.brand.hotline.split('/')[0].trim()" class="drawer-hotline-btn">
          <Phone size="12" />
          <span>{{ t.brand.hotline.split('/')[0].trim() }}</span>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { useLanguage } from '../../composables/useLanguage';
import { useMobileNav } from '../../composables/useMobileNav';
import {
  X,
  Search,
  Home,
  Award,
  Columns,
  Sparkles,
  ShoppingBag,
  Globe,
  Building,
  Package,
  Activity,
  HeartHandshake,
  Calendar,
  PhoneCall,
  Phone,
  ChevronRight,
  Send,
  BedDouble,
  GraduationCap
} from 'lucide-vue-next';

const { t, lang, setLanguage, openInquiryModal } = useLanguage();
const { isDrawerOpen, closeDrawer } = useMobileNav();
const route = useRoute();

const searchFilter = ref('');

const isHashActive = (path, hash) => {
  if (route.path !== path) return false;
  if (!route.hash) {
    return hash === '#senior' || hash === '#membership';
  }
  return route.hash === hash;
};

const onNavClick = () => {
  closeDrawer();
};

const openApply = () => {
  closeDrawer();
  openInquiryModal({ title: t.value.nav.applyNow, type: 'general' });
};

const matchesSection = (section) => {
  if (!searchFilter.value) return true;
  const q = searchFilter.value.toLowerCase();
  const sectionKeywords = {
    overview: 'overview អំពី ប្រធាន គោលបំណង vmg គុណតម្លៃ ប្រវត្តិ ទីតាំង រចនាសម្ព័ន្ធ why hdc president purpose mission values history structure',
    pillars: 'pillars សសរស្តម្ភ គូជីវិត priceless couples អាជីព great careers គ្រួសារ wonderful families',
    services: 'services revenue សេវាកម្ម ចំណូល counselling coaching ប្រឹក្សា networking recruitment capacity building matchmaking ផ្គូផ្គង',
    revenue: 'services revenue សេវាកម្ម ចំណូល counselling coaching ប្រឹក្សា networking recruitment capacity building matchmaking ផ្គូផ្គង',
    merchandise: 'merchandise ទំនិញ អាវ សៀវភៅ mug book shirt store shop',
    recognition: 'recognition ទទួលស្គាល់ national international កិច្ចសហការ ជាតិ អន្តរជាតិ',
    facilities: 'facilities ហេដ្ឋារចនាសម្ព័ន្ធ កោះស្លាកែត pool gym restaurant សាលប្រជុំ cafe ស្ទូឌីយោ shore lotus pond komping pouy bokleak cc mart',
    accommodation: 'accommodation ការស្នាក់នៅ ផ្ទះខ្មែរ ផ្ទះលង្វែក ផ្ទះឈីក ផ្ទះជប៉ុន ផ្ទះបារាំង khmer longvek chic japanese french villa room suite',
    packages: 'packages កញ្ចប់ wedding transforming lives parenting អាពាហ៍ពិពាហ៍ កែប្រែជីវិត ឪពុកម្តាយ',
    kouprengpret: 'kou prengpret គូព្រេងព្រឹទ្ធ សកម្មភាព members បញ្ជីរាយនាម roster activities',
    events: 'events ដំណឹង កម្មវិធី summits announcements សេចក្តីជូនដំណឹង',
    training: 'training workshops បណ្តុះបណ្តាល សិក្ខាសាលា ឯកសារ រៀនសូត្រ resources materials public',
    workshops: 'training workshops បណ្តុះបណ្តាល សិក្ខាសាលា ឯកសារ រៀនសូត្រ resources materials public',
    contact: 'contact ទំនាក់ទំនង hotline ទូរស័ព្ទ អាសយដ្ឋាន'
  };
  return sectionKeywords[section]?.includes(q) || false;
};
</script>

<style scoped>
.mobile-drawer-root {
  display: block;
  pointer-events: none;
  position: relative;
  z-index: 2100;
}

.mobile-drawer-root.drawer-visible {
  pointer-events: auto;
}

/* Backdrop */
.mobile-drawer-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(3, 20, 38, 0.6);
  backdrop-filter: blur(4px);
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.25s ease, visibility 0.25s ease;
  z-index: 2110;
}

.mobile-drawer-backdrop.backdrop-open {
  opacity: 1;
  visibility: visible;
}

/* Slide-out Drawer Panel (From Left Side) */
.mobile-drawer-panel {
  position: fixed;
  top: 0;
  left: 0;
  right: auto;
  bottom: 0;
  width: 290px;
  max-width: 82vw;
  background: #ffffff;
  z-index: 2120;
  transform: translateX(-100%);
  transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 4px 0 24px rgba(0, 0, 0, 0.3);
  display: flex;
  flex-direction: column;
}

.mobile-drawer-panel.panel-open {
  transform: translateX(0);
}

/* Drawer Header */
.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 10px;
  background: linear-gradient(135deg, #021a30 0%, #063158 100%);
  color: #ffffff;
  border-bottom: 2px solid var(--accent-gold);
}

.drawer-brand-block {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.drawer-logo {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: #ffffff;
  padding: 1px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
  flex-shrink: 0;
}

.drawer-brand-info h4 {
  font-family: var(--font-khmer-title);
  color: #ffea79;
  font-size: 0.88rem;
  font-weight: 700;
  line-height: 1.35;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin: 0;
  letter-spacing: normal !important;
}

.drawer-brand-info span {
  font-family: var(--font-eng-title);
  font-size: 0.7rem;
  color: #cbd5e1;
  line-height: 1.25;
  display: block;
  letter-spacing: normal !important;
}

.drawer-close-btn {
  background: rgba(255, 255, 255, 0.12);
  border: none;
  border-radius: 50%;
  width: 26px;
  height: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  cursor: pointer;
  transition: background 0.15s ease;
  flex-shrink: 0;
}

.drawer-close-btn:active {
  background: var(--accent-red);
}

/* Segmented Language Strip */
.drawer-lang-strip {
  padding: 6px 8px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
}

.lang-segmented-control {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px;
  background: #e2e8f0;
  padding: 2px;
  border-radius: 6px;
}

.drawer-lang-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px 6px;
  border-radius: 4px;
  border: none;
  background: transparent;
  color: #475569;
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}

.drawer-lang-btn.active {
  background: #ffffff;
  color: var(--primary-blue);
  font-weight: 700;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

/* Slim Search Box */
.drawer-search-box {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 8px;
  background: #ffffff;
  border-bottom: 1px solid #e2e8f0;
}

.search-icon {
  color: #94a3b8;
  flex-shrink: 0;
}

.drawer-search-input {
  width: 100%;
  border: 1px solid #e2e8f0;
  border-radius: 5px;
  padding: 4px 8px;
  font-size: 0.78rem;
  font-family: var(--font-body);
  outline: none;
  background: #f8fafc;
  height: 28px;
  box-sizing: border-box;
}

.drawer-search-input:focus {
  border-color: var(--primary-blue);
  background: #ffffff;
}

.clear-search-btn {
  background: transparent;
  border: none;
  color: #94a3b8;
  cursor: pointer;
  padding: 2px;
  display: flex;
  align-items: center;
}

/* Scrollable Nav Area */
.drawer-nav-scrollable {
  flex: 1;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: 6px 6px 14px;
  background: #fafcff;
}

/* Direct Group Style (No Accordion / Always Open) */
.drawer-direct-group {
  margin-bottom: 6px;
  background: #ffffff;
  border-radius: 6px;
  border: 1px solid #f1f5f9;
  box-shadow: 0 1px 2px rgba(0, 45, 92, 0.03);
  overflow: hidden;
}

.drawer-group-head {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  background: #f0f7ff;
  border-bottom: 1px solid #e2e8f0;
  text-decoration: none;
  color: var(--primary-blue);
  font-weight: 700;
  font-size: 0.82rem;
  transition: all 0.15s ease;
}

.drawer-group-head:active,
.drawer-group-head.router-link-exact-active {
  background: #e0f2fe;
  color: var(--accent-red);
}

.group-title-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.25;
}

.drawer-group-sublinks {
  background: #ffffff;
  padding: 2px 4px 4px 6px;
  display: flex;
  flex-direction: column;
}

.drawer-sub-link {
  padding: 5px 6px 5px 12px;
  font-size: 0.76rem;
  color: #475569;
  text-decoration: none;
  border-radius: 4px;
  line-height: 1.35;
  margin-bottom: 1px;
  transition: all 0.15s ease;
  display: block;
  position: relative;
}

.drawer-sub-link::before {
  content: "•";
  position: absolute;
  left: 4px;
  top: 50%;
  transform: translateY(-50%);
  color: #94a3b8;
  font-size: 0.75rem;
}

.drawer-sub-link:active,
.drawer-sub-link.active,
.drawer-sub-link.router-link-exact-active:not([href*="#"]) {
  background: #f1f5f9;
  color: var(--accent-red);
  font-weight: 700;
  padding-left: 14px;
}

.drawer-sub-link.active::before,
.drawer-sub-link.router-link-exact-active:not([href*="#"])::before {
  color: var(--accent-red);
}

.drawer-sub-group {
  margin: 1px 0;
}

.drawer-sub-parent {
  font-weight: 600;
}

.drawer-nested-items {
  padding-left: 6px;
  margin-left: 10px;
  border-left: 1.5px solid #e2e8f0;
  margin-top: 1px;
  margin-bottom: 2px;
}

.drawer-nested-items .nested-link {
  font-size: 0.72rem;
  padding: 4px 6px 4px 10px;
  color: #64748b;
}

.drawer-nested-items .nested-link::before {
  content: "–";
  left: 2px;
  font-size: 0.7rem;
  color: #94a3b8;
}

/* Single Links (Home, Merchandise, Contact) */
.drawer-direct-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 8px;
  background: #ffffff;
  border-radius: 6px;
  text-decoration: none;
  color: var(--primary-dark);
  font-weight: 600;
  font-size: 0.82rem;
  box-shadow: 0 1px 2px rgba(0, 45, 92, 0.03);
  transition: all 0.15s ease;
  border: 1px solid #f1f5f9;
}

.drawer-direct-link.home-link {
  margin-bottom: 6px;
}

.drawer-direct-link:active,
.drawer-direct-link.router-link-exact-active {
  background: var(--primary-blue);
  color: #ffffff;
}

.drawer-direct-link:active .gold,
.drawer-direct-link.router-link-exact-active .gold {
  color: var(--accent-gold);
}

.drawer-direct-link:active .arrow-icon,
.drawer-direct-link.router-link-exact-active .arrow-icon {
  color: #ffffff;
}

.item-left {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.item-icon.gold {
  color: var(--accent-gold-dark);
  flex-shrink: 0;
}

.item-title {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.25;
}

.arrow-icon {
  color: #94a3b8;
  flex-shrink: 0;
}

/* Compact Bottom Actions */
.drawer-bottom-actions {
  padding: 6px 8px;
  background: #ffffff;
  border-top: 1px solid #e2e8f0;
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 6px;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.04);
}

.drawer-apply-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  background: var(--accent-red);
  color: #ffffff;
  font-size: 0.74rem;
  font-weight: 700;
  padding: 6px 4px;
  border-radius: 5px;
  border: none;
  cursor: pointer;
  box-shadow: 0 1px 4px rgba(163, 29, 29, 0.3);
  transition: background 0.15s ease;
  white-space: nowrap;
}

.drawer-apply-btn:active {
  background: var(--accent-red-hover);
}

.drawer-hotline-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  background: #f1f5f9;
  color: var(--primary-blue);
  font-size: 0.72rem;
  font-weight: 600;
  padding: 6px 4px;
  border-radius: 5px;
  text-decoration: none;
  border: 1px solid #cbd5e1;
  white-space: nowrap;
}

.drawer-hotline-btn:active {
  background: #e2e8f0;
}
</style>

<template>
  <nav class="main-navbar">
    <div class="container nav-container">
      <!-- Mobile menu toggle -->
      <button class="mobile-menu-btn" @click="isMobileMenuOpen = !isMobileMenuOpen">
        <Menu v-if="!isMobileMenuOpen" size="20" />
        <X v-else size="20" />
        <span>{{ lang === 'km' ? 'ម៉ឺនុយ' : 'Menu' }}</span>
      </button>

      <!-- Desktop & Responsive Single-Line Navigation List -->
      <ul :class="['nav-links-list', { 'mobile-open': isMobileMenuOpen }]">
        <!-- 1. Home -->
        <li class="nav-item">
          <router-link to="/" class="nav-link" @click="closeMobile">
            <Home size="15" />
            <span>{{ t.nav.home }}</span>
          </router-link>
        </li>

        <!-- 2. A. HDC Overview (Dropdown) -->
        <li class="nav-item has-dropdown">
          <router-link to="/overview" class="nav-link" @click="closeMobile">
            <span>{{ t.nav.overview }}</span>
            <ChevronDown size="13" />
          </router-link>
          <ul class="dropdown-menu">
            <li>
              <router-link to="/overview#president" class="dropdown-item" @click="closeMobile">
                <span>{{ lang === 'km' ? '១. សារពីប្រធាន' : '1. Messages from President' }}</span>
                <ChevronRight size="12" />
              </router-link>
            </li>
            <li>
              <router-link to="/overview#purpose" class="dropdown-item" @click="closeMobile">
                <span>{{ lang === 'km' ? '២. គោលបំណង' : '2. Purpose' }}</span>
                <ChevronRight size="12" />
              </router-link>
            </li>
            <li>
              <router-link to="/overview#vmg" class="dropdown-item" @click="closeMobile">
                <span>{{ lang === 'km' ? '៣. ចក្ខុវិស័យ បេសកកម្ម និងគោលដៅ' : '3. Mission, Vision & Goal' }}</span>
                <ChevronRight size="12" />
              </router-link>
            </li>
            <li>
              <router-link to="/overview#core-values" class="dropdown-item" @click="closeMobile">
                <span>{{ lang === 'km' ? '៤. គុណតម្លៃស្នូល' : '4. Core Value' }}</span>
                <ChevronRight size="12" />
              </router-link>
            </li>
            <li>
              <router-link to="/overview#history" class="dropdown-item" @click="closeMobile">
                <span>{{ lang === 'km' ? '៥. ប្រវត្តិ និងទីតាំង HDC' : '5. History & Location' }}</span>
                <ChevronRight size="12" />
              </router-link>
            </li>
            <li>
              <router-link to="/overview#structure" class="dropdown-item" @click="closeMobile">
                <span>{{ lang === 'km' ? '៦. រចនាសម្ព័ន្ធដឹកនាំ' : '6. Structure' }}</span>
                <ChevronRight size="12" />
              </router-link>
            </li>
            <li>
              <router-link to="/overview#why-hdc" class="dropdown-item" @click="closeMobile">
                <span>{{ lang === 'km' ? '៧. ហេតុអ្វីជ្រើសរើស HDC?' : '7. Why choosing HDC?' }}</span>
                <ChevronRight size="12" />
              </router-link>
            </li>
          </ul>
        </li>

        <!-- 3. B. 3 Main Pillars (Dropdown) -->
        <li class="nav-item has-dropdown">
          <router-link to="/pillars" class="nav-link" @click="closeMobile">
            <span>{{ t.nav.pillars }}</span>
            <ChevronDown size="13" />
          </router-link>
          <ul class="dropdown-menu">
            <li>
              <router-link to="/pillars#couples" class="dropdown-item" @click="closeMobile">
                <span>{{ lang === 'km' ? '១. គូជីវិតឥតគណនា' : '1. Priceless Couples' }}</span>
                <ChevronRight size="12" />
              </router-link>
            </li>
            <li>
              <router-link to="/pillars#careers" class="dropdown-item" @click="closeMobile">
                <span>{{ lang === 'km' ? '២. អាជីពឆ្នើម' : '2. Great Careers' }}</span>
                <ChevronRight size="12" />
              </router-link>
            </li>
            <li>
              <router-link to="/pillars#families" class="dropdown-item" @click="closeMobile">
                <span>{{ lang === 'km' ? '៣. គ្រួសាររុងរឿង' : '3. Wonderful Families' }}</span>
                <ChevronRight size="12" />
              </router-link>
            </li>
          </ul>
        </li>

        <!-- 4. B. 5 Main Core Services -->
        <li class="nav-item has-dropdown">
          <router-link to="/services" class="nav-link" @click="closeMobile">
            <span>{{ lang === 'km' ? 'សេវាកម្មស្នូលទាំង ៥' : '5 Core Services' }}</span>
            <ChevronDown size="13" />
          </router-link>
          <ul class="dropdown-menu">
            <li><router-link to="/services/coaching-counselling" class="dropdown-item" @click="closeMobile"><span>{{ lang === 'km' ? '១. ការណែនាំ និងការប្រឹក្សា (Coaching & Counselling)' : '1. Coaching & Counselling' }}</span><ChevronRight size="12" /></router-link></li>
            <li><router-link to="/services/capacity-building" class="dropdown-item" @click="closeMobile"><span>{{ lang === 'km' ? '២. ការកសាងសមត្ថភាព និងការអប់រំ (Capacity Building & Education)' : '2. Capacity Building & Education' }}</span><ChevronRight size="12" /></router-link></li>
            <li><router-link to="/services/matchmaking" class="dropdown-item" @click="closeMobile"><span>{{ lang === 'km' ? '៣. ការផ្គូផ្គងគូ និងការរៀបចំខ្លួន (Matchmaking & Relationship Preparation)' : '3. Matchmaking & Relationship Preparation' }}</span><ChevronRight size="12" /></router-link></li>
            <li><router-link to="/services/recruitment" class="dropdown-item" @click="closeMobile"><span>{{ lang === 'km' ? '៤. ការជ្រើសរើសបុគ្គលិក និងអភិវឌ្ឍទេពកោសល្យ (Recruitment & Talent Development)' : '4. Recruitment & Talent Development' }}</span><ChevronRight size="12" /></router-link></li>
            <li><router-link to="/services/networking-events" class="dropdown-item" @click="closeMobile"><span>{{ lang === 'km' ? '៥. បណ្តាញទំនាក់ទំនង និងព្រឹត្តិការណ៍ (Networking & Events)' : '5. Networking & Events' }}</span><ChevronRight size="12" /></router-link></li>
          </ul>
        </li>

        <!-- 5. D & G. Packages & Merchandise -->
        <li class="nav-item has-dropdown">
          <router-link to="/packages" class="nav-link" @click="closeMobile">
            <span>{{ lang === 'km' ? 'កញ្ចប់សេវា & ទំនិញ' : 'Packages & Shop' }}</span>
            <ChevronDown size="13" />
          </router-link>
          <ul class="dropdown-menu">
            <li><router-link to="/packages/micro-wedding" class="dropdown-item" @click="closeMobile"><span>{{ lang === 'km' ? '១. Micro Wedding' : '1. Micro Wedding' }}</span><ChevronRight size="12" /></router-link></li>
            <li><router-link to="/packages/transforming-lives" class="dropdown-item" @click="closeMobile"><span>{{ lang === 'km' ? '២. Transforming Lives' : '2. Transforming Lives' }}</span><ChevronRight size="12" /></router-link></li>
            <li><router-link to="/packages/parenting" class="dropdown-item" @click="closeMobile"><span>{{ lang === 'km' ? '៣. Parenting (ភាពជាឪពុកម្តាយ)' : '3. Parenting' }}</span><ChevronRight size="12" /></router-link></li>
            <li><router-link to="/merchandise" class="dropdown-item" @click="closeMobile"><span>{{ lang === 'km' ? '៤. ទំនិញ HDC Merchandise' : '4. HDC Merchandise' }}</span><ChevronRight size="12" /></router-link></li>
          </ul>
        </li>

        <!-- 6. F. Facilities -->
        <li class="nav-item has-dropdown">
          <router-link to="/facilities" class="nav-link" @click="closeMobile">
            <span>{{ t.nav.facilities }}</span>
            <ChevronDown size="13" />
          </router-link>
          <ul class="dropdown-menu">
            <li><router-link to="/facilities/koh-slaket" class="dropdown-item" @click="closeMobile"><span>1. Koh Slaket Studios</span><ChevronRight size="12" /></router-link></li>
            <li><router-link to="/facilities/pool-gym" class="dropdown-item" @click="closeMobile"><span>2. Swimming Pool & Gym</span><ChevronRight size="12" /></router-link></li>
            <li><router-link to="/facilities/restaurant" class="dropdown-item" @click="closeMobile"><span>3. Restaurant</span><ChevronRight size="12" /></router-link></li>
            <li><router-link to="/facilities/meeting-hall" class="dropdown-item" @click="closeMobile"><span>4. Meeting Hall</span><ChevronRight size="12" /></router-link></li>
            <li><router-link to="/facilities/cafe" class="dropdown-item" @click="closeMobile"><span>5. Café</span><ChevronRight size="12" /></router-link></li>
            <li><router-link to="/facilities/recording-studios" class="dropdown-item" @click="closeMobile"><span>6. Recording Studios</span><ChevronRight size="12" /></router-link></li>
            <li><router-link to="/facilities/lveng-chan-house" class="dropdown-item" @click="closeMobile"><span>7. ផ្ទះល្វែងច័ន្ទ (Lveng Chan House)</span><ChevronRight size="12" /></router-link></li>
            <li><router-link to="/facilities/accommodation" class="dropdown-item" @click="closeMobile"><span>8. Accommodation</span><ChevronRight size="12" /></router-link></li>
          </ul>
        </li>

        <!-- 7. H & I. Kou PrenGPret -->
        <li class="nav-item has-dropdown">
          <router-link to="/kou-prengpret" class="nav-link" @click="closeMobile">
            <span>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធ' : 'Kou PrenGPret' }}</span>
            <ChevronDown size="13" />
          </router-link>
          <ul class="dropdown-menu">
            <li><router-link to="/kou-prengpret#activities" class="dropdown-item" @click="closeMobile"><span>{{ lang === 'km' ? 'សកម្មភាពគូព្រេងព្រឹទ្ធ (Activities)' : 'Activities' }}</span><ChevronRight size="12" /></router-link></li>
            <li><router-link to="/kou-prengpret#members" class="dropdown-item" @click="closeMobile"><span>{{ lang === 'km' ? 'បញ្ជីរាយនាម (Senior & Junior)' : 'Member Directory' }}</span><ChevronRight size="12" /></router-link></li>
          </ul>
        </li>

        <!-- 8. E & J. News & Collaboration -->
        <li class="nav-item has-dropdown">
          <router-link to="/events" class="nav-link" @click="closeMobile">
            <span>{{ lang === 'km' ? 'កម្មវិធី & ដំណឹង' : 'Events & News' }}</span>
            <ChevronDown size="13" />
          </router-link>
          <ul class="dropdown-menu">
            <li><router-link to="/events" class="dropdown-item" @click="closeMobile"><span>{{ lang === 'km' ? 'កម្មវិធីធំៗ (Main Events)' : 'Main Events' }}</span><ChevronRight size="12" /></router-link></li>
            <li><router-link to="/events" class="dropdown-item" @click="closeMobile"><span>{{ lang === 'km' ? 'សេចក្តីជូនដំណឹង (Announcements)' : 'Announcements' }}</span><ChevronRight size="12" /></router-link></li>
            <li><router-link to="/recognition" class="dropdown-item" @click="closeMobile"><span>{{ lang === 'km' ? 'ការទទួលស្គាល់ និងកិច្ចសហការ' : 'Recognition & Partners' }}</span><ChevronRight size="12" /></router-link></li>
          </ul>
        </li>

        <!-- 9. Contact -->
        <li class="nav-item">
          <router-link to="/contact" class="nav-link" @click="closeMobile">
            <span>{{ t.nav.contact }}</span>
          </router-link>
        </li>
      </ul>

      <!-- Action CTA Button -->
      <button @click="openInquiryModal({ title: t.nav.applyNow, type: 'general' })" class="nav-apply-btn">
        <Send size="13" />
        <span>{{ t.nav.applyNow }}</span>
      </button>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import { 
  Home, 
  ChevronDown, 
  ChevronRight, 
  Menu, 
  X, 
  Send 
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();
const isMobileMenuOpen = ref(false);

const closeMobile = () => {
  isMobileMenuOpen.value = false;
};
</script>

<style scoped>
.mobile-menu-btn {
  display: none;
  align-items: center;
  gap: 6px;
  color: #fff;
  padding: 8px 12px;
  font-size: 0.85rem;
  font-weight: 600;
}

@media (max-width: 992px) {
  .mobile-menu-btn {
    display: flex;
  }
  .nav-links-list {
    display: none;
    flex-direction: column;
    width: 100%;
    background: #062e54;
    position: absolute;
    top: 100%;
    left: 0;
    padding: 10px 0;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
  }
  .nav-links-list.mobile-open {
    display: flex;
  }
  .nav-link {
    width: 100%;
    border-right: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    padding: 10px 16px;
  }
  .dropdown-menu {
    position: static;
    display: block;
    background: rgba(0, 0, 0, 0.2);
    border-top: none;
    padding-left: 16px;
    box-shadow: none;
  }
  .dropdown-item {
    color: #cbd5e1;
  }
}
</style>

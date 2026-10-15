<template>
  <aside class="sidebar-panel left-sidebar">
    <!-- Primary Institutional Navigation Menu -->
    <div class="sidebar-card nav-sidebar-box">
      <div class="sidebar-card-header">
        <Menu size="16" style="flex-shrink: 0;" />
        <h4 class="nav-header-title">{{ lang === 'km' ? 'មាតិកា' : 'HDC DIRECTORY' }}</h4>
      </div>

      <div class="sidebar-card-body nav-body-padding">
        <!-- Home Link -->
        <router-link to="/" class="sidebar-primary-link home-sidebar-link">
          <Home size="16" class="link-icon" />
          <span>{{ t.nav.home }}</span>
        </router-link>




        <!-- Navigation Directory (Always Fully Expanded) -->
        <div class="sidebar-accordion">
          <!-- Overview (1-7) -->
          <div class="nav-group-section">
            <router-link to="/overview" :class="['nav-group-title', { active: $route.path === '/overview' }]">
              <Award size="15" class="acc-icon" />
              <span>{{ lang === 'km' ? 'អំពី HDC (Overview)' : 'Overview' }}</span>
            </router-link>
            <div class="nav-group-items">
              <router-link to="/overview/president" class="acc-sub-link">
                <span>{{ lang === 'km' ? 'សារពីអគ្គនាយិកា' : "President’s Message" }}</span>
              </router-link>
              <router-link to="/overview/purpose" class="acc-sub-link">
                <span>{{ lang === 'km' ? 'គោលបំណង' : 'Purpose' }}</span>
              </router-link>
              <router-link to="/overview/vmg" class="acc-sub-link">
                <span>{{ lang === 'km' ? 'VMG' : 'VMG' }}</span>
              </router-link>
              <router-link to="/overview/core-values" class="acc-sub-link">
                <span>{{ lang === 'km' ? 'គុណតម្លៃស្នូល' : 'Core Value' }}</span>
              </router-link>
              <router-link to="/overview/history-location" class="acc-sub-link">
                <span>{{ lang === 'km' ? 'ប្រវត្តិ និងទីតាំង' : 'History & Location' }}</span>
              </router-link>
              <router-link to="/overview/structure" class="acc-sub-link">
                <span>{{ lang === 'km' ? 'រចនាសម្ព័ន្ធដឹកនាំ' : 'Organizational Structure' }}</span>
              </router-link>
              <router-link to="/overview/why-hdc" class="acc-sub-link">
                <span>{{ lang === 'km' ? 'ហេតុអ្វីជ្រើសរើស HDC?' : 'Why choose HDC?' }}</span>
              </router-link>
            </div>
          </div>

          <!-- 3 Main Pillars -->
          <div class="nav-group-section">
            <router-link to="/pillars" :class="['nav-group-title', { active: $route.path === '/pillars' }]">
              <Columns size="15" class="acc-icon" />
              <span>{{ lang === 'km' ? 'សសរស្តម្ភទាំង ៣' : '3 Main Pillars' }}</span>
            </router-link>
            <div class="nav-group-items">
              <router-link to="/pillars/priceless-couples" class="acc-sub-link">
                <span>{{ lang === 'km' ? 'គូជីវិត (Couples)' : 'Couples' }}</span>
              </router-link>
              <router-link to="/pillars/great-careers" class="acc-sub-link">
                <span>{{ lang === 'km' ? 'អាជីព (Careers)' : 'Careers' }}</span>
              </router-link>
              <router-link to="/pillars/wonderful-families" class="acc-sub-link">
                <span>{{ lang === 'km' ? 'គ្រួសារ (Families)' : 'Families' }}</span>
              </router-link>
            </div>
          </div>

          <!-- 5 Main Core Services -->
          <div class="nav-group-section">
            <router-link to="/services" :class="['nav-group-title', { active: $route.path.startsWith('/services') || $route.path.startsWith('/revenue') }]">
              <Sparkles size="15" class="acc-icon" />
              <span>{{ lang === 'km' ? 'សេវាកម្មស្នូលទាំង ៥' : '5 Main Core Services' }}</span>
            </router-link>
            <div class="nav-group-items">
              <router-link to="/services/coaching-counselling" class="acc-sub-link">
                <span>{{ lang === 'km' ? 'ការណែនាំ និងការប្រឹក្សា' : 'Coaching & Counselling' }}</span>
              </router-link>
              <router-link to="/services/capacity-building" class="acc-sub-link">
                <span>{{ lang === 'km' ? 'ការកសាងសមត្ថភាព និងការអប់រំ' : 'Capacity Building & Education' }}</span>
              </router-link>
              <router-link to="/services/matchmaking" class="acc-sub-link">
                <span>{{ lang === 'km' ? 'ការផ្គូផ្គងគូ និងការរៀបចំខ្លួន' : 'Matchmaking & Relationship Preparation' }}</span>
              </router-link>
              <router-link to="/services/recruitment" class="acc-sub-link">
                <span>{{ lang === 'km' ? 'ការជ្រើសរើសបុគ្គលិក និងអភិវឌ្ឍ' : 'Recruitment & Talent Development' }}</span>
              </router-link>
              <router-link to="/services/networking-events" class="acc-sub-link">
                <span>{{ lang === 'km' ? 'បណ្តាញទំនាក់ទំនង និងព្រឹត្តិការណ៍' : 'Networking & Events' }}</span>
              </router-link>
            </div>
          </div>

          <!-- HDC Merchandise -->
          <div class="nav-group-section">
            <router-link to="/merchandise" :class="['sidebar-primary-link', { active: $route.path.startsWith('/merchandise') }]">
              <ShoppingBag size="15" class="link-icon" />
              <span>{{ lang === 'km' ? 'ទំនិញ HDC' : 'HDC Merchandise' }}</span>
            </router-link>
          </div>

          <!-- Recognition -->
          <div class="nav-group-section">
            <router-link to="/recognition" :class="['nav-group-title', { active: $route.path === '/recognition' }]">
              <Globe size="15" class="acc-icon" />
              <span>{{ lang === 'km' ? 'ការទទួលស្គាល់' : 'Recognition' }}</span>
            </router-link>
            <div class="nav-group-items">
              <router-link to="/recognition" class="acc-sub-link">
                <span>{{ lang === 'km' ? 'ការទទួលស្គាល់ទូទៅ' : 'Recognition' }}</span>
              </router-link>
              <router-link to="/recognition/national" class="acc-sub-link">
                <span>{{ lang === 'km' ? 'កិច្ចសហការថ្នាក់ជាតិ' : 'National Collaborations' }}</span>
              </router-link>
              <router-link to="/recognition/international" class="acc-sub-link">
                <span>{{ lang === 'km' ? 'កិច្ចសហការអន្តរជាតិ' : 'International Collaborations' }}</span>
              </router-link>
            </div>
          </div>

          <!-- Facilities -->
          <div class="nav-group-section">
            <router-link to="/facilities" :class="['nav-group-title', { active: $route.path === '/facilities' }]">
              <Building size="15" class="acc-icon" />
              <span>{{ lang === 'km' ? 'ហេដ្ឋារចនាសម្ព័ន្ធ' : 'Facilities' }}</span>
            </router-link>
            <div class="nav-group-items">
              <router-link to="/facilities/koh-slaket" class="acc-sub-link"><span>{{ lang === 'km' ? 'កោះស្លាកែត ស្ទូឌីយោ' : 'Koh Slaket Studios' }}</span></router-link>
              
              <!-- Wellness (Parent) -->
              <div class="acc-sub-group">
                <router-link 
                  to="/facilities/wellness" 
                  :class="['acc-sub-link', 'acc-sub-parent', { active: $route.path.startsWith('/facilities/wellness') || $route.path === '/facilities/pool-gym' }]"
                >
                  <span>{{ lang === 'km' ? 'សុខុមាលភាព (Wellness)' : 'Wellness' }}</span>
                </router-link>
                <div class="acc-nested-items">
                  <router-link 
                    to="/facilities/wellness/swimming-pool" 
                    :class="['acc-sub-link', 'nested-link', { active: $route.path === '/facilities/wellness/swimming-pool' || $route.path === '/facilities/wellness/pool-gym' || $route.path === '/facilities/pool-gym' }]"
                  >
                    <span>{{ lang === 'km' ? 'អាងហែលទឹក (Swimming Pool)' : 'Swimming Pool' }}</span>
                  </router-link>
                  <router-link 
                    to="/facilities/wellness/gym" 
                    :class="['acc-sub-link', 'nested-link', { active: $route.path === '/facilities/wellness/gym' }]"
                  >
                    <span>{{ lang === 'km' ? 'ក្លឹបហាត់ប្រាណ (Gym)' : 'Gym' }}</span>
                  </router-link>
                  <router-link 
                    to="/facilities/wellness/massage" 
                    :class="['acc-sub-link', 'nested-link', { active: $route.path === '/facilities/wellness/massage' }]"
                  >
                    <span>{{ lang === 'km' ? 'ម៉ាស្សា (Massage)' : 'Massage' }}</span>
                  </router-link>
                </div>
              </div>

              <router-link to="/facilities/restaurant" class="acc-sub-link"><span>{{ lang === 'km' ? 'ភោជនីយដ្ឋាន' : 'Restaurant' }}</span></router-link>
              <router-link to="/facilities/meeting-hall" class="acc-sub-link"><span>{{ lang === 'km' ? 'សាលប្រជុំ' : 'Meeting Hall' }}</span></router-link>
              <router-link to="/facilities/cafe" class="acc-sub-link"><span>{{ lang === 'km' ? 'ហាងកាហ្វេ' : 'Café' }}</span></router-link>
              <router-link to="/facilities/recording-studios" class="acc-sub-link"><span>{{ lang === 'km' ? 'ស្ទូឌីយោថតសំឡេង' : 'Recording Studios' }}</span></router-link>
              <router-link to="/facilities/lveng-chan-house" class="acc-sub-link"><span>{{ lang === 'km' ? 'ផ្ទះល្វែងច័ន្ទ' : 'Lveng Chan House' }}</span></router-link>
              <router-link to="/facilities/accommodation" class="acc-sub-link"><span>{{ lang === 'km' ? 'កន្លែងស្នាក់នៅ' : 'Accommodation' }}</span></router-link>
            </div>
          </div>

          <!-- Package Product -->
          <div class="nav-group-section">
            <router-link to="/packages" :class="['nav-group-title', { active: $route.path === '/packages' }]">
              <Package size="15" class="acc-icon" />
              <span>{{ lang === 'km' ? 'កញ្ចប់សេវាកម្ម' : 'Package Product' }}</span>
            </router-link>
            <div class="nav-group-items">
              <router-link to="/packages/micro-wedding" class="acc-sub-link"><span>{{ lang === 'km' ? 'អាពាហ៍ពិពាហ៍ខ្នាតតូច' : 'Micro Wedding' }}</span></router-link>
              <router-link to="/packages/transforming-lives" class="acc-sub-link"><span>{{ lang === 'km' ? 'កែប្រែជីវិត' : 'Transforming Lives' }}</span></router-link>
              <router-link to="/packages/parenting" class="acc-sub-link"><span>{{ lang === 'km' ? 'ភាពជាឪពុកម្តាយ' : 'Parenting' }}</span></router-link>
            </div>
          </div>

          <!-- Kou PrenGPret Activities -->
          <div class="nav-group-section">
            <router-link to="/kou-prengpret/activities" :class="['nav-group-title', { active: $route.path === '/kou-prengpret/activities' }]">
              <Activity size="15" class="acc-icon" />
              <span>{{ lang === 'km' ? 'សកម្មភាពគូព្រេងព្រឹទ្ធ' : 'Kou PrenGPret Activities' }}</span>
            </router-link>
            <div class="nav-group-items">
              <router-link 
                to="/kou-prengpret/activities#membership" 
                :class="['acc-sub-link', { active: isHashActive('/kou-prengpret/activities', '#membership') }]"
                exact-active-class=""
              >
                <span>{{ lang === 'km' ? 'ការចុះឈ្មោះសមាជិកថ្មី' : 'New membership of Kou PrenGPret' }}</span>
              </router-link>
              <router-link 
                to="/kou-prengpret/activities#workshops" 
                :class="['acc-sub-link', { active: isHashActive('/kou-prengpret/activities', '#workshops') }]"
                exact-active-class=""
              >
                <span>{{ lang === 'km' ? 'សិក្ខាសាលា និងការបណ្តុះបណ្តាល' : 'Workshops' }}</span>
              </router-link>
              <router-link 
                to="/kou-prengpret/activities#deva-mission" 
                :class="['acc-sub-link', { active: isHashActive('/kou-prengpret/activities', '#deva-mission') }]"
                exact-active-class=""
              >
                <span>{{ lang === 'km' ? 'បេសកកម្មទេវតា' : 'Deva Mission' }}</span>
              </router-link>
            </div>
          </div>

          <!-- List of Kou PrenGPret -->
          <div class="nav-group-section">
            <router-link to="/kou-prengpret/members" :class="['nav-group-title', { active: $route.path === '/kou-prengpret/members' }]">
              <HeartHandshake size="15" class="acc-icon" />
              <span>{{ lang === 'km' ? 'បញ្ជីរាយនាមគូព្រេងព្រឹទ្ធ' : 'List of Kou PrenGPret' }}</span>
            </router-link>
            <div class="nav-group-items">
              <router-link 
                to="/kou-prengpret/members#senior" 
                :class="['acc-sub-link', { active: isHashActive('/kou-prengpret/members', '#senior') }]"
                exact-active-class=""
              >
                <span>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធ រៀមច្បង' : 'Senior Kou PrenGPret' }}</span>
              </router-link>
            </div>
          </div>

          <!-- Main Event -->
          <div class="nav-group-section">
            <router-link to="/events" :class="['nav-group-title', { active: $route.path.startsWith('/events') }]">
              <Calendar size="15" class="acc-icon" />
              <span>{{ lang === 'km' ? 'កម្មវិធីធំៗ' : 'Main Event' }}</span>
            </router-link>
            <div class="nav-group-items">
              <router-link to="/events/upcoming-events" class="acc-sub-link">
                <span>{{ lang === 'km' ? 'កម្មវិធីខាងមុខ' : 'Upcoming Events' }}</span>
              </router-link>
              <router-link to="/events/announcements" class="acc-sub-link">
                <span>{{ lang === 'km' ? 'សេចក្តីជូនដំណឹង' : 'Announcements' }}</span>
              </router-link>
            </div>
          </div>

          <!-- Contact Us -->
          <div class="nav-group-section">
            <router-link to="/contact" :class="['sidebar-primary-link', { active: $route.path === '/contact' }]">
              <PhoneCall size="15" class="link-icon" />
              <span>{{ t.nav.contact }}</span>
            </router-link>
          </div>
        </div>

        <!-- Apply CTA button -->
        <button @click="openInquiryModal({ title: t.nav.applyNow, type: 'general' })" class="sidebar-apply-btn">
          <Send size="14" />
          <span>{{ t.nav.applyNow }}</span>
        </button>
      </div>
    </div>

    <!-- President's Message Widget -->
    <div class="sidebar-card">
      <div class="sidebar-card-header">
        <UserCheck size="16" />
        <h4>{{ lang === 'km' ? 'សារពីអគ្គនាយិកា' : "President's Message" }}</h4>
      </div>
      <div class="sidebar-card-body president-widget">
        <img :src="t.overview.presidentMessage.avatar" alt="President HDC" class="president-avatar" />
        <h5 class="president-name">{{ t.overview.presidentMessage.speaker }}</h5>
        <p class="president-title">{{ lang === 'km' ? 'អគ្គនាយិកា មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា' : 'President of HDC' }}</p>
        <p class="president-quote">{{ t.overview.presidentMessage.quote }}</p>
        <router-link to="/overview/president" class="read-more-link">
          <span>{{ lang === 'km' ? 'អានសារពេញលេញ' : 'Read Full Message' }}</span>
          <ArrowRight size="12" />
        </router-link>
      </div>
    </div>

    <!-- Quick Consultation Box -->
    <div class="sidebar-card help-card">
      <div class="help-card-inner">
        <Headphones size="28" class="help-icon" />
        <h5>{{ lang === 'km' ? 'ត្រូវការការប្រឹក្សា?' : 'Need Consultation?' }}</h5>
        <p>{{ lang === 'km' ? 'ក្រុមការងារជំនាញ HDC ត្រៀមឆ្លើយតប និងជួយលោកអ្នកជានិច្ច' : 'Our clinical consultants are ready to assist you discreetly.' }}</p>
        <button @click="openInquiryModal({ title: lang === 'km' ? 'កក់ការប្រឹក្សាផ្ទាល់ខ្លួន' : 'Book Confidential Session', type: 'counselling' })" class="sidebar-action-btn">
          {{ lang === 'km' ? 'ទាក់ទងប្រឹក្សាឥឡូវនេះ' : 'Consult Now' }}
        </button>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { useRoute } from 'vue-router';
import { useLanguage } from '../../composables/useLanguage';
import { 
  Menu,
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
  UserCheck, 
  ArrowRight, 
  Headphones,
  Send
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();
const route = useRoute();

const isHashActive = (path, hash) => {
  if (route.path !== path) return false;
  if (!route.hash) {
    return hash === '#senior' || hash === '#membership';
  }
  return route.hash === hash;
};
</script>

<style scoped>
.nav-header-title {
  white-space: nowrap;
  font-size: 0.88rem;
  font-weight: 700;
  letter-spacing: 0.2px;
  overflow: hidden;
  text-overflow: ellipsis;
}

.nav-sidebar-box {
  border-top: 3px solid var(--accent-gold);
}

.nav-body-padding {
  padding: 6px 0;
}

.sidebar-primary-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 14px;
  margin: 3px 8px;
  border-radius: 6px;
  font-size: 0.94rem;
  color: var(--text-main);
  font-weight: 600;
  border-bottom: none;
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 45, 92, 0.04);
  transition: all 0.2s ease;
}

.home-sidebar-link {
  background: #ffffff;
  color: var(--primary-blue);
  border-bottom: none;
}

.sidebar-primary-link:hover,
.sidebar-primary-link.active {
  background: #083b66;
  color: #ffffff;
  padding-left: 18px;
}

.sidebar-primary-link:hover .link-icon,
.sidebar-primary-link.active .link-icon {
  color: var(--accent-gold);
}

.link-icon,
.acc-icon {
  color: var(--accent-gold-dark);
  flex-shrink: 0;
}

.sidebar-accordion {
  display: flex;
  flex-direction: column;
}

.nav-group-section {
  border-bottom: none;
  margin: 4px 8px 6px;
  background: #ffffff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 4px rgba(0, 45, 92, 0.04);
}

.nav-group-title {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 12px;
  font-size: 0.94rem;
  font-weight: 700;
  color: var(--primary-blue);
  background: #f8fafc;
  border-left: none;
  transition: all 0.2s ease;
}

.nav-group-title:hover,
.nav-group-title.active {
  background: #e0f2fe;
  color: var(--primary-dark);
}

.nav-group-items {
  background: #ffffff;
  padding: 4px 6px 6px 6px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.acc-sub-link {
  padding: 7px 10px 7px 16px;
  font-size: 0.88rem;
  color: #475569;
  border-bottom: none;
  border-radius: 4px;
  transition: all 0.15s ease;
  display: block;
  position: relative;
  line-height: 1.55;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.acc-sub-link::before {
  content: "•";
  position: absolute;
  left: 6px;
  top: 50%;
  transform: translateY(-50%);
  color: #94a3b8;
  font-size: 0.95rem;
}

.acc-sub-link:hover,
.acc-sub-link.active,
.acc-sub-link.router-link-exact-active:not([href*="#"]) {
  color: var(--accent-red);
  font-weight: 600;
  padding-left: 20px;
  background: #f1f5f9;
}

.acc-sub-link.active::before,
.acc-sub-link.router-link-exact-active:not([href*="#"])::before {
  color: var(--accent-red);
}

.acc-sub-group {
  margin: 1px 0;
}

.acc-sub-parent {
  font-weight: 600;
}

.acc-nested-items {
  padding-left: 8px;
  margin-left: 14px;
  border-left: 1.5px solid #e2e8f0;
  margin-top: 1px;
  margin-bottom: 3px;
}

.nested-link {
  font-size: 0.82rem;
  padding: 5px 8px 5px 14px;
  color: #64748b;
}

.nested-link::before {
  content: "–";
  left: 4px;
  font-size: 0.8rem;
  color: #94a3b8;
}

.sidebar-apply-btn {
  margin: 12px 14px 6px;
  background: var(--accent-red);
  color: #fff;
  font-weight: 700;
  font-size: 0.92rem;
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: calc(100% - 28px);
  box-shadow: 0 2px 6px rgba(163, 29, 29, 0.4);
  transition: all 0.2s ease;
}

.sidebar-apply-btn:hover {
  background: var(--accent-red-hover);
  transform: translateY(-1px);
}

.read-more-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 10px;
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--primary-blue);
  text-decoration: underline;
}

.help-card {
  background: linear-gradient(135deg, #0a4073 0%, #052647 100%);
  color: #fff;
  border-color: var(--accent-gold);
}

.help-card-inner {
  padding: 16px;
  text-align: center;
}

.help-icon {
  color: var(--accent-gold);
  margin-bottom: 8px;
}

.help-card-inner h5 {
  color: var(--text-gold);
  font-size: 1.05rem;
  margin-bottom: 6px;
}

.help-card-inner p {
  font-size: 0.86rem;
  color: #cbd5e1;
  line-height: 1.5;
  margin-bottom: 12px;
}

.sidebar-action-btn {
  background: var(--accent-gold);
  color: var(--primary-dark);
  font-weight: 700;
  font-size: 0.88rem;
  padding: 9px 14px;
  border-radius: var(--radius-sm);
  width: 100%;
  transition: all 0.2s ease;
}

.sidebar-action-btn:hover {
  background: #ffffff;
}
</style>

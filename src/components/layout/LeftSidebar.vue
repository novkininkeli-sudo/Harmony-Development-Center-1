<template>
  <aside class="sidebar-panel left-sidebar">
    <!-- Primary Institutional Navigation Menu -->
    <div class="sidebar-card nav-sidebar-box">
      <div class="sidebar-card-header">
        <Menu size="16" style="flex-shrink: 0;" />
        <h4 class="nav-header-title">{{ lang === 'km' ? 'មាតិកាស្ថាប័ន (NAVIGATION)' : 'INSTITUTIONAL DIRECTORY' }}</h4>
      </div>

      <div class="sidebar-card-body nav-body-padding">
        <!-- Home Link -->
        <router-link to="/" class="sidebar-primary-link home-sidebar-link">
          <Home size="16" class="link-icon" />
          <span>{{ t.nav.home }}</span>
        </router-link>




        <!-- Navigation Directory (Always Fully Expanded) -->
        <div class="sidebar-accordion">
          <!-- A. HDC Overview -->
          <div class="nav-group-section">
            <router-link to="/overview" :class="['nav-group-title', { active: $route.path === '/overview' }]">
              <Award size="15" class="acc-icon" />
              <span>A. {{ lang === 'km' ? 'អំពី HDC' : 'Overview' }}</span>
            </router-link>
            <div class="nav-group-items">
              <router-link to="/overview/president" class="acc-sub-link">
                <span>{{ lang === 'km' ? '១. សារពីប្រធាន' : '1. President Message' }}</span>
              </router-link>
              <router-link to="/overview/purpose" class="acc-sub-link">
                <span>{{ lang === 'km' ? '២. គោលបំណង' : '2. Purpose & Mission' }}</span>
              </router-link>
              <router-link to="/overview/vmg" class="acc-sub-link">
                <span>{{ lang === 'km' ? '៣. ចក្ខុវិស័យ (VMG)' : '3. Vision, Mission & Goal' }}</span>
              </router-link>
              <router-link to="/overview/core-values" class="acc-sub-link">
                <span>{{ lang === 'km' ? '៤. គុណតម្លៃស្នូល' : '4. Core Values' }}</span>
              </router-link>
              <router-link to="/overview/history-location" class="acc-sub-link">
                <span>{{ lang === 'km' ? '៥. ប្រវត្តិ និងទីតាំង' : '5. History & Location' }}</span>
              </router-link>
              <router-link to="/overview/structure" class="acc-sub-link">
                <span>{{ lang === 'km' ? '៦. រចនាសម្ព័ន្ធដឹកនាំ' : '6. Organization Structure' }}</span>
              </router-link>
              <router-link to="/overview/why-hdc" class="acc-sub-link">
                <span>{{ lang === 'km' ? '៧. ហេតុអ្វីជ្រើសរើស HDC?' : '7. Why Choose HDC?' }}</span>
              </router-link>
            </div>
          </div>

          <!-- B. 3 Main Pillars -->
          <div class="nav-group-section">
            <router-link to="/pillars" :class="['nav-group-title', { active: $route.path === '/pillars' }]">
              <Columns size="15" class="acc-icon" />
              <span>B. {{ lang === 'km' ? 'សសរស្តម្ភទាំង ៣' : '3 Main Pillars' }}</span>
            </router-link>
            <div class="nav-group-items">
              <router-link to="/pillars/priceless-couples" class="acc-sub-link">
                <span>{{ lang === 'km' ? '១. គូជីវិតឥតគណនា (Priceless Couples)' : '1. Priceless Couples' }}</span>
              </router-link>
              <router-link to="/pillars/great-careers" class="acc-sub-link">
                <span>{{ lang === 'km' ? '២. អាជីពឆ្នើម (Great Careers)' : '2. Great Careers' }}</span>
              </router-link>
              <router-link to="/pillars/wonderful-families" class="acc-sub-link">
                <span>{{ lang === 'km' ? '៣. គ្រួសាររុងរឿង (Wonderful Families)' : '3. Wonderful Families' }}</span>
              </router-link>
            </div>
          </div>

          <!-- C. 5 Main Revenue Streams -->
          <div class="nav-group-section">
            <router-link to="/revenue-streams" :class="['nav-group-title', { active: $route.path === '/revenue-streams' }]">
              <Sparkles size="15" class="acc-icon" />
              <span>C. {{ lang === 'km' ? 'ប្រភពចំណូលទាំង ៥' : '5 Revenue Streams' }}</span>
            </router-link>
            <div class="nav-group-items">
              <router-link to="/revenue/counselling" class="acc-sub-link">
                <span>{{ lang === 'km' ? '១. ការប្រឹក្សាយោបល់ (Counselling)' : '1. Counselling' }}</span>
              </router-link>
              <router-link to="/revenue/networking" class="acc-sub-link">
                <span>{{ lang === 'km' ? '២. បណ្តាញទំនាក់ទំនង (Networking)' : '2. Networking' }}</span>
              </router-link>
              <router-link to="/revenue/recruitment" class="acc-sub-link">
                <span>{{ lang === 'km' ? '៣. ជ្រើសរើសបុគ្គលិក (Recruitment)' : '3. Recruitment' }}</span>
              </router-link>
              <router-link to="/revenue/capacity-building" class="acc-sub-link">
                <span>{{ lang === 'km' ? '៤. កសាងសមត្ថភាព (Capacity Building)' : '4. Capacity Building' }}</span>
              </router-link>
              <router-link to="/revenue/matchmaking" class="acc-sub-link">
                <span>{{ lang === 'km' ? '៥. ការផ្គូផ្គងដៃគូ (Matchmaking)' : '5. Matchmaking' }}</span>
              </router-link>
            </div>
          </div>

          <!-- D. HDC Merchandise -->
          <div class="nav-group-section">
            <router-link to="/merchandise" :class="['sidebar-primary-link', { active: $route.path.startsWith('/merchandise') }]">
              <ShoppingBag size="15" class="link-icon" />
              <span>D. {{ lang === 'km' ? 'ទំនិញ HDC' : 'Merchandise' }}</span>
            </router-link>
          </div>

          <!-- E. Recognition -->
          <div class="nav-group-section">
            <router-link to="/recognition" :class="['nav-group-title', { active: $route.path === '/recognition' }]">
              <Globe size="15" class="acc-icon" />
              <span>E. {{ lang === 'km' ? 'ការទទួលស្គាល់' : 'Recognition' }}</span>
            </router-link>
            <div class="nav-group-items">
              <router-link to="/recognition/national" class="acc-sub-link">
                <span>{{ lang === 'km' ? '១. កិច្ចសហការថ្នាក់ជាតិ' : '1. National Collaboration' }}</span>
              </router-link>
              <router-link to="/recognition/international" class="acc-sub-link">
                <span>{{ lang === 'km' ? '២. កិច្ចសហការអន្តរជាតិ' : '2. International Collaboration' }}</span>
              </router-link>
            </div>
          </div>

          <!-- F. Facilities -->
          <div class="nav-group-section">
            <router-link to="/facilities" :class="['nav-group-title', { active: $route.path === '/facilities' }]">
              <Building size="15" class="acc-icon" />
              <span>F. {{ lang === 'km' ? 'ហេដ្ឋារចនាសម្ព័ន្ធ (៨)' : 'Facilities (8)' }}</span>
            </router-link>
            <div class="nav-group-items">
              <router-link to="/facilities/koh-slaket" class="acc-sub-link"><span>{{ lang === 'km' ? '១. កោះស្លាកែត ស្ទូឌីយោ' : '1. Koh Slaket Studios' }}</span></router-link>
              <router-link to="/facilities/pool-gym" class="acc-sub-link"><span>{{ lang === 'km' ? '២. អាងហែលទឹក & Gym' : '2. Swimming Pool & Gym' }}</span></router-link>
              <router-link to="/facilities/restaurant" class="acc-sub-link"><span>{{ lang === 'km' ? '៣. ភោជនីយដ្ឋាន HDC' : '3. Restaurant & Dining' }}</span></router-link>
              <router-link to="/facilities/meeting-hall" class="acc-sub-link"><span>{{ lang === 'km' ? '៤. សាលប្រជុំធំ' : '4. Grand Meeting Hall' }}</span></router-link>
              <router-link to="/facilities/cafe" class="acc-sub-link"><span>{{ lang === 'km' ? '៥. ហាងកាហ្វេ HDC' : '5. Harmony Café' }}</span></router-link>
              <router-link to="/facilities/recording-studios" class="acc-sub-link"><span>{{ lang === 'km' ? '៦. ស្ទូឌីយោថតសំឡេង' : '6. Recording Studios' }}</span></router-link>
              <router-link to="/facilities/chann-flats" class="acc-sub-link"><span>{{ lang === 'km' ? '៧. ផ្ទះល្វែងច័ន្ទ' : '7. Chann Flats Living' }}</span></router-link>
              <router-link to="/facilities/accommodation" class="acc-sub-link"><span>{{ lang === 'km' ? '៨. កន្លែងស្នាក់នៅ VIP' : '8. Accommodation & Suites' }}</span></router-link>
            </div>
          </div>

          <!-- G. Package Product -->
          <div class="nav-group-section">
            <router-link to="/packages" :class="['nav-group-title', { active: $route.path === '/packages' }]">
              <Package size="15" class="acc-icon" />
              <span>G. {{ lang === 'km' ? 'កញ្ចប់សេវាកម្ម' : 'Package Products' }}</span>
            </router-link>
            <div class="nav-group-items">
              <router-link to="/packages/micro-wedding" class="acc-sub-link"><span>{{ lang === 'km' ? '១. អាពាហ៍ពិពាហ៍ខ្នាតតូច (Micro Wedding)' : '1. Micro Wedding' }}</span></router-link>
              <router-link to="/packages/transforming-life" class="acc-sub-link"><span>{{ lang === 'km' ? '២. កែប្រែជីវិត (Transforming Life)' : '2. Transforming Life' }}</span></router-link>
              <router-link to="/packages/parenting" class="acc-sub-link"><span>{{ lang === 'km' ? '៣. ភាពជាឪពុកម្តាយ (Parenting)' : '3. Positive Parenting' }}</span></router-link>
            </div>
          </div>

          <!-- H & I. Kou PrenGPret -->
          <div class="nav-group-section">
            <router-link to="/kou-prengpret" :class="['nav-group-title', { active: $route.path === '/kou-prengpret' }]">
              <HeartHandshake size="15" class="acc-icon" />
              <span>H & I. {{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធ' : 'Kou PrenGPret' }}</span>
            </router-link>
            <div class="nav-group-items">
              <router-link to="/kou-prengpret/activities" class="acc-sub-link">
                <span>{{ lang === 'km' ? 'H. សកម្មភាពគូព្រេងព្រឹទ្ធ' : 'H. Activities & Retreats' }}</span>
              </router-link>
              <router-link to="/kou-prengpret/members" class="acc-sub-link">
                <span>{{ lang === 'km' ? 'I. បញ្ជីរាយនាម Senior/Junior' : 'I. Member Roster (Senior/Junior)' }}</span>
              </router-link>
            </div>
          </div>

          <!-- J. Main Events & News -->
          <div class="nav-group-section">
            <router-link to="/events" :class="['nav-group-title', { active: $route.path === '/events' }]">
              <Calendar size="15" class="acc-icon" />
              <span>J. {{ lang === 'km' ? 'កម្មវិធីធំៗ និងដំណឹង' : 'Main Events & News' }}</span>
            </router-link>
            <div class="nav-group-items">
              <router-link to="/events/main-events" class="acc-sub-link">
                <span>{{ lang === 'km' ? '១. កម្មវិធីធំៗប្រចាំឆ្នាំ' : '1. Annual Summits' }}</span>
              </router-link>
              <router-link to="/events/announcements" class="acc-sub-link">
                <span>{{ lang === 'km' ? '២. សេចក្តីជូនដំណឹង' : '2. Official Announcements' }}</span>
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
        <h4>{{ lang === 'km' ? 'សារពីប្រធានស្ថាប័ន' : "President's Message" }}</h4>
      </div>
      <div class="sidebar-card-body president-widget">
        <img :src="t.overview.presidentMessage.avatar" alt="President HDC" class="president-avatar" />
        <h5 class="president-name">{{ t.overview.presidentMessage.speaker }}</h5>
        <p class="president-title">{{ lang === 'km' ? 'ស្ថាបនិក និងប្រធានក្រុមប្រឹក្សា HDC' : 'Founder & Chairman of HDC' }}</p>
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
  HeartHandshake,
  Calendar,
  PhoneCall,
  UserCheck, 
  ArrowRight, 
  Headphones,
  Send
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();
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
  padding: 3px 6px 5px 8px;
  display: flex;
  flex-direction: column;
}

.acc-sub-link {
  padding: 6px 10px 6px 14px;
  font-size: 0.88rem;
  color: #475569;
  border-bottom: none;
  border-radius: 4px;
  transition: all 0.15s ease;
  display: block;
  position: relative;
  line-height: 1.45;
}

.acc-sub-link::before {
  content: "•";
  position: absolute;
  left: 4px;
  top: 50%;
  transform: translateY(-50%);
  color: #94a3b8;
  font-size: 0.9rem;
}

.acc-sub-link:hover,
.acc-sub-link.router-link-exact-active {
  color: var(--accent-red);
  font-weight: 600;
  padding-left: 18px;
  background: #f1f5f9;
}

.acc-sub-link.router-link-exact-active::before {
  color: var(--accent-red);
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

<template>
  <div class="mobile-drawer-root" :class="{ 'drawer-visible': isDrawerOpen }">
    <!-- Backdrop Overlay -->
    <div 
      class="mobile-drawer-backdrop" 
      @click="closeDrawer"
      :class="{ 'backdrop-open': isDrawerOpen }"
    ></div>

    <!-- Slide-out Drawer Panel (Identical Accordion Menu to LeftSidebar) -->
    <div class="mobile-drawer-panel" :class="{ 'panel-open': isDrawerOpen }">
      <!-- 1. Drawer Header -->
      <div class="drawer-header">
        <div class="drawer-brand-block">
          <img :src="logoImg" alt="HDC Logo" class="drawer-logo" />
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

      <!-- 3. Search Box -->
      <div class="drawer-search-box">
        <Search size="14" class="search-icon" />
        <input 
          v-model="searchFilter" 
          type="text" 
          :placeholder="lang === 'km' ? 'ស្វែងរកមាតិកា...' : 'Search directory...'"
          class="drawer-search-input"
        />
        <button v-if="searchFilter" @click="searchFilter = ''" class="clear-search-btn">
          <X size="13" />
        </button>
      </div>

      <!-- 4. Scrollable Full Navigation Directory (Matching LeftSidebar exactly) -->
      <div class="drawer-nav-scrollable">
        <!-- Primary Institutional Navigation Card -->
        <div class="sidebar-card nav-sidebar-box">
          <div class="sidebar-card-header">
            <Menu size="16" style="flex-shrink: 0;" />
            <h4 class="nav-header-title">{{ lang === 'km' ? 'មាតិកា' : 'HDC DIRECTORY' }}</h4>
          </div>

          <div class="sidebar-card-body nav-body-padding">
            <!-- Home Link -->
            <router-link to="/" class="sidebar-primary-link home-sidebar-link" @click="onNavClick">
              <Home size="16" class="link-icon" />
              <span>{{ t.nav.home }}</span>
            </router-link>

            <!-- Navigation Directory (Collapsible Accordion) -->
            <div class="sidebar-accordion">
              <!-- 1. Overview -->
              <div v-show="matchesSection('overview')" class="nav-group-section">
                <button 
                  type="button" 
                  class="nav-group-header" 
                  :class="{ 'is-open': isSectionOpen('overview'), 'is-active': isSectionActive('overview') }"
                  @click="toggleSection('overview')"
                  :aria-expanded="isSectionOpen('overview')"
                >
                  <div class="header-left">
                    <Award size="15" class="acc-icon" />
                    <span class="group-title-text">{{ lang === 'km' ? 'ទិដ្ឋភាពទូទៅ' : 'Overview' }}</span>
                  </div>
                  <ChevronDown size="14" class="acc-chevron" :class="{ 'rotated': isSectionOpen('overview') }" />
                </button>
                <transition name="accordion">
                  <div v-show="isSectionOpen('overview')" class="nav-group-items">
                    <router-link to="/overview/at-a-glance" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'ស្វែងយល់ក្នុងមួយភ្លែត' : 'At a Glance' }}</span>
                    </router-link>
                    <router-link to="/overview/logo" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'អត្ថន័យនៃនិមិត្តសញ្ញា' : 'Our Logo & Its Meaning' }}</span>
                    </router-link>
                    <router-link to="/overview/president" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'សារស្វាគមន៍របស់អគ្គនាយិកា' : "President’s Message" }}</span>
                    </router-link>
                    <router-link to="/overview/purpose" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'គោលបំណងរបស់យើង' : 'Our Purposes' }}</span>
                    </router-link>
                    <router-link to="/overview/vmg" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'ចក្ខុវិស័យ បេសកកម្ម និងគោលដៅ' : 'Vision, Mission & Goals' }}</span>
                    </router-link>
                    <router-link to="/overview/csr" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'ទំនួលខុសត្រូវសង្គម (CSR)' : 'Corporate Social Responsibility (CSR)' }}</span>
                    </router-link>
                    <router-link to="/overview/core-values" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'គុណតម្លៃស្នូល' : 'Our Core Values' }}</span>
                    </router-link>
                    <router-link to="/overview/history-location" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'ប្រវត្តិ និងទីតាំង' : 'Our History & Location' }}</span>
                    </router-link>
                    <router-link to="/overview/structure" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'រចនាសម្ព័ន្ធដឹកនាំ' : 'Organizational Structure' }}</span>
                    </router-link>
                    <router-link to="/overview/why-hdc" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'ហេតុអ្វីជ្រើសរើស គូព្រេងព្រឹទ្ធ?' : 'Why Choose KouPrenGPret?' }}</span>
                    </router-link>
                    <router-link to="/overview/why-exist" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'ហេតុអ្វី KouPrenGPret & HDC កកើតឡើង?' : 'Why Do KouPrenGPret and HDC Exist?' }}</span>
                    </router-link>
                    <!-- 1.11 Biography of Founder & Board of Directors with Child Members -->
                    <div class="nested-sub-section">
                      <div 
                        class="nested-sub-header-wrap" 
                        :class="{ 'is-open': isSectionOpen('biography'), 'is-active': isSectionActive('biography') }"
                      >
                        <router-link 
                          to="/overview/biography" 
                          class="nested-sub-header-link"
                          @click="onNavClick"
                        >
                          <span class="nested-title-text">{{ lang === 'km' ? 'ជីវប្រវត្តិស្ថាបនិក និងក្រុមប្រឹក្សាភិបាល' : 'Biography of Board Founder' }}</span>
                        </router-link>
                        <button 
                          type="button" 
                          class="nested-chevron-toggle"
                          @click.stop.prevent="toggleSection('biography')"
                          :aria-expanded="isSectionOpen('biography')"
                          :title="lang === 'km' ? 'ពង្រីក/បង្រួម' : 'Expand/Collapse'"
                        >
                          <ChevronDown size="12" class="nested-chevron" :class="{ 'rotated': isSectionOpen('biography') }" />
                        </button>
                      </div>
                      <transition name="accordion">
                        <div v-show="isSectionOpen('biography')" class="nested-group-items">
                          <router-link 
                            to="/overview/biography/founder" 
                            :class="['acc-nested-link', { active: $route.path === '/overview/biography' || $route.path === '/overview/biography/founder' }]"
                            @click="onNavClick"
                          >
                            <span>{{ lang === 'km' ? 'ស្ថាបនិក និងប្រធានក្រុមប្រឹក្សាភិបាល' : 'Founder & Chairman' }}</span>
                          </router-link>
                          <router-link 
                            to="/overview/biography/co-founder-president" 
                            :class="['acc-nested-link', { active: $route.path === '/overview/biography/co-founder-president' || $route.path === '/overview/biography/president' }]"
                            @click="onNavClick"
                          >
                            <span>{{ lang === 'km' ? 'សហស្ថាបនិក និងអគ្គនាយិកា' : 'Co-Founder & President' }}</span>
                          </router-link>
                          <router-link 
                            to="/overview/biography/board-senior-business-advisor" 
                            :class="['acc-nested-link', { active: $route.path === '/overview/biography/board-senior-business-advisor' }]"
                            @click="onNavClick"
                          >
                            <span>{{ lang === 'km' ? 'សមាជិកក្រុមប្រឹក្សាភិបាល និងទីប្រឹក្សាជាន់ខ្ពស់ផ្នែកធុរកិច្ច' : 'Board & Senior Business Advisor' }}</span>
                          </router-link>
                          <!-- Hidden per request: Board & Legal Advisor (H.E. Sary Bothchakrya)
                          <router-link 
                            to="/overview/biography/board-legal-advisor" 
                            :class="['acc-nested-link', { active: $route.path === '/overview/biography/board-legal-advisor' }]"
                            @click="onNavClick"
                          >
                            <span>{{ lang === 'km' ? 'សមាជិកក្រុមប្រឹក្សាភិបាល និងទីប្រឹក្សាច្បាប់' : 'Board & Legal Advisor' }}</span>
                          </router-link>
                          -->
                          <router-link 
                            to="/overview/biography/board-sg-spokesperson" 
                            :class="['acc-nested-link', { active: $route.path === '/overview/biography/board-sg-spokesperson' }]"
                            @click="onNavClick"
                          >
                            <span>{{ lang === 'km' ? 'សមាជិកក្រុមប្រឹក្សាភិបាល និងអគ្គលេខាធិការ' : 'Board & Secretary General' }}</span>
                          </router-link>
                          <router-link 
                            to="/overview/biography/board-ceo" 
                            :class="['acc-nested-link', { active: $route.path === '/overview/biography/board-ceo' }]"
                            @click="onNavClick"
                          >
                            <span>{{ lang === 'km' ? 'សមាជិកក្រុមប្រឹក្សាភិបាល និងនាយិកាប្រតិបត្តិ' : 'Board & CEO' }}</span>
                          </router-link>
                          <router-link 
                            to="/overview/biography/board-director-community-development" 
                            :class="['acc-nested-link', { active: $route.path === '/overview/biography/board-director-community-development' || $route.path === '/overview/biography/board-community-development' }]"
                            @click="onNavClick"
                          >
                            <span>{{ lang === 'km' ? 'សមាជិកក្រុមប្រឹក្សាភិបាល និងនាយិកាអភិវឌ្ឍន៍សហគមន៍' : 'Board & Director of Community Development' }}</span>
                          </router-link>
                        </div>
                      </transition>
                    </div>
                  </div>
                </transition>
              </div>

              <!-- 2. 3 Main Pillars -->
              <div v-show="matchesSection('pillars')" class="nav-group-section">
                <button 
                  type="button" 
                  class="nav-group-header" 
                  :class="{ 'is-open': isSectionOpen('pillars'), 'is-active': isSectionActive('pillars') }"
                  @click="toggleSection('pillars')"
                  :aria-expanded="isSectionOpen('pillars')"
                >
                  <div class="header-left">
                    <Columns size="15" class="acc-icon" />
                    <span class="group-title-text">{{ lang === 'km' ? 'សសរស្ដម្ភទាំង ៣' : 'Our Three Main Pillars' }}</span>
                  </div>
                  <ChevronDown size="14" class="acc-chevron" :class="{ 'rotated': isSectionOpen('pillars') }" />
                </button>
                <transition name="accordion">
                  <div v-show="isSectionOpen('pillars')" class="nav-group-items">
                    <router-link to="/pillars" class="acc-sub-link" exact @click="onNavClick">
                      <span>{{ lang === 'km' ? 'ទិដ្ឋភាពទូទៅនៃសសរស្ដម្ភទាំង ៣' : 'Overview of 3 Main Pillars' }}</span>
                    </router-link>
                    <router-link to="/pillars/priceless-couples" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'គូជីវិត' : 'Couple' }}</span>
                    </router-link>
                    <router-link to="/pillars/great-careers" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'អាជីព' : 'Career' }}</span>
                    </router-link>
                    <router-link to="/pillars/wonderful-families" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'គ្រួសារ' : 'Family' }}</span>
                    </router-link>
                  </div>
                </transition>
              </div>

              <!-- 3. Core Service Areas -->
              <div v-show="matchesSection('services')" class="nav-group-section">
                <button 
                  type="button" 
                  class="nav-group-header" 
                  :class="{ 'is-open': isSectionOpen('services'), 'is-active': isSectionActive('services') }"
                  @click="toggleSection('services')"
                  :aria-expanded="isSectionOpen('services')"
                >
                  <div class="header-left">
                    <Sparkles size="15" class="acc-icon" />
                    <span class="group-title-text">{{ lang === 'km' ? 'សសរស្តម្ភសេវាកម្មសំខាន់ៗទាំង ៥' : '5 Core Service Areas' }}</span>
                  </div>
                  <ChevronDown size="14" class="acc-chevron" :class="{ 'rotated': isSectionOpen('services') }" />
                </button>
                <transition name="accordion">
                  <div v-show="isSectionOpen('services')" class="nav-group-items">
                    <router-link to="/services/coaching-counselling" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'ការប្រឹក្សា និងការណែនាំអភិវឌ្ឍជីវិត' : 'Coaching & Counselling' }}</span>
                    </router-link>
                    <router-link to="/services/capacity-building" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'ការកសាងសមត្ថភាព និងការអប់រំ' : 'Capacity Building & Education' }}</span>
                    </router-link>
                    <router-link to="/services/recruitment" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'ការជ្រើសរើសបុគ្គលិក និងការអភិវឌ្ឍទេពកោសល្យ' : 'Recruitment & Talent Development' }}</span>
                    </router-link>
                    <router-link to="/services/matchmaking" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'ការផ្គូផ្គងគូជីវិត និងការត្រៀមខ្លួនសម្រាប់ទំនាក់ទំនង' : 'Matchmaking & Relationship Preparation' }}</span>
                    </router-link>
                    <router-link to="/services/networking-events" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'បណ្តាញទំនាក់ទំនង និងការរៀបចំព្រឹត្តិការណ៍' : 'Networking & Events' }}</span>
                    </router-link>
                  </div>
                </transition>
              </div>

              <!-- 4. Recognition -->
              <div v-show="matchesSection('recognition')" class="nav-group-section">
                <button 
                  type="button" 
                  class="nav-group-header" 
                  :class="{ 'is-open': isSectionOpen('recognition'), 'is-active': isSectionActive('recognition') }"
                  @click="toggleSection('recognition')"
                  :aria-expanded="isSectionOpen('recognition')"
                >
                  <div class="header-left">
                    <Globe size="15" class="acc-icon" />
                    <span class="group-title-text">{{ lang === 'km' ? 'ការទទួលស្គាល់ និងកិច្ចសហប្រតិបត្តិការ' : 'Recognition and Collaboration' }}</span>
                  </div>
                  <ChevronDown size="14" class="acc-chevron" :class="{ 'rotated': isSectionOpen('recognition') }" />
                </button>
                <transition name="accordion">
                  <div v-show="isSectionOpen('recognition')" class="nav-group-items">
                    <router-link to="/recognition" :class="['acc-sub-link', { active: $route.path === '/recognition' }]" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'ការទទួលស្គាល់' : 'Offical Recognitions & Awards' }}</span>
                    </router-link>
                    <router-link to="/recognition/national" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'កិច្ចសហការថ្នាក់ជាតិ' : 'National Collaboration' }}</span>
                    </router-link>
                    <router-link to="/recognition/international" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'កិច្ចសហការថ្នាក់អន្តរជាតិ' : 'International Collaboration' }}</span>
                    </router-link>
                  </div>
                </transition>
              </div>

              <!-- 5. Facilities -->
              <div v-show="matchesSection('facilities')" class="nav-group-section">
                <button 
                  type="button" 
                  class="nav-group-header" 
                  :class="{ 'is-open': isSectionOpen('facilities'), 'is-active': isSectionActive('facilities') }"
                  @click="toggleSection('facilities')"
                  :aria-expanded="isSectionOpen('facilities')"
                >
                  <div class="header-left">
                    <Building size="15" class="acc-icon" />
                    <span class="group-title-text">{{ lang === 'km' ? 'ហេដ្ឋារចនាសម្ព័ន្ធ' : 'Facilities at Koh Slaket Studios' }}</span>
                  </div>
                  <ChevronDown size="14" class="acc-chevron" :class="{ 'rotated': isSectionOpen('facilities') }" />
                </button>
                <transition name="accordion">
                  <div v-show="isSectionOpen('facilities')" class="nav-group-items">
                    <router-link to="/facilities/koh-slaket" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'កោះស្លាកែត ស្ទូឌីយោ' : 'Koh Slaket Studios - Overview' }}</span>
                    </router-link>
                    <router-link to="/facilities/wellness/swimming-pool" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'អាងហែលទឹក និងក្លឹបហាត់ប្រាណ' : 'Swimming Pool & Gym' }}</span>
                    </router-link>
                    <router-link to="/facilities/restaurant-cafe/the-shore-cafe" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'ហាងកាហ្វេឌឺហ្សរ' : 'The Shore Café' }}</span>
                    </router-link>
                    <router-link to="/facilities/restaurant-cafe/lotus-pond" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'ភោជនីយដ្ឋានស្រះឈូក' : 'The Lotus Pond Restaurant' }}</span>
                    </router-link>
                    <router-link to="/facilities/restaurant-cafe/komping-pouy-ler" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'ភោជនីយដ្ឋានកំពីងពួយលើ' : 'Komping Pouy Ler' }}</span>
                    </router-link>
                    <router-link to="/facilities/restaurant-cafe/komping-pouy-krom" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'ភោជនីយដ្ឋានកំពីងពួយក្រោម' : 'Komping Pouy Krom' }}</span>
                    </router-link>
                    <router-link to="/facilities/restaurant-cafe/tilean-bokleak" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'ទីលានបុកល័ក្ខ' : 'Tilean Bokleak' }}</span>
                    </router-link>
                    <router-link to="/facilities/meeting-hall" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'សាលប្រជុំ' : 'Meeting Hall' }}</span>
                    </router-link>
                    <router-link to="/facilities/recording-studios" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'ស្ទូឌីយោប្រព័ន្ធថតសំឡេង' : 'Sound Recording System Studio' }}</span>
                    </router-link>
                    <router-link to="/facilities/khmer-wooden-house" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'ផ្ទះឈើខ្មែរ' : 'Khmer Wooden House' }}</span>
                    </router-link>
                    <router-link to="/facilities/twin-columns" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'សសរភ្លោះ' : 'Twin Columns' }}</span>
                    </router-link>
                    <router-link to="/facilities/wellness" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'មជ្ឈមណ្ឌលសុខុមាលភាព' : 'Wellness Facilities' }}</span>
                    </router-link>
                    <router-link to="/facilities/restaurant-cafe/lertek" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'ភោជនីយដ្ឋាន លឺទឹក (LERTEK)' : 'LERTEK' }}</span>
                    </router-link>
                    <router-link to="/facilities/harmony-hall" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'សាលសុខដុមរមនា (Harmony Hall)' : 'Harmony Hall' }}</span>
                    </router-link>
                  </div>
                </transition>
              </div>

              <!-- 6. Retail -->
              <div v-show="matchesSection('retail')" class="nav-group-section">
                <button 
                  type="button" 
                  class="nav-group-header" 
                  :class="{ 'is-open': isSectionOpen('retail'), 'is-active': isSectionActive('retail') }"
                  @click="toggleSection('retail')"
                  :aria-expanded="isSectionOpen('retail')"
                >
                  <div class="header-left">
                    <Store size="15" class="acc-icon" />
                    <span class="group-title-text">{{ lang === 'km' ? 'ការលក់រាយ' : 'Retail' }}</span>
                  </div>
                  <ChevronDown size="14" class="acc-chevron" :class="{ 'rotated': isSectionOpen('retail') }" />
                </button>
                <transition name="accordion">
                  <div v-show="isSectionOpen('retail')" class="nav-group-items">
                    <router-link 
                      to="/facilities/restaurant-cafe/cc-mart" 
                      :class="['acc-sub-link', { active: $route.path === '/facilities/restaurant-cafe/cc-mart' }]"
                      @click="onNavClick"
                    >
                      <span>{{ lang === 'km' ? 'ម៉ាត C&C' : 'C&C Mart' }}</span>
                    </router-link>
                    <router-link 
                      to="/facilities/restaurant-cafe/malisrout" 
                      :class="['acc-sub-link', { active: $route.path === '/facilities/restaurant-cafe/malisrout' }]"
                      @click="onNavClick"
                    >
                      <span>{{ lang === 'km' ? 'រំដួល ម្លិះរួត' : 'Rumdoul Malis Rout' }}</span>
                    </router-link>
                  </div>
                </transition>
              </div>

              <!-- 7. Accommodation -->
              <div v-show="matchesSection('accommodation')" class="nav-group-section">
                <button 
                  type="button" 
                  class="nav-group-header" 
                  :class="{ 'is-open': isSectionOpen('accommodation'), 'is-active': isSectionActive('accommodation') }"
                  @click="toggleSection('accommodation')"
                  :aria-expanded="isSectionOpen('accommodation')"
                >
                  <div class="header-left">
                    <BedDouble size="15" class="acc-icon" />
                    <span class="group-title-text">{{ lang === 'km' ? 'ការស្នាក់នៅ' : 'Accommodation' }}</span>
                  </div>
                  <ChevronDown size="14" class="acc-chevron" :class="{ 'rotated': isSectionOpen('accommodation') }" />
                </button>
                <transition name="accordion">
                  <div v-show="isSectionOpen('accommodation')" class="nav-group-items">
                    <router-link to="/accommodation/khmer-house" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'ផ្ទះខ្មែរ' : 'The Khmer House' }}</span>
                    </router-link>
                    <router-link to="/accommodation/longvek-house" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'ផ្ទះលង្វែក' : 'The Longvek House' }}</span>
                    </router-link>
                    <router-link to="/accommodation/chic-house" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'ផ្ទះឈីក' : 'The Chic House' }}</span>
                    </router-link>
                    <router-link to="/accommodation/japanese-house" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'ផ្ទះជប៉ុន' : 'The Japanese House' }}</span>
                    </router-link>
                    <router-link to="/accommodation/french-house" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'ផ្ទះបារាំង' : 'The French House' }}</span>
                    </router-link>
                    <router-link to="/accommodation/grooms-house" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'ផ្ទះកូនកំលោះ' : 'Groom\'s House' }}</span>
                    </router-link>
                    <router-link to="/accommodation/tens-room" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'តង់' : 'Tent\'s Room' }}</span>
                    </router-link>
                  </div>
                </transition>
              </div>

              <!-- 8. Product Packages -->
              <div v-show="matchesSection('packages')" class="nav-group-section">
                <button 
                  type="button" 
                  class="nav-group-header" 
                  :class="{ 'is-open': isSectionOpen('packages'), 'is-active': isSectionActive('packages') }"
                  @click="toggleSection('packages')"
                  :aria-expanded="isSectionOpen('packages')"
                >
                  <div class="header-left">
                    <Package size="15" class="acc-icon" />
                    <span class="group-title-text">{{ lang === 'km' ? 'កញ្ចប់ផលិតផល' : 'Product Packages' }}</span>
                  </div>
                  <ChevronDown size="14" class="acc-chevron" :class="{ 'rotated': isSectionOpen('packages') }" />
                </button>
                <transition name="accordion">
                  <div v-show="isSectionOpen('packages')" class="nav-group-items">
                    <!-- 8.1 KouPrenGPret Wedding Packages (Parent) -->
                    <div class="nested-sub-section">
                      <button 
                        type="button" 
                        class="nested-sub-header" 
                        :class="{ 'is-open': isSectionOpen('weddingPackages'), 'is-active': isSectionActive('weddingPackages') }"
                        @click="toggleSection('weddingPackages')"
                        :aria-expanded="isSectionOpen('weddingPackages')"
                      >
                        <div class="nested-header-left">
                          <span class="nested-title-text">{{ lang === 'km' ? 'កញ្ចប់អាពាហ៍ពិពាហ៍ គូព្រេងព្រឹទ្ធ' : 'KouPrenGPret Wedding Packages' }}</span>
                        </div>
                        <ChevronDown size="12" class="nested-chevron" :class="{ 'rotated': isSectionOpen('weddingPackages') }" />
                      </button>
                      <transition name="accordion">
                        <div v-show="isSectionOpen('weddingPackages')" class="nested-group-items">
                          <router-link to="/packages/micro-wedding" class="acc-nested-link" @click="onNavClick">
                            <span>{{ lang === 'km' ? 'មង្គលការខ្នាតតូចបំផុត (Micro)' : 'Micro Wedding' }}</span>
                          </router-link>
                          <router-link to="/packages/a-phear-pi-phea-kou-pren-pret" class="acc-nested-link" @click="onNavClick">
                            <span>{{ lang === 'km' ? 'មង្គលការខ្នាតតូច (Small)' : 'Small Wedding' }}</span>
                          </router-link>
                          <router-link to="/packages/large-wedding" class="acc-nested-link" @click="onNavClick">
                            <span>{{ lang === 'km' ? 'មង្គលការខ្នាតធំ (Large)' : 'Large Wedding' }}</span>
                          </router-link>
                          <router-link to="/packages/macro-wedding" class="acc-nested-link" @click="onNavClick">
                            <span>{{ lang === 'km' ? 'មង្គលការដ៏អធិកអធម (Grand)' : 'Grand Wedding' }}</span>
                          </router-link>
                        </div>
                      </transition>
                    </div>

                    <!-- 8.2 Harmony Development Package (Parent) -->
                    <div class="nested-sub-section">
                      <button 
                        type="button" 
                        class="nested-sub-header" 
                        :class="{ 'is-open': isSectionOpen('harmonyPackages'), 'is-active': isSectionActive('harmonyPackages') }"
                        @click="toggleSection('harmonyPackages')"
                        :aria-expanded="isSectionOpen('harmonyPackages')"
                      >
                        <div class="nested-header-left">
                          <span class="nested-title-text">{{ lang === 'km' ? 'កញ្ចប់អភិវឌ្ឍន៍សុខដុមរមនា' : 'Harmony Development Package' }}</span>
                        </div>
                        <ChevronDown size="12" class="nested-chevron" :class="{ 'rotated': isSectionOpen('harmonyPackages') }" />
                      </button>
                      <transition name="accordion">
                        <div v-show="isSectionOpen('harmonyPackages')" class="nested-group-items">
                          <router-link to="/packages/mean-sambok-tae-rongiea" class="acc-nested-link" @click="onNavClick">
                            <span>{{ lang === 'km' ? 'មានសំបុកតែរងារ' : 'Having a Nest, but Feeling Cold' }}</span>
                          </router-link>
                          <router-link to="/packages/liberation-package" class="acc-nested-link" @click="onNavClick">
                            <span>{{ lang === 'km' ? 'រំដោះខ្លួនចេញពីភាពកំសាក' : 'Free yourself From Cowardice' }}</span>
                          </router-link>
                        </div>
                      </transition>
                    </div>
                  </div>
                </transition>
              </div>

              <!-- 9. Kou PrenGPret Activities -->
              <div v-show="matchesSection('kouActivities')" class="nav-group-section">
                <button 
                  type="button" 
                  class="nav-group-header" 
                  :class="{ 'is-open': isSectionOpen('kouActivities'), 'is-active': isSectionActive('kouActivities') }"
                  @click="toggleSection('kouActivities')"
                  :aria-expanded="isSectionOpen('kouActivities')"
                >
                  <div class="header-left">
                    <Activity size="15" class="acc-icon" />
                    <span class="group-title-text">{{ lang === 'km' ? 'សកម្មភាពគូព្រេងព្រឹទ្ធ' : 'KouPrenGPret Activities' }}</span>
                  </div>
                  <ChevronDown size="14" class="acc-chevron" :class="{ 'rotated': isSectionOpen('kouActivities') }" />
                </button>
                <transition name="accordion">
                  <div v-show="isSectionOpen('kouActivities')" class="nav-group-items">
                    <router-link 
                      to="/kou-prengpret" 
                      :class="['acc-sub-link', { active: $route.path === '/kou-prengpret' }]"
                      @click="onNavClick"
                    >
                      <span>{{ lang === 'km' ? 'សាវតា គូព្រេងព្រឹទ្ធ (Our Story)' : 'KouPrenGPret • Our Story' }}</span>
                    </router-link>
                    <!-- 8.1 Role Model Couples with Child Links (Senior & Junior) -->
                    <div class="nested-sub-section">
                      <button 
                        type="button" 
                        class="nested-sub-header" 
                        :class="{ 'is-open': isSectionOpen('kouRoleModels'), 'is-active': isSectionActive('kouRoleModels') }"
                        @click="toggleSection('kouRoleModels')"
                        :aria-expanded="isSectionOpen('kouRoleModels')"
                      >
                        <div class="nested-header-left">
                          <span class="nested-title-text">{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធគំរូ' : 'KouPrenGPret Role-Model Couples' }}</span>
                        </div>
                        <ChevronDown size="12" class="nested-chevron" :class="{ 'rotated': isSectionOpen('kouRoleModels') }" />
                      </button>
                      <transition name="accordion">
                        <div v-show="isSectionOpen('kouRoleModels')" class="nested-group-items">
                          <router-link 
                            to="/kou-prengpret/activities" 
                            :class="['acc-nested-link', { active: $route.path === '/kou-prengpret/activities' || $route.path === '/kou-prengpret/role-models' || $route.path.startsWith('/kou-prengpret/senior') }]"
                            @click="onNavClick"
                          >
                            <span>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធ Senior' : 'Senior KouPrenGPret' }}</span>
                          </router-link>
                          <router-link 
                            to="/kou-prengpret/junior-couples" 
                            :class="['acc-nested-link', { active: $route.path === '/kou-prengpret/junior-couples' || $route.path.startsWith('/kou-prengpret/junior') }]"
                            @click="onNavClick"
                          >
                            <span>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធ Junior' : 'Junior KouPrenGPret' }}</span>
                          </router-link>
                        </div>
                      </transition>
                    </div>
                    <router-link 
                      to="/kou-prengpret/new-couples" 
                      :class="['acc-sub-link', { active: $route.path.startsWith('/kou-prengpret/new-couples') }]"
                      @click="onNavClick"
                    >
                      <span>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធថ្មីៗ' : 'New Couples of KouPrenGPret' }}</span>
                    </router-link>
                    <router-link 
                      to="/kou-prengpret/workshops" 
                      :class="['acc-sub-link', { active: $route.path.startsWith('/kou-prengpret/workshops') || $route.path.startsWith('/kou-prengpret/training') }]"
                      @click="onNavClick"
                    >
                      <span>{{ lang === 'km' ? 'សកម្មភាពអប់រំ និងបណ្តុះបណ្តាល' : 'Workshops & Training' }}</span>
                    </router-link>
                   
                  </div>
                </transition>
              </div>

              <!-- 10. HDC Merchandise -->
              <div v-show="matchesSection('merchandise')" class="nav-group-section">
                <button 
                  type="button" 
                  class="nav-group-header" 
                  :class="{ 'is-open': isSectionOpen('merchandise'), 'is-active': isSectionActive('merchandise') }"
                  @click="toggleSection('merchandise')"
                  :aria-expanded="isSectionOpen('merchandise')"
                >
                  <div class="header-left">
                    <ShoppingBag size="15" class="acc-icon" />
                    <span class="group-title-text">{{ lang === 'km' ? 'ទំនិញអនុស្សាវរីយ៍ HDC' : 'HDC Merchandise & Products' }}</span>
                  </div>
                  <ChevronDown size="14" class="acc-chevron" :class="{ 'rotated': isSectionOpen('merchandise') }" />
                </button>
                <transition name="accordion">
                  <div v-show="isSectionOpen('merchandise')" class="nav-group-items">
                    <router-link to="/products" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'ទំនិញអនុស្សាវរីយ៍ HDC' : 'HDC Merchandise & Products' }}</span>
                    </router-link>
                  </div>
                </transition>
              </div>

              <!-- 11. Main Events -->
              <div v-show="matchesSection('events')" class="nav-group-section">
                <button 
                  type="button" 
                  class="nav-group-header" 
                  :class="{ 'is-open': isSectionOpen('events'), 'is-active': isSectionActive('events') }"
                  @click="toggleSection('events')"
                  :aria-expanded="isSectionOpen('events')"
                >
                  <div class="header-left">
                    <Calendar size="15" class="acc-icon" />
                    <span class="group-title-text">{{ lang === 'km' ? 'កម្មវិធី' : 'Events' }}</span>
                  </div>
                  <ChevronDown size="14" class="acc-chevron" :class="{ 'rotated': isSectionOpen('events') }" />
                </button>
                <transition name="accordion">
                  <div v-show="isSectionOpen('events')" class="nav-group-items">
                    <router-link to="/events/main-events" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'កម្មវិធីធំៗប្រចាំឆ្នាំ' : 'Main Events' }}</span>
                    </router-link>
                    <router-link to="/events/upcoming-events" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'កម្មវិធីខាងមុខ' : 'Upcoming Events' }}</span>
                    </router-link>
                    <router-link to="/events/announcements" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'សេចក្តីជូនដំណឹង' : 'Announcements' }}</span>
                    </router-link>

                    <!-- 11.3 MOU with Child Items -->
                    <div class="nested-sub-section">
                      <button 
                        type="button" 
                        class="nested-sub-header" 
                        :class="{ 'is-open': isSectionOpen('mou'), 'is-active': isSectionActive('mou') }"
                        @click="toggleSection('mou')"
                        :aria-expanded="isSectionOpen('mou')"
                      >
                        <div class="nested-header-left">
                          <span class="nested-title-text">MOU</span>
                        </div>
                        <ChevronDown size="12" class="nested-chevron" :class="{ 'rotated': isSectionOpen('mou') }" />
                      </button>
                      <transition name="accordion">
                        <div v-show="isSectionOpen('mou')" class="nested-group-items">
                          <router-link 
                            to="/events/mou/governor-of-mondulkiri" 
                            :class="['acc-nested-link', { active: $route.path === '/events/mou/governor-of-mondulkiri' }]"
                            @click="onNavClick"
                          >
                            <span>Courtesy Visit Governor of Mondulkiri</span>
                          </router-link>
                          <router-link 
                            to="/events/mou/min-of-culture-fine-arts" 
                            :class="['acc-nested-link', { active: $route.path === '/events/mou/min-of-culture-fine-arts' }]"
                            @click="onNavClick"
                          >
                            <span>Ministry of Culture & Fine Arts</span>
                          </router-link>
                          <router-link 
                            to="/events/mou/min-of-info-2025" 
                            :class="['acc-nested-link', { active: $route.path === '/events/mou/min-of-info-2025' }]"
                            @click="onNavClick"
                          >
                            <span>Ministry of Information</span>
                          </router-link>
                          <router-link 
                            to="/events/mou/min-of-culture-fine-arts" 
                            :class="['acc-nested-link', { active: $route.path === '/events/mou/min-of-culture-fine-arts' }]"
                            @click="onNavClick"
                          >
                            <span>Ministry of Culture & Fine Arts</span>
                          </router-link>
                          <router-link 
                            to="/events/mou/min-of-info-2022" 
                            :class="['acc-nested-link', { active: $route.path === '/events/mou/min-of-info-2022' }]"
                            @click="onNavClick"
                          >
                            <span>Ministry of Information</span>
                          </router-link>
                         
                        </div>
                      </transition>
                    </div>
                  </div>
                </transition>
              </div>

              <!-- 12. Public Training & Education -->
              <div v-show="matchesSection('training')" class="nav-group-section">
                <button 
                  type="button" 
                  class="nav-group-header" 
                  :class="{ 'is-open': isSectionOpen('training'), 'is-active': isSectionActive('training') }"
                  @click="toggleSection('training')"
                  :aria-expanded="isSectionOpen('training')"
                >
                  <div class="header-left">
                    <GraduationCap size="15" class="acc-icon" />
                    <span class="group-title-text">{{ lang === 'km' ? 'បណ្តុះបណ្តាលសាធារណជន' : 'Public Training & Resources' }}</span>
                  </div>
                  <ChevronDown size="14" class="acc-chevron" :class="{ 'rotated': isSectionOpen('training') }" />
                </button>
                <transition name="accordion">
                  <div v-show="isSectionOpen('training')" class="nav-group-items">
                    <router-link to="/resource-center" class="acc-sub-link" @click="onNavClick">
                      <span>{{ lang === 'km' ? 'បណ្ដុះបណ្ដាលសាធារណជន' : 'Public Training & Resources' }}</span>
                    </router-link>
                  </div>
                </transition>
              </div>
            </div>

            <!-- Consultation Application Call to Action Button -->
            <button 
              type="button"
              @click="openConsultation" 
              class="sidebar-apply-btn"
            >
              <Send size="15" />
              <span>{{ lang === 'km' ? 'ដាក់ពាក្យស្នើសុំប្រឹក្សាឥឡូវនេះ' : 'Apply for Consultation' }}</span>
            </button>

            <!-- Our Partners & Sponsors Button (ដាក់ខាងក្រោមប៊ូតុងប្រឹក្សា) -->
            <router-link 
              to="/kou-prengpret/sponsors" 
              :class="['sidebar-sponsors-btn', { active: $route.path === '/kou-prengpret/sponsors' || $route.path === '/sponsors' || $route.path === '/partners' }]"
              @click="onNavClick"
            >
              <Handshake size="15" />
              <span>{{ lang === 'km' ? 'ដៃគូសហការ និងឧបត្ថម្ភផ្លូវការ' : 'Our Partners & Sponsors' }}</span>
            </router-link>
          </div>
        </div>

        <!-- Institutional President Info Box -->
        <div class="sidebar-card">
          <div class="sidebar-card-header">
            <UserCheck size="16" style="flex-shrink: 0;" />
            <h4>{{ lang === 'km' ? 'អគ្គនាយិកា' : 'President' }}</h4>
          </div>
          <div class="sidebar-card-body president-widget">
            <img 
              :src="presidentImg" 
              :alt="lang === 'km' ? 'លោកស្រី  ចាន់ ដាវី' : 'Ms. Chan Davy'" 
              class="president-avatar"
              loading="lazy"
            />
            <h5 class="president-name">{{ lang === 'km' ? 'លោកស្រី  ចាន់ ដាវី' : 'Ms. Chan Davy' }}</h5>
            <p class="president-title">{{ lang === 'km' ? 'អគ្គនាយិកា គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា' : 'President, KouPrenGPret Harmony Development Center' }}</p>
            <p class="president-quote">
              {{ lang === 'km' 
                ? '«ស្វាមីភរិយារឹងមាំ អាជីពរីកចម្រើន គ្រួសាររុងរឿង និងសហគមន៍មានសុខដុមរមនា»' 
                : '“Strong Couples, Thriving Careers, Prosperous Families, and Harmonious Communities.”' }}
            </p>
            <router-link to="/overview/president" class="read-more-link" @click="onNavClick">
              <span>{{ lang === 'km' ? 'អានសារស្វាគមន៍ទាំងស្រុង' : "Read Full Message" }}</span>
              <ArrowRight size="13" />
            </router-link>
          </div>
        </div>

        <!-- Quick Consultation Card -->
        <div class="sidebar-card help-card">
          <div class="help-card-inner">
            <div class="help-icon-badge">
              <HelpCircle size="24" class="help-icon" />
            </div>
            <h5 class="help-title">{{ lang === 'km' ? 'ត្រូវការការប្រឹក្សា?' : 'Need Guidance?' }}</h5>
            <p class="help-desc">{{ lang === 'km' ? 'ក្រុមអ្នកជំនាញរបស់យើងរង់ចាំជួយលោកអ្នករៀងរាល់ថ្ងៃធ្វើការ' : 'Our expert team is here to support your journey every weekday' }}</p>
            <button 
              type="button"
              @click="openConsultation" 
              class="sidebar-action-btn"
            >
              <Send size="14" class="btn-send-icon" />
              <span>{{ lang === 'km' ? 'ទំនាក់ទំនងឥឡូវនេះ' : 'Contact Now' }}</span>
            </button>
          </div>
        </div>
      </div>

      <!-- 5. Compact Bottom Actions Bar -->
      <div class="drawer-bottom-actions">
        <button @click="openConsultation" class="drawer-apply-btn">
          <Send size="13" />
          <span>{{ lang === 'km' ? 'ដាក់ពាក្យស្នើសុំប្រឹក្សា' : 'Apply Now' }}</span>
        </button>
        <a :href="'tel:' + t.brand.hotline.split('/')[0].trim()" class="drawer-hotline-btn">
          <Phone size="13" />
          <span>{{ t.brand.hotline.split('/')[0].trim() }}</span>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useLanguage } from '../../composables/useLanguage';
import { useMobileNav } from '../../composables/useMobileNav';
import logoImg from '@/assets/images/logo/logo.png';
import presidentImg from '@/assets/president.webp';
import {
  X,
  Search,
  Menu,
  Home,
  Award,
  Columns,
  Sparkles,
  Globe,
  Building,
  BedDouble,
  Package,
  Activity,
  ShoppingBag,
  Calendar,
  GraduationCap,
  ChevronDown,
  UserCheck,
  ArrowRight,
  HelpCircle,
  Send,
  Phone,
  Store,
  Handshake
} from 'lucide-vue-next';

const { t, lang, setLanguage, openInquiryModal } = useLanguage();
const { isDrawerOpen, closeDrawer } = useMobileNav();
const route = useRoute();

const searchFilter = ref('');

const isSectionActive = (sectionKey) => {
  const path = route.path;
  switch (sectionKey) {
    case 'overview':
      return path.startsWith('/overview');
    case 'biography':
      return path.startsWith('/overview/biography') || path.startsWith('/overview/board-biography') || path.startsWith('/overview/founder-biography');
    case 'pillars':
      return path.startsWith('/pillars');
    case 'services':
      return path.startsWith('/services') || path.startsWith('/revenue');
    case 'recognition':
      return path.startsWith('/recognition');
    case 'facilities':
      return path.startsWith('/facilities') &&
        !path.startsWith('/facilities/restaurant-cafe/cc-mart') &&
        !path.startsWith('/facilities/restaurant-cafe/malisrout');
    case 'lotusPond':
      return path.startsWith('/facilities/restaurant-cafe/lotus-pond');
    case 'retail':
    case 'lotusPondRetail':
      return path.startsWith('/facilities/restaurant-cafe/cc-mart') ||
             path.startsWith('/facilities/restaurant-cafe/malisrout');
    case 'accommodation':
      return path.startsWith('/accommodation');
    case 'packages':
      return path.startsWith('/packages');
    case 'weddingPackages':
      return path.startsWith('/packages/micro-wedding') || 
             path.startsWith('/packages/a-phear-pi-phea') || 
             path.startsWith('/packages/large-wedding') || 
             path.startsWith('/packages/macro-wedding');
    case 'harmonyPackages':
      return path.startsWith('/packages/mean-sambok') || 
             path.startsWith('/packages/liberation') || 
             path.startsWith('/packages/transforming-lives');
    case 'kouActivities':
      return path.startsWith('/kou-prengpret');
    case 'kouRoleModels':
      return path === '/kou-prengpret/activities' || path.startsWith('/kou-prengpret/role-models') || path.startsWith('/kou-prengpret/senior') || path.startsWith('/kou-prengpret/junior');
    case 'merchandise':
      return path.startsWith('/merchandise') || path.startsWith('/products');
    case 'events':
      return path.startsWith('/events');
    case 'mou':
      return path.startsWith('/events/mou');
    case 'training':
      return path.startsWith('/training') || path.startsWith('/resource-center') || path.startsWith('/workshops');
    default:
      return false;
  }
};

const openSections = ref({
  overview: isSectionActive('overview'),
  biography: isSectionActive('biography'),
  pillars: isSectionActive('pillars'),
  services: isSectionActive('services'),
  recognition: isSectionActive('recognition'),
  facilities: isSectionActive('facilities'),
  lotusPond: isSectionActive('lotusPond'),
  lotusPondRetail: isSectionActive('lotusPondRetail'),
  retail: isSectionActive('retail'),
  accommodation: isSectionActive('accommodation'),
  packages: isSectionActive('packages'),
  weddingPackages: isSectionActive('weddingPackages') || isSectionActive('packages'),
  harmonyPackages: isSectionActive('harmonyPackages') || isSectionActive('packages'),
  kouActivities: isSectionActive('kouActivities'),
  kouRoleModels: isSectionActive('kouRoleModels') || isSectionActive('kouActivities'),
  merchandise: isSectionActive('merchandise'),
  events: isSectionActive('events'),
  mou: isSectionActive('mou') || isSectionActive('events'),
  training: isSectionActive('training')
});

const toggleSection = (sectionKey) => {
  openSections.value[sectionKey] = !openSections.value[sectionKey];
  if (sectionKey === 'packages' && openSections.value.packages) {
    openSections.value.weddingPackages = true;
    openSections.value.harmonyPackages = true;
  }
  if (sectionKey === 'kouActivities' && openSections.value.kouActivities) {
    openSections.value.kouRoleModels = true;
  }
};

const isSectionOpen = (sectionKey) => {
  if (searchFilter.value.trim()) {
    return matchesSection(sectionKey);
  }
  return !!openSections.value[sectionKey];
};

const updateActiveSectionFromRoute = () => {
  const path = route.path;
  if (path.startsWith('/overview')) {
    openSections.value.overview = true;
    if (path.startsWith('/overview/biography') || path.startsWith('/overview/board-biography') || path.startsWith('/overview/founder-biography')) {
      openSections.value.biography = true;
    }
  }
  if (path.startsWith('/pillars')) openSections.value.pillars = true;
  if (path.startsWith('/services') || path.startsWith('/revenue')) openSections.value.services = true;
  if (path.startsWith('/recognition')) openSections.value.recognition = true;
  if (path.startsWith('/facilities/restaurant-cafe/cc-mart') || path.startsWith('/facilities/restaurant-cafe/malisrout')) {
    openSections.value.retail = true;
  } else if (path.startsWith('/facilities')) {
    openSections.value.facilities = true;
    if (path.startsWith('/facilities/restaurant-cafe/lotus-pond')) {
      openSections.value.lotusPond = true;
    }
  }
  if (path.startsWith('/accommodation')) openSections.value.accommodation = true;
  if (path.startsWith('/packages')) {
    openSections.value.packages = true;
    if (path.startsWith('/packages/micro-wedding') || path.startsWith('/packages/a-phear-pi-phea') || path.startsWith('/packages/large-wedding') || path.startsWith('/packages/macro-wedding')) {
      openSections.value.weddingPackages = true;
    }
    if (path.startsWith('/packages/mean-sambok') || path.startsWith('/packages/liberation') || path.startsWith('/packages/transforming-lives')) {
      openSections.value.harmonyPackages = true;
    }
  }
  if (path.startsWith('/kou-prengpret')) {
    openSections.value.kouActivities = true;
    if (path.startsWith('/kou-prengpret/activities') || path.startsWith('/kou-prengpret/role-models') || path.startsWith('/kou-prengpret/senior') || path.startsWith('/kou-prengpret/junior')) {
      openSections.value.kouRoleModels = true;
    }
  }
  if (path.startsWith('/events')) {
    openSections.value.events = true;
    if (path.startsWith('/events/mou')) {
      openSections.value.mou = true;
    }
  }
  if (path.startsWith('/merchandise') || path.startsWith('/products')) openSections.value.merchandise = true;
  if (path.startsWith('/training') || path.startsWith('/resource-center') || path.startsWith('/workshops')) openSections.value.training = true;
};

watch(() => route.path, () => {
  updateActiveSectionFromRoute();
}, { immediate: true });

const onNavClick = () => {
  closeDrawer();
};

const openConsultation = () => {
  closeDrawer();
  openInquiryModal();
};

const matchesSection = (section) => {
  if (!searchFilter.value) return true;
  const q = searchFilter.value.toLowerCase().trim();
  const sectionKeywords = {
    overview: 'overview ទិដ្ឋភាពទូទៅ អំពី ប្រធាន គោលបំណង vmg គុណតម្លៃ ប្រវត្តិ ទីតាំង រចនាសម្ព័ន្ធ why hdc president purpose mission values history structure biography ជីវប្រវត្តិ និមិត្តសញ្ញា logo csr',
    pillars: 'pillars សសរស្ដម្ភ គូជីវិត priceless couples អាជីព great careers គ្រួសារ wonderful families',
    services: 'services revenue សេវាកម្ម សសរស្តម្ភសេវាកម្មសំខាន់ៗទាំង ៥ coaching counselling ប្រឹក្សា recruitment capacity building matchmaking ផ្គូផ្គង networking events បណ្តាញ',
    recognition: 'recognition ទទួលស្គាល់ national international កិច្ចសហការ ជាតិ អន្តរជាតិ collaboration',
    facilities: 'facilities ហេដ្ឋារចនាសម្ព័ន្ធ កោះស្លាកែត koh slaket pool gym swimming restaurant សាលប្រជុំ meeting harmony hall សាលសុខដុមរមនា lertek លឺទឹក cafe ស្ទូឌីយោ shore lotus pond komping pouy bokleak cc mart malisrout ម្លិះរួត recording studio twin columns ផ្ទះឈើ wellness',
    lotusPond: 'lotus pond ស្រះឈូក cc mart ម៉ាត c&c malisrout ម្លិះរួត restaurant ភោជនីយដ្ឋាន retail ការលក់រាយ លក់រាយ',
    retail: 'retail ការលក់រាយ លក់រាយ cc mart ម៉ាត c&c malisrout ម្លិះរួត store',
    lotusPondRetail: 'retail ការលក់រាយ លក់រាយ cc mart ម៉ាត c&c malisrout ម្លិះរួត',
    accommodation: 'accommodation ការស្នាក់នៅ ផ្ទះខ្មែរ ផ្ទះលង្វែក ផ្ទះឈីក ផ្ទះជប៉ុន ផ្ទះបារាំង ផ្ទះកូនកំលោះ តង់ groom tens room khmer longvek chic japanese french villa room suite',
    packages: 'packages កញ្ចប់ផលិតផល wedding micro small large macro grand mean sambok liberation អាពាហ៍ពិពាហ៍',
    kouActivities: 'kou prengpret គូព្រេងព្រឹទ្ធ សកម្មភាព activities role models គំរូ senior junior new couples ថ្មីៗ workshops training បណ្តុះបណ្តាល',
    kouRoleModels: 'role models គូព្រេងព្រឹទ្ធគំរូ senior junior',
    merchandise: 'merchandise products ទំនិញ ទំនិញអនុស្សាវរីយ៍ hdc',
    events: 'events កម្មវិធីធំៗ ខាងមុខ upcoming announcements សេចក្តីជូនដំណឹង',
    training: 'training education public resources បណ្តុះបណ្តាលសាធារណជន ធនធាន resource center'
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
  width: 320px;
  max-width: 86vw;
  background: #f8fafc;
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
  padding: 10px 12px;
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
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #ffffff;
  padding: 1px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
  flex-shrink: 0;
}

.drawer-brand-info h4 {
  font-family: var(--font-khmer-title);
  color: #ffea79;
  font-size: 0.9rem;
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
  font-size: 0.72rem;
  color: #cbd5e1;
  line-height: 1.25;
  display: block;
  letter-spacing: normal !important;
}

.drawer-close-btn {
  background: rgba(255, 255, 255, 0.12);
  border: none;
  border-radius: 50%;
  width: 28px;
  height: 28px;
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
  padding: 6px 10px;
  background: #ffffff;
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
  padding: 5px 6px;
  border-radius: 4px;
  border: none;
  background: transparent;
  color: #475569;
  font-size: 0.76rem;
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

/* Search Box */
.drawer-search-box {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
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
  border-radius: 6px;
  padding: 5px 8px;
  font-size: 0.8rem;
  font-family: inherit;
  outline: none;
  background: #f8fafc;
  height: 30px;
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
  padding: 8px 8px 16px;
  background: #f4f7fb;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

/* Sidebar Card (Matching LeftSidebar) */
.sidebar-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 4px rgba(0, 45, 92, 0.05);
}

.nav-sidebar-box {
  border-top: 3px solid var(--accent-gold);
}

.sidebar-card-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 12px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  color: var(--primary-blue);
  font-weight: 700;
  font-size: 0.88rem;
}

.sidebar-card-header h4 {
  margin: 0;
  font-size: 0.88rem;
  font-weight: 700;
}

.nav-header-title {
  white-space: nowrap;
  font-size: 0.86rem;
  font-weight: 700;
  letter-spacing: 0.2px;
  overflow: hidden;
  text-overflow: ellipsis;
}

.nav-body-padding {
  padding: 6px 0;
}

/* Home Link */
.sidebar-primary-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 12px;
  margin: 3px 8px;
  border-radius: 6px;
  font-size: 0.88rem;
  color: var(--text-main, #1e293b);
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 45, 92, 0.04);
  transition: all 0.2s ease;
}

.sidebar-primary-link span {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.home-sidebar-link {
  background: #ffffff;
  color: var(--primary-blue);
}

.sidebar-primary-link:hover,
.sidebar-primary-link.active,
.sidebar-primary-link.router-link-exact-active {
  background: var(--primary-blue);
  color: #ffffff;
  padding-left: 16px;
}

.sidebar-primary-link:hover .link-icon,
.sidebar-primary-link.active .link-icon,
.sidebar-primary-link.router-link-exact-active .link-icon {
  color: var(--accent-gold);
}

.link-icon,
.acc-icon {
  color: var(--accent-gold-dark, #a88132);
  flex-shrink: 0;
}

/* Accordion Sections */
.sidebar-accordion {
  display: flex;
  flex-direction: column;
}

.nav-group-section {
  margin: 4px 8px 6px;
  background: #ffffff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 45, 92, 0.04);
  border: 1px solid #f1f5f9;
}

.nav-group-header {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 9px 10px;
  font-family: inherit;
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--primary-blue);
  background: #f8fafc;
  border: none;
  cursor: pointer;
  text-align: left;
  transition: all 0.2s ease;
  user-select: none;
}

.nav-group-header:hover {
  background: #e0f2fe;
  color: var(--primary-dark);
}

.nav-group-header.is-open {
  background: #eef6fc;
  color: var(--primary-dark);
}

.nav-group-header.is-active {
  color: var(--primary-dark);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex: 1;
}

.group-title-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 0.86rem;
  font-weight: 700;
  line-height: 1.3;
}

.acc-chevron {
  color: #94a3b8;
  transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1), color 0.2s ease;
  flex-shrink: 0;
}

.acc-chevron.rotated {
  transform: rotate(180deg);
  color: var(--accent-gold-dark, #a88132);
}

/* Smooth Accordion Transition */
.accordion-enter-active,
.accordion-leave-active {
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  max-height: 800px;
  overflow: hidden;
  opacity: 1;
}

.accordion-enter-from,
.accordion-leave-to {
  max-height: 0;
  opacity: 0;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  overflow: hidden;
}

.nav-group-items {
  background: #ffffff;
  padding: 4px 6px 6px 6px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  border-top: 1px solid #f1f5f9;
}

.acc-sub-link {
  padding: 7px 8px 7px 16px;
  font-size: 0.82rem;
  color: #475569;
  border-radius: 4px;
  transition: all 0.15s ease;
  display: block;
  position: relative;
  line-height: 1.45;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-decoration: none;
}

.acc-sub-link::before {
  content: "•";
  position: absolute;
  left: 6px;
  top: 50%;
  transform: translateY(-50%);
  color: #94a3b8;
  font-size: 0.9rem;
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

/* Nested Sub-group (Mobile) */
.nested-sub-section {
  margin: 2px 0;
  border-radius: 4px;
}

.nested-sub-header {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 7px 8px 7px 16px;
  font-family: inherit;
  font-size: 0.82rem;
  font-weight: 600;
  color: #475569;
  background: transparent;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  text-align: left;
  transition: all 0.15s ease;
  position: relative;
}

.nested-sub-header::before {
  content: "•";
  position: absolute;
  left: 6px;
  top: 50%;
  transform: translateY(-50%);
  color: #94a3b8;
  font-size: 0.9rem;
}

.nested-sub-header:hover {
  background: #f1f5f9;
  color: var(--primary-blue, #002d5c);
}

.nested-sub-header.is-open {
  background: #f8fafc;
  color: var(--primary-blue, #002d5c);
  font-weight: 700;
}

.nested-sub-header.is-active {
  color: var(--accent-red);
}

.nested-sub-header-wrap {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 4px;
  position: relative;
  transition: all 0.15s ease;
}

.nested-sub-header-wrap::before {
  content: "•";
  position: absolute;
  left: 6px;
  top: 50%;
  transform: translateY(-50%);
  color: #94a3b8;
  font-size: 0.9rem;
}

.nested-sub-header-wrap:hover {
  background: #f1f5f9;
}

.nested-sub-header-wrap.is-open {
  background: #f8fafc;
}

.nested-sub-header-link {
  flex: 1;
  min-width: 0;
  padding: 7px 4px 7px 16px;
  font-family: inherit;
  font-size: 0.82rem;
  font-weight: 600;
  color: #475569;
  text-decoration: none;
  transition: color 0.15s ease;
  display: flex;
  align-items: center;
}

.nested-sub-header-link:hover {
  color: var(--primary-blue, #002d5c);
}

.nested-sub-header-wrap.is-active .nested-sub-header-link,
.nested-sub-header-link.router-link-exact-active {
  color: var(--accent-red);
  font-weight: 700;
}

.nested-sub-header-wrap.is-active::before {
  color: var(--accent-red);
}

.nested-chevron-toggle {
  background: transparent;
  border: none;
  padding: 7px 8px 7px 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
}

.nested-chevron-toggle:hover {
  background: rgba(0, 0, 0, 0.04);
}

.nested-sub-header.is-active::before {
  color: var(--accent-red);
}

.nested-header-left {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex: 1;
}

.nested-title-text {
  font-size: 0.82rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.nested-chevron {
  color: #94a3b8;
  transition: transform 0.2s ease;
  flex-shrink: 0;
}

.nested-chevron.rotated {
  transform: rotate(180deg);
  color: var(--accent-gold-dark, #a88132);
}

.nested-group-items {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 3px 0 4px 10px;
  border-left: 2px solid #e2e8f0;
  margin-left: 18px;
}

.acc-nested-link {
  padding: 6px 8px 6px 12px;
  font-size: 0.78rem;
  color: #64748b;
  border-radius: 4px;
  text-decoration: none;
  transition: all 0.15s ease;
  line-height: 1.45;
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  position: relative;
}

.acc-nested-link::before {
  content: "–";
  position: absolute;
  left: 3px;
  top: 50%;
  transform: translateY(-50%);
  color: #cbd5e1;
}

.acc-nested-link:hover {
  color: var(--accent-red);
  background: #f8fafc;
  padding-left: 15px;
}

.acc-nested-link.router-link-exact-active,
.acc-nested-link.active {
  color: var(--accent-red);
  font-weight: 600;
  background: #f1f5f9;
}

/* Deep-nested Retail Sub-Accordion (Mobile) */
.deep-nested-sub-section {
  margin: 1px 0;
  border-radius: 4px;
}

.deep-nested-sub-header {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 6px 8px 6px 12px;
  font-family: inherit;
  font-size: 0.78rem;
  font-weight: 600;
  color: #475569;
  background: transparent;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  text-align: left;
  transition: all 0.15s ease;
  position: relative;
  line-height: 1.45;
}

.deep-nested-sub-header::before {
  content: "–";
  position: absolute;
  left: 3px;
  top: 50%;
  transform: translateY(-50%);
  color: #cbd5e1;
}

.deep-nested-sub-header:hover {
  color: var(--accent-red);
  background: #f8fafc;
}

.deep-nested-sub-header.is-open {
  background: #f8fafc;
  color: var(--primary-blue, #002d5c);
  font-weight: 700;
}

.deep-nested-sub-header.is-active {
  color: var(--accent-red);
  font-weight: 600;
}

.deep-nested-sub-header.is-active::before {
  color: var(--accent-red);
}

.deep-nested-title {
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.deep-nested-chevron {
  color: #94a3b8;
  transition: transform 0.2s ease;
  flex-shrink: 0;
}

.deep-nested-chevron.rotated {
  transform: rotate(180deg);
  color: var(--accent-gold-dark, #a88132);
}

.deep-nested-group-items {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 2px 0 3px 8px;
  border-left: 2px solid #e2e8f0;
  margin-left: 10px;
}

.acc-deep-nested-link {
  padding: 5px 8px 5px 12px;
  font-size: 0.76rem;
  color: #64748b;
  border-radius: 4px;
  text-decoration: none;
  transition: all 0.15s ease;
  line-height: 1.45;
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  position: relative;
}

.acc-deep-nested-link::before {
  content: "•";
  position: absolute;
  left: 3px;
  top: 50%;
  transform: translateY(-50%);
  color: #cbd5e1;
  font-size: 0.7rem;
}

.acc-deep-nested-link:hover {
  color: var(--accent-red);
  background: #f8fafc;
  padding-left: 14px;
}

.acc-deep-nested-link.router-link-exact-active,
.acc-deep-nested-link.active {
  color: var(--accent-red);
  font-weight: 600;
  background: #f1f5f9;
}

.acc-deep-nested-link.router-link-exact-active::before,
.acc-deep-nested-link.active::before {
  color: var(--accent-red);
}


/* Consultation Application Button */
.sidebar-apply-btn {
  margin: 10px 8px 4px;
  background: var(--accent-red);
  color: #fff;
  font-weight: 700;
  font-size: 0.82rem;
  padding: 9px 8px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: calc(100% - 16px);
  box-shadow: 0 2px 6px rgba(163, 29, 29, 0.4);
  transition: all 0.2s ease;
  border: none;
  cursor: pointer;
  white-space: nowrap;
}

.sidebar-apply-btn:hover {
  background: var(--accent-red-hover);
}

.sidebar-sponsors-btn {
  margin: 4px 8px 10px;
  background: linear-gradient(135deg, #0f4c81 0%, #1e3a8a 100%);
  color: #fff !important;
  font-weight: 700;
  font-size: 0.82rem;
  padding: 9px 8px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: calc(100% - 16px);
  box-shadow: 0 2px 6px rgba(15, 76, 129, 0.3);
  transition: all 0.2s ease;
  text-decoration: none;
  white-space: nowrap;
}

.sidebar-sponsors-btn:hover {
  background: linear-gradient(135deg, #135997 0%, #172554 100%);
  transform: translateY(-1px);
  box-shadow: 0 4px 10px rgba(15, 76, 129, 0.4);
}

.sidebar-sponsors-btn.active {
  background: #c59b27;
  color: #fff !important;
  box-shadow: 0 2px 6px rgba(197, 155, 39, 0.4);
}

/* President Widget */
.president-widget {
  text-align: center;
  padding: 14px 12px;
}

.president-avatar {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  object-fit: cover;
  margin: 0 auto 8px;
  border: 3px solid var(--accent-gold);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.president-name {
  font-size: 0.9rem;
  font-weight: 700;
  color: #063158;
  margin: 0 0 2px 0;
}

.president-title {
  font-size: 0.74rem;
  color: #64748b;
  margin: 0 0 8px 0;
  line-height: 1.35;
}

.president-quote {
  font-size: 0.78rem;
  font-style: italic;
  color: #334155;
  line-height: 1.45;
  margin: 0 0 8px 0;
}

.read-more-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 4px;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--primary-blue);
  text-decoration: underline;
}

/* Quick Consultation Help Card */
.help-card {
  background: radial-gradient(circle at 50% 12%, #143e69 0%, #08213d 100%);
  color: #fff;
  border: 1px solid rgba(212, 175, 55, 0.4);
  border-top: 3px solid var(--accent-gold);
  border-radius: 8px;
  box-shadow: 0 6px 18px rgba(6, 26, 49, 0.2);
  overflow: hidden;
  position: relative;
}

.help-card-inner {
  padding: 18px 14px;
  text-align: center;
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.help-icon-badge {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.22) 0%, rgba(212, 175, 55, 0.06) 100%);
  border: 1.5px solid rgba(212, 175, 55, 0.6);
  box-shadow: 0 0 16px rgba(212, 175, 55, 0.28);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
}

.help-icon {
  color: #f7d57f;
}

.help-title {
  color: #f7d57f;
  font-size: 0.96rem;
  font-weight: 700;
  margin: 0 0 6px 0;
  line-height: 1.35;
}

.help-desc {
  font-size: 0.78rem;
  color: #e2e8f0;
  line-height: 1.5;
  margin: 0 0 12px 0;
}

.sidebar-action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background: linear-gradient(135deg, #e5be4f 0%, #b8860b 100%);
  color: #071e36;
  font-weight: 700;
  font-size: 0.82rem;
  padding: 8px 14px;
  border-radius: 6px;
  width: 100%;
  border: 1px solid rgba(255, 255, 255, 0.3);
  cursor: pointer;
  box-shadow: 0 3px 10px rgba(212, 175, 55, 0.3);
}

.btn-send-icon {
  transition: transform 0.2s ease;
}

/* Compact Bottom Actions Bar */
.drawer-bottom-actions {
  padding: 8px 10px;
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
  font-size: 0.76rem;
  font-weight: 700;
  padding: 7px 6px;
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
  font-size: 0.74rem;
  font-weight: 600;
  padding: 7px 6px;
  border-radius: 5px;
  text-decoration: none;
  border: 1px solid #cbd5e1;
  white-space: nowrap;
}

.drawer-hotline-btn:active {
  background: #e2e8f0;
}
</style>


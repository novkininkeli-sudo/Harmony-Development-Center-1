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

        <!-- Navigation Directory (Collapsible Accordion) -->
        <div class="sidebar-accordion">
          <!-- 1. Overview -->
          <div class="nav-group-section">
            <button 
              type="button" 
              class="nav-group-header" 
              :class="{ 'is-open': openSections.overview, 'is-active': isSectionActive('overview') }"
              @click="toggleSection('overview')"
              :aria-expanded="openSections.overview"
            >
              <div class="header-left">
                <Award size="15" class="acc-icon" />
                <span class="group-title-text">{{ lang === 'km' ? 'ទិដ្ឋភាពទូទៅ' : 'Overview' }}</span>
              </div>
              <ChevronDown size="14" class="acc-chevron" :class="{ 'rotated': openSections.overview }" />
            </button>
            <transition name="accordion">
              <div v-show="openSections.overview" class="nav-group-items">
                <router-link to="/overview/at-a-glance" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'ស្វែងយល់ក្នុងមួយភ្លែត' : 'At a Glance' }}</span>
                </router-link>
                <router-link to="/overview/logo" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'អត្ថន័យនៃនិមិត្តសញ្ញា' : 'Our Logo & Its Meaning' }}</span>
                </router-link>
                <router-link to="/overview/president" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'សារស្វាគមន៍របស់អគ្គនាយិកា' : "President’s Message" }}</span>
                </router-link>
                <router-link to="/overview/purpose" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'គោលបំណងរបស់យើង' : 'Our Purposes' }}</span>
                </router-link>
                <router-link to="/overview/vmg" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'ចក្ខុវិស័យ បេសកកម្ម និងគោលដៅ' : 'Vision, Mission & Goals' }}</span>
                </router-link>
                <router-link to="/overview/csr" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'ទំនួលខុសត្រូវសង្គម (CSR)' : 'Corporate Social Responsibility (CSR)' }}</span>
                </router-link>
                <router-link to="/overview/core-values" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'គុណតម្លៃស្នូល' : 'Our Core Values' }}</span>
                </router-link>
                <router-link to="/overview/history-location" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'ប្រវត្តិ និងទីតាំង' : 'Our History & Location' }}</span>
                </router-link>
                <router-link to="/overview/structure" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'រចនាសម្ព័ន្ធដឹកនាំ' : 'Organizational Structure' }}</span>
                </router-link>
                <router-link to="/overview/why-hdc" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'ហេតុអ្វីជ្រើសរើស គូព្រេងព្រឹទ្ធ?' : 'Why Choose KouPrenGPret?' }}</span>
                </router-link>
                <router-link to="/overview/why-exist" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'ហេតុអ្វី KouPrenGPret & HDC កកើតឡើង?' : 'Why Do KouPrenGPret and HDC Exist?' }}</span>
                </router-link>
                <!-- 1.11 Biography of Founder & Board of Directors with Child Members -->
                <div class="nested-sub-section">
                  <div 
                    class="nested-sub-header-wrap" 
                    :class="{ 'is-open': openSections.biography, 'is-active': isSectionActive('biography') }"
                  >
                    <router-link 
                      to="/overview/biography" 
                      class="nested-sub-header-link"
                    >
                      <span class="nested-title-text">{{ lang === 'km' ? 'ជីវប្រវត្តិស្ថាបនិក និងក្រុមប្រឹក្សាភិបាល' : 'Biography of Board Founder' }}</span>
                    </router-link>
                    <button 
                      type="button" 
                      class="nested-chevron-toggle"
                      @click.stop.prevent="toggleSection('biography')"
                      :aria-expanded="openSections.biography"
                      :title="lang === 'km' ? 'ពង្រីក/បង្រួម' : 'Expand/Collapse'"
                    >
                      <ChevronDown size="12" class="nested-chevron" :class="{ 'rotated': openSections.biography }" />
                    </button>
                  </div>
                  <transition name="accordion">
                    <div v-show="openSections.biography" class="nested-group-items">
                      <router-link 
                        to="/overview/biography/founder" 
                        :class="['acc-nested-link', { active: $route.path === '/overview/biography' || $route.path === '/overview/biography/founder' }]"
                      >
                        <span>{{ lang === 'km' ? 'ស្ថាបនិក និងប្រធានក្រុមប្រឹក្សាភិបាល' : 'Founder & Chairman' }}</span>
                      </router-link>
                      <router-link 
                        to="/overview/biography/co-founder-president" 
                        :class="['acc-nested-link', { active: $route.path === '/overview/biography/co-founder-president' || $route.path === '/overview/biography/president' }]"
                      >
                        <span>{{ lang === 'km' ? 'សហស្ថាបនិក និងអគ្គនាយិកា' : 'Co-Founder & President' }}</span>
                      </router-link>
                      <router-link 
                        to="/overview/biography/board-senior-business-advisor" 
                        :class="['acc-nested-link', { active: $route.path === '/overview/biography/board-senior-business-advisor' }]"
                      >
                        <span>{{ lang === 'km' ? 'សមាជិកក្រុមប្រឹក្សាភិបាល និងទីប្រឹក្សាជាន់ខ្ពស់ផ្នែកធុរកិច្ច' : 'Board & Senior Business Advisor' }}</span>
                      </router-link>
                      <!-- Hidden per request: Board & Legal Advisor (H.E. Sary Bothchakrya)
                      <router-link 
                        to="/overview/biography/board-legal-advisor" 
                        :class="['acc-nested-link', { active: $route.path === '/overview/biography/board-legal-advisor' }]"
                      >
                        <span>{{ lang === 'km' ? 'សមាជិកក្រុមប្រឹក្សាភិបាល និងទីប្រឹក្សាច្បាប់' : 'Board & Legal Advisor' }}</span>
                      </router-link>
                      -->
                      <router-link 
                        to="/overview/biography/board-sg-spokesperson" 
                        :class="['acc-nested-link', { active: $route.path === '/overview/biography/board-sg-spokesperson' }]"
                      >
                        <span>{{ lang === 'km' ? 'សមាជិកក្រុមប្រឹក្សាភិបាល និងអគ្គលេខាធិការ' : 'Board & Secretary General' }}</span>
                      </router-link>
                      <router-link 
                        to="/overview/biography/board-ceo" 
                        :class="['acc-nested-link', { active: $route.path === '/overview/biography/board-ceo' }]"
                      >
                        <span>{{ lang === 'km' ? 'សមាជិកក្រុមប្រឹក្សាភិបាល និងនាយិកាប្រតិបត្តិ' : 'Board & CEO' }}</span>
                      </router-link>
                      <router-link 
                        to="/overview/biography/board-director-community-development" 
                        :class="['acc-nested-link', { active: $route.path === '/overview/biography/board-director-community-development' || $route.path === '/overview/biography/board-community-development' }]"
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
          <div class="nav-group-section">
            <button 
              type="button" 
              class="nav-group-header" 
              :class="{ 'is-open': openSections.pillars, 'is-active': isSectionActive('pillars') }"
              @click="toggleSection('pillars')"
              :aria-expanded="openSections.pillars"
            >
              <div class="header-left">
                <Columns size="15" class="acc-icon" />
                <span class="group-title-text">{{ lang === 'km' ? 'សសរស្ដម្ភទាំង ៣' : 'Our Three Main Pillars' }}</span>
              </div>
              <ChevronDown size="14" class="acc-chevron" :class="{ 'rotated': openSections.pillars }" />
            </button>
            <transition name="accordion">
              <div v-show="openSections.pillars" class="nav-group-items">
                <router-link to="/pillars" class="acc-sub-link" exact>
                  <span>{{ lang === 'km' ? 'ទិដ្ឋភាពទូទៅនៃសសរស្ដម្ភទាំង ៣' : 'Overview of 3 Main Pillars' }}</span>
                </router-link>
                <router-link to="/pillars/priceless-couples" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'គូជីវិត' : 'Couple' }}</span>
                </router-link>
                <router-link to="/pillars/great-careers" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'អាជីព' : 'Career' }}</span>
                </router-link>
                <router-link to="/pillars/wonderful-families" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'គ្រួសារ' : 'Family' }}</span>
                </router-link>
              </div>
            </transition>
          </div>

          <!-- 3. Core Service Areas -->
          <div class="nav-group-section">
            <button 
              type="button" 
              class="nav-group-header" 
              :class="{ 'is-open': openSections.services, 'is-active': isSectionActive('services') }"
              @click="toggleSection('services')"
              :aria-expanded="openSections.services"
            >
              <div class="header-left">
                <Sparkles size="15" class="acc-icon" />
                <span class="group-title-text">{{ lang === 'km' ? 'សសរស្តម្ភសេវាកម្មសំខាន់ៗទាំង ៥' : '5 Core Service Areas' }}</span>
              </div>
              <ChevronDown size="14" class="acc-chevron" :class="{ 'rotated': openSections.services }" />
            </button>
            <transition name="accordion">
              <div v-show="openSections.services" class="nav-group-items">
                <router-link to="/services/coaching-counselling" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'ការប្រឹក្សា និងការណែនាំអភិវឌ្ឍជីវិត' : 'Coaching & Counselling' }}</span>
                </router-link>
                <router-link to="/services/capacity-building" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'ការកសាងសមត្ថភាព និងការអប់រំ' : 'Capacity Building & Education' }}</span>
                </router-link>
                 <router-link to="/services/recruitment" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'ការជ្រើសរើសបុគ្គលិក និងការអភិវឌ្ឍទេពកោសល្យ' : 'Recruitment & Talent Development' }}</span>
                </router-link>

                <router-link to="/services/matchmaking" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'ការផ្គូផ្គងគូជីវិត និងការត្រៀមខ្លួនសម្រាប់ទំនាក់ទំនង' : 'Matchmaking & Relationship Preparation' }}</span>
                </router-link>
               
                <router-link to="/services/networking-events" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'បណ្តាញទំនាក់ទំនង និងការរៀបចំព្រឹត្តិការណ៍' : 'Networking & Events' }}</span>
                </router-link>
              </div>
            </transition>
          </div>

          <!-- 4. Recognition -->
          <div class="nav-group-section">
            <button 
              type="button" 
              class="nav-group-header" 
              :class="{ 'is-open': openSections.recognition, 'is-active': isSectionActive('recognition and Co ') }"
              @click="toggleSection('recognition')"
              :aria-expanded="openSections.recognition"
            >
              <div class="header-left">
                <Globe size="15" class="acc-icon" />
                <span class="group-title-text">{{ lang === 'km' ? 'ការទទួលស្គាល់ និងកិច្ចសហប្រតិបត្តិការ' : 'Recognition and Collaboration' }}</span>
              </div>
              <ChevronDown size="14" class="acc-chevron" :class="{ 'rotated': openSections.recognition }" />
            </button>
            <transition name="accordion">
              <div v-show="openSections.recognition" class="nav-group-items">
                <router-link to="/recognition" :class="['acc-sub-link', { active: $route.path === '/recognition' }]">
                  <span>{{ lang === 'km' ? 'ការទទួលស្គាល់' : 'Offical Recognitions & Awards' }}</span>
                </router-link>
                <router-link to="/recognition/national" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'កិច្ចសហការថ្នាក់ជាតិ' : 'National Collaboration' }}</span>
                </router-link>
                <router-link to="/recognition/international" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'កិច្ចសហការថ្នាក់អន្តរជាតិ' : 'International Collaboration' }}</span>
                </router-link>
              </div>
            </transition>
          </div>

          <!-- 5. Facilities -->
          <div class="nav-group-section">
            <button 
              type="button" 
              class="nav-group-header" 
              :class="{ 'is-open': openSections.facilities, 'is-active': isSectionActive('facilities') }"
              @click="toggleSection('facilities')"
              :aria-expanded="openSections.facilities"
            >
              <div class="header-left">
                <Building size="15" class="acc-icon" />
                <span class="group-title-text">{{ lang === 'km' ? 'ហេដ្ឋារចនាសម្ព័ន្ធ' : 'Facilities at Koh Slaket Studios' }}</span>
              </div>
              <ChevronDown size="14" class="acc-chevron" :class="{ 'rotated': openSections.facilities }" />
            </button>
            <transition name="accordion">
              <div v-show="openSections.facilities" class="nav-group-items">
                <router-link to="/facilities/koh-slaket" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'កោះស្លាកែត ស្ទូឌីយោ' : 'Koh Slaket Studios - Overview' }}</span>
                </router-link>
                <router-link to="/facilities/wellness/swimming-pool" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'អាងហែលទឹក និងក្លឹបហាត់ប្រាណ' : 'Swimming Pool & Gym' }}</span>
                </router-link>
                <router-link to="/facilities/restaurant-cafe/the-shore-cafe" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'ហាងកាហ្វេឌឺហ្សរ' : 'The Shore Café' }}</span>
                </router-link>
                <router-link to="/facilities/restaurant-cafe/lotus-pond" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'ភោជនីយដ្ឋានស្រះឈូក' : 'The Lotus Pond Restaurant' }}</span>
                </router-link>
                <router-link to="/facilities/restaurant-cafe/komping-pouy-ler" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'ភោជនីយដ្ឋានកំពីងពួយលើ' : 'Komping Pouy Ler' }}</span>
                </router-link>
                <router-link to="/facilities/restaurant-cafe/komping-pouy-krom" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'ភោជនីយដ្ឋានកំពីងពួយក្រោម' : 'Komping Pouy Krom' }}</span>
                </router-link>
                <router-link to="/facilities/restaurant-cafe/tilean-bokleak" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'ទីលានបុកល័ក្ខ' : 'Tilean Bokleak' }}</span>
                </router-link>
                <router-link to="/facilities/meeting-hall" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'សាលប្រជុំ' : 'Meeting Hall' }}</span>
                </router-link>
                <router-link to="/facilities/recording-studios" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'ស្ទូឌីយោប្រព័ន្ធថតសំឡេង' : 'Sound Recording System Studio' }}</span>
                </router-link>
                <router-link to="/facilities/khmer-wooden-house" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'ផ្ទះឈើខ្មែរ' : 'Khmer Wooden House' }}</span>
                </router-link>
                <router-link to="/facilities/twin-columns" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'សសរភ្លោះ' : 'Twin Columns' }}</span>
                </router-link>
                <router-link to="/facilities/wellness" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'មជ្ឈមណ្ឌលសុខុមាលភាព' : 'Wellness Facilities' }}</span>
                </router-link>
                <router-link to="/facilities/restaurant-cafe/lertek" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'ភោជនីយដ្ឋាន លឺទឹក (LERTEK)' : 'LERTEK' }}</span>
                </router-link>
                <router-link to="/facilities/harmony-hall" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'សាលសុខដុមរមនា (Harmony Hall)' : 'Harmony Hall' }}</span>
                </router-link>
              </div>
            </transition>
          </div>

          <!-- 6. Retail -->
          <div class="nav-group-section">
            <button 
              type="button" 
              class="nav-group-header" 
              :class="{ 'is-open': openSections.retail, 'is-active': isSectionActive('retail') }"
              @click="toggleSection('retail')"
              :aria-expanded="openSections.retail"
            >
              <div class="header-left">
                <Store size="15" class="acc-icon" />
                <span class="group-title-text">{{ lang === 'km' ? 'ការលក់រាយ' : 'Retail' }}</span>
              </div>
              <ChevronDown size="14" class="acc-chevron" :class="{ 'rotated': openSections.retail }" />
            </button>
            <transition name="accordion">
              <div v-show="openSections.retail" class="nav-group-items">
                <router-link 
                  to="/facilities/restaurant-cafe/cc-mart" 
                  :class="['acc-sub-link', { active: $route.path === '/facilities/restaurant-cafe/cc-mart' }]"
                >
                  <span>{{ lang === 'km' ? 'ម៉ាត C&C' : 'C&C Mart' }}</span>
                </router-link>
                <router-link 
                  to="/facilities/restaurant-cafe/malisrout" 
                  :class="['acc-sub-link', { active: $route.path === '/facilities/restaurant-cafe/malisrout' }]"
                >
                  <span>{{ lang === 'km' ? 'រំដួល ម្លិះរួត' : 'Rumdoul Malis Rout' }}</span>
                </router-link>
              </div>
            </transition>
          </div>

          <!-- 7. Accommodation (Replacing Lveng Chan House) -->
          <div class="nav-group-section">
            <button 
              type="button" 
              class="nav-group-header" 
              :class="{ 'is-open': openSections.accommodation, 'is-active': isSectionActive('accommodation') }"
              @click="toggleSection('accommodation')"
              :aria-expanded="openSections.accommodation"
            >
              <div class="header-left">
                <BedDouble size="15" class="acc-icon" />
                <span class="group-title-text">{{ lang === 'km' ? 'ការស្នាក់នៅ' : 'Accommodation' }}</span>
              </div>
              <ChevronDown size="14" class="acc-chevron" :class="{ 'rotated': openSections.accommodation }" />
            </button>
            <transition name="accordion">
              <div v-show="openSections.accommodation" class="nav-group-items">
                <router-link to="/accommodation/khmer-house" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'ផ្ទះខ្មែរ' : 'The Khmer House' }}</span>
                </router-link>
                <router-link to="/accommodation/longvek-house" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'ផ្ទះលង្វែក' : 'The Longvek House' }}</span>
                </router-link>
                <router-link to="/accommodation/chic-house" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'ផ្ទះឈីក' : 'The Chic House' }}</span>
                </router-link>
                <router-link to="/accommodation/japanese-house" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'ផ្ទះជប៉ុន' : 'The Japanese House' }}</span>
                </router-link>
                <router-link to="/accommodation/french-house" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'ផ្ទះបារាំង' : 'The French House' }}</span>
                </router-link>
                <router-link to="/accommodation/grooms-house" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'ផ្ទះកូនកំលោះ' : 'Groom\'s House' }}</span>
                </router-link>
                <router-link to="/accommodation/tens-room" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'តង់' : 'Tent\'s Room' }}</span>
                </router-link>
              </div>
            </transition>
          </div>

          <!-- 8. Product Packages -->
          <div class="nav-group-section">
            <button 
              type="button" 
              class="nav-group-header" 
              :class="{ 'is-open': openSections.packages, 'is-active': isSectionActive('packages') }"
              @click="toggleSection('packages')"
              :aria-expanded="openSections.packages"
            >
              <div class="header-left">
                <Package size="15" class="acc-icon" />
                <span class="group-title-text">{{ lang === 'km' ? 'កញ្ចប់ផលិតផល ' : 'Product Packages' }}</span>
              </div>
              <ChevronDown size="14" class="acc-chevron" :class="{ 'rotated': openSections.packages }" />
            </button>
            <transition name="accordion">
              <div v-show="openSections.packages" class="nav-group-items">
                <!-- 8.1 KouPrenGPret Wedding Packages (Parent) -->
                <div class="nested-sub-section">
                  <button 
                    type="button" 
                    class="nested-sub-header" 
                    :class="{ 'is-open': openSections.weddingPackages, 'is-active': isSectionActive('weddingPackages') }"
                    @click="toggleSection('weddingPackages')"
                    :aria-expanded="openSections.weddingPackages"
                  >
                    <div class="nested-header-left">
                      <span class="nested-title-text">{{ lang === 'km' ? 'កញ្ចប់អាពាហ៍ពិពាហ៍ គូព្រេងព្រឹទ្ធ' : 'KouPrenGPret Wedding Packages' }}</span>
                    </div>
                    <ChevronDown size="12" class="nested-chevron" :class="{ 'rotated': openSections.weddingPackages }" />
                  </button>
                  <transition name="accordion">
                    <div v-show="openSections.weddingPackages" class="nested-group-items">
                      <router-link to="/packages/micro-wedding" class="acc-nested-link">
                        <span>{{ lang === 'km' ? 'មង្គលការខ្នាតតូចបំផុត (Micro)' : 'Micro Wedding' }}</span>
                      </router-link>
                      <router-link to="/packages/a-phear-pi-phea-kou-pren-pret" class="acc-nested-link">
                        <span>{{ lang === 'km' ? 'មង្គលការខ្នាតតូច (Small)' : 'Small Wedding' }}</span>
                      </router-link>
                      <router-link to="/packages/large-wedding" class="acc-nested-link">
                        <span>{{ lang === 'km' ? 'មង្គលការខ្នាតធំ (Large)' : 'Large Wedding' }}</span>
                      </router-link>
                      <router-link to="/packages/macro-wedding" class="acc-nested-link">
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
                    :class="{ 'is-open': openSections.harmonyPackages, 'is-active': isSectionActive('harmonyPackages') }"
                    @click="toggleSection('harmonyPackages')"
                    :aria-expanded="openSections.harmonyPackages"
                  >
                    <div class="nested-header-left">
                      <span class="nested-title-text">{{ lang === 'km' ? 'កញ្ចប់អភិវឌ្ឍន៍សុខដុមរមនា' : 'Harmony Development Package' }}</span>
                    </div>
                    <ChevronDown size="12" class="nested-chevron" :class="{ 'rotated': openSections.harmonyPackages }" />
                  </button>
                  <transition name="accordion">
                    <div v-show="openSections.harmonyPackages" class="nested-group-items">
                      <router-link to="/packages/mean-sambok-tae-rongiea" class="acc-nested-link">
                        <span>{{ lang === 'km' ? 'មានសំបុកតែរងារ' : 'Having a Nest, but Feeling Cold' }}</span>
                      </router-link>
                      <router-link to="/packages/liberation-package" class="acc-nested-link">
                        <span>{{ lang === 'km' ? 'រំដោះខ្លួនចេញពីភាពកំសាក' : 'Free yourself From Cowardice' }}</span>
                      </router-link>
                    </div>
                  </transition>
                </div>
              </div>
            </transition>
          </div>

          <!-- 9. Kou PrenGPret Activities -->
          <div class="nav-group-section">
            <button 
              type="button" 
              class="nav-group-header" 
              :class="{ 'is-open': openSections.kouActivities, 'is-active': isSectionActive('kouActivities') }"
              @click="toggleSection('kouActivities')"
              :aria-expanded="openSections.kouActivities"
            >
              <div class="header-left">
                <Activity size="15" class="acc-icon" />
                <span class="group-title-text">{{ lang === 'km' ? 'សកម្មភាពគូព្រេងព្រឹទ្ធ' : 'KouPrenGPret Activities' }}</span>
              </div>
              <ChevronDown size="14" class="acc-chevron" :class="{ 'rotated': openSections.kouActivities }" />
            </button>
            <transition name="accordion">
              <div v-show="openSections.kouActivities" class="nav-group-items">
                <router-link 
                  to="/kou-prengpret" 
                  :class="['acc-sub-link', { active: $route.path === '/kou-prengpret' }]"
                >
                  <span>{{ lang === 'km' ? 'សាវតា គូព្រេងព្រឹទ្ធ (Our Story)' : 'KouPrenGPret • Our Story' }}</span>
                </router-link>
                <!-- 8.1 Role Model Couples with Child Links (Senior & Junior) -->
                <div class="nested-sub-section">
                  <button 
                    type="button" 
                    class="nested-sub-header" 
                    :class="{ 'is-open': openSections.kouRoleModels, 'is-active': isSectionActive('kouRoleModels') }"
                    @click="toggleSection('kouRoleModels')"
                    :aria-expanded="openSections.kouRoleModels"
                  >
                    <div class="nested-header-left">
                      <span class="nested-title-text">{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធគំរូ' : 'KouPrenGPret Role-Model Couples' }}</span>
                    </div>
                    <ChevronDown size="12" class="nested-chevron" :class="{ 'rotated': openSections.kouRoleModels }" />
                  </button>
                  <transition name="accordion">
                    <div v-show="openSections.kouRoleModels" class="nested-group-items">
                      <router-link 
                        to="/kou-prengpret/activities" 
                        :class="['acc-nested-link', { active: $route.path === '/kou-prengpret/activities' || $route.path === '/kou-prengpret/role-models' || $route.path.startsWith('/kou-prengpret/senior') }]"
                      >
                        <span>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធ Senior' : 'Senior KouPrenGPret' }}</span>
                      </router-link>
                      <router-link 
                        to="/kou-prengpret/junior-couples" 
                        :class="['acc-nested-link', { active: $route.path === '/kou-prengpret/junior-couples' || $route.path.startsWith('/kou-prengpret/junior') }]"
                      >
                        <span>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធ Junior' : 'Junior KouPrenGPret' }}</span>
                      </router-link>
                    </div>
                  </transition>
                </div>
                <router-link 
                  to="/kou-prengpret/new-couples" 
                  :class="['acc-sub-link', { active: $route.path.startsWith('/kou-prengpret/new-couples') }]"
                >
                  <span>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធថ្មីៗ' : 'New Couples of KouPrenGPret ' }}</span>
                </router-link>
                <router-link 
                  to="/kou-prengpret/workshops" 
                  :class="['acc-sub-link', { active: $route.path.startsWith('/kou-prengpret/workshops') || $route.path.startsWith('/kou-prengpret/training') }]"
                >
                  <span>{{ lang === 'km' ? 'សកម្មភាពអប់រំ និងបណ្តុះបណ្តាល' : 'Workshops & Training' }}</span>
                </router-link>
               
              </div>
            </transition>
          </div>

          <!-- 10. HDC Merchandise -->
          <div class="nav-group-section">
            <button 
              type="button" 
              class="nav-group-header" 
              :class="{ 'is-open': openSections.merchandise, 'is-active': isSectionActive('merchandise') }"
              @click="toggleSection('merchandise')"
              :aria-expanded="openSections.merchandise"
            >
              <div class="header-left">
                <ShoppingBag size="15" class="acc-icon" />
                <span class="group-title-text">{{ lang === 'km' ? 'ទំនិញអនុស្សាវរីយ៍ HDC' : 'HDC Merchandise' }}</span>
              </div>
              <ChevronDown size="14" class="acc-chevron" :class="{ 'rotated': openSections.merchandise }" />
            </button>
            <transition name="accordion">
              <div v-show="openSections.merchandise" class="nav-group-items">
               
                <router-link to="/products" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'ទំនិញអនុស្សាវរីយ៍ HDC' : 'HDC Merchandise & Products' }}</span>
                </router-link>
              </div>
            </transition>
          </div>

          <!-- 11. Main Events -->
          <div class="nav-group-section">
            <button 
              type="button" 
              class="nav-group-header" 
              :class="{ 'is-open': openSections.events, 'is-active': isSectionActive('events') }"
              @click="toggleSection('events')"
              :aria-expanded="openSections.events"
            >
              <div class="header-left">
                <Calendar size="15" class="acc-icon" />
                <span class="group-title-text">{{ lang === 'km' ? 'កម្មវិធី' : 'Events' }}</span>
              </div>
              <ChevronDown size="14" class="acc-chevron" :class="{ 'rotated': openSections.events }" />
            </button>
            <transition name="accordion">
              <div v-show="openSections.events" class="nav-group-items">
                <router-link to="/events/main-events" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'កម្មវិធីធំៗប្រចាំឆ្នាំ' : 'Main Events' }}</span>
                </router-link>
                <router-link to="/events/upcoming-events" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'កម្មវិធីខាងមុខ' : 'Upcoming Events' }}</span>
                </router-link>
                <router-link to="/events/announcements" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'សេចក្តីជូនដំណឹង' : 'Announcements' }}</span>
                </router-link>

                <!-- 11.3 MOU with Child Items -->
                <div class="nested-sub-section">
                  <button 
                    type="button" 
                    class="nested-sub-header" 
                    :class="{ 'is-open': openSections.mou, 'is-active': isSectionActive('mou') }"
                    @click="toggleSection('mou')"
                    :aria-expanded="openSections.mou"
                  >
                    <div class="nested-header-left">
                      <span class="nested-title-text">MOU</span>
                    </div>
                    <ChevronDown size="12" class="nested-chevron" :class="{ 'rotated': openSections.mou }" />
                  </button>
                  <transition name="accordion">
                    <div v-show="openSections.mou" class="nested-group-items">
                       <router-link 
                        to="/events/mou/governor-of-mondulkiri" 
                        :class="['acc-nested-link', { active: $route.path === '/events/mou/governor-of-mondulkiri' }]"
                      >
                        <span>Courtesy Visit Governor of Mondulkiri</span>
                      </router-link>
                      <router-link 
                        to="/events/mou/min-of-culture-fine-arts" 
                        :class="['acc-nested-link', { active: $route.path === '/events/mou/min-of-culture-fine-arts' }]"
                      >
                        <span>Ministry of Culture & Fine Arts</span>
                      </router-link>
                      <router-link 
                        to="/events/mou/min-of-info-2025" 
                        :class="['acc-nested-link', { active: $route.path === '/events/mou/min-of-info-2025' }]"
                      >
                        <span>Ministry of Information</span>
                      </router-link>
                      
                      <router-link 
                        to="/events/mou/min-of-info-2022" 
                        :class="['acc-nested-link', { active: $route.path === '/events/mou/min-of-info-2022' }]"
                      >
                        <span>Ministry of Information</span>
                      </router-link>
                     
                    </div>
                  </transition>
                </div>
              </div>
            </transition>
          </div>

          <!-- 12. Public Training & Education (Goal 4 & Goal 5) -->
          <div class="nav-group-section">
            <button 
              type="button" 
              class="nav-group-header" 
              :class="{ 'is-open': openSections.training, 'is-active': isSectionActive('training') }"
              @click="toggleSection('training')"
              :aria-expanded="openSections.training"
            >
              <div class="header-left">
                <GraduationCap size="15" class="acc-icon" />
                <span class="group-title-text">{{ lang === 'km' ? 'បណ្តុះបណ្តាលសាធារណជន' : 'Public Training & Resources' }}</span>
              </div>
              <ChevronDown size="14" class="acc-chevron" :class="{ 'rotated': openSections.training }" />
            </button>
            <transition name="accordion">
              <div v-show="openSections.training" class="nav-group-items">
               
                <router-link to="/resource-center" class="acc-sub-link">
                  <span>{{ lang === 'km' ? 'បណ្ដុះបណ្ដាលសាធារណជន' : 'Public Training & Resources' }}</span>
                </router-link>
              </div>
            </transition>
          </div>

        </div>

        <!-- Consultation Application Call to Action Button -->
        <button 
          type="button"
          @click="openInquiryModal" 
          class="sidebar-apply-btn"
        >
          <Send size="15" />
          <span>{{ lang === 'km' ? 'ដាក់ពាក្យស្នើសុំប្រឹក្សាឥឡូវនេះ' : 'Apply for Consultation' }}</span>
        </button>

        <!-- Our Partners & Sponsors Button (ដាក់ខាងក្រោមប៊ូតុងប្រឹក្សា) -->
        <router-link 
          to="/kou-prengpret/sponsors" 
          :class="['sidebar-sponsors-btn', { active: $route.path === '/kou-prengpret/sponsors' || $route.path === '/sponsors' || $route.path === '/partners' }]"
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
          :alt="lang === 'km' ? 'លោកស្រី  ច័ន្ទ ដាវី' : 'Mrs. Chan Davy'" 
          class="president-avatar"
          loading="lazy"
        />
        <h5 class="president-name">{{ lang === 'km' ? 'លោកស្រី  ច័ន្ទ ដាវី' : 'Ms. Chan Davy' }}</h5>
        <p class="president-title">{{ lang === 'km' ? 'អគ្គនាយិកា គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា' : 'President, KouPrenGPret Harmony Development Center' }}</p>
        <p class="president-quote">
          {{ lang === 'km' 
            ? '«ស្វាមីភរិយារឹងមាំ អាជីពរីកចម្រើន គ្រួសាររុងរឿង និងសហគមន៍មានសុខដុមរមនា»' 
            : '“Strong Couples, Thriving Careers, Prosperous Families, and Harmonious Communities.”' }}
        </p>
        <router-link to="/overview/president" class="read-more-link">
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
          @click="openInquiryModal" 
          class="sidebar-action-btn"
        >
          <Send size="14" class="btn-send-icon" />
          <span>{{ lang === 'km' ? 'ទំនាក់ទំនងឥឡូវនេះ' : 'Contact Now' }}</span>
        </button>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useLanguage } from '../../composables/useLanguage';
import presidentImg from '@/assets/president.webp';
import { 
  Menu,
  Home, 
  Award, 
  Columns, 
  Sparkles, 
  Globe, 
  Building, 
  Package, 
  Activity, 
  HeartHandshake, 
  ShoppingBag, 
  Calendar,
  ChevronDown,
  UserCheck,
  ArrowRight,
  HelpCircle,
  Send,
  BedDouble,
  Utensils,
  GraduationCap,
  Store,
  Handshake
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();
const route = useRoute();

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
    case 'restaurantCafe':
      return path.startsWith('/facilities/restaurant-cafe') &&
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
    case 'events':
      return path.startsWith('/events');
    case 'mou':
      return path.startsWith('/events/mou');
    case 'merchandise':
      return path.startsWith('/merchandise') || path.startsWith('/products');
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
  restaurantCafe: isSectionActive('restaurantCafe'),
  lotusPond: isSectionActive('lotusPond'),
  lotusPondRetail: isSectionActive('lotusPondRetail'),
  retail: isSectionActive('retail'),
  accommodation: isSectionActive('accommodation'),
  packages: isSectionActive('packages'),
  weddingPackages: isSectionActive('weddingPackages') || isSectionActive('packages'),
  harmonyPackages: isSectionActive('harmonyPackages') || isSectionActive('packages'),
  transformingLives: isSectionActive('transformingLives'),
  kouActivities: isSectionActive('kouActivities'),
  kouRoleModels: isSectionActive('kouRoleModels') || isSectionActive('kouActivities'),
  events: isSectionActive('events'),
  mou: isSectionActive('mou') || isSectionActive('events'),
  merchandise: isSectionActive('merchandise'),
  training: isSectionActive('training'),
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
    if (path.startsWith('/facilities/restaurant-cafe')) {
      openSections.value.restaurantCafe = true;
      if (path.startsWith('/facilities/restaurant-cafe/lotus-pond')) {
        openSections.value.lotusPond = true;
      }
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
      openSections.value.transformingLives = true;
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
  padding: 9px 12px;
  margin: 3px 8px;
  border-radius: 6px;
  font-size: 0.9rem;
  color: var(--text-main);
  font-weight: 600;
  border-bottom: none;
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 45, 92, 0.04);
  transition: all 0.2s ease;
  text-decoration: none;
  white-space: nowrap;
}

.sidebar-primary-link span {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.home-sidebar-link {
  background: #ffffff;
  color: var(--primary-blue);
  border-bottom: none;
}

.sidebar-primary-link:hover,
.sidebar-primary-link.active {
  background: var(--primary-blue);
  color: #ffffff;
  padding-left: 18px;
}

.sidebar-primary-link:hover .link-icon,
.sidebar-primary-link.active .link-icon {
  color: var(--accent-gold);
}

/* Child-like active styling if sidebar-primary-link class is retained */
.sidebar-primary-link[href="/products"].active,
.sidebar-primary-link[href="/resource-center"].active {
  background: #f1f5f9 !important;
  color: var(--accent-red) !important;
  font-weight: 600 !important;
  padding-left: 20px !important;
}

.sidebar-primary-link[href="/products"].active .link-icon,
.sidebar-primary-link[href="/resource-center"].active .link-icon {
  color: var(--accent-red) !important;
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

.nav-group-header {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 9px 12px;
  font-family: inherit;
  font-size: 0.94rem;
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
  font-size: 0.92rem;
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
  color: var(--accent-gold-dark);
}

/* Accordion Smooth Transition */
.accordion-enter-active,
.accordion-leave-active {
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  max-height: 600px;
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
  text-decoration: none;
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

/* Nested Sub-group (Restaurant & Café) */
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
  padding: 7px 10px 7px 16px;
  font-family: inherit;
  font-size: 0.88rem;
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
  font-size: 0.95rem;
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
  font-size: 0.95rem;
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
  font-size: 0.88rem;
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
  padding: 7px 10px 7px 6px;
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

.nested-icon {
  color: var(--accent-gold-dark, #a88132);
  flex-shrink: 0;
}

.nested-title-text {
  font-size: 0.88rem;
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
  margin-left: 20px;
}

.acc-nested-link {
  padding: 6px 8px 6px 12px;
  font-size: 0.84rem;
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
  background: #f1f5f9;
  padding-left: 15px;
}

.acc-nested-link.router-link-exact-active,
.acc-nested-link.active {
  color: var(--accent-red);
  font-weight: 700;
  background: #fdf2f2;
}

.acc-nested-link.router-link-exact-active::before,
.acc-nested-link.active::before {
  color: var(--accent-red);
}

/* Deep-nested Retail Sub-Accordion (Lotus Pond) */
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
  font-size: 0.84rem;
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
  color: var(--primary-blue, #002d5c);
  background: #f1f5f9;
}

.deep-nested-sub-header.is-open {
  background: #f8fafc;
  color: var(--primary-blue, #002d5c);
  font-weight: 700;
}

.deep-nested-sub-header.is-active {
  color: var(--accent-red);
  font-weight: 700;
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
  margin-left: 12px;
}

.acc-deep-nested-link {
  padding: 5px 8px 5px 12px;
  font-size: 0.82rem;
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
  font-size: 0.75rem;
}

.acc-deep-nested-link:hover {
  color: var(--accent-red);
  background: #f1f5f9;
  padding-left: 14px;
}

.acc-deep-nested-link.router-link-exact-active,
.acc-deep-nested-link.active {
  color: var(--accent-red);
  font-weight: 700;
  background: #fdf2f2;
}

.acc-deep-nested-link.router-link-exact-active::before,
.acc-deep-nested-link.active::before {
  color: var(--accent-red);
}

.sidebar-apply-btn {
  margin: 12px 8px 6px;
  background: var(--accent-red);
  color: #fff;
  font-weight: 700;
  font-size: 0.86rem;
  padding: 9px 8px;
  border-radius: var(--radius-sm);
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

.sidebar-apply-btn span {
  white-space: nowrap;
  letter-spacing: -0.15px;
}

.sidebar-apply-btn:hover {
  background: var(--accent-red-hover);
  transform: translateY(-1px);
}

.sidebar-sponsors-btn {
  margin: 4px 8px 10px;
  background: linear-gradient(135deg, #0f4c81 0%, #1e3a8a 100%);
  color: #fff !important;
  font-weight: 700;
  font-size: 0.84rem;
  padding: 9px 8px;
  border-radius: var(--radius-sm);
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

.president-widget {
  text-align: center;
  padding: 16px 14px;
}

.president-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  margin: 0 auto 10px;
  border: 3px solid var(--accent-gold);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.president-name {
  font-size: 0.95rem;
  font-weight: 700;
  color: #063158;
  margin-bottom: 2px;
}

.president-title {
  font-size: 0.78rem;
  color: #64748b;
  margin-bottom: 8px;
  line-height: 1.35;
}

.president-quote {
  font-size: 0.82rem;
  font-style: italic;
  color: #334155;
  line-height: 1.45;
  margin-bottom: 8px;
}

.read-more-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 6px;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--primary-blue);
  text-decoration: underline;
}

.help-card {
  background: radial-gradient(circle at 50% 12%, #143e69 0%, #08213d 100%);
  color: #fff;
  border: 1px solid rgba(212, 175, 55, 0.4);
  border-top: 3px solid var(--accent-gold);
  border-radius: var(--radius-md);
  box-shadow: 0 8px 24px rgba(6, 26, 49, 0.22);
  overflow: hidden;
  position: relative;
  margin-top: 4px;
}

.help-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 70px;
  background: radial-gradient(ellipse at top, rgba(212, 175, 55, 0.18), transparent 75%);
  pointer-events: none;
}

.help-card-inner {
  padding: 22px 18px 20px;
  text-align: center;
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.help-icon-badge {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.22) 0%, rgba(212, 175, 55, 0.06) 100%);
  border: 1.5px solid rgba(212, 175, 55, 0.6);
  box-shadow: 0 0 18px rgba(212, 175, 55, 0.28);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease;
}

.help-card:hover .help-icon-badge {
  transform: scale(1.08) rotate(6deg);
  box-shadow: 0 0 24px rgba(212, 175, 55, 0.5);
}

.help-icon {
  color: #f7d57f;
}

.help-title {
  color: #f7d57f;
  font-size: 1.05rem;
  font-weight: 700;
  margin-bottom: 8px;
  letter-spacing: 0.2px;
  line-height: 1.4;
  text-align: center;
}

html[lang="km"] .help-title {
  font-family: var(--font-khmer-title);
  font-size: 1.08rem;
}

html[lang="en"] .help-title {
  font-family: var(--font-eng-title);
}

.help-desc {
  font-size: 0.84rem;
  color: #e2e8f0;
  line-height: 1.6;
  margin-bottom: 16px;
  text-align: center;
  padding: 0 4px;
}

.sidebar-action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: linear-gradient(135deg, #e5be4f 0%, #b8860b 100%);
  color: #071e36;
  font-weight: 700;
  font-size: 0.88rem;
  padding: 10px 16px;
  border-radius: 8px;
  width: 100%;
  border: 1px solid rgba(255, 255, 255, 0.3);
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 14px rgba(212, 175, 55, 0.35);
  letter-spacing: 0.2px;
}

.sidebar-action-btn:hover {
  background: #ffffff;
  color: #071e36;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(255, 255, 255, 0.35);
  border-color: #ffffff;
}

.btn-send-icon {
  transition: transform 0.2s ease;
}

.sidebar-action-btn:hover .btn-send-icon {
  transform: translateX(2px) translateY(-1px);
}

/* Symbol Widget in Sidebar */
.symbol-widget {
  text-align: center;
  padding: 16px 14px 18px;
}
.symbol-widget-img-frame {
  width: 90px;
  height: 90px;
  margin: 0 auto 12px;
  background: radial-gradient(circle, #ffffff 40%, #fbf7ee 100%);
  border: 2px solid #e8dbbe;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  box-shadow: 0 4px 12px rgba(189, 147, 80, 0.15);
  transition: transform 0.25s ease;
}
.symbol-widget:hover .symbol-widget-img-frame {
  transform: scale(1.06);
}
.symbol-widget-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.symbol-widget-pillars {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  margin-bottom: 10px;
}
.symbol-chip {
  font-size: 0.68rem;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 12px;
}
.chip-couple {
  background: #faedf0;
  color: var(--hdc-crimson);
  border: 1px solid #f1c0cb;
}
.chip-career {
  background: #edf2fa;
  color: var(--hdc-navy);
  border: 1px solid #bfd3ee;
}
.chip-family {
  background: #ebf5f0;
  color: var(--hdc-green);
  border: 1px solid #bce1ce;
}
.symbol-widget-heading {
  font-family: var(--font-khmer-title);
  font-size: 0.95rem;
  font-weight: 700;
  color: #063158;
  margin-bottom: 6px;
}
.symbol-widget-text {
  font-size: 0.82rem;
  color: #475569;
  line-height: 1.5;
  margin-bottom: 12px;
}
</style>

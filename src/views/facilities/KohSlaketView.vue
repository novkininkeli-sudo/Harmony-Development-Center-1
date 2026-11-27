<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box facility-main-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/facilities">{{ t.facilities.title }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? '១. កោះស្លាកែត ស្ទូឌីយោ' : '1. Koh Slaket Studios' }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="facility-header-section">
          <div class="header-badge">
            <Building2 size="14" />
            <span>{{ lang === 'km' ? 'ហេដ្ឋារចនាសម្ព័ន្ធ និងគោលដៅទេសចរណ៍' : 'CULTURAL & NATURAL DESTINATION' }}</span>
          </div>
          <h1 class="facility-title">
            {{ lang === 'km' ? '១. ទិដ្ឋភាពទូទៅនៃកោះស្លាកែត ស្ទូឌីយោ' : '1. Koh Slaket Studios - Overview' }}
          </h1>
          <p class="facility-subtitle">
            {{ lang === 'km' 
              ? 'គោលដៅទេសចរណ៍វប្បធម៌ ធម្មជាតិ និងម្ហូបអាហារសម្បូរបែប ត្រឹមតែ ២០ នាទីពីរាជធានីភ្នំពេញ' 
              : 'A Destination Blending Culture, Nature and Diverse Culinary Experiences — Just 20 Minutes from Phnom Penh' }}
          </p>
          <div class="gold-divider"></div>
        </header>

        <!-- 2.5 Featured Video Section (Directly under short description of Koh Slaket Studios - Overview) -->
        <section class="section-block video-feature-section">
          <div class="video-section-header">
            <div class="video-header-left">
              <div class="video-icon-wrap">
                <Film size="18" class="gold-ico" />
              </div>
              <div>
                <h3 class="video-section-heading">
                  {{ lang === 'km' ? 'វីដេអូណែនាំពី កោះស្លាកែត ស្ទូឌីយោ' : 'Featured Video: Discover Koh Slaket Studios' }}
                </h3>
                <span class="video-sub-desc">
                  {{ lang === 'km' 
                    ? 'ទស្សនាទិដ្ឋភាពជាក់ស្តែង វប្បធម៌ ធម្មជាតិ និងម្ហូបអាហារសម្បូរបែប' 
                    : 'Experience the culture, lush nature, and diverse culinary offerings' }}
                </span>
              </div>
            </div>

            <div class="header-video-actions">
              <a 
                href="https://youtu.be/-z5v5fLMQac" 
                target="_blank" 
                rel="noopener noreferrer" 
                class="yt-watch-btn"
              >
                <span>{{ lang === 'km' ? 'មើលនៅលើ YouTube' : 'Watch on YouTube' }}</span>
                <ExternalLink size="14" />
              </a>

              <a 
                href="https://www.facebook.com/share/v/14vojAuHAkD/" 
                target="_blank" 
                rel="noopener noreferrer" 
                class="fb-watch-btn"
              >
                <span>{{ lang === 'km' ? 'មើលនៅលើ Facebook' : 'Watch on Facebook' }}</span>
                <ExternalLink size="14" />
              </a>
            </div>
          </div>

          <!-- YouTube Embedded Video Player (Plays smoothly on Mobile & All Devices) -->
          <div class="video-player-wrapper">
            <iframe 
              src="https://www.youtube.com/embed/-z5v5fLMQac?rel=0&modestbranding=1&playsinline=1" 
              class="video-iframe-player"
              frameborder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              allowfullscreen
              loading="lazy"
              title="Koh Slaket Studios Video"
            ></iframe>
          </div>

          <div class="video-helper-bar">
            <span class="video-helper-text">
              {{ lang === 'km' 
                ? 'លោកអ្នកអាចចុចទស្សនាផ្ទាល់នៅលើទូរស័ព្ទដៃ និងកុំព្យូទ័របានយ៉ាងរលូន ឬចុចប៊ូតុងខាងលើដើម្បីទស្សនានៅលើ YouTube / Facebook។' 
                : 'Watch directly on mobile phones, tablets, or computers, or click above to watch on YouTube / Facebook.' }}
            </span>
          </div>
        </section>

        <!-- 3. Overview Intro Banner -->
        <section class="overview-intro-card">
          <div class="intro-content">
            <div class="intro-tag">
              <Sparkles size="15" />
              <span>{{ lang === 'km' ? 'ស្វាគមន៍មកកាន់ កោះស្លាកែត ស្ទូឌីយោ' : 'Welcome to Koh Slaket Studios' }}</span>
            </div>
            <h2 class="intro-headline">
              {{ lang === 'km' 
                ? 'កន្លែងជួបជុំនៃវប្បធម៌ខ្មែរ ធម្មជាតិបៃតង និងរសជាតិម្ហូបអាហារពិតៗ' 
                : 'Experience Culture, Nature and Authentic Flavour in Harmony' }}
            </h2>
            <p class="intro-desc">
              {{ lang === 'km'
                ? 'សូមអញ្ជើញមកទទួលបទពិសោធន៍បដិសណ្ឋារកិច្ចដ៏កក់ក្ដៅ ដែលផ្សារភ្ជាប់នឹងវប្បធម៌ និងប្រពៃណីខ្មែរ ក្នុងបរិយាកាសធម្មជាតិនៅកោះស្លាកែត ស្ទូឌីយោ។ មានទីតាំងតាមបណ្ដោយផ្លូវជាតិលេខ ១ ក្នុងស្រុកកៀនស្វាយ ខេត្តកណ្ដាល ទីនេះស្វាគមន៍លោកអ្នកឱ្យមកសម្រាកលំហែ ស្វែងយល់ និងរីករាយជាមួយបទពិសោធន៍ចម្រុះប្រកបដោយអត្តសញ្ញាណខ្មែរ។'
                : 'Discover Khmer hospitality in a natural setting approximately 20 minutes from Phnom Penh. Koh Slaket Studios brings together diverse dining experiences, cultural discovery, recreation, and creative activities in one welcoming destination for local and international visitors, couples, families, and groups.' }}
            </p>
            <p class="intro-desc">
              {{ lang === 'km'
                ? 'ដោយចំណាយពេលធ្វើដំណើរប្រមាណ ២០ នាទីពីរាជធានីភ្នំពេញ លោកអ្នកនឹងមកដល់គោលដៅមួយដែលប្រមូលផ្ដុំម្ហូបអាហារសម្បូរបែប ការរៀបចំលម្អតាមបែបវប្បធម៌ខ្មែរ ទេសភាពបៃតងគ្រប់រដូវកាល និងសកម្មភាពច្នៃប្រឌិតនៅក្នុងទីតាំងតែមួយ។ ការរួមបញ្ចូលបទពិសោធន៍ទាំងនេះ បង្ហាញពីភាពលេចធ្លោរបស់កោះស្លាកែត ស្ទូឌីយោ ក្នុងវិស័យទេសចរណ៍ និងបដិសណ្ឋារកិច្ចនៅកម្ពុជា។'
                : 'Located in Kien Svay District, Kandal Province, Koh Slaket Studios offers a refreshing escape from the city. Here, Khmer culture, natural surroundings, and diverse culinary experiences come together, creating space to relax, reconnect, and make lasting memories.' }}
            </p>
            <p class="intro-desc">
              {{ lang === 'km'
                ? 'នៅជុំវិញបរិវេណ ត្រីទឹកសាប និងសត្វស្លាបជាច្រើនប្រភេទបន្ថែមភាពរស់រវើកដល់ទេសភាព និងបង្កើតភាពរីករាយក្នុងពេលដើរទស្សនា។ សម្រស់ធម្មជាតិទាំងនេះអញ្ជើញលោកអ្នកឱ្យបន្ថយល្បឿននៃជីវិតប្រចាំថ្ងៃ ស្រូបយកភាពស្រស់ស្រាយ និងចំណាយពេលនៅជិតធម្មជាតិ។'
                : 'Around the grounds, vibrant freshwater ponds and birds bring life to the scenery, inviting visitors to slow down and reconnect with nature.' }}
            </p>
            <p class="intro-desc">
              {{ lang === 'km'
                ? 'កោះស្លាកែត ស្ទូឌីយោ មានមោទនភាពក្នុងការស្វាគមន៍ភ្ញៀវជាតិ និងអន្តរជាតិ ទាំងគូស្វាមីភរិយា គ្រួសារ ក្រុមមិត្តភក្ដិ និងក្រុមភ្ញៀវមកពីក្រុមហ៊ុន ឬស្ថាប័ននានា។ មិនថាលោកអ្នកចង់មកកម្សាន្តនាចុងសប្ដាហ៍ ជួបជុំមនុស្សជាទីស្រឡាញ់ ឬប្រារព្ធឱកាសពិសេសនោះទេ ជម្រើសអាហារ ទីកន្លែង និងសកម្មភាពចម្រុះនៅទីនេះ អាចបំពេញចំណង់ចំណូលចិត្ត និងធ្វើឱ្យដំណើរទស្សនារបស់លោកអ្នកក្លាយជាអនុស្សាវរីយ៍ដ៏មានតម្លៃ។'
                : 'Koh Slaket Studios warmly welcomes local and international guests, couples, families, friend groups, and corporate delegations for weekend leisure, special celebrations, and unforgettable memories.' }}
            </p>
            <div class="intro-highlights-chips">
              <span class="chip"><MapPin size="13" /> {{ lang === 'km' ? 'កៀនស្វាយ ខេត្តកណ្តាល' : 'Kien Svay, Kandal' }}</span>
              <span class="chip"><Clock size="13" /> {{ lang === 'km' ? '២០ នាទីពីភ្នំពេញ' : '20 Mins from Phnom Penh' }}</span>
              <span class="chip"><Trees size="13" /> {{ lang === 'km' ? 'ធម្មជាតិមាត់ទឹក' : 'Riverside Nature' }}</span>
              <span class="chip"><Utensils size="13" /> {{ lang === 'km' ? 'ភោជនីយដ្ឋានចម្រុះ' : 'Multi-Venue Dining' }}</span>
            </div>
          </div>
        </section>

        <!-- 4. Discover Flavour & Identity Section -->
        <section class="section-block flavour-identity-block">
          <div class="section-title-wrap">
            <h3 class="section-title">
              <Compass size="18" class="sec-icon" />
              <span>{{ lang === 'km' ? 'ស្វែងយល់ពីរសជាតិ និងអត្តសញ្ញាណខ្មែរ' : 'Discover Flavour and Khmer Identity' }}</span>
            </h3>
          </div>
          <div class="flavour-card">
            <p class="flavour-text">
              {{ lang === 'km'
                ? 'សម្រាប់ភ្ញៀវខ្មែរ ទីនេះជាកន្លែងជួបជុំដ៏កក់ក្ដៅ និងរីករាយជាមួយមុខម្ហូបដែលប្រមូលផ្ដុំរសជាតិពីតំបន់នានាទូទាំងព្រះរាជាណាចក្រកម្ពុជា។ សម្រាប់ភ្ញៀវអន្តរជាតិ ការទទួលទានអាហារ ការចូលរួមសកម្មភាពវប្បធម៌ និងការប្រាស្រ័យទាក់ទងជាមួយក្រុមការងារទទួលភ្ញៀវ បើកឱកាសឱ្យស្វែងយល់កាន់តែច្បាស់ពីប្រពៃណី របៀបរស់នៅ និងទឹកចិត្តរាក់ទាក់របស់ប្រជាជនខ្មែរ។'
                : 'For Cambodian visitors, it is a heartwarming gathering place celebrating tastes from across the Kingdom. For international guests, dining, cultural encounters, and welcoming hospitality provide authentic insights into Khmer customs, heritage, and genuine warmth.' }}
            </p>
          </div>
        </section>

        <!-- 5. Key Highlights Grid -->
        <section class="section-block">
          <div class="section-title-wrap">
            <h3 class="section-title">
              <Sparkles size="18" class="sec-icon" />
              <span>{{ lang === 'km' ? 'គោលបំណង និងលក្ខណៈពិសេស' : 'Core Highlights & Offerings' }}</span>
            </h3>
          </div>
          <div class="highlights-grid">
            <div class="highlight-box">
              <div class="hl-icon-wrap"><Utensils size="20" /></div>
              <h4>{{ lang === 'km' ? 'បទពិសោធន៍ម្ហូបអាហារចម្រុះ' : 'Diverse Culinary Journey' }}</h4>
              <p>{{ lang === 'km' ? 'ពីម្ហូបខ្មែររសជាតិដើម អាហារសម្រន់រហ័ស រហូតដល់ភោជនីយដ្ឋានលំដាប់ខ្ពស់ Fine Dining និងកាហ្វេមាត់ទឹក។' : 'From traditional Khmer home-style dishes to casual bites, waterfront cafés, and refined Lotus Pond fine dining.' }}</p>
            </div>
            <div class="highlight-box">
              <div class="hl-icon-wrap"><Trees size="20" /></div>
              <h4>{{ lang === 'km' ? 'ធម្មជាតិ និងការលំហែកាយ' : 'Nature & Pure Relaxation' }}</h4>
              <p>{{ lang === 'km' ? 'ដើរលំហែកាយក្រោមម្លប់ឈើបៃតង ខ្យល់អាកាសបរិសុទ្ធ សម្រាកលើអង្រឹងខ្មែរ និងជ្រុងថតរូបអនុស្សាវរីយ៍ដ៏ស្រស់ស្អាត។' : 'Stroll through lush gardens, enjoy fresh waterside breezes, relax in authentic Khmer hammocks, and capture picturesque spots.' }}</p>
            </div>
            <div class="highlight-box">
              <div class="hl-icon-wrap"><Heart size="20" /></div>
              <h4>{{ lang === 'km' ? 'ភ្ជាប់ទំនាក់ទំនងគូស្នេហ៍ & គ្រួសារ' : 'Reconnect Couples & Families' }}</h4>
              <p>{{ lang === 'km' ? 'បង្កើតពេលវេលាប្រកបដោយអត្ថន័យ តាមរយៈកម្មវិធី Retreat គ្រួសារ និងគូស្វាមីភរិយាគេចចេញពីភាពនឿយហត់។' : 'Step away from everyday stress and build meaningful bonds with tailored retreats, dining, and shared activities.' }}</p>
            </div>
            <div class="highlight-box">
              <div class="hl-icon-wrap"><Calendar size="20" /></div>
              <h4>{{ lang === 'km' ? 'ពិធីមង្គលការ សិក្ខាសាលា & មេឌា' : 'Events, Weddings & Media' }}</h4>
              <p>{{ lang === 'km' ? 'ទីតាំងរៀបចំពិធីមង្គលការ កិច្ចប្រជុំក្រុមហ៊ុន Team Building ការថតរូប Pre-wedding និងផលិតកម្មវិធីមេឌា។' : 'Exclusive venues for intimate weddings, corporate off-site meetings, workshops, pre-wedding shoots, and video production.' }}</p>
            </div>
          </div>
        </section>

        <!-- 6. Photo Gallery (All Images from folder 'korsala' strictly preserved) -->
        <section class="section-block">
          <div class="section-title-wrap">
            <h3 class="section-title">
              <Camera size="18" class="sec-icon" />
              <span>{{ lang === 'km' ? 'វិចិត្រសាលរូបភាព កោះស្លាកែត ស្ទូឌីយោ' : 'Koh Slaket Studios Photo Showcase' }}</span>
            </h3>
            <span class="gallery-counter-label">{{ galleryImages.length }} {{ lang === 'km' ? 'រូបភាព' : 'Photos' }}</span>
          </div>

          <div class="gallery-stack">
            <div 
              v-for="(img, idx) in galleryImages" 
              :key="idx" 
              class="gallery-photo-card"
            >
              <div 
                class="photo-frame"
                @click="openModal(idx)"
                :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពធំ' : 'Click to view full image'"
                role="button"
                tabindex="0"
                @keydown.enter="openModal(idx)"
                @keydown.space.prevent="openModal(idx)"
              >
                <img 
                  :src="img.src" 
                  :alt="`Koh Slaket Photo ${idx + 1}`" 
                  class="gallery-photo-img" 
                  loading="lazy"
                />
                
                <!-- Hover Overlay Action Pill -->
                <div class="photo-hover-pill">
                  <ZoomIn size="18" />
                  <span>{{ lang === 'km' ? 'ពង្រីករូបភាពធំ' : 'View Full Image' }}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 7. Dining Experiences Details -->
        <section class="section-block">
          <div class="section-title-wrap">
            <h3 class="section-title">
              <Utensils size="18" class="sec-icon" />
              <span>{{ lang === 'km' ? 'បទពិសោធន៍ម្ហូបអាហារ' : 'Discover Our Dining Experiences' }}</span>
            </h3>
          </div>
          <p class="section-intro-text">
            {{ lang === 'km'
              ? 'ចាប់ពីអាហារសម្រន់ និងមុខម្ហូបសម្រាប់ជួបជុំគ្រួសារ រហូតដល់ការទទួលទានអាហារបែបប្រណីត កោះស្លាកែត ស្ទូឌីយោ ផ្ដល់ជូនជម្រើសរសជាតិ និងបរិយាកាសសមស្របសម្រាប់ឱកាសផ្សេងៗ។ ភោជនីយដ្ឋាន និងកន្លែងទទួលទាននីមួយៗមានលក្ខណៈពិសេសរៀងៗខ្លួន ដែលអញ្ជើញលោកអ្នកឱ្យស្វែងរកបទពិសោធន៍ថ្មីៗរាល់ពេលមកទស្សនា៖'
              : 'Whether you prefer a casual bite, a shared family feast, or a refined meal for a special occasion, discover dining options suited to different tastes and gatherings:' }}
          </p>

          <div class="venues-cards-grid">
            <!-- 1. Kampingpouy Krom -->
            <div class="venue-tile">
              <div class="venue-tile-badge">{{ lang === 'km' ? 'កញ្ចុះបណ្ដែតទឹក' : 'Floating Hut' }}</div>
              <h4 class="venue-tile-title">{{ lang === 'km' ? 'ភោជនីយដ្ឋានកំពីងពួយ' : 'Kampingpouy Krom Floating Huts' }}</h4>
              <p class="venue-tile-desc">
                {{ lang === 'km' 
                  ? 'រីករាយជាមួយម្ហូបខ្មែររសជាតិដើម និងមុខម្ហូបសម្រាប់ទទួលទានរួមគ្នានៅកញ្ចុះបណ្ដែតទឹក ក្នុងបរិយាកាសស្រស់ស្រាយ និងជិតស្និទ្ធនឹងធម្មជាតិ។ បន្ទាប់ពីទទួលទានអាហារ លោកអ្នកអាចសម្រាកលើអង្រឹងខ្មែរ គយគន់ទេសភាពជុំវិញ និងបន្តពេលវេលាដ៏កក់ក្ដៅជាមួយគូស្វាមីភរិយា ក្រុមគ្រួសារ ឬមិត្តភក្ដិ។' 
                  : 'Settle into a floating hut for an unhurried meal, then unwind in a traditional Khmer hammock. Ideal for couples, families, and groups seeking good food and conversation close to nature.' }}
              </p>
              <router-link to="/facilities/restaurant-cafe/komping-pouy-krom" class="venue-link-btn">
                <span>{{ lang === 'km' ? 'មើលព័ត៌មានលម្អិត' : 'Explore Venue' }}</span>
                <ArrowRight size="13" />
              </router-link>
            </div>

            <!-- 2. Bokleak Food Court -->
            <div class="venue-tile">
              <div class="venue-tile-badge">{{ lang === 'km' ? 'អាហារដ្ឋានខ្មែរ' : 'Food Court' }}</div>
              <h4 class="venue-tile-title">{{ lang === 'km' ? 'ទីលានបុកល័ក្ខ' : 'Bokleak Khmer Food Court' }}</h4>
              <p class="venue-tile-desc">
                {{ lang === 'km' 
                  ? 'ស្វែងរកមុខម្ហូបបែបខ្មែរចម្រុះ ទាំងអាហាររហ័ស និងអាហារសម្រន់ ដែលរៀបចំចម្អិនថ្មីៗដោយផ្ទាល់ដៃ ក្នុងបរិយាកាសសាមញ្ញ និងរួសរាយរាក់ទាក់។ ជម្រើសដ៏សម្បូរបែបអនុញ្ញាតឱ្យភ្ញៀវម្នាក់ៗជ្រើសរើសតាមចំណង់ចំណូលចិត្ត ខណៈរីករាយនឹងការជួបជុំ ឬឈប់សម្រាកបន្តិចនៅចន្លោះសកម្មភាពកម្សាន្ត។' 
                  : 'Discover a variety of convenient food choices in a casual, sociable setting, giving families and groups the flexibility to enjoy different dishes together.' }}
              </p>
              <router-link to="/facilities/restaurant-cafe/tilean-bokleak" class="venue-link-btn">
                <span>{{ lang === 'km' ? 'មើលព័ត៌មានលម្អិត' : 'Explore Venue' }}</span>
                <ArrowRight size="13" />
              </router-link>
            </div>

            <!-- 3. Lotus Pond -->
            <div class="venue-tile">
              <div class="venue-tile-badge">{{ lang === 'km' ? 'ភោជនីយដ្ឋានប្រណីត' : 'Fine Dining' }}</div>
              <h4 class="venue-tile-title">{{ lang === 'km' ? 'ភោជនីយដ្ឋានស្រះឈូក' : 'The Lotus Pond Fine Dining' }}</h4>
              <p class="venue-tile-desc">
                {{ lang === 'km' 
                  ? 'ទទួលបទពិសោធន៍អាហារបែបប្រណីត ជាមួយមុខម្ហូបដែលសម្រិតសម្រាំង និងរៀបចំយ៉ាងផ្ចិតផ្ចង់។ បរិយាកាសស្ងប់ស្ងាត់ រួមជាមួយសេវាកម្មប្រកបដោយការយកចិត្តទុកដាក់ បង្កើតឱកាសឱ្យលោកអ្នករីករាយនឹងរសជាតិអាហារ និងការជួបជុំដ៏ពិសេសយ៉ាងពេញលេញ។' 
                  : 'Mark a special occasion with a more refined dining experience, featuring thoughtfully presented dishes and attentive service amidst serene lotus views.' }}
              </p>
              <router-link to="/facilities/restaurant-cafe/lotus-pond" class="venue-link-btn">
                <span>{{ lang === 'km' ? 'មើលព័ត៌មានលម្អិត' : 'Explore Venue' }}</span>
                <ArrowRight size="13" />
              </router-link>
            </div>

            <!-- 4. LERTEK Fusion (Komping Pouy Ler / Floating Restaurant) -->
            <div class="venue-tile">
              <div class="venue-tile-badge">{{ lang === 'km' ? 'ភោជនីយដ្ឋានលើទឹក' : 'Fusion Cuisine' }}</div>
              <h4 class="venue-tile-title">{{ lang === 'km' ? 'ភោជនីយដ្ឋានលើទឹក (ទសវត្សរ៍ ១៩៨០)' : 'LERTEK Fusion & Set Menus' }}</h4>
              <p class="venue-tile-desc">
                {{ lang === 'km' 
                  ? 'រំលឹកអនុស្សាវរីយ៍នៃទសវត្សរ៍ឆ្នាំ ១៩៨០ តាមរយៈមុខម្ហូបដែលផ្សារភ្ជាប់រសជាតិដើមជាមួយបែបបទចម្អិន និងការរៀបចំអាហារនាសម័យនោះ។ ជម្រើសម៉ឺនុយជាឈុតផ្ដល់ភាពងាយស្រួលសម្រាប់ការទទួលទានជាគូ អាហារជុំគ្រួសារ ការជួបជុំអាជីវកម្ម និងពិធីឯកជននានា ក្នុងបរិយាកាសដែលនាំឱ្យនឹករលឹកដល់ថ្ងៃវេលាកន្លងមក។' 
                  : 'Explore flavours that bring together culinary influences, with set-menu options tailored for couples, families, business gatherings, and celebrations.' }}
              </p>
              <router-link to="/facilities/restaurant-cafe/komping-pouy-ler" class="venue-link-btn">
                <span>{{ lang === 'km' ? 'មើលព័ត៌មានលម្អិត' : 'Explore Venue' }}</span>
                <ArrowRight size="13" />
              </router-link>
            </div>

            <!-- 5. The Shore Café -->
            <div class="venue-tile">
              <div class="venue-tile-badge">{{ lang === 'km' ? 'ហាងកាហ្វេមាត់ទឹក' : 'Artisanal Café' }}</div>
              <h4 class="venue-tile-title">{{ lang === 'km' ? 'The Shore Café' : 'The Shore Café' }}</h4>
              <p class="venue-tile-desc">
                {{ lang === 'km' 
                  ? 'ចំណាយពេលសម្រាកជាមួយកាហ្វេ និងភេសជ្ជៈដែលលោកអ្នកចូលចិត្ត ក្នុងបរិយាកាសស្រស់ស្រាយ និងមានផាសុកភាព។ ទីនេះសមស្របសម្រាប់ការសន្ទនាជាមួយមិត្តភក្ដិ ការជួបមិត្តរួមការងារ ឬការឈប់សម្រាកក្នុងអំឡុងពេលដើរទស្សនា ខណៈកូនៗអាចរីករាយនឹងការលេងកម្សាន្តនៅក្បែរនោះ។' 
                  : 'Pause for artisanal coffee, refreshments, and inspiring conversation in a relaxed waterfront atmosphere—a pleasant stop during your visit.' }}
              </p>
              <router-link to="/facilities/restaurant-cafe/the-shore-cafe" class="venue-link-btn">
                <span>{{ lang === 'km' ? 'មើលព័ត៌មានលម្អិត' : 'Explore Venue' }}</span>
                <ArrowRight size="13" />
              </router-link>
            </div>

            <!-- 6. Retail & Marts -->
            <div class="venue-tile">
              <div class="venue-tile-badge">{{ lang === 'km' ? 'ទំនិញ & វត្ថុអនុស្សាវរីយ៍' : 'Retail & Mart' }}</div>
              <h4 class="venue-tile-title">{{ lang === 'km' ? 'ការលក់រាយ C&C Mart & រំដួលម្លិះរួត' : 'C&C Mart & Rumdoul Malis Rout' }}</h4>
              <p class="venue-tile-desc">
                {{ lang === 'km' 
                  ? 'ហាងទំនិញងាយស្រួល ទំនិញអនុស្សាវរីយ៍ខ្មែរ និងភេសជ្ជៈចំណីចំណុកគ្រប់មុខ ដើម្បីបំពេញតម្រូវការទស្សនកិច្ចរបស់លោកអ្នក។' 
                  : 'Convenience mart, authentic souvenirs, snacks, and travel essentials to complement your stay and visit at Koh Slaket Studios.' }}
              </p>
              <router-link to="/facilities/restaurant-cafe/cc-mart" class="venue-link-btn">
                <span>{{ lang === 'km' ? 'មើលព័ត៌មានលម្អិត' : 'Explore Venue' }}</span>
                <ArrowRight size="13" />
              </router-link>
            </div>
          </div>
        </section>

        <!-- 8. Nature, Recreation & Cultural Discovery -->
        <section class="section-block">
          <div class="section-title-wrap">
            <h3 class="section-title">
              <Trees size="18" class="sec-icon" />
              <span>{{ lang === 'km' ? 'ធម្មជាតិ វប្បធម៌ និងការកម្សាន្ត' : 'Nature, Recreation & Cultural Discovery' }}</span>
            </h3>
          </div>
          <p class="section-intro-text">
            {{ lang === 'km'
              ? 'បន្ទាប់ពីរីករាយនឹងរសជាតិអាហារ សូមអញ្ជើញដើរលំហែ គយគន់ទេសភាពបៃតង និងស្វែងរកជ្រុងស្អាតៗសម្រាប់ផ្ដិតយករូបភាពទុកជាអនុស្សាវរីយ៍។ សកម្មភាពសម្រាប់ភ្ញៀវគ្រប់វ័យបន្ថែមភាពសម្បូរបែបដល់ដំណើរទស្សនា និងផ្ដល់ឱកាសឱ្យគ្រួសារ ឬក្រុមភ្ញៀវចំណាយពេលជាមួយគ្នាយ៉ាងរីករាយ៖'
              : 'Beyond dining, explore our scenic grounds, serene water views, and enriching activities designed for visitors of all generations:' }}
          </p>

          <div class="activity-row-cards">
            <!-- 1. Max's Playground -->
            <div class="activity-card">
              <div class="act-badge">{{ lang === 'km' ? 'កុមារ និងគ្រួសារ' : 'For Kids' }}</div>
              <h4>{{ lang === 'km' ? 'Max’s Playground សួនកម្សាន្តសម្រាប់កុមារ' : 'Max’s Playground for Children' }}</h4>
              <p>{{ lang === 'km' ? 'សួនកម្សាន្តសម្រាប់កុមារតូចៗ ផ្ដល់កន្លែងឱ្យពួកគេរីករាយនឹងការលេងកម្សាន្ត និងបង្កើតអនុស្សាវរីយ៍នៃវ័យកុមារ។ សម្រាប់គ្រួសារដែលធ្វើដំណើរជាមួយកូនតូចៗ ទីនេះបន្ថែមភាពសប្បាយរីករាយដល់ដំណើរកម្សាន្ត និងពេលវេលាជួបជុំគ្រួសារ។' : 'Give younger visitors time to play safely and enjoy a delightful family outing in our dedicated children playground.' }}</p>
            </div>

            <!-- 2. The Playhouse -->
            <div class="activity-card">
              <div class="act-badge">{{ lang === 'km' ? 'យុវវ័យ & មិត្តភក្តិ' : 'For Teens' }}</div>
              <h4>{{ lang === 'km' ? 'The Playhouse កន្លែងកម្សាន្តសម្រាប់យុវវ័យ' : 'The Playhouse for Teenagers' }}</h4>
              <p>{{ lang === 'km' ? 'ទីកន្លែងសម្រាប់យុវវ័យជួបជុំមិត្តភក្ដិ ចូលរួមសកម្មភាពកម្សាន្ត និងចំណាយពេលជាមួយគ្នាក្នុងបរិយាកាសរីករាយ។ បទពិសោធន៍រួមគ្នាទាំងនេះបន្ថែមពណ៌សម្បុរដល់ដំណើរទស្សនា និងបង្កើតអនុស្សាវរីយ៍នៃមិត្តភាព។' : 'The Playhouse gives teenagers a welcoming space to enjoy fun recreational games and socialize with friends.' }}</p>
            </div>

            <!-- 3. Traditional Costume -->
            <div class="activity-card">
              <div class="act-badge">{{ lang === 'km' ? 'វប្បធម៌ខ្មែរ' : 'Culture' }}</div>
              <h4>{{ lang === 'km' ? 'បទពិសោធន៍សម្លៀកបំពាក់ប្រពៃណីខ្មែរ' : 'Khmer Traditional Costume Experience' }}</h4>
              <p>{{ lang === 'km' ? 'ស្វែងយល់ពីសោភ័ណភាពនៃសម្លៀកបំពាក់ប្រពៃណីខ្មែរ តាមរយៈការសាកល្បងស្លៀកពាក់ និងផ្ដិតយករូបភាពនៅទីតាំងផ្សេងៗក្នុងបរិវេណ។ បទពិសោធន៍នេះអនុញ្ញាតឱ្យលោកអ្នកផ្សារភ្ជាប់ខ្លួននឹងវប្បធម៌ខ្មែរ និងរក្សាទុកអនុស្សាវរីយ៍នៃដំណើរទស្សនាប្រកបដោយអត្ថន័យ។' : 'Discover the timeless beauty of Khmer traditional attire with costume fittings and memorable photo shoots around the grounds.' }}</p>
            </div>

            <!-- 4. Cooking Demos -->
            <div class="activity-card">
              <div class="act-badge">{{ lang === 'km' ? 'សិល្បៈម្ហូប' : 'Culinary Arts' }}</div>
              <h4>{{ lang === 'km' ? 'ការបង្ហាញរបៀបចម្អិនម្ហូបខ្មែរ' : 'Live Cooking Demonstrations' }}</h4>
              <p>{{ lang === 'km' ? 'ស្វែងយល់ពីគ្រឿងផ្សំ វិធីរៀបចំ និងរឿងរ៉ាវនៅពីក្រោយមុខម្ហូបខ្មែរ តាមរយៈការបង្ហាញរបៀបចម្អិនដែលនាំលោកអ្នកឱ្យស្គាល់រសជាតិខ្មែរកាន់តែច្បាស់។ សកម្មភាពនេះអាចបញ្ចូលក្នុងកម្មវិធីទស្សនាជាក្រុម ឬដំណើរកម្សាន្តជុំគ្រួសារ ដើម្បីបន្ថែមបទពិសោធន៍សិក្សាស្វែងយល់ទៅក្នុងពេលវេលាកម្សាន្ត។' : 'Explore Khmer gastronomy through cooking demos introducing fresh local ingredients, preparation methods, and historical stories.' }}</p>
            </div>

            <!-- 5. Storytelling & Kou PrenGPret Media -->
            <div class="activity-card full-width">
              <div class="act-badge">{{ lang === 'km' ? 'ការនិទានរឿង & ការច្នៃប្រឌិត' : 'Media & Storytelling' }}</div>
              <h4>{{ lang === 'km' ? 'ការនិទានរឿង និងការច្នៃប្រឌិត (កម្មវិធី «គូព្រេងព្រឹទ្ធ»)' : 'Culture, Storytelling and Kou PrenGPret Media' }}</h4>
              <p>{{ lang === 'km' ? 'ក្រៅពីបទពិសោធន៍ទេសចរណ៍ និងអាហារ កោះស្លាកែត ស្ទូឌីយោ ក៏ជាទីតាំងសម្រាប់ការផលិតមាតិកា និងកម្មវិធីកម្សាន្តផងដែរ។ ក្នុងនោះមានកម្មវិធី «គូព្រេងព្រឹទ្ធ» ដែលចែករំលែករឿងរ៉ាវពិតនៃជីវិតអាពាហ៍ពិពាហ៍ និងគ្រួសារ ដោយនាំយកបទពិសោធន៍ជីវិតមកបង្ហាញតាមរយៈការនិទានរឿងប្រកបដោយអត្ថន័យ។' : 'Koh Slaket Studios is also home to media and creative entertainment productions, including "Kou PrenGPret," a flagship programme sharing real stories of marriage, resilient couples, and harmonious family life.' }}</p>
            </div>

            <!-- 6. Couple and Family Retreats -->
            <div class="activity-card full-width">
              <div class="act-badge">{{ lang === 'km' ? 'លំហែកាយ & គ្រួសារ' : 'Retreats' }}</div>
              <h4>{{ lang === 'km' ? 'ការសម្រាកលំហែសម្រាប់គូស្វាមីភរិយា និងគ្រួសារ' : 'Couple & Family Wellness Retreats' }}</h4>
              <p>{{ lang === 'km' ? 'ផ្ដល់ពេលវេលាដ៏មានតម្លៃឱ្យគ្នា តាមរយៈកម្មវិធីសម្រាកលំហែដែលអាចរួមបញ្ចូលអាហារ សកម្មភាពក្នុងធម្មជាតិ និងបទពិសោធន៍វប្បធម៌។ ក្រុមការងារអាចជួយណែនាំ និងរៀបចំកម្មវិធីឱ្យស្របតាមចំណង់ចំណូលចិត្ត និងគោលបំណងរបស់លោកអ្នក ដើម្បីឱ្យពេលវេលារួមគ្នាកាន់តែមានន័យ និងគួរឱ្យចងចាំ។' : 'Step away from everyday stress and build meaningful bonds with tailored retreats, dining, and shared activities.' }}</p>
            </div>
          </div>
        </section>

        <!-- 9. Celebrate, Meet & Create -->
        <section class="section-block">
          <div class="section-title-wrap">
            <h3 class="section-title">
              <Calendar size="18" class="sec-icon" />
              <span>{{ lang === 'km' ? 'ពិធី កិច្ចប្រជុំ និងការផលិតមាតិកា' : 'Celebrate, Meet and Create' }}</span>
            </h3>
          </div>
          <p class="section-intro-text">
            {{ lang === 'km'
              ? 'ជាមួយជម្រើសទីតាំង និងបរិយាកាសចម្រុះ កោះស្លាកែត ស្ទូឌីយោ ផ្ដល់ជូនទីតាំង និងសេវាកម្មសម្រាប់ពិធីឯកជន កម្មវិធីក្រុមហ៊ុន ដំណើរទស្សនាជាក្រុម និងគម្រោងច្នៃប្រឌិត។ លោកអ្នកអាចភ្ជាប់កម្មវិធីរបស់ខ្លួនជាមួយបទពិសោធន៍អាហារ វប្បធម៌ និងការកម្សាន្ត ដើម្បីបង្កើតការជួបជុំដែលមានលក្ខណៈពិសេសផ្ទាល់ខ្លួន៖'
              : 'With versatile event spaces and scenic grounds, host private functions, corporate retreats, and bespoke productions in a serene waterside sanctuary:' }}
          </p>

          <div class="events-features-grid">
            <!-- Weddings -->
            <div class="event-feature-item">
              <h4>{{ lang === 'km' ? 'កញ្ចប់អាពាហ៍ពិពាហ៍ «គូព្រេងព្រឹទ្ធ» មង្គលការប្រកបដោយសុភមង្គល និងសុខដុមរមនា' : 'Weddings & Celebrations' }}</h4>
              <p>{{ lang === 'km' ? 'ប្រារព្ធការចាប់ផ្ដើមជីវិតគូ និងឱកាសដ៏មានតម្លៃរបស់លោកអ្នក តាមរយៈការរៀបចំអាពាហ៍ពិពាហ៍ខ្នាតតូច ពិធីមង្គលការប្រពៃណីខ្មែរ ពិធីទទួលភ្ញៀវ ខួបអាពាហ៍ពិពាហ៍ និងកម្មវិធីជប់លៀងឯកជន។ បរិយាកាសដែលសមស្របនឹងឱកាសនីមួយៗ នឹងបំពេញភាពកក់ក្ដៅដល់ការជួបជុំ និងធ្វើឱ្យថ្ងៃពិសេសរបស់លោកអ្នកកាន់តែគួរឱ្យចងចាំ។' : 'Intimate weddings, authentic Khmer ceremonies, evening receptions, anniversaries, and exclusive private celebrations.' }}</p>
            </div>

            <!-- Corporate Meetings -->
            <div class="event-feature-item">
              <h4>{{ lang === 'km' ? 'កិច្ចប្រជុំក្រៅការិយាល័យ និងការជួបជុំក្រុមហ៊ុន' : 'Off-site Meetings & Corporate Gatherings' }}</h4>
              <p>{{ lang === 'km' ? 'ផ្លាស់ប្ដូរបរិយាកាសពីការិយាល័យ មករៀបចំកិច្ចប្រជុំផែនការ សិក្ខាសាលា សកម្មភាពពង្រឹងសាមគ្គីភាពក្រុម និងដំណើរកម្សាន្តក្រុមហ៊ុន នៅក្នុងបរិយាកាសធម្មជាតិ។ កម្មវិធីទាំងនេះអាចភ្ជាប់ជាមួយជម្រើសអាហារ និងការកម្សាន្ត ដើម្បីបង្កើតតុល្យភាពរវាងការងារ ការសម្រាក និងការពង្រឹងទំនាក់ទំនងក្នុងក្រុម។' : 'Executive meetings, strategic planning sessions, workshops, team-building activities, and staff retreats with curated catering.' }}</p>
            </div>

            <!-- Group Itineraries -->
            <div class="event-feature-item">
              <h4>{{ lang === 'km' ? 'ដំណើរទស្សនាជាក្រុម និងកម្មវិធីតាមតម្រូវការ' : 'Group Visits & Tailored Retreats' }}</h4>
              <p>{{ lang === 'km' ? 'រៀបចំដំណើរទស្សនាដែលឆ្លើយតបនឹងចំណាប់អារម្មណ៍របស់ក្រុមភ្ញៀវ ដោយរួមបញ្ចូលការទទួលទានអាហារ ការទស្សនាការបង្ហាញរបៀបចម្អិនម្ហូប បទពិសោធន៍វប្បធម៌ និងសកម្មភាពកម្សាន្ត។ ការភ្ជាប់សកម្មភាពទាំងនេះជាកម្មវិធីតែមួយ ជួយឱ្យក្រុមភ្ញៀវទទួលបានបទពិសោធន៍សម្បូរបែប និងចំណាយពេលរួមគ្នាយ៉ាងរីករាយ។' : 'Customized itineraries combining dining, cooking demonstrations, cultural experiences, and wellness activities.' }}</p>
            </div>

            <!-- Filming & Photography -->
            <div class="event-feature-item">
              <h4>{{ lang === 'km' ? 'ការថតរូប និងវីដេអូ' : 'Photography & Filming Productions' }}</h4>
              <p>{{ lang === 'km' ? 'ជ្រើសរើសទីតាំង និងទេសភាពដែលសមស្របនឹងគំនិតច្នៃប្រឌិតរបស់លោកអ្នក សម្រាប់ការថតរូបមុនអាពាហ៍ពិពាហ៍ រូបបុគ្គល ការថតពាណិជ្ជកម្ម វីដេអូចម្រៀង និងមាតិកាផ្សេងៗ។ បរិយាកាសធម្មជាតិ និងការរៀបចំបែបវប្បធម៌ខ្មែរផ្ដល់ជាជម្រើសសម្រាប់បង្កើតស្នាដៃដែលមានអត្តសញ្ញាណ និងអារម្មណ៍ផ្ទាល់ខ្លួន។' : 'Prime scenic backdrop for pre-wedding photo sessions, portraits, commercial shoots, music videos, and cinematic content.' }}</p>
            </div>

            <!-- Reservations & Coordination -->
            <div class="event-feature-item full-width-feature">
              <h4>{{ lang === 'km' ? 'ការរៀបចំ និងការកក់ទុកជាមុន' : 'Coordination & Advance Bookings' }}</h4>
              <p>{{ lang === 'km' ? 'ដើម្បីឱ្យកម្មវិធីប្រព្រឹត្តទៅដោយរលូន ក្រុមការងារអាចជួយណែនាំការជ្រើសរើសទីតាំង ម៉ឺនុយ និងសកម្មភាព ឱ្យស្របតាមចំនួនភ្ញៀវ ប្រភេទកម្មវិធី និងតម្រូវការរបស់លោកអ្នក។ សូមទាក់ទងកក់ទុកជាមុនសម្រាប់ពិធីឯកជន កម្មវិធីសម្រាកលំហែ សកម្មភាពជាក្រុម និងការថតរូប ឬវីដេអូប្រកបដោយវិជ្ជាជីវៈ។' : 'To ensure your event runs smoothly, our team is pleased to guide you on venue selection, menus, and activities suited to your group size and schedule. Advance reservations are recommended for private gatherings, retreats, and filming.' }}</p>
            </div>
          </div>
        </section>

        <!-- 10. Plan Your Visit & Contact Card -->
        <section class="plan-visit-card">
          <div class="visit-card-header">
            <MapPin size="20" class="visit-ico" />
            <div>
              <h3>{{ lang === 'km' ? 'រៀបចំដំណើរទស្សនារបស់លោកអ្នក' : 'Plan Your Visit & Contact Koh Slaket Studios' }}</h3>
              <p>{{ lang === 'km' ? 'ព័ត៌មានមុនធ្វើដំណើរ និងការទំនាក់ទំនងមកកាន់ កោះស្លាកែត ស្ទូឌីយោ' : 'Everything you need to arrange your upcoming visit or event' }}</p>
            </div>
          </div>

          <div class="visit-details-grid">
            <div class="visit-detail-col">
              <h5>{{ lang === 'km' ? 'ទីតាំងភូមិសាស្ត្រ' : 'Location & Address' }}</h5>
              <p class="address-text">
                {{ lang === 'km' 
                  ? 'កោះស្លាកែត ស្ទូឌីយោ ស្ថិតនៅតាមបណ្ដោយផ្លូវជាតិលេខ ១ ភូមិដីឥដ្ឋកោះផុស ឃុំដីឥដ្ឋ ស្រុកកៀនស្វាយ ខេត្តកណ្ដាល ព្រះរាជាណាចក្រកម្ពុជា។ ទីតាំងនេះផ្ដល់ភាពងាយស្រួលសម្រាប់លោកអ្នកដែលចង់ចាកចេញពីភាពមមាញឹកក្នុងទីក្រុង មករីករាយនឹងអាហារ វប្បធម៌ និងធម្មជាតិ។' 
                  : 'Koh Slaket Studios, National Road 1, Phum Dey Eth Koh Phos, Khum Dey Eth, Kien Svay District, Kandal Province, Cambodia.' }}
              </p>
              <p class="info-guide-text">
                {{ lang === 'km'
                  ? 'លោកអ្នកអាចអញ្ជើញមកទទួលទានអាហារ និងសម្រាកលំហែកាយ ឬរៀបចំពេលវេលាបន្ថែមសម្រាប់ដើរទស្សនា និងចូលរួមសកម្មភាពផ្សេងៗ។ សម្រាប់ការទស្សនាជាក្រុម ឬកម្មវិធីពិសេស សូមទាក់ទងក្រុមការងារជាមុន ដើម្បីទទួលបានការណែនាំ និងរៀបចំដំណើរទស្សនាឱ្យសមស្របនឹងបំណងរបស់លោកអ្នក។'
                  : 'Guests are welcome for casual dining, leisure walks, and family visits. For organized group visits, private dining, or specialized itineraries, contacting the team in advance is recommended.' }}
              </p>
              <div class="info-item">
                <Clock size="14" />
                <span>{{ lang === 'km' ? 'បើកបម្រើសេវាកម្មរៀងរាល់ថ្ងៃ' : 'Open Daily for Dining, Visits & Events' }}</span>
              </div>
            </div>

            <div class="visit-detail-col">
              <h5>{{ lang === 'km' ? 'ព័ត៌មានទំនាក់ទំនង និងការកក់' : 'Reservations & Direct Inquiries' }}</h5>
              <p class="contact-line">
                <Phone size="14" />
                <span><strong>{{ lang === 'km' ? 'ទូរស័ព្ទ / Telegram / WhatsApp:' : 'Phone / Telegram / WhatsApp:' }}</strong> +855 16 818 424 / +855 96 8888 811</span>
              </p>
              <p class="contact-line">
                <Mail size="14" />
                <span><strong>{{ lang === 'km' ? 'អ៊ីមែល៖' : 'Email:' }}</strong> inquiry@kohslaketstudios.com</span>
              </p>
              <p class="contact-line">
                <Globe size="14" />
                <span><strong>{{ lang === 'km' ? 'គេហទំព័រ៖' : 'Website:' }}</strong> www.kohslaketstudios.com</span>
              </p>
            </div>
          </div>

          <div class="visit-action-bar">
            <button 
              type="button" 
              class="cta-reserve-btn"
              @click="openInquiryModal({ title: 'Koh Slaket Studios - កោះស្លាកែត ស្ទូឌីយោ', type: 'general' })"
            >
              <Send size="15" />
              <span>{{ lang === 'km' ? 'ទាក់ទងកក់ទុកជាមុន ឬសាកសួរព័ត៌មានឥឡូវនេះ' : 'Reserve a Table or Enquire About Events' }}</span>
            </button>
          </div>
        </section>
      </article>

      <!-- Lightbox Modal for Fullscreen Gallery (Standardized BaseModal Design) -->
      <GalleryPhotoModal
        :is-open="isModalOpen"
        :photos="galleryImages"
        v-model:current-index="currentIdx"
        :title="lang === 'km' ? 'កោះស្លាកែត ស្ទូឌីយោ' : 'Koh Slaket Studios'"
        :subtitle="lang === 'km' ? 'កៀនស្វាយ ខេត្តកណ្តាល • មជ្ឈមណ្ឌលអភិវឌ្ឍន៍ ហាម៉ូនី' : 'Kien Svay, Kandal • HDC'"
        @close="closeModal"
      />
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import GalleryPhotoModal from '../../components/common/GalleryPhotoModal.vue';
import { 
  Building2, 
  ZoomIn, 
  X, 
  ChevronUp, 
  ChevronDown,
  Sparkles,
  MapPin,
  Clock,
  Trees,
  Utensils,
  Compass,
  Heart,
  Calendar,
  Camera,
  ArrowRight,
  Phone,
  Mail,
  Globe,
  Send,
  Film,
  ExternalLink,
  Play
} from 'lucide-vue-next';

import imgDJI0048 from '../../assets/images/korsala/DJI_0048.webp';
import imgDJI0096 from '../../assets/images/korsala/DJI_0096.webp';
import imgCapture1 from '../../assets/images/korsala/capture_1772950001974.webp';
import imgCapture2 from '../../assets/images/korsala/capture_1772950058522.webp';
import img0323 from '../../assets/images/korsala/IMG_0323.webp';

const { t, lang, openInquiryModal } = useLanguage();

// Video source resolved via dynamic URL so Vite build does not fail on Vercel deployment
const videoSrc = ref('/videos/koh-slaket-intro.mp4');

const galleryImages = [
  { src: imgDJI0048 },
  { src: imgDJI0096 },
  { src: imgCapture1 },
  { src: imgCapture2 },
  { src: img0323 }
];

const isModalOpen = ref(false);
const currentIdx = ref(0);

const openModal = (index) => {
  currentIdx.value = index;
  isModalOpen.value = true;
};

const closeModal = () => {
  isModalOpen.value = false;
};

const nextImage = () => {
  currentIdx.value = (currentIdx.value + 1) % galleryImages.length;
};

const prevImage = () => {
  currentIdx.value = (currentIdx.value - 1 + galleryImages.length) % galleryImages.length;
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
.facility-main-card {
  padding: 30px 34px 38px;
  background: #ffffff;
  border-radius: var(--radius-md);
  border: none;
  box-shadow: 0 2px 12px rgba(0, 45, 92, 0.06);
}

.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: #64748b;
  margin-bottom: 18px;
}

.breadcrumb-trail a {
  color: var(--primary-blue);
  font-weight: 600;
  text-decoration: none;
}

.breadcrumb-trail a:hover {
  text-decoration: underline;
}

.crumb-sep {
  color: #cbd5e1;
}

.active-crumb {
  color: var(--accent-red);
  font-weight: 600;
}

.facility-header-section {
  margin-bottom: 24px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f0f7ff;
  color: var(--primary-blue);
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 10px;
}

.facility-title {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 8px 0;
  line-height: 1.4;
}

.facility-subtitle {
  font-size: 0.95rem;
  color: #64748b;
  margin: 0 0 16px 0;
  line-height: 1.5;
}

.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}

/* 3. Overview Intro Banner */
.overview-intro-card {
  background: linear-gradient(135deg, #093c66 0%, #032038 100%);
  border-radius: 14px;
  padding: 26px 28px;
  color: #ffffff;
  margin-bottom: 30px;
  border-left: 5px solid var(--accent-gold);
  box-shadow: 0 6px 20px rgba(9, 60, 102, 0.15);
}

.intro-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(212, 175, 55, 0.2);
  color: #f7d779;
  border: 1px solid rgba(212, 175, 55, 0.4);
  padding: 4px 12px;
  border-radius: 9999px;
  font-size: 0.74rem;
  font-weight: 700;
  margin-bottom: 12px;
}

.intro-headline {
  font-family: var(--font-khmer-title);
  font-size: 1.25rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 12px 0;
  line-height: 1.45;
}

.overview-intro-card p {
  color: #f1f5f9 !important;
}

.intro-desc {
  font-size: 0.94rem;
  line-height: 1.8;
  color: #f1f5f9 !important;
  margin: 0 0 12px 0;
}

.intro-highlights-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 18px;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 5px 12px;
  border-radius: 9999px;
  font-size: 0.78rem;
  font-weight: 600;
  color: #e2e8f0;
}

/* 4. Flavour Identity Block */
.flavour-identity-block {
  margin-bottom: 30px;
}

.flavour-card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-left: 4px solid var(--primary-blue);
  border-radius: 10px;
  padding: 18px 22px;
}

.flavour-text {
  font-size: 0.95rem;
  line-height: 1.8;
  color: var(--text-secondary);
  margin: 0;
}

/* 5. Section Blocks */
.section-block {
  margin-bottom: 34px;
}

.section-title-wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
}

.sec-icon {
  color: var(--accent-gold);
}

.section-intro-text {
  font-size: 0.94rem;
  line-height: 1.75;
  color: var(--text-secondary);
  margin: 0 0 18px 0;
}

.gallery-counter-label {
  font-size: 0.76rem;
  font-weight: 700;
  color: #64748b;
  background: #f1f5f9;
  padding: 3px 9px;
  border-radius: 9999px;
}

/* Highlights Grid */
.highlights-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.highlight-box {
  padding: 20px;
  background: #f8fafc;
  border-radius: 12px;
  border: 1px solid #edf2f7;
  transition: all var(--transition-fast);
}

.highlight-box:hover {
  background: #edf5fe;
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(8, 59, 102, 0.08);
  border-color: #d0e3f8;
}

.hl-icon-wrap {
  width: 38px;
  height: 38px;
  border-radius: 8px;
  background: #e0edfa;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary-blue);
  margin-bottom: 12px;
}

.highlight-box h4 {
  font-family: var(--font-khmer-title);
  font-size: 1.02rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
}

.highlight-box p {
  font-size: 0.88rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin: 0;
}

/* Photo Gallery */
.gallery-stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.gallery-photo-card {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  background: #f8fafc;
  box-shadow: 0 2px 10px rgba(0, 45, 92, 0.06);
}

.photo-frame {
  position: relative;
  width: 100%;
  cursor: pointer;
  overflow: hidden;
}

.gallery-photo-img {
  width: 100%;
  display: block;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.photo-frame:hover .gallery-photo-img {
  transform: scale(1.02);
}

.photo-hover-pill {
  position: absolute;
  bottom: 16px;
  right: 16px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(3, 32, 56, 0.85);
  color: #ffffff;
  padding: 6px 14px;
  border-radius: 9999px;
  font-size: 0.78rem;
  font-weight: 600;
  backdrop-filter: blur(4px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all var(--transition-fast);
}

.photo-frame:hover .photo-hover-pill {
  background: var(--primary-blue);
  transform: translateY(-2px);
}

/* Dining Grid */
.venues-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.venue-tile {
  padding: 20px;
  background: #ffffff;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  transition: all var(--transition-fast);
}

.venue-tile:hover {
  border-color: #cbd5e1;
  box-shadow: 0 6px 18px rgba(8, 59, 102, 0.08);
  transform: translateY(-2px);
}

.venue-tile-badge {
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--primary-blue);
  background: #f0f7ff;
  padding: 3px 10px;
  border-radius: 4px;
  display: inline-block;
  align-self: flex-start;
  margin-bottom: 10px;
}

.venue-tile-title {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 8px 0;
}

.venue-tile-desc {
  font-size: 0.88rem;
  color: var(--text-secondary);
  line-height: 1.65;
  margin: 0 0 14px 0;
  flex: 1;
}

.venue-link-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--primary-blue);
  font-weight: 700;
  font-size: 0.82rem;
  text-decoration: none;
  align-self: flex-start;
  transition: color var(--transition-fast);
}

.venue-link-btn:hover {
  color: var(--accent-red);
}

/* Activities Grid */
.activity-row-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.activity-card {
  padding: 18px 20px;
  background: #f8fafc;
  border-radius: 12px;
  border: 1px solid #edf2f7;
  display: flex;
  flex-direction: column;
}

.activity-card.full-width {
  grid-column: 1 / -1;
  background: #f0f7ff;
  border-color: #d0e3f8;
}

.act-badge {
  font-size: 0.72rem;
  font-weight: 700;
  color: #065f46;
  background: #d1fae5;
  padding: 2px 8px;
  border-radius: 4px;
  display: inline-block;
  align-self: flex-start;
  margin-bottom: 8px;
}

.activity-card h4 {
  font-family: var(--font-khmer-title);
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
}

.activity-card p {
  font-size: 0.88rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin: 0;
}

/* Events Grid */
.events-features-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.event-feature-item {
  padding: 20px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
}

.event-feature-item.full-width-feature {
  grid-column: 1 / -1;
  background: #fefce8;
  border-color: #fef08a;
}

.event-feature-item h4 {
  font-family: var(--font-khmer-title);
  font-size: 1.02rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 8px 0;
}

.event-feature-item p {
  font-size: 0.88rem;
  color: var(--text-secondary);
  line-height: 1.65;
  margin: 0;
}

/* Plan Visit Card */
.plan-visit-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 26px;
  margin-top: 36px;
  box-shadow: 0 4px 16px rgba(0, 45, 92, 0.05);
}

.visit-card-header {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 20px;
  border-bottom: 1px solid #f1f5f9;
  padding-bottom: 14px;
}

.visit-ico {
  color: var(--accent-red);
  margin-top: 3px;
}

.visit-card-header h3 {
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
}

.visit-card-header p {
  font-size: 0.86rem;
  color: #64748b;
  margin: 0;
}

.visit-details-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  margin-bottom: 22px;
}

.visit-detail-col h5 {
  font-family: var(--font-khmer-title);
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 10px 0;
}

.address-text {
  font-size: 0.9rem;
  color: #334155;
  line-height: 1.65;
  margin: 0 0 10px 0;
}

.info-guide-text {
  font-size: 0.86rem;
  color: #64748b;
  line-height: 1.6;
  margin: 0 0 12px 0;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.84rem;
  color: #15803d;
  font-weight: 600;
}

.contact-line {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.88rem;
  color: #334155;
  margin: 0 0 8px 0;
}

.cta-reserve-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: var(--primary-blue);
  color: #ffffff;
  padding: 12px 20px;
  border-radius: 8px;
  border: none;
  font-weight: 700;
  font-size: 0.92rem;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.cta-reserve-btn:hover {
  background: var(--primary-blue-hover);
  transform: translateY(-1px);
}

@media (max-width: 768px) {
  .facility-main-card {
    padding: 20px 16px;
  }

  .highlights-grid,
  .venues-cards-grid,
  .activity-row-cards,
  .events-features-grid,
  .visit-details-grid {
    grid-template-columns: 1fr;
  }
}

/* Video Feature Section */
.video-feature-section {
  background: #ffffff;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  padding: 22px 24px;
  box-shadow: 0 4px 16px rgba(0, 45, 92, 0.04);
  margin-bottom: 28px;
}

.video-section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
  flex-wrap: wrap;
  gap: 12px;
  padding-bottom: 14px;
  border-bottom: 1px solid #edf1f5;
}

.video-header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.video-icon-wrap {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: #fff8e7;
  border: 1px solid #f0d58a;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.gold-ico {
  color: var(--accent-gold, #c89d34);
}

.video-section-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 2px 0;
  line-height: 1.35;
}

.video-sub-desc {
  font-size: 0.82rem;
  color: #64748b;
  display: block;
}

.header-video-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.yt-watch-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: #ff0000;
  color: #ffffff;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 0.84rem;
  font-weight: 600;
  text-decoration: none;
  transition: all var(--transition-fast);
  box-shadow: 0 2px 8px rgba(255, 0, 0, 0.25);
}

.yt-watch-btn:hover {
  background: #cc0000;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(255, 0, 0, 0.35);
  color: #ffffff;
}

.video-iframe-player {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: none;
}

.fb-watch-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: #1877f2;
  color: #ffffff;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 0.84rem;
  font-weight: 600;
  text-decoration: none;
  transition: all var(--transition-fast);
  box-shadow: 0 2px 8px rgba(24, 119, 242, 0.25);
}

.fb-watch-btn:hover {
  background: #166fe5;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(24, 119, 242, 0.35);
  color: #ffffff;
}

.video-player-wrapper {
  position: relative;
  width: 100%;
  max-width: 860px;
  margin: 0 auto;
  aspect-ratio: 16 / 9;
  background: #0f172a;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
  border: 1px solid #e2e8f0;
}

.html5-video-player {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  background: #0f172a;
}

.fb-video-iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: none;
}

.video-helper-bar {
  max-width: 860px;
  margin: 12px auto 0;
  padding: 10px 16px;
  background: #f8fafc;
  border-radius: 8px;
  border: 1px dashed #cbd5e1;
  text-align: center;
}

.video-helper-text {
  font-size: 0.85rem;
  color: #64748b;
  line-height: 1.5;
}

.video-sub-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: #1877f2;
  font-size: 0.82rem;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.2s ease;
}

.video-sub-link:hover {
  color: #0d65d9;
  text-decoration: underline;
}


</style>

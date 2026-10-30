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
            {{ lang === 'km' ? '១. កោះស្លាកែត ស្ទូឌីយោ (Koh Slaket Studios)' : '1. Koh Slaket Studios - Overview' }}
          </h1>
          <p class="facility-subtitle">
            {{ lang === 'km' 
              ? 'គោលដៅទេសចរណ៍ដែលរួមបញ្ចូលនូវវប្បធម៌ ធម្មជាតិស្រស់បំព្រង និងបទពិសោធន៍ម្ហូបអាហារចម្រុះសម្បូរបែប ត្រឹមតែ ២០ នាទីពីរាជធានីភ្នំពេញ' 
              : 'A Destination Blending Culture, Nature and Diverse Culinary Experiences — Just 20 Minutes from Phnom Penh' }}
          </p>
          <div class="gold-divider"></div>
        </header>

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
                ? 'ស្វែងយល់ពីបដិសណ្ឋារកិច្ចបែបខ្មែរក្នុងបរិយាកាសធម្មជាតិដ៏ស្រស់បំព្រង ស្ថិតនៅចម្ងាយប្រមាណ ២០ នាទីពីរាជធានីភ្នំពេញ។ កោះស្លាកែត ស្ទូឌីយោ (Koh Slaket Studios) ប្រមូលផ្តុំទៅដោយបទពិសោធន៍ទទួលទានអាហារចម្រុះ ការស្វែងយល់ពីវប្បធម៌ ការលំហែកាយកម្សាន្ត និងសកម្មភាពច្នៃប្រឌិតជាច្រើន ក្នុងគោលដៅតែមួយដ៏កក់ក្តៅ សម្រាប់ភ្ញៀវជាតិ និងអន្តរជាតិ គូស្វាមីភរិយា ក្រុមគ្រួសារ និងការជួបជុំជាក្រុម។'
                : 'Discover Khmer hospitality in a natural setting approximately 20 minutes from Phnom Penh. Koh Slaket Studios brings together diverse dining experiences, cultural discovery, recreation, and creative activities in one welcoming destination for local and international visitors, couples, families, and groups.' }}
            </p>
            <p class="intro-desc">
              {{ lang === 'km'
                ? 'មានទីតាំងស្ថិតនៅក្នុងស្រុកកៀនស្វាយ ខេត្តកណ្តាល កោះស្លាកែត ស្ទូឌីយោ ផ្តល់ជូននូវកន្លែងសម្រាកលំហែដ៏ស្រស់ស្រាយគេចចេញពីភាពអ៊ូអរនៃទីក្រុង។ នៅទីនេះ វប្បធម៌ខ្មែរ ធម្មជាតិជុំវិញ និងបទពិសោធន៍ម្ហូបអាហារដ៏សម្បូរបែបបានរួមបញ្ចូលគ្នា បង្កើតបានជាលំហសម្រាប់សម្រាក បង្កើនភាពស្និទ្ធស្នាល និងកសាងអនុស្សាវរីយ៍យូរអង្វែង។'
                : 'Located in Kien Svay District, Kandal Province, Koh Slaket Studios offers a refreshing escape from the city. Here, Khmer culture, natural surroundings, and diverse culinary experiences come together, creating space to relax, reconnect, and make lasting memories.' }}
            </p>
            <div class="intro-highlights-chips">
              <span class="chip"><MapPin size="13" /> {{ lang === 'km' ? 'កៀនស្វាយ ខេត្តកណ្តាល' : 'Kien Svay, Kandal' }}</span>
              <span class="chip"><Clock size="13" /> {{ lang === 'km' ? '២០ នាទីពីភ្នំពេញ' : '20 Mins from Phnom Penh' }}</span>
              <span class="chip"><Trees size="13" /> {{ lang === 'km' ? 'ធម្មជាតិមាត់ទឹក' : 'Riverside Nature' }}</span>
              <span class="chip"><Utensils size="13" /> {{ lang === 'km' ? 'ភោជនីយដ្ឋានចម្រុះ' : 'Multi-Venue Dining' }}</span>
            </div>
          </div>
        </section>

        <!-- 4. Key Highlights Grid -->
        <section class="section-block">
          <div class="section-title-wrap">
            <h3 class="section-title">
              <Compass size="18" class="sec-icon" />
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

        <!-- 5. Photo Gallery (All Images from folder 'korsala' strictly preserved) -->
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

        <!-- 6. Dining Experiences Details -->
        <section class="section-block">
          <div class="section-title-wrap">
            <h3 class="section-title">
              <Utensils size="18" class="sec-icon" />
              <span>{{ lang === 'km' ? 'ស្វែងយល់ពីបទពិសោធន៍ម្ហូបអាហារ' : 'Discover Our Dining Experiences' }}</span>
            </h3>
          </div>
          <p class="section-intro-text">
            {{ lang === 'km'
              ? 'មិនថាលោកអ្នកចូលចិត្តអាហារសម្រន់រហ័ស ការជួបជុំញ៉ាំអាហារជុំគ្រួសារ ឬការទទួលទានអាហារបែបប្រណីតសម្រាប់ឱកាសពិសេសនោះទេ កោះស្លាកែត ស្ទូឌីយោ មានជម្រើសចម្រុះស្របតាមគ្រប់ចំណង់ចំណូលចិត្ត៖'
              : 'Whether you prefer a casual bite, a shared family feast, or a refined meal for a special occasion, discover dining options suited to different tastes and gatherings:' }}
          </p>

          <div class="venues-cards-grid">
            <!-- 1. Kampingpouy Krom -->
            <div class="venue-tile">
              <div class="venue-tile-badge">{{ lang === 'km' ? 'រានហាលបណ្តែតទឹក' : 'Floating Hut' }}</div>
              <h4 class="venue-tile-title">{{ lang === 'km' ? 'កំពីងពួយក្រោម (Kampingpouy Krom)' : 'Kampingpouy Krom Floating Huts' }}</h4>
              <p class="venue-tile-desc">
                {{ lang === 'km' 
                  ? 'រីករាយជាមួយអាហារឆ្ងាញ់ៗនៅលើរានហាលបណ្តែតទឹក និងគេងលំហែកាយលើអង្រឹងខ្មែរប្រពៃណី។ ស័ក្តិសមបំផុតសម្រាប់គូស្នេហ៍ គ្រួសារ និងការជួបជុំគ្នាជជែកកម្សាន្តក្បែរធម្មជាតិ។' 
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
              <h4 class="venue-tile-title">{{ lang === 'km' ? 'ទីលានបុកល័ក្ខ (Bokleak Khmer Food Court)' : 'Bokleak Khmer Food Court' }}</h4>
              <p class="venue-tile-desc">
                {{ lang === 'km' 
                  ? 'ជម្រើសម្ហូប និងអាហារសម្រន់រហ័សទាន់ចិត្តជាច្រើនមុខ ក្នុងបរិយាកាសបើកចំហររួសរាយរាក់ទាក់ ផ្តល់ភាពងាយស្រួលដល់ក្រុមគ្រួសារក្នុងការជ្រើសរើសម្ហូបជាច្រើនមុខរួមគ្នា។' 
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
              <h4 class="venue-tile-title">{{ lang === 'km' ? 'ភោជនីយដ្ឋានស្រះឈូក (Lotus Pond)' : 'The Lotus Pond Fine Dining' }}</h4>
              <p class="venue-tile-desc">
                {{ lang === 'km' 
                  ? 'អបអរឱកាសពិសេសជាមួយនឹងបទពិសោធន៍ទទួលទានអាហារដ៏ប្រណីត បង្ហាញមុខម្ហូបយ៉ាងយកចិត្តទុកដាក់ និងសេវាកម្មរាក់ទាក់យកចិត្តទុកដាក់បំផុត។' 
                  : 'Mark a special occasion with a more refined dining experience, featuring thoughtfully presented dishes and attentive service amidst serene lotus views.' }}
              </p>
              <router-link to="/facilities/restaurant-cafe/lotus-pond" class="venue-link-btn">
                <span>{{ lang === 'km' ? 'មើលព័ត៌មានលម្អិត' : 'Explore Venue' }}</span>
                <ArrowRight size="13" />
              </router-link>
            </div>

            <!-- 4. LERTEK Fusion (Komping Pouy Ler) -->
            <div class="venue-tile">
              <div class="venue-tile-badge">{{ lang === 'km' ? 'ម្ហូបបែបច្នៃប្រឌិត' : 'Fusion Cuisine' }}</div>
              <h4 class="venue-tile-title">{{ lang === 'km' ? 'កំពីងពួយលើ (LERTEK Fusion Restaurant)' : 'LERTEK Fusion & Set Menus' }}</h4>
              <p class="venue-tile-desc">
                {{ lang === 'km' 
                  ? 'ស្វែងយល់ពីរស់ជាតិម្ហូបបែបច្នៃប្រឌិត Fusion ជាមួយនឹងជម្រើស Set Menu សម្រាប់គូស្វាមីភរិយា គ្រួសារ ការជួបជុំអាជីវកម្ម និងការប្រារព្ធពិធីឯកជន។' 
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
              <h4 class="venue-tile-title">{{ lang === 'km' ? 'ហាងកាហ្វេឌឺហ្សរ (The Shore Café)' : 'The Shore Café' }}</h4>
              <p class="venue-tile-desc">
                {{ lang === 'km' 
                  ? 'ឈប់សម្រាកពិសាកាហ្វេឈ្ងុយឆ្ងាញ់ ភេសជ្ជៈស្រស់ស្រាយ និងជជែកគ្នាក្នុងបរិយាកាសស្ងប់ស្ងាត់មាត់ទឹក ជាកន្លែងជួបជុំដ៏កក់ក្តៅរបស់មិត្តភក្តិ និងក្រុមការងារ។' 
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

        <!-- 7. Nature, Recreation & Cultural Discovery -->
        <section class="section-block">
          <div class="section-title-wrap">
            <h3 class="section-title">
              <Trees size="18" class="sec-icon" />
              <span>{{ lang === 'km' ? 'ធម្មជាតិ ការកម្សាន្ត និងការស្វែងយល់វប្បធម៌' : 'Nature, Recreation & Cultural Discovery' }}</span>
            </h3>
          </div>

          <div class="activity-row-cards">
            <div class="activity-card">
              <div class="act-badge">{{ lang === 'km' ? 'កុមារ និងគ្រួសារ' : 'For Kids' }}</div>
              <h4>{{ lang === 'km' ? 'សួនកុមារ Max’s Playground' : 'Max’s Playground for Children' }}</h4>
              <p>{{ lang === 'km' ? 'កន្លែងលេងកម្សាន្តសុវត្ថិភាពសម្រាប់កុមារ ជួយឱ្យកូនៗរីករាយក្នុងដំណើរកម្សាន្តគ្រួសារក្រោមបរិយាកាសធម្មជាតិ។' : 'Give younger visitors time to play safely and enjoy a delightful family outing in our dedicated children playground.' }}</p>
            </div>

            <div class="activity-card">
              <div class="act-badge">{{ lang === 'km' ? 'យុវវ័យ & មិត្តភក្តិ' : 'For Teens' }}</div>
              <h4>{{ lang === 'km' ? 'The Playhouse សម្រាប់យុវវ័យ' : 'The Playhouse for Teenagers' }}</h4>
              <p>{{ lang === 'km' ? 'កន្លែងកម្សាន្តរបស់យុវវ័យសម្រាប់ចំណាយពេលសប្បាយៗជាមួយមិត្តភក្តិ និងចែករំលែកបទពិសោធន៍ថ្មីៗ។' : 'The Playhouse gives teenagers a welcoming space to enjoy fun recreational games and socialize with friends.' }}</p>
            </div>

            <div class="activity-card">
              <div class="act-badge">{{ lang === 'km' ? 'វប្បធម៌ខ្មែរ' : 'Culture' }}</div>
              <h4>{{ lang === 'km' ? 'បទពិសោធន៍សម្លៀកបំពាក់បុរាណខ្មែរ' : 'Khmer Traditional Costume Experience' }}</h4>
              <p>{{ lang === 'km' ? 'ស្វែងយល់ពីភាពស្រស់ស្អាតនៃសម្លៀកបំពាក់ប្រពៃណីខ្មែរ ដោយការស្លៀកពាក់ និងផ្តិតយករូបភាពអនុស្សាវរីយ៍ដ៏ល្អឯក។' : 'Discover the timeless beauty of Khmer traditional attire with costume fittings and memorable photo shoots around the grounds.' }}</p>
            </div>

            <div class="activity-card">
              <div class="act-badge">{{ lang === 'km' ? 'សិល្បៈម្ហូប' : 'Culinary Arts' }}</div>
              <h4>{{ lang === 'km' ? 'ការបង្ហាញការចម្អិនម្ហូបខ្មែរ' : 'Live Cooking Demonstrations' }}</h4>
              <p>{{ lang === 'km' ? 'ស្វែងយល់ពីវប្បធម៌ម្ហូបអាហារខ្មែរ តាមរយៈការបង្ហាញគ្រឿងផ្សំ របៀបចម្អិន និងប្រវត្តិនៃមុខម្ហូបប្រពៃណីនីមួយៗ។' : 'Explore Khmer gastronomy through cooking demos introducing fresh local ingredients, preparation methods, and historical stories.' }}</p>
            </div>

            <div class="activity-card full-width">
              <div class="act-badge">{{ lang === 'km' ? 'មេឌា & ការនិទានរឿង' : 'Media & Storytelling' }}</div>
              <h4>{{ lang === 'km' ? 'ផលិតកម្មមេឌា និងកម្មវិធី គូព្រេងព្រឹទ្ធ (Kou PrenGPret)' : 'Culture, Storytelling and Kou PrenGPret Media' }}</h4>
              <p>{{ lang === 'km' ? 'កោះស្លាកែត ស្ទូឌីយោ ក៏ជាទីតាំងផលិតសកម្មភាពមេឌា និងការកម្សាន្ត រួមទាំងកម្មវិធី «គូព្រេងព្រឹទ្ធ» ដែលជាកម្មវិធីចែករំលែករឿងរ៉ាវពិតនៃជីវិតអាពាហ៍ពិពាហ៍ និងគ្រួសារដ៏មានអត្ថន័យ។' : 'Koh Slaket Studios is also home to media and creative entertainment productions, including "Kou PrenGPret," a flagship programme sharing real stories of marriage, resilient couples, and harmonious family life.' }}</p>
            </div>
          </div>
        </section>

        <!-- 8. Celebrate, Meet & Create -->
        <section class="section-block">
          <div class="section-title-wrap">
            <h3 class="section-title">
              <Calendar size="18" class="sec-icon" />
              <span>{{ lang === 'km' ? 'ការប្រារព្ធពិធី ការជួបជុំ និងការច្នៃប្រឌិត' : 'Celebrate, Meet and Create' }}</span>
            </h3>
          </div>
          <div class="events-features-grid">
            <div class="event-feature-item">
              <h4>{{ lang === 'km' ? 'ពិធីមង្គលការ និងការអបអរសាទរ' : 'Weddings & Celebrations' }}</h4>
              <p>{{ lang === 'km' ? 'រៀបចំពិធីមង្គលការខ្នាតតូចបែបកក់ក្តៅ ពិធីតាមប្រពៃណីខ្មែរ ការជួបជុំខួបអាពាហ៍ពិពាហ៍ និងពិធីជប់លៀងឯកជន។' : 'Intimate weddings, authentic Khmer ceremonies, evening receptions, anniversaries, and exclusive private celebrations.' }}</p>
            </div>
            <div class="event-feature-item">
              <h4>{{ lang === 'km' ? 'កិច្ចប្រជុំ និងសិក្ខាសាលាក្រុមហ៊ុន' : 'Off-site Meetings & Corporate Gatherings' }}</h4>
              <p>{{ lang === 'km' ? 'កិច្ចប្រជុំយុទ្ធសាស្ត្រ សិក្ខាសាលា ការបណ្តុះបណ្តាល Team-building និងដំណើរកម្សាន្តបុគ្គលិក អមដោយអាហារឆ្ងាញ់ៗ។' : 'Executive meetings, strategic planning sessions, workshops, team-building activities, and staff retreats with curated catering.' }}</p>
            </div>
            <div class="event-feature-item">
              <h4>{{ lang === 'km' ? 'ដំណើរទស្សនកិច្ចជាក្រុម & កម្មវិធី Retreat' : 'Group Visits & Tailored Retreats' }}</h4>
              <p>{{ lang === 'km' ? 'កម្មវិធីរៀបចំពិសេសសម្រាប់ក្រុមគ្រួសារ និងភ្ញៀវទេសចរ រួមបញ្ចូលទាំងអាហារ ការបង្ហាញចម្អិនម្ហូប និងការកម្សាន្ត។' : 'Customized itineraries combining dining, cooking demonstrations, cultural experiences, and wellness activities.' }}</p>
            </div>
            <div class="event-feature-item">
              <h4>{{ lang === 'km' ? 'ការថតរូប និងផលិតវីដេអូ' : 'Photography & Filming Productions' }}</h4>
              <p>{{ lang === 'km' ? 'ទីតាំងដ៏ស័ក្តិសមសម្រាប់ថតរូប Pre-wedding ថតរូបបញ្ឈរ ស្ប៉តពាណិជ្ជកម្ម វីដេអូចម្រៀង និងមាតិកាផ្សព្វផ្សាយ។' : 'Prime scenic backdrop for pre-wedding photo sessions, portraits, commercial shoots, music videos, and cinematic content.' }}</p>
            </div>
          </div>
        </section>

        <!-- 9. Plan Your Visit & Contact Card -->
        <section class="plan-visit-card">
          <div class="visit-card-header">
            <MapPin size="20" class="visit-ico" />
            <div>
              <h3>{{ lang === 'km' ? 'ផែនការធ្វើដំណើរ និងការទាក់ទង' : 'Plan Your Visit & Contact Koh Slaket Studios' }}</h3>
              <p>{{ lang === 'km' ? 'រៀបចំការធ្វើដំណើររបស់លោកអ្នកមកកាន់ កោះស្លាកែត ស្ទូឌីយោ' : 'Everything you need to arrange your upcoming visit or event' }}</p>
            </div>
          </div>

          <div class="visit-details-grid">
            <div class="visit-detail-col">
              <h5>{{ lang === 'km' ? 'ទីតាំងភូមិសាស្ត្រ' : 'Location & Address' }}</h5>
              <p class="address-text">
                {{ lang === 'km' 
                  ? 'កោះស្លាកែត ស្ទូឌីយោ ផ្លូវជាតិលេខ១ ភូមិដីឥដ្ឋកោះផុស ឃុំដីឥដ្ឋ ស្រុកកៀនស្វាយ ខេត្តកណ្តាល ព្រះរាជាណាចក្រកម្ពុជា។' 
                  : 'Koh Slaket Studios, National Road 1, Phum Dey Eth Koh Phos, Khum Dey Eth, Kien Svay District, Kandal Province, Cambodia.' }}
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
                <span><strong>Phone / Telegram / WhatsApp:</strong> +855 16 818 424 / +855 96 8888 811</span>
              </p>
              <p class="contact-line">
                <Mail size="14" />
                <span><strong>Email:</strong> inquiry@kohslaketstudios.com</span>
              </p>
              <p class="contact-line">
                <Globe size="14" />
                <span><strong>Website:</strong> www.kohslaketstudios.com</span>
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
              <span>{{ lang === 'km' ? 'ទាក់ទងកក់តុ ឬសាកសួរព័ត៌មានព្រឹត្តិការណ៍ឥឡូវនេះ' : 'Reserve a Table or Enquire About Events' }}</span>
            </button>
          </div>
        </section>
      </article>

      <!-- Lightbox Modal for Fullscreen Gallery -->
      <Teleport to="body">
        <Transition name="fade">
          <div 
            v-if="isModalOpen" 
            class="lightbox-backdrop" 
            @click="closeModal"
            role="dialog"
            aria-modal="true"
          >
            <div class="lightbox-container" @click.stop>
              <!-- Close Button -->
              <button 
                class="lightbox-btn close-btn" 
                @click="closeModal" 
                :title="lang === 'km' ? 'បិទ' : 'Close'"
                aria-label="Close"
              >
                <X size="22" />
              </button>

              <!-- Prev Button -->
              <button 
                v-if="galleryImages.length > 1"
                class="lightbox-btn nav-btn prev-btn" 
                @click="prevImage" 
                :title="lang === 'km' ? 'រូបមុន' : 'Previous'"
                aria-label="Previous image"
              >
                <ChevronUp size="26" />
              </button>

              <!-- Image Display -->
              <div class="lightbox-image-wrap">
                <img 
                  :src="galleryImages[currentIdx]?.src" 
                  :alt="`Koh Slaket Photo ${currentIdx + 1}`" 
                  class="lightbox-full-img" 
                />
                
                <!-- Image Counter -->
                <div class="lightbox-counter">
                  {{ currentIdx + 1 }} / {{ galleryImages.length }}
                </div>
              </div>

              <!-- Next Button -->
              <button 
                v-if="galleryImages.length > 1"
                class="lightbox-btn nav-btn next-btn" 
                @click="nextImage" 
                :title="lang === 'km' ? 'រូបបន្ទាប់' : 'Next'"
                aria-label="Next image"
              >
                <ChevronDown size="26" />
              </button>
            </div>
          </div>
        </Transition>
      </Teleport>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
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
  Send
} from 'lucide-vue-next';

import imgDJI0048 from '../../assets/images/korsala/DJI_0048.webp';
import imgDJI0096 from '../../assets/images/korsala/DJI_0096.webp';
import imgCapture1 from '../../assets/images/korsala/capture_1772950001974.webp';
import imgCapture2 from '../../assets/images/korsala/capture_1772950058522.webp';
import img0323 from '../../assets/images/korsala/IMG_0323.webp';

const { t, lang, openInquiryModal } = useLanguage();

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
  border: none;
  padding: 3px 10px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}

.facility-title {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
  line-height: 1.35;
}

.facility-subtitle {
  font-size: 0.92rem;
  color: #64748b;
  margin: 0 0 14px 0;
  line-height: 1.5;
}

.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
  margin-bottom: 24px;
}

/* Overview Intro Card */
.overview-intro-card {
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border: none;
  border-radius: 16px;
  padding: 26px 30px;
  margin-bottom: 32px;
}

.intro-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(212, 175, 55, 0.15);
  color: #855d08;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.78rem;
  font-weight: 700;
  margin-bottom: 12px;
  border: none;
}

.intro-headline {
  font-family: var(--font-khmer-title);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 12px 0;
  line-height: 1.4;
}

.intro-desc {
  font-size: 0.95rem;
  color: #334155;
  line-height: 1.7;
  margin: 0 0 10px 0;
}

.intro-highlights-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}

.intro-highlights-chips .chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #ffffff;
  border: none;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--primary-dark);
  box-shadow: 0 1px 4px rgba(0, 45, 92, 0.05);
}

/* Section Blocks */
.section-block {
  margin-bottom: 38px;
}

.section-title-wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
  border-bottom: 1.5px solid #f1f5f9;
  padding-bottom: 10px;
}

.section-title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
}

.section-title .sec-icon {
  color: var(--accent-gold);
}

.gallery-counter-label {
  font-size: 0.78rem;
  font-weight: 600;
  color: #64748b;
  background: #f1f5f9;
  padding: 3px 10px;
  border-radius: 12px;
}

.section-intro-text {
  font-size: 0.93rem;
  color: #475569;
  line-height: 1.6;
  margin: 0 0 18px 0;
}

/* Highlights Grid */
.highlights-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.highlight-box {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 18px 20px;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.highlight-box:hover {
  transform: translateY(-2px);
  border-color: #93c5fd;
  box-shadow: 0 6px 18px rgba(0, 45, 92, 0.06);
}

.hl-icon-wrap {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  background: #e0f2fe;
  color: var(--primary-blue);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
}

.highlight-box h4 {
  font-family: var(--font-khmer-title);
  font-size: 1rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
}

.highlight-box p {
  font-size: 0.88rem;
  color: #64748b;
  line-height: 1.55;
  margin: 0;
}

/* Venues Cards Grid */
.venues-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
}

.venue-tile {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 20px;
  position: relative;
  display: flex;
  flex-direction: column;
  transition: all 0.25s ease;
}

.venue-tile:hover {
  border-color: #3b82f6;
  box-shadow: 0 8px 22px rgba(8, 59, 102, 0.08);
}

.venue-tile-badge {
  align-self: flex-start;
  background: #eef2ff;
  color: #4338ca;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 20px;
  margin-bottom: 10px;
  letter-spacing: 0.4px;
}

.venue-tile-title {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 8px 0;
  line-height: 1.35;
}

.venue-tile-desc {
  font-size: 0.88rem;
  color: #64748b;
  line-height: 1.6;
  margin: 0 0 16px 0;
  flex-grow: 1;
}

.venue-link-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--primary-blue);
  text-decoration: none;
  transition: color 0.2s ease, transform 0.2s ease;
}

.venue-link-btn:hover {
  color: var(--accent-red);
  transform: translateX(3px);
}

/* Activity Row Cards */
.activity-row-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.activity-card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 18px 20px;
}

.activity-card.full-width {
  grid-column: span 2;
  background: linear-gradient(135deg, #f0fdf4 0%, #f8fafc 100%);
  border-color: #bbf7d0;
}

.act-badge {
  display: inline-block;
  background: #f1f5f9;
  color: #475569;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 4px;
  margin-bottom: 8px;
}

.activity-card.full-width .act-badge {
  background: #dcfce7;
  color: #166534;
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
  color: #64748b;
  line-height: 1.55;
  margin: 0;
}

/* Events Features Grid */
.events-features-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.event-feature-item {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-left: 3px solid #3b82f6;
  border-radius: 10px;
  padding: 16px 18px;
}

.event-feature-item h4 {
  font-family: var(--font-khmer-title);
  font-size: 0.96rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
}

.event-feature-item p {
  font-size: 0.86rem;
  color: #64748b;
  line-height: 1.55;
  margin: 0;
}

/* Plan Visit & Contact Card */
.plan-visit-card {
  background: linear-gradient(135deg, #092c4c 0%, #0d3b66 100%);
  color: #ffffff;
  border-radius: 16px;
  padding: 28px 30px;
  margin-top: 16px;
  box-shadow: 0 8px 30px rgba(0, 45, 92, 0.15);
}

.visit-card-header {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 22px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  padding-bottom: 16px;
}

.visit-ico {
  color: #facc15;
  flex-shrink: 0;
  margin-top: 3px;
}

.visit-card-header h3 {
  font-family: var(--font-khmer-title);
  font-size: 1.2rem;
  font-weight: 700;
  margin: 0 0 4px 0;
  color: #ffffff;
}

.visit-card-header p {
  font-size: 0.85rem;
  color: #cbd5e1;
  margin: 0;
}

.visit-details-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  margin-bottom: 24px;
}

.visit-detail-col h5 {
  font-size: 0.95rem;
  font-weight: 700;
  color: #facc15;
  margin: 0 0 10px 0;
}

.address-text {
  font-size: 0.88rem;
  color: #e2e8f0;
  line-height: 1.6;
  margin: 0 0 12px 0;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  color: #94a3b8;
}

.contact-line {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.86rem;
  color: #e2e8f0;
  margin: 0 0 8px 0;
  line-height: 1.5;
}

.contact-line strong {
  color: #ffffff;
}

.visit-action-bar {
  display: flex;
  justify-content: flex-start;
  padding-top: 8px;
}

.cta-reserve-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #d4af37 0%, #b8860b 100%);
  color: #ffffff;
  border: none;
  padding: 11px 24px;
  border-radius: 30px;
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(212, 175, 55, 0.35);
  transition: all 0.25s ease;
}

.cta-reserve-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(212, 175, 55, 0.45);
  background: linear-gradient(135deg, #e6be44 0%, #c49213 100%);
}

@media (max-width: 768px) {
  .highlights-grid,
  .venues-cards-grid,
  .activity-row-cards,
  .events-features-grid,
  .visit-details-grid {
    grid-template-columns: 1fr;
  }
  .activity-card.full-width {
    grid-column: span 1;
  }
  .plan-visit-card {
    padding: 20px 18px;
  }
}

/* Gallery Stack */
.gallery-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  margin-top: 10px;
}

.gallery-photo-card {
  width: 100%;
}

.photo-frame {
  position: relative;
  width: 100%;
  border-radius: 16px;
  overflow: hidden;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(0, 45, 92, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
  display: flex;
  justify-content: center;
  align-items: center;
}

.photo-frame:hover {
  transform: translateY(-2px);
  border-color: #93c5fd;
  box-shadow: 0 12px 28px rgba(8, 59, 102, 0.12);
}

.gallery-photo-img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.photo-frame:hover .gallery-photo-img {
  transform: scale(1.015);
}

/* Hover Action Pill */
.photo-hover-pill {
  position: absolute;
  bottom: 20px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(8, 59, 102, 0.9);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: #ffffff;
  padding: 8px 20px;
  border-radius: 30px;
  font-size: 0.88rem;
  font-weight: 600;
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.25);
  opacity: 0;
  transform: translateY(8px);
  transition: all 0.25s ease;
  pointer-events: none;
}

.photo-frame:hover .photo-hover-pill {
  opacity: 1;
  transform: translateY(0);
}

/* Lightbox Modal */
.lightbox-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.9);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 20px;
}

.lightbox-container {
  position: relative;
  max-width: 95vw;
  max-height: 92vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.lightbox-image-wrap {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.lightbox-full-img {
  max-width: 90vw;
  max-height: 85vh;
  object-fit: contain;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
}

.lightbox-counter {
  margin-top: 12px;
  background: rgba(255, 255, 255, 0.15);
  color: #ffffff;
  font-size: 0.85rem;
  font-weight: 600;
  padding: 4px 14px;
  border-radius: 20px;
  backdrop-filter: blur(4px);
}

/* Lightbox Buttons */
.lightbox-btn {
  background: #ffffff;
  color: #1e293b;
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
  transition: transform 0.2s ease, background 0.2s ease;
  z-index: 10;
}

.lightbox-btn:hover {
  transform: scale(1.1);
  background: #f1f5f9;
}

.close-btn {
  position: absolute;
  top: -18px;
  right: -18px;
  width: 40px;
  height: 40px;
}

.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 46px;
  height: 46px;
}

.nav-btn:hover {
  transform: translateY(-50%) scale(1.1);
}

.prev-btn {
  left: -24px;
}

.next-btn {
  right: -24px;
}

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 768px) {
  .facility-main-card {
    padding: 20px 16px 28px;
  }
  .close-btn {
    top: 8px;
    right: 8px;
  }
  .prev-btn {
    left: 8px;
  }
  .next-btn {
    right: 8px;
  }
  .lightbox-full-img {
    max-width: 95vw;
    max-height: 75vh;
  }
}
</style>

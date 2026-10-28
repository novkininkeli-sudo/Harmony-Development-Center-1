<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box biography-article-card">
        <!-- 1. Page Header & Breadcrumb -->
        <header class="bio-page-header">
          <nav class="breadcrumb-trail" aria-label="Breadcrumb">
            <router-link to="/">{{ t.nav.home }}</router-link>
            <span class="crumb-sep">/</span>
            <router-link to="/overview">{{ t.overview.title }}</router-link>
            <span class="crumb-sep">/</span>
            <span class="active-crumb">
              {{ lang === 'km' ? '១១. ជីវប្រវត្តិស្ថាបនិក និងក្រុមប្រឹក្សាភិបាល' : '11. Biography of Founder & Board of Directors' }}
            </span>
          </nav>

          <div class="bio-header-action-row">
            <div class="bio-title-group">
              <h1 class="bio-main-heading">
                {{ lang === 'km' ? '១១. ជីវប្រវត្តិស្ថាបនិក និងក្រុមប្រឹក្សាភិបាល' : '11. Biography of Founder & Board of Directors' }}
              </h1>
              <p class="bio-subtitle">
                {{ lang === 'km' 
                  ? 'ស្វែងយល់ពីជីវប្រវត្តិវិជ្ជាជីវៈ សមិទ្ធផលស្នាដៃ និងទស្សនវិស័យរបស់ស្ថាបនិក និងក្រុមប្រឹក្សាភិបាលនៃ HDC' 
                  : 'Professional biography, achievements, and visionary leadership of HDC Founder and Board of Directors' }}
              </p>
            </div>

            <!-- PDF Download / View Button -->
            <a 
              href="/documents/Pich_Chetra_Professional_Biography_KH_Updated.pdf" 
              target="_blank" 
              class="download-pdf-btn"
              :title="lang === 'km' ? 'ទាញយកឯកសារជីវប្រវត្តិ PDF' : 'Download Biography PDF'"
            >
              <FileDown size="16" />
              <span>{{ lang === 'km' ? 'ឯកសារជីវប្រវត្តិ PDF' : 'Download Official PDF' }}</span>
            </a>
          </div>

          <div class="bio-header-line"></div>
        </header>

        <!-- 2. Hero Profile Card - Mr. Pich Chetra -->
        <section class="bio-hero-card">
          <div class="hero-card-grid">
            <!-- Left Portrait Photo -->
            <div class="hero-photo-column">
              <div class="hero-photo-frame" @click="openPichChetraModal">
                <img 
                  :src="pichChetraImg" 
                  :alt="lang === 'km' ? 'លោក ពេជ្រ ចិត្រា' : 'Mr. Pich Chetra'" 
                  class="hero-portrait-img"
                  loading="eager"
                />
                <div class="hero-photo-pill">
                  <Maximize2 size="14" />
                  <span>{{ lang === 'km' ? 'ពង្រីករូបភាព' : 'View Full Portrait' }}</span>
                </div>
              </div>
            </div>

            <!-- Right Info Details -->
            <div class="hero-info-column">
              <div class="hero-badge-strip">
                <span class="badge-role gold-badge">
                  <ShieldCheck size="13" />
                  {{ lang === 'km' ? 'ស្ថាបនិក & ប្រធានក្រុមប្រឹក្សាភិបាល' : 'Founder & Board of Directors' }}
                </span>
                <span class="badge-role blue-badge">
                  <Briefcase size="13" />
                  {{ lang === 'km' ? 'បទពិសោធន៍ ៣០+ ឆ្នាំ' : '30+ Years Experience' }}
                </span>
              </div>

              <h2 class="hero-name">{{ lang === 'km' ? 'លោក ពេជ្រ ចិត្រា' : 'Mr. Pich Chetra' }}</h2>
              <h3 class="hero-roles-subtitle">
                {{ lang === 'km' 
                  ? 'សហគ្រិន | ផលិតករ | អ្នកជំរុញការអភិវឌ្ឍសង្គម | ពិធីករ' 
                  : 'Entrepreneur | Producer | Social Development Advocate | Host / Emcee' }}
              </h3>

              <p class="hero-intro-text">
                {{ lang === 'km'
                  ? 'លោក ពេជ្រ ចិត្រា ជាសហគ្រិន ផលិតករ អ្នកជំរុញការអភិវឌ្ឍសង្គម និងពិធីករជនជាតិខ្មែរ ដែលមានបទពិសោធន៍វិជ្ជាជីវៈជាង ៣០ ឆ្នាំ ក្នុងវិស័យបដិសណ្ឋារកិច្ច ការដឹកនាំអាជីវកម្ម ការគ្រប់គ្រង និងអភិវឌ្ឍម៉ាកយីហោ ព្រមទាំងឧស្សាហកម្មច្នៃប្រឌិត។ ការងាររបស់លោកផ្សារភ្ជាប់នវានុវត្តន៍អាជីវកម្មជាមួយការអភិរក្សវប្បធម៌ខ្មែរ ការអប់រំ និងការលើកកម្ពស់សុខដុមរមនារបស់គូស្វាមីភរិយា អាជីព គ្រួសារ និងសហគមន៍។'
                  : 'Mr. Pich Chetra is a Cambodian entrepreneur, producer, social development advocate, and host with over 30 years of professional experience in hospitality, business leadership, brand management and development, as well as creative industries. His work connects business innovation with the preservation of Cambodian culture, education, and the enhancement of harmony among couples, careers, families, and communities.' }}
              </p>

              <!-- Highlight Metrics Strip -->
              <div class="hero-stats-grid">
                <div class="stat-box">
                  <div class="stat-number">30+</div>
                  <div class="stat-label">{{ lang === 'km' ? 'ឆ្នាំនៃបទពិសោធន៍' : 'Years Experience' }}</div>
                </div>
                <div class="stat-box">
                  <div class="stat-number">5+</div>
                  <div class="stat-label">{{ lang === 'km' ? 'វិស័យអាជីវកម្មស្នូល' : 'Core Sectors' }}</div>
                </div>
                <div class="stat-box">
                  <div class="stat-number">Koh Slaket</div>
                  <div class="stat-label">{{ lang === 'km' ? 'Studios ប្រធានក្រុមប្រឹក្សា' : 'Studios Board Chairman' }}</div>
                </div>
                <div class="stat-box">
                  <div class="stat-number">HDC</div>
                  <div class="stat-label">{{ lang === 'km' ? 'ស្ថាបនិក & ប្រធានក្រុមប្រឹក្សា' : 'Founder & Board Chair' }}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 3. Section 1: Brief Professional Biography & Sectors -->
        <section class="bio-content-section">
          <div class="section-title-wrap">
            <div class="section-icon-box">
              <Layers size="18" />
            </div>
            <div>
              <h3 class="section-heading">{{ lang === 'km' ? 'ជីវប្រវត្តិវិជ្ជាជីវៈសង្ខេប' : 'Brief Professional Biography' }}</h3>
              <p class="section-subtext">{{ lang === 'km' ? 'ទិដ្ឋភាពទូទៅនៃវិស័យអាជីវកម្ម និងទិសដៅយុទ្ធសាស្ត្រ' : 'Strategic industry presence and core business sectors' }}</p>
            </div>
          </div>

          <!-- Business Sectors Tag Pills -->
          <div class="sectors-container">
            <h4 class="sectors-title">
              <Sparkles size="15" class="gold-icon" />
              <span>{{ lang === 'km' ? 'វិស័យអាជីវកម្មស្នូល (Business Sectors)៖' : 'Core Business Sectors:' }}</span>
            </h4>
            <div class="sector-badges-grid">
              <div class="sector-badge">
                <Compass size="15" />
                <span>{{ lang === 'km' ? 'នវានុវត្តន៍ផ្នែកបដិសណ្ឋារកិច្ច និងទេសចរណ៍' : 'Hospitality & Tourism Innovation' }}</span>
              </div>
              <div class="sector-badge">
                <Activity size="15" />
                <span>{{ lang === 'km' ? 'សុខុមាលភាព' : 'Wellness' }}</span>
              </div>
              <div class="sector-badge">
                <GraduationCap size="15" />
                <span>{{ lang === 'km' ? 'ការអប់រំ' : 'Education' }}</span>
              </div>
              <div class="sector-badge">
                <Film size="15" />
                <span>{{ lang === 'km' ? 'ភាពយន្ត ប្រព័ន្ធផ្សព្វផ្សាយ និងការកម្សាន្ត' : 'Film, Media & Entertainment' }}</span>
              </div>
            </div>
          </div>
        </section>

        <!-- 4. Section 2: Business Leadership -->
        <section class="bio-content-section">
          <div class="section-title-wrap">
            <div class="section-icon-box">
              <Building2 size="18" />
            </div>
            <div>
              <h3 class="section-heading">{{ lang === 'km' ? 'ការដឹកនាំអាជីវកម្ម' : 'Business Leadership' }}</h3>
              <p class="section-subtext">{{ lang === 'km' ? 'សហគ្រាស និងគម្រោងយុទ្ធសាស្ត្រក្រោមការដឹកនាំ' : 'Enterprises and strategic ventures under leadership' }}</p>
            </div>
          </div>

          <!-- Brand Motto Quote Card -->
          <div class="brand-motto-card">
            <div class="quote-mark">“</div>
            <div class="motto-body">
              <span class="motto-badge">{{ lang === 'km' ? 'គោលជំហរម៉ាកយីហោ Koh Slaket Studios' : 'Koh Slaket Studios Brand Positioning' }}</span>
              <p class="motto-khmer">«ការរួមបញ្ចូលវប្បធម៌ ធម្មជាតិ និងបទពិសោធន៍ម្ហូបអាហារដ៏សម្បូរបែប»</p>
              <p class="motto-english">"The fusion of culture, nature, and rich culinary experiences."</p>
            </div>
          </div>

          <p class="bio-text-para">
            {{ lang === 'km'
              ? 'ក្នុងតួនាទីជាប្រធានក្រុមប្រឹក្សាភិបាលនៃ Koh Slaket Studios លោកដឹកនាំយុទ្ធសាស្ត្រអភិវឌ្ឍន៍គោលដៅនេះ ក្រោមគោលជំហរម៉ាកយីហោ «ការរួមបញ្ចូលវប្បធម៌ ធម្មជាតិ និងបទពិសោធន៍ម្ហូបអាហារដ៏សម្បូរបែប»។ អាជីវកម្មរបស់លោករួមមានក្រុមហ៊ុន Davitra Cambodia, ផលិតកម្មចម្រៀង Davitra Media, វិទ្យាស្ថាន Davitra Institute, ប្រព័ន្ធពាណិជ្ជកម្មអេឡិចត្រូនិក Shop&Luck និងកម្មវិធីភាពយន្ត និងតន្ត្រី Kon Pheek។ វិស័យអាជីវកម្មដែលលោកផ្ដោតលើ រួមមានទេសចរណ៍ សុខុមាលភាព ការអប់រំ និងការកម្សាន្តឌីជីថល។'
              : 'In his capacity as Chairman of the Board of Directors of Koh Slaket Studios, he leads the strategic development of this destination under the brand positioning "The fusion of culture, nature, and rich culinary experiences." His enterprises include Davitra Cambodia, Davitra Media Music Production, Davitra Institute, Shop&Luck e-commerce platform, and Kon Pheek film and music programs. The business sectors he focuses on encompass tourism, wellness, education, and digital entertainment.' }}
          </p>

          <!-- Venture Cards Grid -->
          <div class="ventures-cards-grid">
            <div class="venture-card">
              <div class="venture-icon-bubble">
                <Building size="18" />
              </div>
              <h4>Koh Slaket Studios</h4>
              <p>{{ lang === 'km' ? 'គោលដៅទេសចរណ៍វប្បធម៌ ធម្មជាតិ និងម្ហូបអាហារ' : 'Cultural, nature & culinary destination' }}</p>
            </div>

            <div class="venture-card">
              <div class="venture-icon-bubble">
                <Store size="18" />
              </div>
              <h4>Davitra Cambodia</h4>
              <p>{{ lang === 'km' ? 'ក្រុមហ៊ុនមេអភិវឌ្ឍន៍ធុរកិច្ច និងវិនិយោគ' : 'Enterprise business development & investment' }}</p>
            </div>

            <div class="venture-card">
              <div class="venture-icon-bubble">
                <Music size="18" />
              </div>
              <h4>Davitra Media</h4>
              <p>{{ lang === 'km' ? 'ផលិតកម្មចម្រៀង វីដេអូ និងមាតិកាច្នៃប្រឌិត' : 'Music production & creative media house' }}</p>
            </div>

            <div class="venture-card">
              <div class="venture-icon-bubble">
                <GraduationCap size="18" />
              </div>
              <h4>Davitra Institute</h4>
              <p>{{ lang === 'km' ? 'វិទ្យាស្ថានបណ្តុះបណ្តាល និងអភិវឌ្ឍន៍ធនធាន' : 'Training, education & professional institute' }}</p>
            </div>

            <div class="venture-card">
              <div class="venture-icon-bubble">
                <ShoppingBag size="18" />
              </div>
              <h4>Shop&Luck</h4>
              <p>{{ lang === 'km' ? 'ប្រព័ន្ធពាណិជ្ជកម្មអេឡិចត្រូនិកទំនើប' : 'E-commerce platform & retail innovations' }}</p>
            </div>

            <div class="venture-card">
              <div class="venture-icon-bubble">
                <Film size="18" />
              </div>
              <h4>Kon Pheek</h4>
              <p>{{ lang === 'km' ? 'កម្មវិធីភាពយន្ត និងតន្ត្រីឌីជីថល' : 'Film & music programming and streaming' }}</p>
            </div>
          </div>
        </section>

        <!-- 5. Section 3: Cultural Production & Kou PrenGPret -->
        <section class="bio-content-section">
          <div class="section-title-wrap">
            <div class="section-icon-box">
              <Palette size="18" />
            </div>
            <div>
              <h3 class="section-heading">{{ lang === 'km' ? 'ការផលិត និងការរួមចំណែកផ្នែកវប្បធម៌' : 'Production and Cultural Contribution' }}</h3>
              <p class="section-subtext">{{ lang === 'km' ? 'ការកសាងកេរដំណែលសិល្បៈ ការអប់រំ និងកម្មវិធីគូព្រេងព្រឹទ្ធ' : 'Artistic legacy, educational productions, and Kou PrenGPret program' }}</p>
            </div>
          </div>

          <p class="bio-text-para">
            {{ lang === 'km'
              ? 'ក្នុងនាមជាសហស្ថាបនិក ផលិតករប្រតិបត្តិ និងពិធីករកម្មវិធី Kou Preng Pret រួមជាមួយភរិយាលោកស្រី ច័ន្ទ ដាវី លោកនាំយកប្រធានបទអភិវឌ្ឍន៍គូស្វាមីភរិយា និងគ្រួសារ មកពិភាក្សាជាសាធារណៈ តាមរយៈកម្មវិធីជជែកកម្សាន្តបែបជីវិតពិតរបស់គូស្វាមីភរិយា ដែលបញ្ចូលការអប់រំ និងការកម្សាន្ត។'
              : 'As Co-founder, Executive Producer, and Host of the Kou Preng Pret program alongside his wife Mrs. Chan Davy, he brings topics of couple and family development to public discourse through a real-life couple talk show that blends education and entertainment.' }}
          </p>

          <!-- Ministry Endorsements Box -->
          <div class="endorsement-box">
            <div class="endorsement-item">
              <Award size="20" class="gold-icon" />
              <div>
                <strong>{{ lang === 'km' ? 'ការទទួលស្គាល់ជាផ្លូវការ' : 'Official Government Recognition' }}</strong>
                <p>{{ lang === 'km' ? 'ទទួលស្គាល់ជាផ្លូវការដោយ ក្រសួងព័ត៌មាន និងទទួលបានការគាំទ្រយ៉ាងពេញទំហឹងពី ក្រសួងវប្បធម៌ និងវិចិត្រសិល្បៈ' : 'Officially recognized by the Ministry of Information, and fully supported by the Ministry of Culture and Fine Arts.' }}</p>
              </div>
            </div>
            <div class="endorsement-item">
              <Globe size="20" class="blue-icon" />
              <div>
                <strong>{{ lang === 'km' ? 'វិសាលភាពផ្សព្វផ្សាយទូលំទូលាយ' : 'Broad Public Reach' }}</strong>
                <p>{{ lang === 'km' ? 'ផ្សព្វផ្សាយទៅដល់ទស្សនិកជនយ៉ាងទូលំទូលាយ ទាំងនៅក្នុងព្រះរាជាណាចក្រកម្ពុជា និងក្នុងសហគមន៍ខ្មែរនៅក្រៅប្រទេស' : 'Reaching a widespread audience across Cambodia and overseas Khmer communities internationally.' }}</p>
              </div>
            </div>
          </div>

          <p class="bio-text-para">
            {{ lang === 'km'
              ? 'ស្នាដៃផលិតរបស់លោករួមមាន បទចម្រៀងខ្មែរនិពន្ធថ្មី និងវីដេអូចម្រៀង វីដេអូអប់រំ និងកម្សាន្ត បទចម្រៀងប្រពៃណីខ្មែរសម្រាប់ក្រសួងវប្បធម៌ និងវិចិត្រសិល្បៈ ព្រមទាំងការផលិតបទចម្រៀងអប់រំសម្រាប់សមាគមអាហារូបករណ៍សិស្សនិស្សិត។'
              : 'His production portfolio includes original Khmer songs and music videos, educational and entertaining videos, traditional Khmer songs for the Ministry of Culture and Fine Arts, as well as educational song productions for scholarship associations.' }}
          </p>

          <!-- Famous Songs Highlight Grid -->
          <div class="hit-songs-container">
            <h4 class="hit-songs-title">
              <Music size="16" class="gold-icon" />
              <span>{{ lang === 'km' ? 'បទចម្រៀងល្បីៗដែលទទួលបានការទទួលស្គាល់នៅថ្នាក់ជាតិ៖' : 'Nationally Acclaimed Hit Songs:' }}</span>
            </h4>
            <div class="hit-songs-grid">
              <div class="hit-song-card">
                <div class="song-disc-ico">🎵</div>
                <div class="song-details">
                  <span class="song-title">«អូនលែងប្ដីហើយ»</span>
                  <span class="song-singer">{{ lang === 'km' ? 'ច្រៀងដោយ៖ ខាត់ សុឃីម' : 'Singer: Khat Sokhim' }}</span>
                </div>
              </div>

              <div class="hit-song-card">
                <div class="song-disc-ico">🎵</div>
                <div class="song-details">
                  <span class="song-title">«គូព្រេងព្រឹទ្ធ»</span>
                  <span class="song-singer">{{ lang === 'km' ? 'ច្រៀងដោយ៖ ហ៊ីម ស៊ីវន និង ឯក ស៊ីដេ' : 'Singers: Him Sivorn & Ek Side' }}</span>
                </div>
              </div>

              <div class="hit-song-card">
                <div class="song-disc-ico">🎵</div>
                <div class="song-details">
                  <span class="song-title">«ខកស្នេហ៍មុខរោងចក្រ»</span>
                  <span class="song-singer">{{ lang === 'km' ? 'ច្រៀងដោយ៖ វឿន ជីវ៉ា' : 'Singer: Voeun Chiva' }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Awards Highlight -->
          <div class="award-callout-card">
            <Trophy size="22" class="award-icon" />
            <div class="award-text">
              <strong>Pleng Music Awards (Smart)</strong>
              <p>
                {{ lang === 'km' 
                  ? 'សមិទ្ធផលសំខាន់ៗក៏រួមមានការទទួលស្គាល់តាមរយៈកម្មវិធីពានរង្វាន់តន្ត្រី Pleng Music Awards របស់ Smart ព្រមទាំងកិច្ចព្រមព្រៀងសហប្រតិបត្តិការទាក់ទងនឹងសិល្បៈចម្រុះ និងការអភិរក្សវប្បធម៌។' 
                  : 'Major achievements also include recognition through the Smart Pleng Music Awards and cooperative agreements concerning mixed arts and cultural heritage preservation.' }}
              </p>
            </div>
          </div>
        </section>

        <!-- 6. Section 4: Social Development & Education -->
        <section class="bio-content-section">
          <div class="section-title-wrap">
            <div class="section-icon-box">
              <HeartHandshake size="18" />
            </div>
            <div>
              <h3 class="section-heading">{{ lang === 'km' ? 'ការជំរុញការអភិវឌ្ឍសង្គម និងការអប់រំ' : 'Social Development and Education' }}</h3>
              <p class="section-subtext">{{ lang === 'km' ? 'មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (HDC) និងសសរស្តម្ភទាំងបី' : 'Harmony Development Center (HDC) and the Three Pillars' }}</p>
            </div>
          </div>

          <p class="bio-text-para">
            {{ lang === 'km'
              ? 'ក្នុងនាមជាស្ថាបនិក និងជាប្រធានក្រុមប្រឹក្សាភិបាលនៃមជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (Harmony Development Center) លោក ពេជ្រ ចិត្រា ជំរុញការអភិវឌ្ឍខ្លួន ការពង្រឹងទំនាក់ទំនង អាពាហ៍ពិពាហ៍ប្រកបដោយការទទួលខុសត្រូវ និងសុខដុមរមនាក្នុងគ្រួសារ តាមរយៈសសរស្តម្ភបី៖ គូស្វាមីភរិយា អាជីព និងគ្រួសារ។'
              : 'As Founder and Chairman of the Board of Directors of Harmony Development Center (HDC), Mr. Pich Chetra fosters self-development, relationship strengthening, responsible marriage, and family harmony through the Three Pillars: Couple, Career, and Family.' }}
          </p>

          <!-- 3 Pillars Cards -->
          <div class="pillars-mini-grid">
            <div class="pillar-mini-card">
              <div class="pillar-icon-circle couple-circle">
                <HeartHandshake size="20" />
              </div>
              <h4>{{ lang === 'km' ? 'គូស្វាមីភរិយា (Couple)' : 'Couple' }}</h4>
              <p>{{ lang === 'km' ? 'ការពង្រឹងទំនាក់ទំនង និងការរៀបចំជីវិតអាពាហ៍ពិពាហ៍ប្រកបដោយការទទួលខុសត្រូវ' : 'Strengthening relationships and responsible marital preparation' }}</p>
            </div>

            <div class="pillar-mini-card">
              <div class="pillar-icon-circle career-circle">
                <Briefcase size="20" />
              </div>
              <h4>{{ lang === 'km' ? 'អាជីព (Career)' : 'Career' }}</h4>
              <p>{{ lang === 'km' ? 'ការអភិវឌ្ឍសមត្ថភាព ភាពជាសហគ្រិន និងការរីកចម្រើនក្នុងវិជ្ជាជីវៈ' : 'Capacity building, entrepreneurial mindset, and career growth' }}</p>
            </div>

            <div class="pillar-mini-card">
              <div class="pillar-icon-circle family-circle">
                <Users size="20" />
              </div>
              <h4>{{ lang === 'km' ? 'គ្រួសារ (Family)' : 'Family' }}</h4>
              <p>{{ lang === 'km' ? 'ការកសាងគ្រួសាររឹងមាំ សុភមង្គល និងសុខដុមរមនាយូរអង្វែង' : 'Building resilient, loving, and harmonious family foundations' }}</p>
            </div>
          </div>

          <!-- Speaker & Trainer Highlights -->
          <div class="speaker-topics-card">
            <h4 class="speaker-title">
              <GraduationCap size="16" class="gold-icon" />
              <span>{{ lang === 'km' ? 'ការបណ្តុះបណ្តាល និងការធ្វើជាវាគ្មិនកិត្តិយស (Speaker & Trainer Topics)៖' : 'Speaker & Trainer Core Topics:' }}</span>
            </h4>
            <div class="topics-tags-wrap">
              <span class="topic-tag">🌟 {{ lang === 'km' ? 'សហគ្រិនភាព (Entrepreneurship)' : 'Entrepreneurship' }}</span>
              <span class="topic-tag">💑 {{ lang === 'km' ? 'សហគ្រិនភាពជាគូស្វាមីភរិយា (Couple Entrepreneurship)' : 'Couple Entrepreneurship' }}</span>
              <span class="topic-tag">🏷️ {{ lang === 'km' ? 'ការគ្រប់គ្រងម៉ាកយីហោ (Brand Management)' : 'Brand Management' }}</span>
              <span class="topic-tag">🏨 {{ lang === 'km' ? 'បដិសណ្ឋារកិច្ច (Hospitality)' : 'Hospitality' }}</span>
            </div>
          </div>
        </section>

        <!-- 7. Section 5: Board of Directors & Executive Leaders Grid -->
        <section class="bio-content-section board-section">
          <div class="section-title-wrap">
            <div class="section-icon-box">
              <Users size="18" />
            </div>
            <div>
              <h3 class="section-heading">{{ lang === 'km' ? 'ក្រុមប្រឹក្សាភិបាល និងគណៈគ្រប់គ្រងជាន់ខ្ពស់ HDC' : 'Board of Directors & Senior Management' }}</h3>
              <p class="section-subtext">{{ lang === 'km' ? 'ថ្នាក់ដឹកនាំដែលមានបទពិសោធន៍ក្នុងការជំរុញបេសកកម្មសុខដុមរមនា' : 'Experienced leaders driving the institutional mission of harmony' }}</p>
            </div>
          </div>

          <div class="board-members-grid">
            <div 
              v-for="(member, idx) in t.overview.structure.levels" 
              :key="idx" 
              class="board-member-card"
              @click="openFullScreen(idx)"
              role="button"
              tabindex="0"
              @keydown.enter="openFullScreen(idx)"
              @keydown.space.prevent="openFullScreen(idx)"
              :title="lang === 'km' ? 'ចុចដើម្បីមើលព័ត៌មានលម្អិត' : 'Click to View Profile'"
            >
              <div class="member-photo-box">
                <img :src="getMemberImage(idx, member.image)" :alt="member.name" class="member-photo-img" />
                <div class="member-hover-pill">
                  <Eye size="14" />
                  <span>{{ lang === 'km' ? 'មើលព័ត៌មាន' : 'View' }}</span>
                </div>
              </div>
              <div class="member-text-box">
                <span class="member-pos-pill" :class="getPosPillClass(idx)">
                  {{ member.position }}
                </span>
                <h4 class="member-card-name">{{ member.name }}</h4>
              </div>
            </div>
          </div>
        </section>

        <!-- Reusable Fullscreen Lightbox Modal -->
        <LeaderPhotoModal 
          :is-open="isModalOpen"
          :initial-index="selectedMemberIdx"
          :members="t.overview.structure.levels"
          :member-images="memberImages"
          @close="closeFullScreen"
          @change="(newIdx) => selectedMemberIdx = newIdx"
        />
      </article>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import LeaderPhotoModal from '../../components/common/LeaderPhotoModal.vue';
import { 
  FileDown, 
  Maximize2, 
  ShieldCheck, 
  Briefcase, 
  Sparkles, 
  Compass, 
  Activity, 
  GraduationCap, 
  Film, 
  Building2, 
  Building, 
  Store, 
  Music, 
  ShoppingBag, 
  Palette, 
  Award, 
  Globe, 
  Trophy, 
  HeartHandshake, 
  Users, 
  Eye,
  Layers
} from 'lucide-vue-next';

import member1Img from '../../assets/members/1.webp';
import member3Img from '../../assets/members/3.webp';
import member4Img from '../../assets/members/4.webp';
import member5Img from '../../assets/members/5.webp';
import member6Img from '../../assets/members/6.webp';
import member7Img from '../../assets/members/2.webp';
import pichChetraImg from '../../assets/members/7.webp';

const { t, lang } = useLanguage();

// Member portraits mapped in order of levels
const memberImages = [pichChetraImg, member1Img, member6Img, member7Img, member3Img, member4Img, member5Img];

const getMemberImage = (idx, fallback) => {
  return memberImages[idx] || fallback;
};

const isModalOpen = ref(false);
const selectedMemberIdx = ref(0);

const openFullScreen = (idx) => {
  selectedMemberIdx.value = idx;
  isModalOpen.value = true;
};

const openPichChetraModal = () => {
  selectedMemberIdx.value = 0;
  isModalOpen.value = true;
};

const closeFullScreen = () => {
  isModalOpen.value = false;
};

const getPosPillClass = (idx) => {
  const posPills = ['gold-pill', 'blue-pill-tag', 'emerald-pill', 'amber-pill', 'teal-pill'];
  return posPills[idx % posPills.length];
};
</script>

<style scoped>
/* Main Card Container */
.biography-article-card {
  padding: 28px 32px 40px;
  background: #ffffff;
  border-radius: var(--radius-md);
  box-shadow: 0 4px 20px rgba(0, 45, 92, 0.05);
  border: none;
}

/* 1. Page Header */
.bio-page-header {
  margin-bottom: 24px;
}

.bio-header-action-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-top: 6px;
}

.bio-title-group {
  flex: 1;
  min-width: 260px;
}

.bio-main-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  line-height: 1.4;
  margin: 0 0 4px 0;
}

.bio-subtitle {
  font-size: 0.88rem;
  color: #64748b;
  margin: 0;
  line-height: 1.5;
}

.download-pdf-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #ffffff;
  color: var(--primary-blue);
  border: 1.5px solid var(--accent-gold);
  border-radius: 8px;
  padding: 8px 14px;
  font-size: 0.82rem;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 2px 8px rgba(212, 175, 55, 0.15);
  transition: all 0.2s ease;
  white-space: nowrap;
}

.download-pdf-btn:hover {
  background: var(--primary-blue);
  color: #ffffff;
  border-color: var(--primary-blue);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 45, 92, 0.2);
}

.bio-header-line {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.2) 80%, transparent 100%);
  width: 100%;
  margin-top: 14px;
}

/* 2. Hero Profile Card */
.bio-hero-card {
  background: linear-gradient(145deg, #ffffff 0%, #f8fafc 100%);
  border: 1.5px solid #e2e8f0;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 6px 24px rgba(0, 45, 92, 0.06);
  margin-bottom: 28px;
}

.hero-card-grid {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 28px;
  align-items: center;
}

.hero-photo-column {
  display: flex;
  justify-content: center;
}

.hero-photo-frame {
  width: 100%;
  max-width: 260px;
  aspect-ratio: 3 / 4;
  border-radius: 14px;
  overflow: hidden;
  border: 3px solid #ffffff;
  box-shadow: 0 8px 24px rgba(0, 45, 92, 0.15);
  position: relative;
  cursor: pointer;
  background: #021a30;
}

.hero-portrait-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.35s ease;
}

.hero-photo-frame:hover .hero-portrait-img {
  transform: scale(1.04);
}

.hero-photo-pill {
  position: absolute;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(3, 26, 48, 0.85);
  backdrop-filter: blur(4px);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  gap: 5px;
  opacity: 0;
  transition: opacity 0.2s ease;
  white-space: nowrap;
}

.hero-photo-frame:hover .hero-photo-pill {
  opacity: 1;
}

.hero-info-column {
  display: flex;
  flex-direction: column;
}

.hero-badge-strip {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}

.badge-role {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.74rem;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 6px;
}

.gold-badge {
  background: #fff8e1;
  color: #8d6e0a;
  border: 1px solid #ffe082;
}

.blue-badge {
  background: #e0f2fe;
  color: #0369a1;
  border: 1px solid #bae6fd;
}

.hero-name {
  font-family: var(--font-khmer-title);
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
  line-height: 1.3;
}

.hero-roles-subtitle {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--accent-gold-dark, #a88132);
  margin: 0 0 12px 0;
  line-height: 1.4;
}

.hero-intro-text {
  font-size: 0.88rem;
  color: #334155;
  line-height: 1.65;
  margin: 0 0 16px 0;
}

.hero-stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  padding-top: 12px;
  border-top: 1px solid #e2e8f0;
}

.stat-box {
  background: #ffffff;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  text-align: center;
}

.stat-number {
  font-size: 1rem;
  font-weight: 800;
  color: var(--primary-blue);
  line-height: 1.2;
}

.stat-label {
  font-size: 0.7rem;
  color: #64748b;
  margin-top: 2px;
  line-height: 1.2;
}

/* Content Sections */
.bio-content-section {
  margin-bottom: 30px;
  padding-bottom: 24px;
  border-bottom: 1px solid #f1f5f9;
}

.section-title-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.section-icon-box {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: linear-gradient(135deg, #021a30 0%, #063158 100%);
  color: var(--accent-gold);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(0, 45, 92, 0.15);
}

.section-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.12rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
  line-height: 1.35;
}

.section-subtext {
  font-size: 0.78rem;
  color: #64748b;
  margin: 2px 0 0 0;
}

.bio-text-para {
  font-size: 0.9rem;
  color: #334155;
  line-height: 1.7;
  margin: 0 0 14px 0;
  text-align: justify;
}

/* Sectors Container */
.sectors-container {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px;
}

.sectors-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 12px 0;
}

.sector-badges-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.sector-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-left: 3px solid var(--accent-gold);
  padding: 9px 12px;
  border-radius: 8px;
  font-size: 0.82rem;
  font-weight: 600;
  color: #1e293b;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.03);
}

.sector-badge svg {
  color: var(--accent-gold-dark);
  flex-shrink: 0;
}

/* Brand Motto Card */
.brand-motto-card {
  display: flex;
  gap: 14px;
  background: radial-gradient(circle at 10% 20%, #03213e 0%, #021629 100%);
  color: #ffffff;
  border-left: 4px solid var(--accent-gold);
  border-radius: 12px;
  padding: 16px 20px;
  margin-bottom: 16px;
  box-shadow: 0 4px 16px rgba(2, 22, 41, 0.15);
}

.quote-mark {
  font-size: 2.8rem;
  line-height: 1;
  font-family: Georgia, serif;
  color: var(--accent-gold);
  opacity: 0.8;
}

.motto-body {
  display: flex;
  flex-direction: column;
}

.motto-badge {
  font-size: 0.72rem;
  font-weight: 700;
  color: #f7d57f;
  text-transform: uppercase;
  letter-spacing: 0.4px;
  margin-bottom: 4px;
}

.motto-khmer {
  font-family: var(--font-khmer-title);
  font-size: 1rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 4px 0;
  line-height: 1.45;
}

.motto-english {
  font-size: 0.82rem;
  font-style: italic;
  color: #cbd5e1;
  margin: 0;
}

/* Ventures Grid */
.ventures-cards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-top: 14px;
}

.venture-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 14px 12px;
  text-align: center;
  transition: all 0.2s ease;
  box-shadow: 0 1px 4px rgba(0, 45, 92, 0.04);
}

.venture-card:hover {
  transform: translateY(-2px);
  border-color: var(--accent-gold);
  box-shadow: 0 4px 12px rgba(0, 45, 92, 0.08);
}

.venture-icon-bubble {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #f1f5f9;
  color: var(--primary-blue);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 8px;
}

.venture-card h4 {
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
}

.venture-card p {
  font-size: 0.74rem;
  color: #64748b;
  margin: 0;
  line-height: 1.35;
}

/* Endorsement Box */
.endorsement-box {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
}

.endorsement-item {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}

.endorsement-item strong {
  display: block;
  font-size: 0.86rem;
  color: var(--primary-blue);
  margin-bottom: 3px;
}

.endorsement-item p {
  font-size: 0.8rem;
  color: #475569;
  line-height: 1.45;
  margin: 0;
}

.gold-icon {
  color: var(--accent-gold-dark, #a88132);
  flex-shrink: 0;
}

.blue-icon {
  color: var(--primary-blue);
  flex-shrink: 0;
}

/* Hit Songs */
.hit-songs-container {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
}

.hit-songs-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 12px 0;
}

.hit-songs-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.hit-song-card {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 10px 12px;
  transition: all 0.2s ease;
}

.hit-song-card:hover {
  background: #f0f7ff;
  border-color: #bfdbfe;
}

.song-disc-ico {
  font-size: 1.2rem;
  flex-shrink: 0;
}

.song-details {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.song-title {
  font-family: var(--font-khmer-title);
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--primary-blue);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.song-singer {
  font-size: 0.74rem;
  color: #64748b;
  margin-top: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Award Callout Card */
.award-callout-card {
  display: flex;
  align-items: center;
  gap: 14px;
  background: #fffbeb;
  border: 1.5px solid #fde68a;
  border-radius: 10px;
  padding: 12px 16px;
}

.award-icon {
  color: #d97706;
  flex-shrink: 0;
}

.award-text strong {
  display: block;
  font-size: 0.88rem;
  color: #92400e;
  margin-bottom: 2px;
}

.award-text p {
  font-size: 0.8rem;
  color: #78350f;
  margin: 0;
  line-height: 1.45;
}

/* 3 Pillars Mini Grid */
.pillars-mini-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin: 16px 0;
}

.pillar-mini-card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px 14px;
  text-align: center;
  transition: all 0.2s ease;
}

.pillar-mini-card:hover {
  transform: translateY(-2px);
  background: #ffffff;
  box-shadow: 0 4px 14px rgba(0, 45, 92, 0.08);
}

.pillar-icon-circle {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 10px;
}

.couple-circle {
  background: #faedf0;
  color: #be123c;
}

.career-circle {
  background: #edf2fa;
  color: #1d4ed8;
}

.family-circle {
  background: #ebf5f0;
  color: #047857;
}

.pillar-mini-card h4 {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
}

.pillar-mini-card p {
  font-size: 0.78rem;
  color: #64748b;
  line-height: 1.45;
  margin: 0;
}

/* Speaker Topics */
.speaker-topics-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px;
}

.speaker-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 10px 0;
}

.topics-tags-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.topic-tag {
  background: #f1f5f9;
  color: #334155;
  font-size: 0.8rem;
  font-weight: 600;
  padding: 5px 12px;
  border-radius: 20px;
  border: 1px solid #e2e8f0;
}

/* Board Members Grid */
.board-section {
  border-bottom: none;
  padding-bottom: 0;
  margin-bottom: 0;
}

.board-members-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-top: 14px;
}

.board-member-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 4px rgba(0, 45, 92, 0.04);
  cursor: pointer;
  transition: all 0.25s ease;
  display: flex;
  flex-direction: column;
}

.board-member-card:hover {
  transform: translateY(-3px);
  border-color: var(--accent-gold);
  box-shadow: 0 8px 24px rgba(0, 45, 92, 0.1);
}

.member-photo-box {
  width: 100%;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  position: relative;
  background: #021a30;
}

.member-photo-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.board-member-card:hover .member-photo-img {
  transform: scale(1.04);
}

.member-hover-pill {
  position: absolute;
  bottom: 8px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(3, 26, 48, 0.85);
  backdrop-filter: blur(4px);
  color: #ffffff;
  font-size: 0.68rem;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  gap: 4px;
  opacity: 0;
  transition: opacity 0.2s ease;
  white-space: nowrap;
}

.board-member-card:hover .member-hover-pill {
  opacity: 1;
}

.member-text-box {
  padding: 10px 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.member-pos-pill {
  font-size: 0.68rem;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 4px;
  display: inline-block;
  align-self: flex-start;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.gold-pill {
  background: #fff8e1;
  color: #8d6e0a;
}

.blue-pill-tag {
  background: #e0f2fe;
  color: #0369a1;
}

.emerald-pill {
  background: #ecfdf5;
  color: #047857;
}

.amber-pill {
  background: #fffbeb;
  color: #b45309;
}

.teal-pill {
  background: #f0fdfa;
  color: #0f766e;
}

.member-card-name {
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
  line-height: 1.35;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Responsive adjustments */
@media (max-width: 991px) {
  .hero-card-grid {
    grid-template-columns: 220px 1fr;
    gap: 20px;
  }
  .ventures-cards-grid,
  .hit-songs-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .board-members-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .biography-article-card {
    padding: 20px 16px 30px;
  }
  .hero-card-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .hero-photo-column {
    justify-content: center;
  }
  .hero-photo-frame {
    max-width: 220px;
  }
  .hero-stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .sector-badges-grid,
  .endorsement-box,
  .ventures-cards-grid,
  .hit-songs-grid,
  .pillars-mini-grid {
    grid-template-columns: 1fr;
  }
  .board-members-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }
}
</style>

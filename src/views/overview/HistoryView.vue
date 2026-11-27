<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box history-pdf-journey-article">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/overview">{{ t.overview.title }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? 'ប្រវត្តិនៃការកកើត និងដំណើរការរចនា' : 'History & Design Journey' }}</span>
        </nav>

        <!-- 2. Hero Cover Header (Inspired by Official PDF Page 1) -->
        <header class="journey-cover-header">
          <div class="cover-meta-badge-row">
            <span class="royal-tag">
              <History size="14" class="gold-sparkle" />
              <span>{{ lang === 'km' ? 'ប្រវត្តិនៃការកកើត និងដំណើរការរចនា' : 'FOUNDING HISTORY & LOGO DEVELOPMENT' }}</span>
            </span>
            <span class="slogan-micro-tag">គូព្រេងព្រឹទ្ធ • COUPLE • CAREER • FAMILY</span>
          </div>

          <div class="cover-hero-titles">
            <span class="cover-eyebrow">L O G O &nbsp; D E V E L O P M E N T</span>
            <h1 class="cover-main-title">
              {{ lang === 'km' 
                ? 'ដំណើរការនៃការស្វែងរកគំនិត ការអភិវឌ្ឍ និងការរចនាឡូហ្គោចុងក្រោយរបស់ KouPrenGPret' 
                : 'The Inspiration, Development and Final Design of the KouPrenGPret Brand Logo' 
              }}
            </h1>
            
            <div class="tagline-pill-box">
              <span class="tagline-en">"Rooted in nature. Designed with purpose."</span>
              <span class="tagline-sep">•</span>
              <span class="tagline-km">«ចាក់ឫសក្នុងធម្មជាតិ បង្កើតឡើងដោយគោលបំណងច្បាស់លាស់»</span>
            </div>

            <div class="cover-location-footnote">
              <span>📍 Kandal, Cambodia • Est. 2026 • Harmony Development Center (មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា)</span>
            </div>
          </div>
        </header>

        <!-- Chapter Jump Navigation Bar -->
        <nav class="chapter-quick-nav">
          <span class="nav-label">{{ lang === 'km' ? 'មាតិកាប្រវត្តិ៖' : 'Chapters:' }}</span>
          <a href="#chap-inspiration" class="quick-nav-pill">
            <span class="pill-num">01</span>
            <span>{{ lang === 'km' ? 'ប្រភពគំនិតពីធម្មជាតិ' : 'Natural Inspiration' }}</span>
          </a>
          <a href="#chap-three-leaves" class="quick-nav-pill">
            <span class="pill-num">02</span>
            <span>{{ lang === 'km' ? 'ស្លឹក ៣ ស្នូល' : '3 Vital Leaves' }}</span>
          </a>
          <a href="#chap-single-root" class="quick-nav-pill">
            <span class="pill-num">03</span>
            <span>{{ lang === 'km' ? 'គល់តែមួយ' : 'Single Root' }}</span>
          </a>
          <a href="#chap-wisdom" class="quick-nav-pill">
            <span class="pill-num">04</span>
            <span>{{ lang === 'km' ? 'ស្លឹករឹត & បញ្ញា' : 'Sleuk Rith' }}</span>
          </a>
          <a href="#chap-golden-circle" class="quick-nav-pill">
            <span class="pill-num">05</span>
            <span>{{ lang === 'km' ? 'រង្វង់ពណ៌មាស' : 'Golden Circle' }}</span>
          </a>
          <a href="#chap-monument" class="quick-nav-pill">
            <span class="pill-num">06</span>
            <span>{{ lang === 'km' ? 'ការដាំដើមសត្តបណ្ណៈ' : 'Tree Milestone' }}</span>
          </a>
        </nav>

        <!-- ========================================================
             CHAPTER 1: The Inspiration (Inspired by PDF Page 2)
        ======================================================== -->
        <section id="chap-inspiration" class="journey-chapter-card">
          <div class="chapter-badge-line">
            <span class="chapter-number-pill">01</span>
            <span class="chapter-category">{{ lang === 'km' ? 'ប្រភពគំនិត និងអត្ថន័យ' : 'THE INSPIRATION & MEANING' }}</span>
          </div>

          <h2 class="chapter-heading">
            {{ lang === 'km' ? 'ប្រភពគំនិត និងអត្ថន័យនៃនិមិត្តសញ្ញា KouPrenGPret' : 'The Inspiration and Meaning Behind the KouPrenGPret Logo' }}
          </h2>

          <div class="chapter-grid-2col">
            <!-- Left: Text Narrative -->
            <div class="chapter-text-side">
              <div class="narrative-badge">
                <Sparkles size="14" class="gold-sparkle" />
                <span>{{ lang === 'km' ? 'ការបំផុសគំនិតពីដើមសត្តបណ្ណៈ' : 'Inspired by the Sacred Sattapanna Tree' }}</span>
              </div>

              <p class="chapter-para lead-para">
                {{ lang === 'km'
                  ? 'និមិត្តសញ្ញា KouPrenGPret (គូព្រេងព្រឹទ្ធ) ត្រូវបានបង្កើតឡើងដោយទទួលការបំផុសគំនិតពីស្លឹកឈើ មានឈ្មោះថាស្លឹកសត្តបណ្ណ ដែលតំណាងឱ្យជីវិត ការលូតលាស់ និងភាពរីកចម្រើន។'
                  : 'The KouPrenGPret (គូព្រេងព្រឹទ្ធ) logo was inspired by the leaves of the Sattapanna tree, which symbolize life, growth, and prosperity.'
                }}
              </p>

              <p class="chapter-para">
                {{ lang === 'km'
                  ? 'ស្លឹកទាំងបី ត្រូវបានរៀបចំឱ្យភ្ជាប់គ្នានៅគល់តែមួយ និងព័ទ្ធជុំវិញដោយរង្វង់ពណ៌មាស បង្ហាញពីការរួបរួម ការគាំទ្រគ្នា និងភាពសុខដុមរមនាក្នុងជីវិត។'
                  : 'The three leaves are connected at a single base and enclosed within a golden circle, representing unity, mutual support, and harmony in life.'
                }}
              </p>

              <div class="callout-quote-box">
                <Quote size="20" class="callout-quote-icon" />
                <p class="callout-quote-text">
                  {{ lang === 'km'
                    ? 'និមិត្តសញ្ញានេះឆ្លុះបញ្ចាំងពីទស្សនវិស័យរបស់ KouPrenGPret មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (Harmony Development Center) ក្នុងការអភិវឌ្ឍបុគ្គល ពង្រឹងទំនាក់ទំនងស្វាមីភរិយា គាំទ្រការរីកចម្រើនផ្នែកអាជីព និងកសាងគ្រួសារប្រកបដោយសុភមង្គល។'
                    : 'The logo reflects the vision of KouPrenGPret and the Harmony Development Center in fostering personal development, strengthening marital relationships, supporting career growth, and building happy, fulfilling families.'
                  }}
                </p>
              </div>
            </div>

            <!-- Right: Real Visual Pair from User Images -->
            <div class="chapter-visual-side">
              <div class="visual-card-frame">
                <div class="visual-img-wrap">
                  <img 
                    :src="leavesRealImg" 
                    alt="Real Sattapanna Natural Leaves" 
                    class="visual-photo"
                  />
                  <div class="visual-tag-overlay">
                    <Leaf size="13" />
                    <span>{{ lang === 'km' ? 'ស្លឹកសត្តបណ្ណៈពិតក្នុងធម្មជាតិ (៧ ស្លឹក)' : 'Natural Sattapanna 7-leaf whorl' }}</span>
                  </div>
                </div>
                <div class="visual-caption">
                  <strong>{{ lang === 'km' ? 'ទម្រង់ស្លឹក ៧ ក្នុងធម្មជាតិ៖' : 'Natural 7-Leaf Pattern:' }}</strong>
                  <span>{{ lang === 'km' ? 'ដើមសត្តបណ្ណៈ (Alstonia scholaris) មានស្លឹកដុះជុំវិញទងជាកម្រង ដែលជាប្រភពនៃការចម្រាញ់យកទស្សនវិជ្ជាជីវិត។' : 'The natural Alstonia scholaris tree displays whorled leaves representing nature’s enduring balance.' }}</span>
                </div>
              </div>

              <!-- Second Image: Full Tree -->
              <div class="visual-card-frame sub-frame">
                <div class="visual-img-wrap tree-wrap">
                  <img 
                    :src="fullTreeImg" 
                    alt="Sattapanna Scholar Tree" 
                    class="visual-photo"
                  />
                  <div class="visual-tag-overlay">
                    <Compass size="13" />
                    <span>{{ lang === 'km' ? 'ដើមសត្តបណ្ណៈ (ដើមអ្នកប្រាជ្ញ / Scholar Tree)' : 'The Sacred Scholar Tree' }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- ========================================================
             CHAPTER 2: The Three Leaves (Inspired by PDF Page 3)
        ======================================================== -->
        <section id="chap-three-leaves" class="journey-chapter-card">
          <div class="chapter-badge-line">
            <span class="chapter-number-pill">02</span>
            <span class="chapter-category">{{ lang === 'km' ? 'សសរស្តម្ភសំខាន់នៃជីវិត' : 'THE CORE PILLARS OF LIFE' }}</span>
          </div>

          <h2 class="chapter-heading">
            {{ lang === 'km' ? '១. ស្លឹកទាំងបី៖ សសរស្តម្ភសំខាន់នៃជីវិត' : '1. The Three Leaves: The Core Pillars of Life' }}
          </h2>
          <p class="chapter-sub-heading">
            {{ lang === 'km' 
              ? 'ស្លឹកទាំងបីតំណាងឱ្យផ្នែកសំខាន់ៗនៃជីវិត ដែលមានទំនាក់ទំនង និងជួយគាំទ្រគ្នាទៅវិញទៅមក៖' 
              : 'The three leaves represent the essential areas of life, each interconnected and supporting one another:' 
            }}
          </p>

          <div class="chapter-grid-2col reverse-on-desktop">
            <!-- Left: Stylized Coloured Leaves Image (From User Assets) -->
            <div class="chapter-visual-side center-align">
              <div class="visual-card-frame leaves-showcase-frame">
                <div class="visual-img-wrap transparent-bg">
                  <img 
                    :src="coloredLeavesImg" 
                    alt="The Three Stylized Coloured Leaves: Couple, Career, Family" 
                    class="visual-photo leaves-photo"
                  />
                </div>
                <div class="leaves-legend-row">
                  <span class="legend-chip chip-red">
                    <span class="chip-dot dot-red"></span>
                    <span>Couple • ស្វាមីភរិយា</span>
                  </span>
                  <span class="legend-chip chip-blue">
                    <span class="chip-dot dot-blue"></span>
                    <span>Career • អាជីព</span>
                  </span>
                  <span class="legend-chip chip-green">
                    <span class="chip-dot dot-green"></span>
                    <span>Family • គ្រួសារ</span>
                  </span>
                </div>
              </div>
            </div>

            <!-- Right: Three Pillar Detailed Cards -->
            <div class="chapter-text-side">
              <div class="pillar-cards-stack">
                <!-- Pillar 1: Couple -->
                <div class="pillar-detail-card card-burgundy">
                  <div class="pdc-header">
                    <div class="pdc-badge-pill pill-red">
                      <Heart size="14" />
                      <span>{{ lang === 'km' ? 'ស្លឹកពណ៌ក្រហមចាស់' : 'Burgundy Red Leaf' }}</span>
                    </div>
                    <strong class="pdc-title">{{ lang === 'km' ? 'ស្វាមីភរិយា (Couple)' : 'Couple' }}</strong>
                  </div>
                  <p class="pdc-desc">
                    {{ lang === 'km'
                      ? 'តំណាងឱ្យសេចក្តីស្រឡាញ់ ភាពកក់ក្តៅ ភាពស្មោះត្រង់ និងការប្តេជ្ញាចិត្តក្នុងការកសាងទំនាក់ទំនងរឹងមាំ។'
                      : 'Represents love, warmth, loyalty, and commitment to building a strong and lasting relationship.'
                    }}
                  </p>
                </div>

                <!-- Pillar 2: Career -->
                <div class="pillar-detail-card card-blue">
                  <div class="pdc-header">
                    <div class="pdc-badge-pill pill-blue">
                      <Briefcase size="14" />
                      <span>{{ lang === 'km' ? 'ស្លឹកពណ៌ខៀវចាស់' : 'Dark Blue Leaf' }}</span>
                    </div>
                    <strong class="pdc-title">{{ lang === 'km' ? 'អាជីព (Career)' : 'Career' }}</strong>
                  </div>
                  <p class="pdc-desc">
                    {{ lang === 'km'
                      ? 'តំណាងឱ្យចំណេះដឹង វិជ្ជាជីវៈ ទំនួលខុសត្រូវ និងការរីកចម្រើនក្នុងការងារ និងអាជីវកម្ម។'
                      : 'Represents knowledge, professionalism, responsibility, and growth in one\'s career and business.'
                    }}
                  </p>
                </div>

                <!-- Pillar 3: Family -->
                <div class="pillar-detail-card card-green">
                  <div class="pdc-header">
                    <div class="pdc-badge-pill pill-green">
                      <HomeIcon size="14" />
                      <span>{{ lang === 'km' ? 'ស្លឹកពណ៌បៃតង' : 'Green Leaf' }}</span>
                    </div>
                    <strong class="pdc-title">{{ lang === 'km' ? 'គ្រួសារ (Family)' : 'Family' }}</strong>
                  </div>
                  <p class="pdc-desc">
                    {{ lang === 'km'
                      ? 'តំណាងឱ្យជីវិត ក្តីសង្ឃឹម ការថែទាំ និងការលូតលាស់របស់សមាជិកគ្រួសារ។'
                      : 'Represents life, hope, care, and the growth and well-being of family members.'
                    }}
                  </p>
                </div>
              </div>

              <div class="pillars-conclusion-card">
                <CheckCircle2 size="18" class="check-icon" />
                <p>
                  {{ lang === 'km'
                    ? 'ការរីកចម្រើនប្រកបដោយតុល្យភាពក្នុងផ្នែកទាំងបី ជាមូលដ្ឋានសម្រាប់ជីវិតដែលមានអត្ថន័យ ស្ថិរភាព និងសុភមង្គល។'
                    : 'Balanced growth across these three areas forms the foundation of a meaningful, stable, and happy life.'
                  }}
                </p>
              </div>
            </div>
          </div>
        </section>

        <!-- ========================================================
             CHAPTER 3: A Single Root (Inspired by PDF Page 4)
        ======================================================== -->
        <section id="chap-single-root" class="journey-chapter-card">
          <div class="chapter-badge-line">
            <span class="chapter-number-pill">03</span>
            <span class="chapter-category">{{ lang === 'km' ? 'ការរួបរួម និងការគាំទ្រគ្នា' : 'UNITY & MUTUAL SUPPORT' }}</span>
          </div>

          <h2 class="chapter-heading">
            {{ lang === 'km' ? '២. គល់តែមួយ៖ ការរួបរួម និងការគាំទ្រគ្នា' : '2. A Single Root: Unity and Mutual Support' }}
          </h2>

          <div class="chapter-grid-2col">
            <!-- Left: Text -->
            <div class="chapter-text-side">
              <p class="chapter-para lead-para">
                {{ lang === 'km'
                  ? 'ទោះបីស្លឹកនីមួយៗមានពណ៌ និងទិសដៅខុសគ្នាក៏ដោយ ស្លឹកទាំងបីភ្ជាប់គ្នានៅគល់តែមួយ។ នេះបង្ហាញថា ស្វាមីភរិយា អាជីព និងគ្រួសារ មានមូលដ្ឋានរួម និងមិនអាចមើលរំលងឥទ្ធិពលរបស់គ្នាបានឡើយ។'
                  : 'Although each leaf has a different colour and direction, all three leaves are connected at a single root. This symbolizes that couple relationships, career, and family share a common foundation and that their influences on one another cannot be overlooked.'
                }}
              </p>

              <!-- Interconnected Triad Flow -->
              <div class="interconnected-flow-list">
                <div class="flow-item">
                  <div class="flow-num-disc">1</div>
                  <div class="flow-info">
                    <strong>{{ lang === 'km' ? 'ទំនាក់ទំនងស្វាមីភរិយា' : 'Marital Relationship' }}</strong>
                    <p>{{ lang === 'km' ? 'ទំនាក់ទំនងស្វាមីភរិយាដែលរឹងមាំ អាចផ្តល់កម្លាំងចិត្ត និងភាពកក់ក្តៅដល់ការងារ។' : 'A strong marital relationship provides emotional support and motivation at work.' }}</p>
                  </div>
                </div>

                <div class="flow-item">
                  <div class="flow-num-disc">2</div>
                  <div class="flow-info">
                    <strong>{{ lang === 'km' ? 'អាជីព និងស្ថិរភាព' : 'Career & Stability' }}</strong>
                    <p>{{ lang === 'km' ? 'អាជីពដែលមានស្ថិរភាព និងរីកចម្រើន អាចទ្រទ្រង់ និងគាំទ្រជីវភាពគ្រួសារបានរឹងមាំ។' : 'A stable career helps sustain a family\'s livelihood and future aspirations.' }}</p>
                  </div>
                </div>

                <div class="flow-item">
                  <div class="flow-num-disc">3</div>
                  <div class="flow-info">
                    <strong>{{ lang === 'km' ? 'គ្រួសារកក់ក្តៅ' : 'Warm Family Home' }}</strong>
                    <p>{{ lang === 'km' ? 'គ្រួសារដែលមានភាពកក់ក្តៅ ជាប្រភពកម្លាំងមិនចេះរីងស្ងួតសម្រាប់ការរីកចម្រើនរបស់បុគ្គលម្នាក់ៗ។' : 'A loving family serves as an enduring source of strength for personal growth.' }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Right: Natural 3 Leaves connected at single stem -->
            <div class="chapter-visual-side center-align">
              <div class="visual-card-frame single-root-frame">
                <div class="visual-img-wrap transparent-bg">
                  <img 
                    :src="greenLeavesImg" 
                    alt="Three Natural Green Leaves Originating from a Single Stem" 
                    class="visual-photo stem-photo"
                  />
                </div>
                <div class="visual-caption">
                  <strong>{{ lang === 'km' ? 'ស្លឹក ៣ ភ្ជាប់នៅគល់តែមួយ (A Single Root)' : 'Connected at a Single Root' }}</strong>
                  <span>{{ lang === 'km' ? 'គំរូធម្មជាតិពិត៖ ទោះបីបែកជា ៣ ស្លឹក ក៏ដុះចេញពីគល់តែមួយ ដូចចំណងជីវិតគូ អាជីព និងគ្រួសារ។' : 'All three leaves emerge from a single root, proving unity in diversity.' }}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- ========================================================
             CHAPTER 4: Knowledge, Education & Sleuk Rith (Inspired by PDF Page 5 & 6)
        ======================================================== -->
        <section id="chap-wisdom" class="journey-chapter-card">
          <div class="chapter-badge-line">
            <span class="chapter-number-pill">04</span>
            <span class="chapter-category">{{ lang === 'km' ? 'ចំណេះដឹង និងការលូតលាស់' : 'WISDOM, EDUCATION & GROWTH' }}</span>
          </div>

          <div class="dual-sections-container">
            <!-- 3. Knowledge, Education, Guidance & Counselling (PDF Page 5) -->
            <div class="sub-chapter-block">
              <h3 class="sub-chapter-title">
                <BookOpen size="20" class="sub-ico" />
                <span>{{ lang === 'km' ? '៣. ចំណេះដឹង អប់រំ ណែនាំ និងការប្រឹក្សា' : '3. Knowledge, Education, Guidance, and Counselling' }}</span>
              </h3>
              
              <p class="chapter-para">
                {{ lang === 'km'
                  ? 'ស្លឹកឈើផ្សារភ្ជាប់នឹងធម្មជាតិ និងការរីកលូតលាស់ ហើយក៏អាចរំឭកដល់ប្រពៃណីនៃការកត់ត្រាចំណេះដឹងលើ «ស្លឹករឹត» ផងដែរ។ ក្នុងន័យនេះ និមិត្តសញ្ញាបង្ហាញពីតម្លៃនៃការសិក្សា ការឆ្លុះបញ្ចាំង និងការទទួលបានការណែនាំត្រឹមត្រូវ។'
                  : 'Leaves are closely associated with nature and growth, and they can also evoke the tradition of recording knowledge on sleuk rith (palm-leaf manuscripts). In this context, the symbol highlights the value of learning, reflection, and receiving proper guidance.'
                }}
              </p>

              <div class="hdc-mission-alignment-card">
                <Bookmark size="18" class="badge-gold-ico" />
                <p>
                  {{ lang === 'km'
                    ? 'អត្ថន័យនេះស្របនឹងតួនាទីរបស់ មជ្ឈមណ្ឌល គូព្រេងព្រឹទ្ធ Harmony Development Center ក្នុងការផ្តល់ការអប់រំ ការបង្វឹក និងការប្រឹក្សា ដើម្បីជួយឱ្យបុគ្គល និងគូស្វាមីភរិយាយល់ដឹងពីខ្លួនឯង ដោះស្រាយបញ្ហា និងធ្វើសេចក្តីសម្រេចចិត្តដោយមានទំនួលខុសត្រូវ។'
                    : 'This meaning aligns with the role of KouPrenGPret Harmony Development Center in providing education, coaching, and counselling to help individuals and couples develop self-awareness, resolve challenges, and make responsible decisions.'
                  }}
                </p>
              </div>
            </div>

            <!-- Divider -->
            <div class="vertical-dashed-divider"></div>

            <!-- 4. Growth & Strength (PDF Page 6) -->
            <div class="sub-chapter-block">
              <h3 class="sub-chapter-title">
                <TrendingUp size="20" class="sub-ico" />
                <span>{{ lang === 'km' ? '៤. ការលូតលាស់ និងភាពរឹងមាំ' : '4. Growth and Strength' }}</span>
              </h3>

              <p class="chapter-para">
                {{ lang === 'km'
                  ? 'ស្លឹកដែលលូតលាស់ទៅលើ និងបែកចេញទៅសងខាង បង្ហាញពីការអភិវឌ្ឍឥតឈប់ឈរ ការបើកចិត្តទទួលយកចំណេះដឹងថ្មី និងការរីកចម្រើនប្រកបដោយតុល្យភាព។'
                  : 'The leaves growing upward and extending outward symbolize continuous development, an openness to new knowledge, and balanced growth.'
                }}
              </p>

              <div class="plant-metaphor-box">
                <div class="metaphor-badge">
                  <Leaf size="14" />
                  <span>{{ lang === 'km' ? 'ទស្សនវិជ្ជារុក្ខជាតិ' : 'The Botanical Metaphor' }}</span>
                </div>
                <p class="metaphor-text">
                  {{ lang === 'km'
                    ? 'ដូចរុក្ខជាតិដែលត្រូវការឫសរឹងមាំ និងការថែទាំជាប្រចាំ ជីវិតស្វាមីភរិយា អាជីព និងគ្រួសារ ក៏ត្រូវការការយកចិត្តទុកដាក់ ការអត់ធ្មត់ និងការខិតខំប្រឹងប្រែងរួមគ្នាដែរ។'
                    : 'Just as plants need strong roots and consistent care to thrive, relationships, careers, and families also require attention, patience, and collective effort to grow stronger and flourish.'
                  }}
                </p>
              </div>
            </div>
          </div>
        </section>

        <!-- ========================================================
             CHAPTER 5: The Golden Circle & Brand Synthesis (Inspired by PDF Page 7)
        ======================================================== -->
        <section id="chap-golden-circle" class="journey-chapter-card">
          <div class="chapter-badge-line">
            <span class="chapter-number-pill">05</span>
            <span class="chapter-category">{{ lang === 'km' ? 'ឯកភាព និងភាពសុខដុមរមនា' : 'THE GOLDEN CIRCLE & HARMONY' }}</span>
          </div>

          <h2 class="chapter-heading">
            {{ lang === 'km' ? '៥. រង្វង់ពណ៌មាស៖ ឯកភាព និងភាពសុខដុមរមនា' : '5. The Golden Circle: Unity and Harmony' }}
          </h2>

          <div class="chapter-grid-2col">
            <!-- Left: Text & Overall Meaning -->
            <div class="chapter-text-side">
              <p class="chapter-para lead-para">
                {{ lang === 'km'
                  ? 'រង្វង់ដែលព័ទ្ធជុំវិញស្លឹកទាំងបី តំណាងឱ្យការរួបរួម ការគាំទ្រ និងទំនាក់ទំនងដែលបន្តជាប់លាប់។ ពណ៌មាសបង្ហាញពីគុណតម្លៃ សេចក្តីថ្លៃថ្នូរ និងការឱ្យតម្លៃចំពោះចំណងស្វាមីភរិយា អាជីព និងគ្រួសារ។'
                  : 'The circle surrounding the three leaves represents unity, mutual support, and lasting connections. The colour gold symbolizes value, dignity, and the importance of the bonds between couples, careers, and families.'
                }}
              </p>

              <p class="chapter-para">
                {{ lang === 'km'
                  ? 'រចនាបថសាមញ្ញ និងស្អាតរបស់និមិត្តសញ្ញា បង្ហាញពីភាពទំនើប អត្តសញ្ញាណច្បាស់លាស់ និងភាពសមស្របសម្រាប់ការប្រើប្រាស់យូរអង្វែង។'
                  : 'The logo\'s simple and clean design conveys modernity, a clear identity, and timeless appeal, making it suitable for long-term use.'
                }}
              </p>

              <!-- Overall Meaning & Official Slogan -->
              <div class="overall-meaning-banner">
                <span class="om-tag">{{ lang === 'km' ? 'អត្ថន័យរួមនៃនិមិត្តសញ្ញា' : 'OVERALL BRAND MEANING' }}</span>
                <p class="om-text">
                  {{ lang === 'km'
                    ? 'និមិត្តសញ្ញា KouPrenGPret បង្ហាញពីការប្តេជ្ញាចិត្តក្នុងការតភ្ជាប់ និងអភិវឌ្ឍ សសរស្តម្ភទាំងបីនៃជីវិត៖ ស្វាមីភរិយា អាជីព និងគ្រួសារ ដោយផ្អែកលើសេចក្តីស្រឡាញ់ ចំណេះដឹង ទំនួលខុសត្រូវ និងការគាំទ្រគ្នាទៅវិញទៅមក។'
                    : 'The KouPrenGPret logo represents a commitment to connecting and developing the three pillars of life: Couple, Career, and Family, grounded in love, knowledge, responsibility, and mutual support.'
                  }}
                </p>
                <div class="om-motto-pill">
                  « ស្វាមីភរិយារឹងមាំ អាជីពរីកចម្រើន គ្រួសាររុងរឿង និងសហគមន៍មានសុខដុមរមនា »
                </div>
                <div class="om-motto-en">
                  "Strong Couples, Thriving Careers, Prosperous Families, and Harmonious Communities."
                </div>
              </div>
            </div>

            <!-- Right: Finished Logo with Gold Ring (From User Assets) -->
            <div class="chapter-visual-side center-align">
              <div class="visual-card-frame emblem-frame">
                <div class="visual-img-wrap logo-disc-wrap">
                  <img 
                    :src="goldRingLogoImg" 
                    alt="KouPrenGPret Official Logo with Golden Halo Ring" 
                    class="visual-photo logo-emblem-photo"
                  />
                </div>
                <div class="visual-caption">
                  <strong>{{ lang === 'km' ? 'និមិត្តសញ្ញាផ្លូវការ KouPrenGPret' : 'Official KouPrenGPret Emblem' }}</strong>
                  <span>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធ | Couple • Career • Family' : 'KouPrenGPret | Couple • Career • Family' }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Name Etymology Formula: គូព្រេង + ព្រឹទ្ធ = គូព្រេងព្រឹទ្ធ -->
          <div class="etymology-synthesis-wrapper">
            <div class="etymology-box-header">
              <Bookmark size="18" class="etymology-icon" />
              <h3 class="etymology-title-text">
                {{ lang === 'km' ? 'អត្ថន័យនៃឈ្មោះ «គូព្រេងព្រឹទ្ធ» (KouPrenGPret)' : 'Origin & Meaning of the Name "KouPrenGPret"' }}
              </h3>
            </div>

            <div class="etymology-roots-row">
              <!-- Root 1: គូព្រេង -->
              <div class="etymology-card root-couple-card">
                <div class="etymology-word-row">
                  <span class="etymology-badge-dot dot-crimson"></span>
                  <strong class="etymology-word-title">{{ lang === 'km' ? 'គូព្រេង (Kou Preng)' : 'Kou Preng (គូព្រេង)' }}</strong>
                </div>
                <p class="etymology-desc">
                  {{ lang === 'km'
                    ? 'គូជីវិតដែលចារឹកដោយនិស្ស័យ សេចក្តីស្រឡាញ់ស្មោះត្រង់ និងការសាងវាសនារួមគ្នា។'
                    : 'Soulmates connected by profound destiny, enduring love, and devotion.'
                  }}
                </p>
              </div>

              <!-- Plus Sign Connector -->
              <div class="etymology-plus-sign" aria-hidden="true">+</div>

              <!-- Root 2: ព្រឹទ្ធ -->
              <div class="etymology-card root-wisdom-card">
                <div class="etymology-word-row">
                  <span class="etymology-badge-dot dot-navy"></span>
                  <strong class="etymology-word-title">{{ lang === 'km' ? 'ព្រឹទ្ធ (Pret / Wise)' : 'Pret (ព្រឹទ្ធ / Wisdom)' }}</strong>
                </div>
                <p class="etymology-desc">
                  {{ lang === 'km'
                    ? 'ភាពចាស់ទុំខាងបញ្ញា គុណធម៌ ភាពថ្លៃថ្នូរ និងបទពិសោធន៍ជីវិតដ៏រឹងមាំ ដែលត្រូវបានឆ្លងកាត់ការសាកល្បងពេលវេលា។'
                    : 'Wisdom, venerable maturity, nobility, and resilience proven across time.'
                  }}
                </p>
              </div>
            </div>

            <!-- Grand Synthesis Card -->
            <div class="etymology-grand-synthesis">
              <div class="synthesis-badge-row">
                <span class="synthesis-pill">
                  <Sparkles size="13" class="gold-sparkle" />
                  <span>{{ lang === 'km' ? 'ការរួមបញ្ចូលគ្នានៃអត្តសញ្ញាណ' : 'Brand Synthesis' }}</span>
                </span>
                <span class="synthesis-title-word">គូព្រេងព្រឹទ្ធ (KouPrenGPret)</span>
              </div>
              <blockquote class="synthesis-quote">
                {{ lang === 'km'
                  ? '« គូជីវិតគំរូដែលដឹកនាំជីវិតដោយបញ្ញា ស្រឡាញ់គ្នាដោយការយោគយល់ ជោគជ័យក្នុងអាជីព និងកសាងគ្រួសាររុងរឿងប្រកបដោយសុខដុមរមនា។ »'
                  : '“Exemplary couples who lead with wisdom, cherish with compassion, excel in career, and foster flourishing families in harmony.”'
                }}
              </blockquote>
            </div>
          </div>
        </section>

        <!-- ========================================================
             CHAPTER 6: Tree Milestone Plaque (Inspired by PDF Page 8)
        ======================================================== -->
        <section id="chap-monument" class="journey-chapter-card monument-chapter">
          <div class="chapter-badge-line">
            <span class="chapter-number-pill">06</span>
            <span class="chapter-category">{{ lang === 'km' ? 'ព្រឹត្តិការណ៍ប្រវត្តិសាស្ត្រ' : 'HISTORIC TREE PLANTING MILESTONE' }}</span>
          </div>

          <h2 class="chapter-heading">
            {{ lang === 'km' ? 'ព្រឹត្តិការណ៍ប្រវត្តិសាស្ត្រ៖ ការដាំដើមសត្តបណ្ណៈនៅមជ្ឈមណ្ឌល HDC' : 'Historical Milestone: Planting the Sattapanna Tree at HDC' }}
          </h2>

          <div class="tree-milestone-banner-v2">
            <div class="milestone-photo-side">
              <img 
                :src="sattapannaTreeImg" 
                alt="Sattapanna Tree planted at Harmony Development Center" 
                class="milestone-banner-img"
              />
              <div class="photo-badge">
                <Leaf size="13" />
                <span>{{ lang === 'km' ? 'សក្ខីភាពរស់នៅ HDC' : 'Living Monument' }}</span>
              </div>
            </div>

            <div class="milestone-details-side">
              <div class="milestone-header-line">
                <span class="milestone-gold-date">Monday, 26th October 2026</span>
                <span class="milestone-time-badge">
                  <Calendar size="13" />
                  <span>3:45 PM</span>
                </span>
              </div>
              
              <div class="milestone-inscription-card">
                <p class="milestone-km-quote">
                  ដើមសត្តបណ្ណៈបានដាំនៅមជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា នៅថ្ងៃទី២៦ ខែតុលា ឆ្នាំ២០២៦ នៅវេលាម៉ោង 3:45PM
                </p>
                <p class="milestone-en-quote">
                  "The Sattapanna tree was planted at the Harmony Development Center on October 26, 2026, at 3:45 PM."
                </p>
              </div>

              <div class="milestone-monument-note">
                <Sparkles size="16" class="gold-sparkle" />
                <span>
                  {{ lang === 'km'
                    ? 'ដើមសត្តបណ្ណៈពិតប្រាកដត្រូវបានដាំចុះក្នុងដីនៃមជ្ឈមណ្ឌល HDC ដើម្បីចារឹកទុកជាសក្ខីភាពរស់ និងជាអនុស្សាវរីយ៍ប្រវត្តិសាស្ត្រនៃការកកើតនិមិត្តសញ្ញា KouPrenGPret។'
                    : 'The living Sattapanna tree was planted on the grounds of HDC as a permanent memorial and living embodiment of the KouPrenGPret emblem.'
                  }}
                </span>
              </div>
            </div>
          </div>
        </section>

        <!-- 7. Cross-Navigation Cards -->
        <section class="journey-related-nav">
          <div class="related-nav-grid">
            <router-link to="/overview/logo" class="related-card card-logo">
              <div class="rc-icon-disc">
                <Sparkles size="20" />
              </div>
              <div class="rc-body">
                <span class="rc-tag">{{ lang === 'km' ? 'និមិត្តសញ្ញាផ្លូវការ' : 'OFFICIAL EMBLEM' }}</span>
                <h4 class="rc-title">{{ lang === 'km' ? 'អត្ថន័យនៃនិមិត្តសញ្ញា KouPrenGPret' : 'Meaning of the KouPrenGPret Logo' }}</h4>
                <p class="rc-desc">{{ lang === 'km' ? 'ស្វែងយល់លម្អិតអំពីទស្សនវិជ្ជាស្លឹកទាំងបី និងអត្ថន័យស៊ីជម្រៅ' : 'Explore the full symbolic interpretations and 5 core philosophies.' }}</p>
              </div>
              <ArrowRight size="18" class="rc-arrow" />
            </router-link>

            <router-link to="/overview/history-location" class="related-card card-location">
              <div class="rc-icon-disc">
                <MapPin size="20" />
              </div>
              <div class="rc-body">
                <span class="rc-tag">{{ lang === 'km' ? 'ស្ថាប័ន & ទីតាំង' : 'CAMPUSES & INSTITUTION' }}</span>
                <h4 class="rc-title">{{ lang === 'km' ? 'ប្រវត្តិ និងទីតាំងយុទ្ធសាស្ត្រ HDC' : 'Our History & Strategic Campuses' }}</h4>
                <p class="rc-desc">{{ lang === 'km' ? 'ស្វែងយល់ពីប្រវត្តិស្ថាប័ន សេវាកម្មស្នូលទាំង ៥ និងទីតាំងមជ្ឈមណ្ឌល' : 'Discover the institutional evolution, core services, and facilities.' }}</p>
              </div>
              <ArrowRight size="18" class="rc-arrow" />
            </router-link>
          </div>
        </section>

        <!-- 8. Call To Action (CTA) Banner -->
        <section class="journey-cta-banner">
          <div class="cta-text-group">
            <span class="cta-lead">HARMONY IN LIFE</span>
            <h3 class="cta-title">
              {{ lang === 'km' ? 'កសាងភាពសុខដុមរមនា • ផ្លាស់ប្តូរជីវិតឱ្យកាន់តែប្រសើរ' : 'Building Harmony. Transforming Lives.' }}
            </h3>
            <p>
              {{ lang === 'km' 
                ? 'ទាក់ទងមកកាន់ HDC ដើម្បីស្វែងយល់បន្ថែមអំពីដំណើរការកសាងជីវិតគូ អាជីព និងគ្រួសារប្រកបដោយសុភមង្គល។' 
                : 'Connect with HDC today to explore our transformative programs for couples, careers, and families.' 
              }}
            </p>
          </div>
          <button 
            type="button"
            @click="openInquiryModal({ title: 'History & Design Journey', type: 'history' })" 
            class="cta-action-btn"
          >
            <Send size="15" />
            <span>{{ lang === 'km' ? 'ទាក់ទងមកយើងខ្ញុំ' : 'Connect with Us' }}</span>
          </button>
        </section>

      </article>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import leavesRealImg from '@/assets/images/history/sattapanna-leaves-real.jpg';
import fullTreeImg from '@/assets/images/history/sattapanna-full-tree.jpg';
import coloredLeavesImg from '@/assets/images/history/sattapanna-three-colored-leaves.jpg';
import greenLeavesImg from '@/assets/images/history/sattapanna-three-green-leaves.jpg';
import goldRingLogoImg from '@/assets/images/logo/logo.png';
import sattapannaTreeImg from '@/assets/images/history/sattapanna-tree.webp';
import { 
  History, 
  Sparkles, 
  Leaf, 
  Compass, 
  Quote, 
  Heart, 
  Briefcase, 
  Home as HomeIcon, 
  CheckCircle2, 
  BookOpen, 
  TrendingUp, 
  Bookmark, 
  Calendar, 
  MapPin, 
  Send,
  ArrowRight
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();
</script>

<style scoped>
.history-pdf-journey-article {
  padding: 34px 40px 52px;
  background: #ffffff;
  border-radius: var(--radius-md);
  box-shadow: 0 4px 20px rgba(0, 45, 92, 0.05);
  border: none;
}

/* 1. Breadcrumb */
.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.88rem;
  color: var(--text-muted);
  margin-bottom: 24px;
  flex-wrap: wrap;
}
.breadcrumb-trail a {
  color: var(--primary-blue);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s ease;
}
.breadcrumb-trail a:hover {
  color: var(--hdc-crimson);
  text-decoration: underline;
}
.crumb-sep {
  color: #94a3b8;
  font-size: 0.8rem;
}
.active-crumb {
  color: var(--hdc-crimson);
  font-weight: 600;
}

/* 2. Cover Header */
.journey-cover-header {
  margin-bottom: 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid #eef2f6;
}
.cover-meta-badge-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
  flex-wrap: wrap;
}
.royal-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f7f1e6;
  color: #8c672b;
  padding: 5px 14px;
  border-radius: 20px;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  white-space: nowrap;
}
.gold-sparkle {
  color: #BD9350;
  flex-shrink: 0;
}
.slogan-micro-tag {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 1.2px;
  color: #81182F;
  white-space: nowrap;
}
.cover-eyebrow {
  display: block;
  font-family: 'Outfit', sans-serif;
  font-size: 0.82rem;
  font-weight: 800;
  letter-spacing: 3px;
  color: #BD9350;
  margin-bottom: 6px;
}
.cover-main-title {
  font-family: var(--font-khmer-title);
  font-size: 1.95rem;
  font-weight: 700;
  color: var(--hdc-navy);
  line-height: 1.45;
  margin: 0 0 12px 0;
}
.tagline-pill-box {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}
.tagline-en {
  font-size: 0.98rem;
  font-weight: 700;
  color: #BD9350;
  font-style: italic;
}
.tagline-sep {
  color: #cbd5e1;
}
.tagline-km {
  font-size: 0.98rem;
  font-weight: 600;
  color: var(--hdc-navy);
}
.cover-location-footnote {
  font-size: 0.82rem;
  color: #64748b;
  margin-top: 4px;
}

/* Quick Nav Bar */
.chapter-quick-nav {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  margin-bottom: 34px;
  overflow-x: auto;
  scrollbar-width: none;
}
.chapter-quick-nav::-webkit-scrollbar {
  display: none;
}
.nav-label {
  font-size: 0.82rem;
  font-weight: 700;
  color: #64748b;
  white-space: nowrap;
  margin-right: 4px;
}
.quick-nav-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  color: #334155;
  text-decoration: none;
  font-size: 0.82rem;
  font-weight: 600;
  white-space: nowrap;
  transition: all 0.2s ease;
}
.quick-nav-pill:hover {
  background: #002D5C;
  color: #ffffff;
  border-color: #002D5C;
}
.pill-num {
  font-size: 0.74rem;
  font-weight: 800;
  color: #BD9350;
}
.quick-nav-pill:hover .pill-num {
  color: #f7e7b4;
}

/* Shared Chapter Card Styling */
.journey-chapter-card {
  background: #ffffff;
  border: 1px solid #eef2f6;
  border-radius: 16px;
  padding: 32px 34px;
  margin-bottom: 36px;
  box-shadow: 0 4px 18px rgba(0, 45, 92, 0.03);
}
.chapter-badge-line {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}
.chapter-number-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background: #002D5C;
  color: #D4AF37;
  font-weight: 800;
  font-size: 0.85rem;
}
.chapter-category {
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 1px;
  color: #BD9350;
}
.chapter-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--hdc-navy);
  margin: 0 0 14px 0;
  line-height: 1.45;
}
.chapter-sub-heading {
  font-size: 0.98rem;
  line-height: 1.8;
  color: #475569;
  margin: 0 0 20px 0;
}

/* 2-Column Responsive Layout */
.chapter-grid-2col {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 28px;
  align-items: center;
}
.chapter-grid-2col.reverse-on-desktop {
  grid-template-columns: 0.85fr 1.15fr;
}
.chapter-text-side {
  min-width: 0;
}
.chapter-visual-side {
  min-width: 0;
}
.chapter-visual-side.center-align {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

/* Typography */
.narrative-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px;
  background: #fdf8ef;
  border-radius: 6px;
  color: #8c672b;
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: 14px;
}
.chapter-para {
  font-size: 1.02rem;
  line-height: 2.05;
  color: #334155;
  margin-bottom: 14px;
  text-align: left !important;
}
.lead-para {
  font-size: 1.06rem;
  font-weight: 500;
  color: #1e293b;
}

/* Callout Quote Box */
.callout-quote-box {
  display: flex;
  gap: 12px;
  padding: 16px 18px;
  background: #FAF8F5;
  border-left: 3px solid #BD9350;
  border-radius: 0 10px 10px 0;
  margin-top: 18px;
}
.callout-quote-icon {
  color: #BD9350;
  flex-shrink: 0;
  margin-top: 2px;
}
.callout-quote-text {
  font-size: 0.94rem;
  line-height: 1.85;
  color: #334155;
  margin: 0;
  font-style: normal;
}

/* Visual Frame Cards */
.visual-card-frame {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.04);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.visual-card-frame:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 45, 92, 0.08);
}
.visual-card-frame.sub-frame {
  margin-top: 14px;
}
.visual-img-wrap {
  position: relative;
  overflow: hidden;
  background: #f8fafc;
}
.visual-img-wrap.transparent-bg {
  background: #ffffff;
}
.visual-photo {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
  transition: transform 0.4s ease;
}
.visual-card-frame:hover .visual-photo {
  transform: scale(1.02);
}
.tree-wrap .visual-photo {
  max-height: 220px;
  object-position: center 30%;
}
.leaves-showcase-frame {
  max-width: 340px;
  width: 100%;
  border: none;
  box-shadow: none;
}
.leaves-showcase-frame:hover {
  transform: none;
  box-shadow: none;
}
.leaves-photo {
  max-height: 380px;
  object-fit: contain;
}
.single-root-frame {
  max-width: 340px;
  width: 100%;
  border: none;
  box-shadow: none;
}
.single-root-frame:hover {
  transform: none;
  box-shadow: none;
}
.stem-photo {
  max-height: 360px;
  object-fit: contain;
}
.emblem-frame {
  max-width: 320px;
  width: 100%;
  border: none;
  box-shadow: none;
}
.emblem-frame:hover {
  transform: none;
  box-shadow: none;
}
.logo-disc-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: #ffffff;
  min-height: 280px;
}
.logo-emblem-photo {
  max-width: 260px;
  width: 100%;
  height: auto;
  max-height: 320px;
  object-fit: contain;
  display: block;
}
.visual-tag-overlay {
  position: absolute;
  bottom: 8px;
  left: 8px;
  right: 8px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(0, 45, 92, 0.82);
  backdrop-filter: blur(4px);
  color: #ffffff;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 600;
}
.visual-caption {
  padding: 12px 14px;
  font-size: 0.82rem;
  color: #64748b;
  line-height: 1.55;
  background: #fbfbfd;
  border-top: 1px solid #f1f5f9;
}
.visual-caption strong {
  color: #002D5C;
  display: block;
  margin-bottom: 2px;
}

/* Legend Row */
.leaves-legend-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 12px;
  flex-wrap: wrap;
}
.legend-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.78rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 20px;
}
.chip-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
.chip-red { background: #fdf2f4; color: #81182F; border: 1px solid rgba(129, 24, 47, 0.2); }
.dot-red { background: #81182F; }
.chip-blue { background: #eff6ff; color: #002D5C; border: 1px solid rgba(0, 45, 92, 0.2); }
.dot-blue { background: #002D5C; }
.chip-green { background: #ecfdf5; color: #065f46; border: 1px solid rgba(6, 95, 70, 0.2); }
.dot-green { background: #065f46; }

/* Pillar Cards Stack */
.pillar-cards-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 16px;
}
.pillar-detail-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 14px 16px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.pillar-detail-card:hover {
  transform: translateX(3px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}
.card-burgundy { border-left: 4px solid #81182F; }
.card-blue { border-left: 4px solid #002D5C; }
.card-green { border-left: 4px solid #10b981; }
.pdc-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
}
.pdc-badge-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 700;
}
.pill-red { background: #fdf2f4; color: #81182F; }
.pill-blue { background: #eff6ff; color: #002D5C; }
.pill-green { background: #ecfdf5; color: #065f46; }
.pdc-title {
  font-size: 0.95rem;
  color: #1e293b;
}
.pdc-desc {
  font-size: 0.88rem;
  line-height: 1.7;
  color: #475569;
  margin: 0;
}
.pillars-conclusion-card {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #f8fafc;
  border-radius: 8px;
  padding: 12px 14px;
  color: #1e293b;
  font-size: 0.9rem;
  font-weight: 600;
  line-height: 1.6;
}
.check-icon {
  color: #10b981;
  flex-shrink: 0;
}

/* Interconnected Triad Flow (Single Root) */
.interconnected-flow-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 14px;
}
.flow-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  background: #f8fafc;
  border-radius: 10px;
  padding: 12px 14px;
  border: 1px solid #eef2f6;
}
.flow-num-disc {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #002D5C;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 800;
  flex-shrink: 0;
}
.flow-info strong {
  display: block;
  font-size: 0.92rem;
  color: #002D5C;
  margin-bottom: 2px;
}
.flow-info p {
  font-size: 0.86rem;
  color: #475569;
  line-height: 1.6;
  margin: 0;
}

/* Dual Sections (Wisdom & Growth) */
.dual-sections-container {
  display: grid;
  grid-template-columns: 1fr 1px 1fr;
  gap: 26px;
  align-items: stretch;
}
.vertical-dashed-divider {
  background: #e2e8f0;
  width: 1px;
}
.sub-chapter-block {
  min-width: 0;
}
.sub-chapter-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--hdc-navy);
  margin: 0 0 14px 0;
}
.sub-ico {
  color: #BD9350;
  flex-shrink: 0;
}
.hdc-mission-alignment-card {
  display: flex;
  gap: 10px;
  background: #fdfaf4;
  border: 1px solid rgba(189, 147, 80, 0.3);
  border-radius: 10px;
  padding: 14px 16px;
  margin-top: 14px;
}
.badge-gold-ico {
  color: #BD9350;
  flex-shrink: 0;
  margin-top: 2px;
}
.hdc-mission-alignment-card p {
  font-size: 0.88rem;
  line-height: 1.75;
  color: #475569;
  margin: 0;
}
.plant-metaphor-box {
  background: #f0fdf4;
  border: 1px solid rgba(16, 185, 129, 0.3);
  border-radius: 10px;
  padding: 14px 16px;
  margin-top: 14px;
}
.metaphor-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #065f46;
  font-size: 0.75rem;
  font-weight: 700;
  margin-bottom: 6px;
}
.metaphor-text {
  font-size: 0.88rem;
  line-height: 1.75;
  color: #065f46;
  margin: 0;
}

/* Overall Meaning Banner */
.overall-meaning-banner {
  background: #FAF8F5;
  border-radius: 12px;
  padding: 18px 20px;
  border: 1px solid rgba(189, 147, 80, 0.3);
  margin-top: 18px;
}
.om-tag {
  font-size: 0.74rem;
  font-weight: 800;
  letter-spacing: 1px;
  color: #8c672b;
  display: block;
  margin-bottom: 4px;
}
.om-text {
  font-size: 0.92rem;
  line-height: 1.85;
  color: #334155;
  margin: 0 0 10px 0;
}
.om-motto-pill {
  background: #002D5C;
  color: #ffffff;
  font-family: var(--font-khmer-title);
  font-size: 0.94rem;
  font-weight: 700;
  padding: 6px 14px;
  border-radius: 6px;
  display: inline-block;
  margin-bottom: 4px;
}
.om-motto-en {
  font-size: 0.85rem;
  color: #64748b;
  font-style: italic;
}

/* Name Etymology Synthesis Wrapper */
.etymology-synthesis-wrapper {
  margin-top: 32px;
  padding-top: 26px;
  border-top: 1px dashed #e2e8f0;
}
.etymology-box-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}
.etymology-icon {
  color: #BD9350;
  flex-shrink: 0;
}
.etymology-title-text {
  font-size: 1.15rem;
  font-weight: 700;
  color: #002D5C;
  margin: 0;
}
.etymology-roots-row {
  display: flex;
  align-items: stretch;
  gap: 12px;
  margin-bottom: 14px;
}
.etymology-card {
  flex: 1;
  min-width: 0;
  background: #ffffff;
  padding: 16px 18px;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
  border: 1px solid rgba(0, 45, 92, 0.06);
  display: flex;
  flex-direction: column;
}
.root-couple-card { border-top: 3px solid #81182F; }
.root-wisdom-card { border-top: 3px solid #002D5C; }
.etymology-word-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}
.etymology-badge-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}
.dot-crimson { background: #81182F; box-shadow: 0 0 0 3px rgba(129, 24, 47, 0.15); }
.dot-navy { background: #002D5C; box-shadow: 0 0 0 3px rgba(0, 45, 92, 0.15); }
.etymology-word-title {
  font-size: 0.96rem;
  font-weight: 700;
  color: #1e293b;
}
.etymology-desc {
  font-size: 0.88rem;
  line-height: 1.75;
  color: #475569;
  margin: 0;
}
.etymology-plus-sign {
  align-self: center;
  width: 28px;
  height: 28px;
  min-width: 28px;
  border-radius: 50%;
  background: #EFE9DC;
  color: #8C6D37;
  font-weight: 800;
  font-size: 1.1rem;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}
.etymology-grand-synthesis {
  background: linear-gradient(135deg, #FFFDF9 0%, #FBF5E8 100%);
  border: 1px solid rgba(189, 147, 80, 0.4);
  border-left: 4px solid #BD9350;
  border-radius: 10px;
  padding: 18px 22px;
}
.synthesis-badge-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 8px;
  flex-wrap: wrap;
}
.synthesis-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(189, 147, 80, 0.16);
  color: #7C5A1E;
  font-size: 0.78rem;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 999px;
}
.synthesis-title-word {
  font-size: 1.05rem;
  font-weight: 800;
  color: #81182F;
}
.synthesis-quote {
  margin: 0;
  font-size: 0.94rem;
  line-height: 1.85;
  color: #1E293B;
  font-weight: 500;
}

/* Tree Milestone Banner v2 */
.tree-milestone-banner-v2 {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 28px;
  background: linear-gradient(135deg, #07192f 0%, #002D5C 60%, #082142 100%);
  border-radius: 16px;
  padding: 26px 28px;
  box-shadow: 0 10px 32px rgba(0, 45, 92, 0.22);
  border: 1px solid rgba(212, 175, 55, 0.4);
  align-items: center;
  position: relative;
  overflow: hidden;
}
.milestone-photo-side {
  width: 240px;
  min-height: 280px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
  border: 2px solid rgba(212, 175, 55, 0.55);
  flex-shrink: 0;
  background: #00152e;
  position: relative;
  display: flex;
}
.milestone-photo-side picture {
  width: 100%;
  height: 100%;
  display: block;
}
.milestone-banner-img {
  width: 100%;
  height: 100%;
  min-height: 280px;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  display: block;
}
.photo-badge {
  position: absolute;
  bottom: 8px;
  left: 8px;
  right: 8px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: rgba(0, 45, 92, 0.85);
  backdrop-filter: blur(4px);
  color: #D4AF37;
  padding: 3px 8px;
  border-radius: 4px;
  font-size: 0.72rem;
  font-weight: 700;
}
.milestone-details-side {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 14px;
  min-width: 0;
}
.milestone-header-line {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
.milestone-gold-date {
  font-family: 'Outfit', sans-serif;
  color: #D4AF37;
  font-size: 1.25rem;
  font-weight: 700;
}
.milestone-time-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: rgba(212, 175, 55, 0.16);
  color: #f7e7b4;
  border: 1px solid rgba(212, 175, 55, 0.45);
  padding: 3px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 700;
}
.milestone-inscription-card {
  background: rgba(255, 255, 255, 0.08);
  border-left: 3.5px solid #D4AF37;
  padding: 16px 20px;
  border-radius: 0 12px 12px 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  backdrop-filter: blur(8px);
}
.tree-milestone-banner-v2 .milestone-inscription-card p.milestone-km-quote,
.tree-milestone-banner-v2 .milestone-km-quote {
  font-family: var(--font-khmer-body);
  font-size: 1.08rem;
  line-height: 2;
  color: #ffffff !important;
  font-weight: 600;
  margin: 0;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
}
.tree-milestone-banner-v2 .milestone-inscription-card p.milestone-en-quote,
.tree-milestone-banner-v2 .milestone-en-quote {
  font-family: 'Outfit', sans-serif;
  font-size: 0.98rem;
  line-height: 1.7;
  color: #e2e8f0 !important;
  font-style: italic;
  font-weight: 400;
  margin: 0;
}
.tree-milestone-banner-v2 .milestone-monument-note {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 0.92rem;
  line-height: 1.75;
  color: #cbd5e1 !important;
  margin: 0;
}
.tree-milestone-banner-v2 .milestone-monument-note span {
  color: #cbd5e1 !important;
}
.tree-milestone-banner-v2 .gold-sparkle {
  color: #D4AF37;
  flex-shrink: 0;
  margin-top: 3px;
}

/* Related Nav */
.journey-related-nav {
  margin-bottom: 34px;
}
.related-nav-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}
.related-card {
  display: flex;
  align-items: center;
  gap: 16px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 20px;
  text-decoration: none;
  transition: all 0.25s ease;
}
.related-card:hover {
  background: #ffffff;
  border-color: #BD9350;
  box-shadow: 0 6px 20px rgba(0, 45, 92, 0.07);
  transform: translateY(-2px);
}
.rc-icon-disc {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.card-logo .rc-icon-disc { background: #fdf8ef; color: #BD9350; }
.card-location .rc-icon-disc { background: #eff6ff; color: #002D5C; }
.rc-body { flex: 1; min-width: 0; }
.rc-tag {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.8px;
  color: #8c672b;
  display: block;
  margin-bottom: 2px;
}
.rc-title {
  font-size: 0.96rem;
  font-weight: 700;
  color: #002D5C;
  margin: 0 0 4px 0;
}
.rc-desc {
  font-size: 0.82rem;
  color: #64748b;
  margin: 0;
  line-height: 1.5;
}
.rc-arrow {
  color: #cbd5e1;
  transition: all 0.2s ease;
}
.related-card:hover .rc-arrow {
  color: #002D5C;
  transform: translateX(4px);
}

/* Call To Action */
.journey-cta-banner {
  background: linear-gradient(135deg, #002D5C 0%, #07192F 100%);
  border-radius: 14px;
  padding: 28px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  color: #ffffff;
}
.cta-text-group { flex: 1; min-width: 0; }
.cta-lead {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  color: #D4AF37;
  display: block;
  margin-bottom: 4px;
}
.cta-title {
  font-family: var(--font-khmer-title);
  font-size: 1.25rem;
  font-weight: 700;
  color: #ffffff !important;
  margin: 0 0 6px 0;
  line-height: 1.45;
}
.cta-text-group p,
.journey-cta-banner p {
  font-size: 1rem !important;
  color: #f8fafc !important;
  margin: 0;
  line-height: 1.75 !important;
  opacity: 1 !important;
}
.cta-action-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #D4AF37 0%, #BD9350 100%);
  color: #002D5C;
  font-weight: 700;
  font-size: 0.92rem;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.25s ease;
  box-shadow: 0 4px 14px rgba(212, 175, 55, 0.3);
}
.cta-action-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(212, 175, 55, 0.45);
}

/* Responsive Media Queries */
@media (max-width: 991px) {
  .history-pdf-journey-article {
    padding: 24px 20px 36px;
  }
  .chapter-grid-2col,
  .chapter-grid-2col.reverse-on-desktop {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  .dual-sections-container {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .vertical-dashed-divider {
    display: none;
  }
  .etymology-roots-row {
    flex-direction: column;
  }
  .etymology-plus-sign {
    margin: 4px auto;
  }
  .tree-milestone-banner-v2 {
    grid-template-columns: 1fr;
    gap: 20px;
    padding: 22px 20px;
    text-align: center;
  }
  .milestone-photo-side {
    max-width: 260px;
    width: 100%;
    margin: 0 auto;
  }
  .milestone-header-line {
    justify-content: center;
  }
  .milestone-inscription-card {
    border-left: none;
    border-top: 3px solid #D4AF37;
    border-radius: 0 0 10px 10px;
  }
  .related-nav-grid {
    grid-template-columns: 1fr;
  }
  .journey-cta-banner {
    flex-direction: column;
    text-align: center;
    padding: 24px 20px;
  }
  .cta-action-btn {
    width: 100%;
    justify-content: center;
  }
}

@media (max-width: 640px) {
  .cover-main-title {
    font-size: 1.55rem;
  }
  .chapter-heading {
    font-size: 1.25rem;
  }
  .tagline-pill-box {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
  .tagline-sep {
    display: none;
  }
}
</style>

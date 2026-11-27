<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box package-main-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/packages">{{ t.packages.title }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? 'កញ្ចប់រំដោះខ្លួនចេញពីភាពកំសាក' : 'Liberation Package' }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="package-header-section">
          <div class="header-badge">
            <Compass size="15" />
            <span>{{ lang === 'km' ? 'កញ្ចប់រំដោះខ្លួន (OUTLINES)' : 'LIBERATION PACKAGE (OUTLINES)' }}</span>
          </div>
          <h1 class="package-title">
            {{ lang === 'km' 
              ? 'កញ្ចប់រំដោះខ្លួនចេញពីភាពកំសាក (Outlines)' 
              : 'Liberation Package: Overcoming Fear & Cowardice (Program Outlines)' 
            }}
          </h1>
          <p class="package-subtitle">
            {{ lang === 'km' 
              ? 'ការដកស្រង់ចេញពីដំណើរជីវិតពិត ឆ្លុះបញ្ចាំងពីការផ្លាស់ប្តូរផ្នត់គំនិត ការហ៊ានទទួលខុសត្រូវលើជីវិតខ្លួនឯង និងភាពក្លាហានតស៊ូចេញពីចំណុចសូន្យ' 
              : 'Extracted from real-life experience—reflecting mindset transformation, radical self-ownership, and building courage from ground zero.' 
            }}
          </p>
          <div class="gold-divider"></div>
        </header>

        <!-- Section I: គោលបំណងនៃកញ្ចប់ -->
        <section class="outline-card" id="purpose">
          <div class="section-title-wrap">
            <span class="roman-pill">I</span>
            <div>
              <h3>{{ lang === 'km' ? 'គោលបំណងនៃកញ្ចប់' : 'Purpose of the Package' }}</h3>
              <p class="section-lead">
                {{ lang === 'km'
                  ? 'កញ្ចប់នេះមានគោលបំណងជួយឱ្យអ្នកចូលរួម (ជាពិសេសវ័យក្មេង និងមនុស្សពេញវ័យ) ស្វែងយល់ពីអត្តសញ្ញាណរបស់ខ្លួន ខិតខំអភិវឌ្ឍខ្លួនឯង បំបាត់ភាពខ្លាច និងស្គាល់តម្លៃខ្លួនឯង ដើម្បីមានជីវិតសុខសាន្ត និងមានភាពជោគជ័យក្នុងសង្គម ព្រមទាំងមានគ្រួសារដែលរឹងមាំ ពោលគឺ៖'
                  : 'This package aims to assist participants (especially young adults and adults) in discovering their identity, pursuing continuous self-development, overcoming fear, and recognizing their true worth to achieve peaceful living, social success, and strong family resilience:'
                }}
              </p>
            </div>
          </div>

          <div class="goals-grid">
            <div class="goal-item">
              <div class="goal-num">1</div>
              <div class="goal-text">
                <strong>{{ lang === 'km' ? 'ជម្នះភាពភ័យខ្លាច' : 'Conquer Fear' }}</strong>
                <p>{{ lang === 'km' ? 'ជួយបុគ្គលឱ្យចេះជម្នះភាពភ័យខ្លាច រើបម្រាស់ និងលោតចេញពី Comfort Zone ឬភាពកំសាក' : 'Empower individuals to overcome fear, rise up, and break free from comfort zones or cowardice.' }}</p>
              </div>
            </div>

            <div class="goal-item">
              <div class="goal-num">2</div>
              <div class="goal-text">
                <strong>{{ lang === 'km' ? 'បណ្តុះភាពក្លាហាន' : 'Cultivate Courage' }}</strong>
                <p>{{ lang === 'km' ? 'បណ្តុះភាពក្លាហានក្នុងការបញ្ចេញមតិ ហ៊ានវែកញែកពន្យល់គោលបំណងពិតប្រាកដរបស់ខ្លួនទៅកាន់ឪពុកម្តាយ ឬគ្រួសារ' : 'Foster courage to speak up, openly reasoning and articulating genuine life goals to parents and family.' }}</p>
              </div>
            </div>

            <div class="goal-item">
              <div class="goal-num">3</div>
              <div class="goal-text">
                <strong>{{ lang === 'km' ? 'ប្រើប្រាស់បញ្ញាដោះស្រាយបញ្ហា' : 'Wisdom in Problem Solving' }}</strong>
                <p>{{ lang === 'km' ? 'ជំរុញឱ្យចេះប្រើប្រាស់បញ្ញាដើម្បីដោះស្រាយបញ្ហាជីវិត និងដឹងច្បាស់ពីក្តីស្រមៃ ឬអ្វីដែលខ្លួនឯងចង់បាន' : 'Inspire using intellect to navigate life challenges and gain absolute clarity on authentic dreams.' }}</p>
              </div>
            </div>

            <div class="goal-item">
              <div class="goal-num">4</div>
              <div class="goal-text">
                <strong>{{ lang === 'km' ? 'ចេះលះបង់ និងទម្លាក់ចោល' : 'Art of Letting Go' }}</strong>
                <p>{{ lang === 'km' ? 'បង្រៀនឱ្យចេះលះបង់ ឬទម្លាក់ចោលនូវអ្វីដែលរារាំង ឬអ្វីដែលរាំងស្ទះ (ទោះជាមុខរបរ ឬរឿងចាស់ដែលធ្លាប់ស្រឡាញ់) ដើម្បីបើកឱកាសទទួលយកពន្លឺថ្មី និងបានឱកាសអភិវឌ្ឍខ្លួនឥតឈប់ឈរ' : 'Teach letting go of obstacles or past attachments to welcome new enlightenment and non-stop self-development.' }}</p>
              </div>
            </div>

            <div class="goal-item">
              <div class="goal-num">5</div>
              <div class="goal-text">
                <strong>{{ lang === 'km' ? 'ស្មារតីតស៊ូរួមគ្នា' : 'Shared Perseverance' }}</strong>
                <p>{{ lang === 'km' ? 'លើកកម្ពស់ស្មារតីតស៊ូរួមគ្នាដើម្បីរំដោះខ្លួនចេញពីភាពកំសាក និងការចាប់ផ្តើមកសាងគ្រួសារ ចេញពីភាពក្មេងខ្ចី មិនទាន់មានអ្វីនឹងន និងការខ្វះខាតផ្នែកហិរញ្ញវត្ថុ' : 'Uplift collective resilience to break free from timidity and build a family starting from youthful vulnerability and financial scarcity.' }}</p>
              </div>
            </div>
          </div>

          <!-- Highlight Box: ស្មារតីជួយជ្រោមជ្រែងគ្នាក្នុងគ្រួសារ -->
          <div class="family-support-box">
            <HeartHandshake size="24" class="support-icon" />
            <div class="support-content">
              <strong>{{ lang === 'km' ? 'គន្លឹះសំខាន់ក្នុងការរួមរស់ និងកសាងជីវិតគ្រួសារ៖' : 'Essential Principle for Family Building:' }}</strong>
              <p>
                {{ lang === 'km'
                  ? 'ក្នុងការធ្វើការងារណាក៏ដោយ ប្រសិនបើធ្វើតែប្តីឬប្រពន្ធនោះទេ ការងារនោះពិតជាមិនអាចសម្រេចគោលដៅនោះទេ។ ដូច្នេះភរិយាស្វាមីត្រូវចេះសុំយោបល់និងជួយជ្រោមជ្រែងគ្នាទៅវិញទៅមក។ កាលយើងនៅពីក្មេង ឪពុកម្តាយឬសាច់ញាតិ បងប្អូនយើង តែងតែជួយផ្តល់យោបល់និងជួយជ្រោមជ្រែងយើង តែនៅពេលដែលយើងមានវ័យចំណាស់ អ្នកដែលត្រូវជួយជ្រោមជ្រែងនិងការគាំទ្រយើងគឺកូនៗរបស់យើង។'
                  : 'In any endeavor, if undertaken solely by either husband or wife, success remains out of reach. Spouses must consult and uplift one another. When we are young, our parents and relatives support and advise us; in our mature years, our children become our pillars of support.'
                }}
              </p>
            </div>
          </div>
        </section>

        <!-- Section II: សេចក្តីផ្តើម -->
        <section class="outline-card" id="introduction">
          <div class="section-title-wrap">
            <span class="roman-pill">II</span>
            <div>
              <h3>{{ lang === 'km' ? 'សេចក្តីផ្តើម' : 'Introduction' }}</h3>
              <p class="section-lead">
                {{ lang === 'km'
                  ? 'មនុស្សជាច្រើនជួបបញ្ហាក្នុងជីវិត ដោយសារតែភាពខ្វះទំនុកចិត្តលើខ្លួនឯង ភាពភ័យខ្លាច និងការបាត់បង់គោលដៅជីវិត។ កញ្ចប់នេះបង្កើតឡើងដើម្បីជួយអ្នកចូលរួមឱ្យមានការយល់ដឹងអំពីខ្លួនឯង ការប្រឈមមុខ និងស្វែងរកបំណងជីវិតផ្ទាល់ខ្លួន ពោលគឺ៖'
                  : 'Many face life crises due to lack of self-confidence, fear, and loss of life purpose. This package is created to help participants gain self-understanding, confront realities, and discover authentic purpose:'
                }}
              </p>
            </div>
          </div>

          <div class="intro-cards-grid">
            <div class="intro-subcard">
              <Sparkles size="20" class="subcard-icon" />
              <div>
                <h5>{{ lang === 'km' ? 'បទពិសោធជីវិតជាក់ស្តែង' : 'Real-Life Experience' }}</h5>
                <p>
                  {{ lang === 'km'
                    ? 'កញ្ចប់នេះ ពន្យល់ប្រាប់ពីបទពិសោធជីវិតជាក់ស្តែងដែលឆ្លងកាត់ការលំបាក តាំងពីការមិនហ៊ានតតាំងនឹងការបង្ខិតបង្ខំ រហូតដល់ការតស៊ូពីបាតដៃទទេក្នុងជីវិតអាពាហ៍ពិពាហ៍និងមុខរបរ។'
                    : 'Unpacks authentic lived experiences—from struggling to confront coercion to building resilience from scratch in marriage and entrepreneurship.'
                  }}
                </p>
              </div>
            </div>

            <div class="intro-subcard highlight-subcard">
              <Flame size="20" class="subcard-icon gold-icon" />
              <div>
                <h5>{{ lang === 'km' ? 'ឆន្ទៈ និងការអភិវឌ្ឍឥតឈប់ឈរ' : 'Willpower & Non-stop Growth' }}</h5>
                <p>
                  {{ lang === 'km'
                    ? 'ខ្លឹមសារសង្កត់ធ្ងន់លើសារៈសំខាន់នៃ «ឆន្ទៈ ការតាំងចិត្ត និងការអភិវឌ្ឍខ្លួនឥតឈប់ឈរដោយមិនគិតពីវ័យ» ដើម្បីប្រែក្លាយពីភាពកំសាកទៅជាភាពជោគជ័យ និងសុភមង្គលពិតប្រាកដក្នុងជីវិត។'
                    : 'Emphasizes the vital power of "willpower, determination, and relentless self-development regardless of age" to turn fear into authentic success and lasting happiness.'
                  }}
                </p>
              </div>
            </div>
          </div>
        </section>

        <!-- Section III: អ្នកចូលរួមដែលមានសក្តានុពល -->
        <section class="outline-card" id="participants">
          <div class="section-title-wrap">
            <span class="roman-pill">III</span>
            <div>
              <h3>{{ lang === 'km' ? 'អ្នកចូលរួមដែលមានសក្តានុពល' : 'Target Participants' }}</h3>
              <p class="section-lead">
                {{ lang === 'km'
                  ? 'តើអ្នកណាខ្លះដែលភាគច្រើនចាប់អារម្មណ៍ និងទទួលបានអត្ថប្រយោជន៍ខ្ពស់បំផុតពីកញ្ចប់នេះ?'
                  : 'Who is most interested and stands to gain the greatest transformation from this package?'
                }}
              </p>
            </div>
          </div>

          <div class="audience-grid">
            <div class="audience-card">
              <div class="aud-icon-box">
                <Users size="22" />
              </div>
              <h4>{{ lang === 'km' ? 'វ័យ ១៨ ដល់ ៤៥ ឆ្នាំ' : 'Ages 18 to 45' }}</h4>
              <p>{{ lang === 'km' ? 'មនុស្សដែលមានវ័យចន្លោះពី ១៨ ដល់ ៤៥ ឆ្នាំ (យុវជន គូស្នេហ៍ និយោជក និងនិយោជិត ជាដើម) អាចមានអ្នកចូលរួមច្រើនដោយសារប្រធានបទទាក់ទាញគ្រប់កម្រិតអាយុ។' : 'Individuals aged 18 to 45 (youths, couples, employers, and employees). Broad appeal across age demographics.' }}</p>
            </div>

            <div class="audience-card">
              <div class="aud-icon-box">
                <Compass size="22" />
              </div>
              <h4>{{ lang === 'km' ? 'អ្នកមានភាពភ័យខ្លាច & រួញរា' : 'Experiencing Hesitation & Fear' }}</h4>
              <p>{{ lang === 'km' ? 'អ្នកដែលមានភាពភ័យខ្លាច ខ្វះការជឿជាក់លើខ្លួនឯង ធ្វើអ្វីរួញរា មិនទាន់ហ៊ានសម្រេចចិត្តលើជោគវាសនាខ្លួនឯង (តែមិនទាន់ឈានដល់កម្រិតបាក់ទឹកចិត្តនៅឡើយ)។' : 'Those wrestling with self-doubt, fear, hesitation to decide their destiny (prior to clinical depression).' }}</p>
            </div>

            <div class="audience-card">
              <div class="aud-icon-box">
                <HeartHandshake size="22" />
              </div>
              <h4>{{ lang === 'km' ? 'អ្នករងសម្ពាធគ្រួសារ ឬការងារ' : 'Under Family / Career Stress' }}</h4>
              <p>{{ lang === 'km' ? 'អ្នកដែលកំពុងរងសម្ពាធពីគ្រួសារ ឬឪពុកម្តាយ ឬស្ថិតក្នុងភាពទាល់ច្រកនៃជីវិតគូ និងមុខរបរ។' : 'Individuals feeling constrained by family pressure, parental expectations, or marital and career dilemmas.' }}</p>
            </div>

            <div class="audience-card">
              <div class="aud-icon-box">
                <Smile size="22" />
              </div>
              <h4>{{ lang === 'km' ? 'យុវជននៅលីវ & គូស្នេហ៍' : 'Single Youths & Couples' }}</h4>
              <p>{{ lang === 'km' ? 'ផ្តោតខ្លាំងលើ យុវជននៅលីវ (កំពុងរៀបចំគោលដៅជីវិត) និង គូស្នេហ៍/ប្តីប្រពន្ធ (ទើបចាប់ដៃគ្នាតស៊ូពីបាតដៃទទេ និងត្រូវការការយល់ចិត្តគ្នា) ទាំងទីក្រុង និងជនបទ។' : 'Focuses heavily on single youths shaping life goals, and newly striving couples building from scratch—both urban and rural.' }}</p>
            </div>
          </div>

          <div class="note-pill">
            <Info size="16" class="note-icon" />
            <span>{{ lang === 'km' ? 'ចំណាំតាមទិន្នន័យជាសំឡេង ៖ មិនមានបញ្ជាក់ពីតួលេខជាក់លាក់នៃចំនួនអ្នកចូលរួមសរុបឡើយទេ ដោយបើកទូលាយសម្រាប់អ្នកមានបំណងរំដោះខ្លួនពិតប្រាកដ។' : 'Audio Data Note: Total headcount is unconstrained, welcoming all individuals genuinely committed to liberation.' }}</span>
          </div>
        </section>

        <!-- Section IV: លទ្ធផលដែលរំពឹងទុក -->
        <section class="outline-card" id="outcomes">
          <div class="section-title-wrap">
            <span class="roman-pill">IV</span>
            <div>
              <h3>{{ lang === 'km' ? 'លទ្ធផលដែលរំពឹងទុក' : 'Expected Outcomes' }}</h3>
              <p class="section-lead">
                {{ lang === 'km'
                  ? 'ការផ្លាស់ប្តូរ និងលទ្ធផលជាក់ស្តែងដែលអ្នកចូលរួមនឹងទទួលបានក្រោយបញ្ចប់វគ្គ៖'
                  : 'Tangible transformations and positive outcomes participants achieve upon completing the program:'
                }}
              </p>
            </div>
          </div>

          <div class="outcomes-list-grid">
            <div class="outcome-box">
              <CheckCircle2 size="18" class="out-chk" />
              <p>{{ lang === 'km' ? 'អ្នកចូលរួមមានភាពក្លាហានក្នុងការនិយាយការពិត និងទំនាក់ទំនងជាមួយឪពុកម្តាយ ឬដៃគូដោយភាពវៃឆ្លាត' : 'Courage to speak the truth and communicate intelligently with parents or life partners.' }}</p>
            </div>
            <div class="outcome-box">
              <CheckCircle2 size="18" class="out-chk" />
              <p>{{ lang === 'km' ? 'បង្កើតគំនិតវិជ្ជមាន ផ្លាស់ប្តូរទស្សនវិស័យលើខ្លួនឯង និងពិភពលោក' : 'Cultivate a resilient positive mindset, transforming views on self and the world.' }}</p>
            </div>
            <div class="outcome-box">
              <CheckCircle2 size="18" class="out-chk" />
              <p>{{ lang === 'km' ? 'អាចដោះស្រាយបញ្ហាធំៗក្នុងជីវិតដោយស្ងប់ចិត្ត និងមានយុទ្ធសាស្ត្រ' : 'Ability to navigate and resolve major life dilemmas calmly and strategically.' }}</p>
            </div>
            <div class="outcome-box">
              <CheckCircle2 size="18" class="out-chk" />
              <p>{{ lang === 'km' ? 'យល់ច្បាស់ពីតម្លៃនៃខ្លួនឯង និងចេះជ្រើសរើសដៃគូជីវិតដែលត្រឹមត្រូវជាបង្អែកផ្លូវចិត្ត' : 'Deeply understand self-worth and discern the right life partner as an emotional anchor.' }}</p>
            </div>
            <div class="outcome-box">
              <CheckCircle2 size="18" class="out-chk" />
              <p>{{ lang === 'km' ? 'ទទួលបានការតាំងចិត្តខ្ពស់ក្នុងការកសាងជីវិតគ្រួសារ ការចេះអត់ធ្មត់ និងយល់ចិត្តគ្នាក្នុងគ្រាលំបាកផ្នែកហិរញ្ញវត្ថុ' : 'Gain high commitment to family building, patience, and mutual empathy during financial hardship.' }}</p>
            </div>
            <div class="outcome-box">
              <CheckCircle2 size="18" class="out-chk" />
              <p>{{ lang === 'km' ? 'ចេះសម្រេចចិត្ត «ទម្លាក់ចុះ» នូវអ្វីដែលមិនរីកចម្រើន និងហ៊ានចាប់យកឱកាសថ្មីៗ' : 'Decisively learn to "drop" unprogressive attachments and boldly seize new horizons.' }}</p>
            </div>
          </div>
        </section>

        <!-- Section V: មាតិកា សកម្មភាព ៣ ថ្ងៃ -->
        <section class="outline-card" id="curriculum">
          <div class="section-title-wrap">
            <span class="roman-pill">V</span>
            <div>
              <h3>{{ lang === 'km' ? 'មាតិកា និងសកម្មភាព ៣ ថ្ងៃ' : '3-Day Curriculum & Activities' }}</h3>
              <p class="section-lead">
                {{ lang === 'km'
                  ? 'កម្មវិធីបណ្តុះបណ្តាលដែលត្រូវបានរៀបចំឡើងជា ៣ ដំណាក់កាលជាក់លាក់៖'
                  : 'An intensive, structured journey developed across 3 progressive phases:'
                }}
              </p>
            </div>
          </div>

          <div class="days-timeline">
            <!-- Day 1 -->
            <div class="day-card">
              <div class="day-badge">
                <Calendar size="16" />
                <span>{{ lang === 'km' ? 'ថ្ងៃទី ១' : 'DAY 01' }}</span>
              </div>
              <div class="day-content">
                <h4>{{ lang === 'km' ? 'សកម្មភាពថ្ងៃទី១៖ ការជំនះភាពកំសាក និងការប្រាស្រ័យទាក់ទងជាមួយគ្រួសារ' : 'Day 1: Overcoming Cowardice & Family Communication' }}</h4>
                <ul class="day-bullets">
                  <li>
                    <span class="bullet-dot"></span>
                    <span>{{ lang === 'km' ? 'ការវែកញែក និងពន្យល់គោលដៅជីវិតទៅកាន់ឪពុកម្តាយ' : 'Reasoning and articulating true life goals to parents.' }}</span>
                  </li>
                  <li>
                    <span class="bullet-dot"></span>
                    <span>{{ lang === 'km' ? 'ការកសាងទំនុកចិត្តលើខ្លួនឯង និងការលោតចេញពី Comfort Zone' : 'Rebuilding inner self-confidence and breaking out of comfort zones.' }}</span>
                  </li>
                </ul>
              </div>
            </div>

            <!-- Day 2 -->
            <div class="day-card">
              <div class="day-badge day-badge-gold">
                <Calendar size="16" />
                <span>{{ lang === 'km' ? 'ថ្ងៃទី ២' : 'DAY 02' }}</span>
              </div>
              <div class="day-content">
                <h4>{{ lang === 'km' ? 'សកម្មភាពថ្ងៃទី២៖ ជម្រើសជីវិតគូ និងការតស៊ូជម្នះភាពក្រីក្រ' : 'Day 2: Choosing a Life Partner & Overcoming Poverty' }}</h4>
                <ul class="day-bullets">
                  <li>
                    <span class="bullet-dot"></span>
                    <span>{{ lang === 'km' ? 'ការជ្រើសរើសមនុស្សដែលជាបង្អែកផ្លូវចិត្ត និងចេះចាប់យកឱកាស' : 'Selecting a life partner who acts as an emotional bedrock and opportunity seeker.' }}</span>
                  </li>
                  <li>
                    <span class="bullet-dot"></span>
                    <span>{{ lang === 'km' ? 'បោះជំហានចេញពី Comfort Zone ឆ្ពោះទៅរកសក្តានុពលថ្មី' : 'Stepping decisively beyond comfort zones towards fresh possibilities.' }}</span>
                  </li>
                  <li>
                    <span class="bullet-dot"></span>
                    <span>{{ lang === 'km' ? 'បង្កើតគំនិតវិជ្ជមានក្នុងគ្រប់កាលៈទេសៈ' : 'Cultivating positive thinking patterns in all circumstances.' }}</span>
                  </li>
                  <li>
                    <span class="bullet-dot"></span>
                    <span>{{ lang === 'km' ? 'បង្កើតវិធីសាស្ត្ររួមរស់ និងយល់ចិត្តគ្នាក្នុងគ្រាលំបាកពីបាតដៃទទេ' : 'Developing coexistence habits and mutual empathy through humble beginnings from scratch.' }}</span>
                  </li>
                </ul>
              </div>
            </div>

            <!-- Day 3 -->
            <div class="day-card">
              <div class="day-badge day-badge-emerald">
                <Calendar size="16" />
                <span>{{ lang === 'km' ? 'ថ្ងៃទី ៣' : 'DAY 03' }}</span>
              </div>
              <div class="day-content">
                <h4>{{ lang === 'km' ? 'សកម្មភាពថ្ងៃទី៣៖ ភាពជោគជ័យ ការលះបង់ និងការអភិវឌ្ឍខ្លួនឥតឈប់ឈរ' : 'Day 3: Success, Letting Go & Non-stop Self-Development' }}</h4>
                <ul class="day-bullets">
                  <li>
                    <span class="bullet-dot"></span>
                    <span>{{ lang === 'km' ? 'ភាពក្លាហានក្នុងការទម្លាក់រឿងចាស់ៗចោល ដើម្បីទទួលយកពន្លឺ និងឱកាសថ្មី' : 'Courage to drop old baggage in order to receive fresh light and opportunities.' }}</span>
                  </li>
                  <li>
                    <span class="bullet-dot"></span>
                    <span>{{ lang === 'km' ? 'ការកំណត់ គោលដៅ ឆន្ទៈ ការតាំងចិត្តរៀនសូត្រ និងចែករំលែករឿងល្អៗដល់សង្គម' : 'Defining clear goals, willpower, lifelong dedication to learning, and contributing goodness to society.' }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <!-- Section VI & VII: រយៈពេល និង ទីកន្លែង -->
        <div class="duo-info-grid">
          <section class="outline-card" id="duration">
            <div class="section-title-wrap">
              <span class="roman-pill">VI</span>
              <div>
                <h3>{{ lang === 'km' ? 'រយៈពេលនៃកញ្ចប់' : 'Package Duration' }}</h3>
              </div>
            </div>
            <div class="duration-highlight">
              <Clock size="28" class="info-icon" />
              <div>
                <span class="highlight-val">{{ lang === 'km' ? '៣ ថ្ងៃពេញ' : '3 Full Days' }}</span>
                <p>{{ lang === 'km' ? 'គឺមានរយៈពេល ៣ ថ្ងៃ (យោងតាម សកម្មភាព ថ្ងៃទី១ ទី២ និងទី៣)' : 'Spanning 3 comprehensive days (Day 1, Day 2, and Day 3).' }}</p>
              </div>
            </div>
          </section>

          <section class="outline-card" id="venue">
            <div class="section-title-wrap">
              <span class="roman-pill">VII</span>
              <div>
                <h3>{{ lang === 'km' ? 'ទីកន្លែងរៀបចំ' : 'Program Venue' }}</h3>
              </div>
            </div>
            <div class="duration-highlight">
              <MapPin size="28" class="info-icon location-icon" />
              <div>
                <span class="highlight-val">{{ lang === 'km' ? 'HDC / កោះស្លាកែត' : 'HDC / Koh Slaket' }}</span>
                <p>{{ lang === 'km' ? 'មជ្ឈមណ្ឌលអភិវឌ្ឍន៍ភាពសុខដុម (HDC) ឬទីតាំងកំណត់សមស្របដោយ HDC សម្រាប់វគ្គទាំង ៣ ថ្ងៃ' : 'Harmony Development Center (HDC) or designated sanctuary by HDC for all 3 days.' }}</p>
              </div>
            </div>
          </section>
        </div>

        <!-- Section VIII: អ្នកធ្វើបទបង្ហាញ និងអ្នកសម្របសម្រួល -->
        <section class="outline-card" id="presenters">
          <div class="section-title-wrap">
            <span class="roman-pill">VIII</span>
            <div>
              <h3>{{ lang === 'km' ? 'អ្នកធ្វើបទបង្ហាញ និងអ្នកសម្របសម្រួល' : 'Keynote Presenters & Facilitators' }}</h3>
              <p class="section-lead">
                {{ lang === 'km'
                  ? 'ការរួមបញ្ចូលគ្នារវាងម្ចាស់បទពិសោធន៍ជីវិតពិត អ្នកជំនាញផ្លូវចិត្ត និងអ្នកសម្របសម្រួលកម្រិតខ្ពស់៖'
                  : 'A unique blend of authentic real-life practitioners, psychological mentors, and master facilitators:'
                }}
              </p>
            </div>
          </div>

          <div class="role-grid">
            <div class="role-box">
              <div class="role-header">
                <Users size="20" class="role-icon" />
                <h4>{{ lang === 'km' ? 'អ្នកធ្វើបទបង្ហាញ (Keynote Presenters)' : 'Keynote Presenters' }}</h4>
              </div>
              <ul class="role-list">
                <li>
                  <strong>{{ lang === 'km' ? 'តួអង្គស្ត្រី ៖' : 'Female Role Model:' }}</strong>
                  <span>{{ lang === 'km' ? 'ម្ចាស់បទពិសោធជីវិតផ្ទាល់ ដែលធ្លាប់ឆ្លងកាត់ការតស៊ូ ធ្លាប់បើកអាជីវកម្ម និងកំពុងបន្តការរៀនសូត្រ ឬបណ្តុះបណ្តាលនៅ HDC' : 'Authentic lived-experience mentor who endured hardship, founded businesses, and actively pursues ongoing development at HDC.' }}</span>
                </li>
                <li>
                  <strong>{{ lang === 'km' ? 'អ្នកជំនាញ ៖' : 'Specialists:' }}</strong>
                  <span>{{ lang === 'km' ? 'អ្នកជំនាញផ្លូវចិត្ត, ជីវិត, គ្រូបង្រៀន និងគ្រូបណ្តុះបណ្តាលសុខដុមរមនា' : 'Mental health experts, life coaches, and harmony educators.' }}</span>
                </li>
              </ul>
            </div>

            <div class="role-box">
              <div class="role-header">
                <Sparkles size="20" class="role-icon gold-icon" />
                <h4>{{ lang === 'km' ? 'អ្នកសម្របសម្រួលក្នុងវគ្គនីមួយៗ (Facilitators)' : 'Session Facilitators' }}</h4>
              </div>
              <ul class="role-list">
                <li>
                  <strong>{{ lang === 'km' ? 'ក្រុមគូព្រេងព្រឹទ្ធ ៖' : 'Kou Preng Pret Team:' }}</strong>
                  <span>{{ lang === 'km' ? 'សមាជិកក្រុមគូព្រេងព្រឹទ្ធ ជួយសម្របសម្រួល និងគាំទ្ររាល់សកម្មភាព' : 'Members of the Kou Preng Pret elder-mentor team facilitating all interactive sessions.' }}</span>
                </li>
                <li>
                  <strong>{{ lang === 'km' ? 'តួអង្គបុរស ៖' : 'Male Role Model:' }}</strong>
                  <span>{{ lang === 'km' ? 'ដៃគូសន្ទនាដែលជួយសម្របសម្រួល បូកសរុបគំនិត និងជំរុញការពិភាក្សា' : 'Dialogue partner assisting in synthesizing concepts and leading group reflection.' }}</span>
                </li>
                <li class="vip-review-item">
                  <strong>{{ lang === 'km' ? 'ការផ្ទៀងផ្ទាត់ និងដឹកនាំ ៖' : 'Review & Direction:' }}</strong>
                  <span>{{ lang === 'km' ? 'មានការរៀបចំផ្ទៀងផ្ទាត់បន្ថែមដោយ " H.E. Dr. Paradise " ដើម្បីបន្ថែមបន្ថយ ខ្លឹមសារ ដល់កម្មវិធីឱ្យកាន់តែមានប្រសិទ្ធភាពខ្ពស់' : 'Supervised and reviewed with guidance from "H.E. Dr. Paradise" to refine and elevate program depth.' }}</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <!-- Section IX: ការសម្ងាត់ និងក្រមសីលធម៌ -->
        <section class="outline-card" id="ethics">
          <div class="section-title-wrap">
            <span class="roman-pill">IX</span>
            <div>
              <h3>{{ lang === 'km' ? 'ការសម្ងាត់ និងក្រមសីលធម៌' : 'Confidentiality & Code of Ethics' }}</h3>
            </div>
          </div>

          <div class="ethics-grid">
            <div class="ethics-box">
              <ShieldCheck size="24" class="ethics-icon lock-icon" />
              <div>
                <h5>{{ lang === 'km' ? 'ការសម្ងាត់ (Confidentiality)' : 'Confidentiality' }}</h5>
                <p>{{ lang === 'km' ? 'រក្សាការសម្ងាត់ខ្ពស់បំផុតអំពីរឿងផ្ទាល់ខ្លួន កិត្តិយស និងរាល់ការចែករំលែករបស់អ្នកចូលរួមទាំងអស់។' : 'Strict, airtight confidentiality regarding all personal disclosures, identity, and shared experiences.' }}</p>
              </div>
            </div>

            <div class="ethics-box">
              <Award size="24" class="ethics-icon award-icon" />
              <div>
                <h5>{{ lang === 'km' ? 'ក្រមសីលធម៌ (Code of Ethics)' : 'Code of Ethics' }}</h5>
                <p>{{ lang === 'km' ? 'ការប្រកាន់ខ្ជាប់នូវ «ការតាំងចិត្តធ្វើតែរឿងល្អៗ និងចែករំលែករឿងល្អៗនៅក្នុងសង្គម មិនដើរផ្លូវខុស ឬធ្វើអ្វីផ្តេសផ្តាស»។' : 'Steadfast adherence to "Commitment to doing only good deeds and sharing goodness in society, never straying into harm or folly."' }}</p>
              </div>
            </div>
          </div>
        </section>

        <!-- Section X & XI: ថ្លៃកញ្ចប់ និងការផ្សព្វផ្សាយ -->
        <div class="duo-info-grid">
          <section class="outline-card" id="pricing">
            <div class="section-title-wrap">
              <span class="roman-pill">X</span>
              <div>
                <h3>{{ lang === 'km' ? 'ថ្លៃកញ្ចប់' : 'Package Pricing' }}</h3>
              </div>
            </div>
            <div class="pricing-card-body">
              <div class="price-val-tag">{{ lang === 'km' ? 'សូមទំនាក់ទំនងសាកសួរ' : 'Inquire for Details' }}</div>
              <p>{{ lang === 'km' ? 'ថ្លៃកញ្ចប់សមរម្យស្របតាមគុណតម្លៃ និងការវាយតម្លៃស្ថានភាពបឋម។ សូមចុចប៊ូតុងចុះឈ្មោះ ដើម្បីទទួលបានព័ត៌មានលម្អិត។' : 'Fair and value-driven pricing based on intake assessment. Click below to inquire for current cohort dates and pricing.' }}</p>
            </div>
          </section>

          <section class="outline-card" id="outreach">
            <div class="section-title-wrap">
              <span class="roman-pill">XI</span>
              <div>
                <h3>{{ lang === 'km' ? 'ការផ្សព្វផ្សាយ និងការដឹងដំណឹង' : 'Outreach & Awareness' }}</h3>
              </div>
            </div>
            <div class="outreach-card-body">
              <ul class="outreach-list">
                <li><Check size="16" class="outreach-check" /> {{ lang === 'km' ? 'បណ្តាញទំនាក់ទំនងសង្គមផ្លូវការរបស់ HDC' : 'Official HDC social media and digital channels' }}</li>
                <li><Check size="16" class="outreach-check" /> {{ lang === 'km' ? 'កម្មវិធីគូព្រេងព្រឹទ្ធ និងសិក្ខាសាលាផ្ទាល់' : 'Kou Preng Pret programs and live workshops' }}</li>
                <li><Check size="16" class="outreach-check" /> {{ lang === 'km' ? 'ការណែនាំពីអ្នកធ្លាប់ឆ្លងកាត់ការផ្លាស់ប្តូរជីវិតពិត' : 'Word-of-mouth recommendations by transformed alumni' }}</li>
              </ul>
            </div>
          </section>
        </div>

        <!-- Section XII: សេចក្តីសន្និដ្ឋាន & គន្លឹះស្នូល -->
        <section class="conclusion-card" id="conclusion">
          <div class="section-title-wrap conclusion-header">
            <span class="roman-pill gold-pill">XII</span>
            <div>
              <h3>{{ lang === 'km' ? 'សេចក្តីសន្និដ្ឋាន និងគន្លឹះស្នូល' : 'Conclusion & Core Key Takeaway' }}</h3>
            </div>
          </div>

          <div class="conclusion-body">
            <p class="conclusion-desc">
              {{ lang === 'km'
                ? 'កញ្ចប់នេះជាការដកស្រង់ចេញពីដំណើរជីវិតពិត ឆ្លុះបញ្ចាំងពីការផ្លាស់ប្តូរផ្នត់គំនិត ការហ៊ានទទួលខុសត្រូវលើជីវិតខ្លួនឯង និងភាពក្លាហានតស៊ូ ចេញពីចំណុចសូន្យ។ វគ្គនេះជួយពង្រឹងទំនុកចិត្ត បង្កើតគំនិតវិជ្ជមាន និងបង្កើនទំនាក់ទំនងសង្គមកាន់តែរឹងមាំ។'
                : 'This package is drawn from real-life journeys, reflecting profound mindset shifts, radical ownership of personal destiny, and courage to rise from ground zero. It fortifies inner trust, sparks positive thinking, and deepens social bonds.'
              }}
            </p>

            <div class="grand-takeaway-banner">
              <div class="takeaway-label">
                <Sparkles size="16" />
                <span>{{ lang === 'km' ? 'គន្លឹះស្នូលដែលត្រូវបញ្ជូនទៅកាន់អ្នកចូលរួម៖' : 'CORE MESSAGE TO ALL PARTICIPANTS:' }}</span>
              </div>
              <blockquote class="grand-quote">
                {{ lang === 'km'
                  ? '« លោតចេញពីភាពកំសាក ហ៊ានទម្លាក់ចុះ ហ៊ានទទួលយក និងអភិវឌ្ឍខ្លួនឥតឈប់ឈរ ដោយមិនគិតពីវ័យឬអាយុ »'
                  : '“Break free from cowardice, dare to let go, dare to embrace, and continuously self-develop regardless of age.”'
                }}
              </blockquote>
            </div>
          </div>

          <!-- Bottom CTA Enroll -->
          <div class="package-cta-box">
            <div>
              <h4>{{ lang === 'km' ? 'ចាប់ផ្តើមដំណើររំដោះខ្លួន និងកសាងជីវិតថ្មី' : 'Begin Your Liberation Journey & Forge a New Life' }}</h4>
              <p>{{ lang === 'km' ? 'ចុះឈ្មោះឥឡូវនេះ ដើម្បីទទួលបានការប្រឹក្សា និងព័ត៌មានលម្អិតអំពីកាលវិភាគវគ្គថ្មី' : 'Enroll today to receive counseling intake and updated schedule for upcoming cohorts' }}</p>
            </div>
            <button 
              @click="openInquiryModal({ title: (lang === 'km' ? 'កញ្ចប់រំដោះខ្លួនចេញពីភាពកំសាក (Outlines)' : 'Liberation Package Outlines'), type: 'package' })" 
              class="cta-enroll-btn"
            >
              <Send size="16" />
              <span>{{ lang === 'km' ? 'ចុះឈ្មោះ ឬសាកសួរព័ត៌មាន' : 'Inquire / Enroll Now' }}</span>
            </button>
          </div>
        </section>
      </article>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { 
  Compass, 
  Send, 
  Sparkles, 
  Flame, 
  Smile, 
  CheckCircle2, 
  Users, 
  ShieldCheck,
  HeartHandshake,
  Calendar,
  Clock,
  MapPin,
  Award,
  Info,
  Check
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const pkg = computed(() => {
  return t.value.packages.list.find(p => p.id === 'liberation-package' || p.id === 'romdoh-khluon') || t.value.packages.list[5] || t.value.packages.list[0];
});
</script>

<style scoped>
.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: var(--text-muted);
  margin-bottom: 12px;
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
  color: var(--text-muted);
}
.active-crumb {
  color: var(--accent-red);
  font-weight: 600;
}

.package-header-section {
  margin-bottom: 24px;
}
.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  background: #fef2f2;
  color: var(--accent-red);
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 10px;
  border: 1px solid rgba(239, 68, 68, 0.2);
}
.package-title {
  font-size: 1.6rem;
  font-weight: 800;
  color: var(--primary-blue);
  line-height: 1.35;
  margin-bottom: 8px;
}
.package-subtitle {
  font-size: 0.95rem;
  color: var(--text-secondary);
  line-height: 1.65;
}
.gold-divider {
  width: 60px;
  height: 3px;
  background: var(--accent-gold);
  border-radius: 2px;
  margin-top: 14px;
}

/* Outline Card Standard Container */
.outline-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: var(--radius-md);
  padding: 22px;
  margin-bottom: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
}

.section-title-wrap {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 16px;
}
.roman-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: var(--primary-blue);
  color: #fff;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 800;
  flex-shrink: 0;
  margin-top: 2px;
}
.roman-pill.gold-pill {
  background: var(--accent-gold);
  color: #1e293b;
}
.section-title-wrap h3 {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
}
.section-lead {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin: 0;
}

/* Goals Grid (Section I) */
.goals-grid {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 18px;
}
.goal-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 14px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
  border: 1px solid #f1f5f9;
}
.goal-num {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: #e0f2fe;
  color: #0284c7;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: 700;
  flex-shrink: 0;
  margin-top: 2px;
}
.goal-text strong {
  display: block;
  font-size: 0.9rem;
  color: var(--primary-blue);
  margin-bottom: 3px;
}
.goal-text p {
  font-size: 0.86rem;
  color: var(--text-secondary);
  margin: 0;
  line-height: 1.55;
}

/* Family Support Box */
.family-support-box {
  display: flex;
  gap: 14px;
  padding: 16px;
  background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%);
  border-left: 4px solid var(--accent-gold);
  border-radius: 6px;
}
.support-icon {
  color: #b45309;
  flex-shrink: 0;
  margin-top: 2px;
}
.support-content strong {
  display: block;
  font-size: 0.9rem;
  color: #92400e;
  margin-bottom: 4px;
}
.support-content p {
  font-size: 0.86rem;
  color: #78350f;
  margin: 0;
  line-height: 1.6;
}

/* Intro Cards Grid (Section II) */
.intro-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}
.intro-subcard {
  padding: 16px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
  border: 1px solid #e2e8f0;
  display: flex;
  gap: 12px;
}
.intro-subcard.highlight-subcard {
  background: #eff6ff;
  border-color: #bfdbfe;
}
.subcard-icon {
  color: var(--primary-blue);
  flex-shrink: 0;
  margin-top: 2px;
}
.gold-icon {
  color: #d97706;
}
.intro-subcard h5 {
  font-size: 0.92rem;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
  font-weight: 700;
}
.intro-subcard p {
  font-size: 0.86rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin: 0;
}

/* Audience Grid (Section III) */
.audience-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
  margin-bottom: 14px;
}
.audience-card {
  background: #f8fafc;
  padding: 16px;
  border-radius: var(--radius-sm);
  border: 1px solid #f1f5f9;
}
.aud-icon-box {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: #e0f2fe;
  color: var(--primary-blue);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
}
.audience-card h4 {
  font-size: 0.95rem;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
}
.audience-card p {
  font-size: 0.85rem;
  color: var(--text-secondary);
  line-height: 1.55;
  margin: 0;
}
.note-pill {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  background: #f1f5f9;
  border-radius: var(--radius-sm);
  font-size: 0.82rem;
  color: var(--text-secondary);
}
.note-icon {
  color: var(--primary-blue);
  flex-shrink: 0;
}

/* Outcomes List Grid (Section IV) */
.outcomes-list-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}
.outcome-box {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 14px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
  border: 1px solid #e2e8f0;
}
.out-chk {
  color: #10b981;
  flex-shrink: 0;
  margin-top: 2px;
}
.outcome-box p {
  font-size: 0.86rem;
  color: var(--text-secondary);
  line-height: 1.5;
  margin: 0;
}

/* Days Timeline (Section V) */
.days-timeline {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.day-card {
  display: flex;
  gap: 16px;
  padding: 16px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
  border: 1px solid #e2e8f0;
}
.day-badge {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 76px;
  padding: 10px 6px;
  background: #0284c7;
  color: #fff;
  border-radius: 8px;
  font-size: 0.75rem;
  font-weight: 800;
  flex-shrink: 0;
}
.day-badge-gold {
  background: #d97706;
}
.day-badge-emerald {
  background: #059669;
}
.day-content h4 {
  font-size: 0.98rem;
  color: var(--primary-blue);
  margin: 0 0 10px 0;
}
.day-bullets {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.day-bullets li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.86rem;
  color: var(--text-secondary);
  line-height: 1.55;
}
.bullet-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--primary-blue);
  margin-top: 7px;
  flex-shrink: 0;
}

/* Duo Info Grid (VI & VII, X & XI) */
.duo-info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}
.duration-highlight {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 0;
}
.info-icon {
  color: var(--primary-blue);
  flex-shrink: 0;
}
.location-icon {
  color: var(--accent-red);
}
.highlight-val {
  display: block;
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--primary-blue);
  margin-bottom: 2px;
}
.duration-highlight p {
  font-size: 0.84rem;
  color: var(--text-secondary);
  margin: 0;
}

/* Presenters & Facilitators (Section VIII) */
.role-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}
.role-box {
  background: #f8fafc;
  padding: 18px;
  border-radius: var(--radius-sm);
  border: 1px solid #e2e8f0;
}
.role-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}
.role-icon {
  color: var(--primary-blue);
}
.role-header h4 {
  font-size: 0.95rem;
  color: var(--primary-blue);
  margin: 0;
}
.role-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.role-list li {
  font-size: 0.86rem;
  color: var(--text-secondary);
  line-height: 1.55;
}
.role-list strong {
  color: var(--primary-blue);
}
.vip-review-item {
  padding-top: 8px;
  border-top: 1px dashed #cbd5e1;
}

/* Ethics (Section IX) */
.ethics-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}
.ethics-box {
  display: flex;
  gap: 12px;
  padding: 16px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
  border: 1px solid #e2e8f0;
}
.ethics-icon {
  flex-shrink: 0;
  margin-top: 2px;
}
.lock-icon {
  color: #0284c7;
}
.award-icon {
  color: #059669;
}
.ethics-box h5 {
  font-size: 0.92rem;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
}
.ethics-box p {
  font-size: 0.85rem;
  color: var(--text-secondary);
  line-height: 1.55;
  margin: 0;
}

/* Pricing & Outreach (X & XI) */
.pricing-card-body, .outreach-card-body {
  padding-top: 8px;
}
.price-val-tag {
  display: inline-block;
  background: #fef2f2;
  color: var(--accent-red);
  font-size: 0.92rem;
  font-weight: 800;
  padding: 4px 12px;
  border-radius: 4px;
  border: 1px solid rgba(239, 68, 68, 0.2);
  margin-bottom: 8px;
}
.pricing-card-body p {
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin: 0;
  line-height: 1.55;
}
.outreach-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.outreach-list li {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  color: var(--text-secondary);
}
.outreach-check {
  color: #10b981;
  flex-shrink: 0;
}

/* Conclusion (Section XII) */
.conclusion-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: var(--radius-md);
  padding: 22px;
  margin-bottom: 24px;
}
.conclusion-header {
  margin-bottom: 12px;
}
.conclusion-desc {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.65;
  margin-bottom: 18px;
}
.grand-takeaway-banner {
  padding: 20px;
  background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%);
  border-radius: var(--radius-sm);
  border: 1px solid #fde68a;
  margin-bottom: 22px;
}
.takeaway-label {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #b45309;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}
.grand-quote {
  font-size: 1.05rem;
  font-weight: 700;
  color: #78350f;
  line-height: 1.6;
  margin: 0;
  font-style: italic;
  text-align: center;
}

/* Bottom CTA */
.package-cta-box {
  padding: 20px 24px;
  background: linear-gradient(135deg, #eff6ff 0%, #ecfdf5 100%);
  border-radius: var(--radius-sm);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}
.package-cta-box h4 {
  font-size: 1rem;
  color: var(--primary-blue);
  margin: 0 0 4px 0;
}
.package-cta-box p {
  font-size: 0.84rem;
  color: var(--text-secondary);
  margin: 0;
}
.cta-enroll-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: var(--accent-red);
  color: #fff;
  border: none;
  border-radius: var(--radius-sm);
  font-weight: 700;
  font-size: 0.88rem;
  cursor: pointer;
  transition: background var(--transition-fast);
}
.cta-enroll-btn:hover {
  background: var(--accent-red-hover);
}

@media (max-width: 768px) {
  .intro-cards-grid,
  .audience-grid,
  .outcomes-list-grid,
  .duo-info-grid,
  .role-grid,
  .ethics-grid {
    grid-template-columns: 1fr;
  }
  .day-card {
    flex-direction: column;
    gap: 10px;
  }
  .day-badge {
    width: auto;
    flex-direction: row;
    padding: 6px 12px;
  }
}
</style>

<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <!-- 1. Breadcrumb Trail -->
      <div class="content-box">
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/kou-prengpret">G. {{ t.kouPrenGPret.title }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? 'សាវតា គូព្រេងព្រឹទ្ធ' : 'Our Story' }}</span>
        </nav>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">{{ t.kouPrenGPret.title }}</h1>
          <p class="section-sub-title">
            {{ lang === 'km' ? 'សហគមន៍គំរូនៃគូជីវិត និងសកម្មភាពមនុស្សធម៌' : 'Exemplary Couple Network & Philanthropic Impact' }}
          </p>
        </div>
      </div>


      <!-- ============================================================
           3. KOUPRENGPRET • OUR STORY (Full Content from Official Docs)
      ============================================================ -->
      <article id="our-story" class="content-box our-story-article">
        <!-- Story Hero Header -->
        <header class="story-cover-header">
          <div class="story-meta-badge-row">
            <span class="royal-tag">
              <Award size="14" class="gold-sparkle" />
              <span>{{ lang === 'km' ? 'សាវតាគូព្រេងព្រឹទ្ធ • KOUPRENGPRET OUR STORY' : 'KOUPRENGPRET • OUR STORY' }}</span>
            </span>
            <span class="slogan-micro-tag">«អនុស្សាវរីយ៍ដែលមិនអាចកាត់ថ្លៃបាន» • THE PRICELESS MEMORIES</span>
          </div>

          <div class="story-hero-titles">
            <h2 class="story-main-title">
              {{ lang === 'km' 
                ? 'សាវតា «គូព្រេងព្រឹទ្ធ» មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា' 
                : 'KouPrenGPret • Our Story' 
              }}
            </h2>

            <div class="vision-quote-banner">
              <Quote size="20" class="vision-quote-icon" />
              <p class="vision-quote-text">
                {{ lang === 'km'
                  ? '« ពីរឿងរ៉ាវពិតនៃសេចក្ដីស្រឡាញ់ ឆ្ពោះទៅកាន់ចក្ខុវិស័យរួម ដើម្បីពង្រឹងចំណងគ្រួសារ »'
                  : '“From real stories of love to a shared vision for stronger families”'
                }}
              </p>
            </div>

            <div class="story-meta-footnote">
              <span>📍 Koh Slaket Studios, Kien Svay, Kandal, Cambodia</span>
              <span class="dot-sep">•</span>
              <span>🗓️ 01 January 2023</span>
              <span class="dot-sep">•</span>
              <span>👥 {{ lang === 'km' ? 'ស្ថាបនិក៖ លោក ពេជ្រ ចិត្រា និងលោកស្រី ច័ន្ទ ដាវី' : 'Founders: Mr. Pich Chetra & Mrs. Chan Davy' }}</span>
            </div>
          </div>
        </header>


        <!-- Chapter 1: The Origin & Mission -->
        <section class="story-chapter-block">
          <div class="chapter-badge-line">
            <span class="chapter-number-pill">01</span>
            <span class="chapter-category">{{ lang === 'km' ? 'ចំណុចផ្ដើមនៃបេសកកម្ម' : 'ORIGIN & MISSION' }}</span>
          </div>

          <h3 class="story-chapter-title">
            {{ lang === 'km' ? 'ចំណុចផ្ដើមនៃបេសកកម្ម' : 'The Beginning of Our Mission' }}
          </h3>

          <div class="story-dual-grid">
            <div class="story-text-col">
              <p class="story-p lead-p">
                {{ lang === 'km'
                  ? 'កម្មវិធី «គូព្រេងព្រឹទ្ធ» កើតចេញពីជំនឿដ៏សាមញ្ញ ប៉ុន្តែមានអត្ថន័យជ្រាលជ្រៅថា បទពិសោធន៍ជីវិតអាពាហ៍ពិពាហ៍របស់ស្ថាបនិក ដែលជាផលិតករ និងពិធីករផងដែរនោះ អាចផ្ដល់ការលើកទឹកចិត្ត និងមេរៀនដ៏មានតម្លៃដល់គូស្វាមីភរិយាដទៃទៀត ទាំងនៅប្រទេសកម្ពុជា និងជុំវិញពិភពលោក។'
                  : 'KouPrenGPret began with a simple belief: the experiences of its founders, producers and hosts as a married couple could inspire and guide others.'
                }}
              </p>
              <p class="story-p">
                {{ lang === 'km'
                  ? 'កម្មវិធីនេះត្រូវបានបង្កើតឡើងនៅខែមករា ឆ្នាំ២០២៣ ដោយលោក ពេជ្រ ចិត្រា និងលោកស្រី ច័ន្ទ ដាវី ដែលជាសហគ្រិន និងជាគូស្វាមីភរិយា នៅកោះស្លាកែត ស្ទូឌីយោ ស្រុកកៀនស្វាយ ខេត្តកណ្ដាល ប្រទេសកម្ពុជា។ គោលបំណងដំបូង គឺបង្កើតវេទិកាមួយឱ្យគូស្វាមីភរិយាចែករំលែករឿងរ៉ាវជីវិតអាពាហ៍ពិពាហ៍ដោយបើកចំហ រំឭកពីគុណតម្លៃនៃដំណើរជីវិតរួមគ្នា និងផ្ដល់មេរៀនពីបទពិសោធន៍ដែលអាចជាប្រយោជន៍ដល់គ្រួសារដទៃទៀត។'
                  : 'Founded in January 2023 by husband-and-wife entrepreneurs Mr. Pich Chetra and Mrs. Chan Davy, KouPrenGPret took shape at Koh Slaket Studios in Kien Svay, Kandal Province, Cambodia. Its purpose was to give married couples a platform to share their stories openly, celebrate their journey together and pass on lessons that could help other families.'
                }}
              </p>
            </div>

            <div class="story-visual-col">
              <div class="highlight-frame-card">
                <div class="frame-tag">
                  <Sparkles size="14" class="gold-sparkle" />
                  <span>{{ lang === 'km' ? 'អត្ថន័យឈ្មោះជាភាសាអង់គ្លេស' : 'English Name & Essence' }}</span>
                </div>
                <h4 class="frame-headline">"The Priceless Memories"</h4>
                <p class="frame-desc">
                  {{ lang === 'km'
                    ? 'ឈ្មោះជាភាសាអង់គ្លេស «The Priceless Memories» មានន័យថា «អនុស្សាវរីយ៍ដែលមិនអាចកាត់ថ្លៃបាន»។ អត្ថន័យនេះឆ្លុះបញ្ចាំងពីអ្វីដែលកម្មវិធីមានបំណងថែរក្សា គឺពេលវេលាដ៏មានតម្លៃ ការប្ដេជ្ញាចិត្ត និងបទពិសោធន៍រួម ដែលធ្វើឱ្យជីវិតគូមានអត្ថន័យ។'
                    : 'The name’s English rendering, “The Priceless Memories,” reflects what the programme seeks to preserve: the moments, commitments and shared experiences that give a life together its meaning.'
                  }}
                </p>
                <div class="founder-credit-pill">
                  <Heart size="13" class="heart-ico" />
                  <span>{{ lang === 'km' ? 'បង្កើតឡើងដោយ៖ លោក ពេជ្រ ចិត្រា & លោកស្រី ច័ន្ទ ដាវី' : 'Created by: Mr. Pich Chetra & Mrs. Chan Davy' }}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Chapter 2: Rooted in Khmer Values -->
        <section class="story-chapter-block">
          <div class="chapter-badge-line">
            <span class="chapter-number-pill">02</span>
            <span class="chapter-category">{{ lang === 'km' ? 'គុណតម្លៃវប្បធម៌ខ្មែរ' : 'KHMER CULTURAL VALUES' }}</span>
          </div>

          <h3 class="story-chapter-title">
            {{ lang === 'km' ? 'ចាក់ឫសក្នុងគុណតម្លៃវប្បធម៌ខ្មែរ' : 'Rooted in Khmer Values' }}
          </h3>

          <p class="story-p lead-p">
            {{ lang === 'km'
              ? 'តាំងពីចាប់ផ្ដើម កម្មវិធី «គូព្រេងព្រឹទ្ធ» បានប្រកាន់យកគុណតម្លៃវប្បធម៌ខ្មែរជាមូលដ្ឋានស្នូល។ តាមរយៈកិច្ចសន្ទនាអំពីអាពាហ៍ពិពាហ៍ និងជីវិតគ្រួសារ កម្មវិធីលើកកម្ពស់សីលធម៌ សេចក្ដីស្រឡាញ់ ការគោរពគ្នាទៅវិញទៅមក ការទទួលខុសត្រូវ និងការយោគយល់គ្នា។'
              : 'From the beginning, KouPrenGPret has placed Khmer culture at the heart of its work. Through conversations about marriage and family life, the programme encourages love, mutual respect, responsibility and understanding.'
            }}
          </p>

          <div class="cultural-virtues-grid">
            <div class="virtue-card">
              <div class="virtue-icon-disc">
                <Heart size="18" />
              </div>
              <strong class="virtue-title">{{ lang === 'km' ? 'សេចក្ដីស្រឡាញ់ & ការគោរពគ្នា' : 'Love & Mutual Respect' }}</strong>
              <p class="virtue-p">
                {{ lang === 'km' 
                  ? 'ការគោរពគ្នាទៅវិញទៅមក ការយោគយល់ និងការផ្តល់កិត្តិយសក្នុងគ្រួសារ។' 
                  : 'Fostering deep affection, mutual esteem, and shared dedication.' 
                }}
              </p>
            </div>

            <div class="virtue-card">
              <div class="virtue-icon-disc">
                <ShieldCheck size="18" />
              </div>
              <strong class="virtue-title">{{ lang === 'km' ? 'ការទទួលខុសត្រូវ & សីលធម៌' : 'Responsibility & Morality' }}</strong>
              <p class="virtue-p">
                {{ lang === 'km' 
                  ? 'ការបំពេញកាតព្វកិច្ចចំពោះដៃគូ កូនៗ និងសង្គមជាតិប្រកបដោយសច្ចធម៌។' 
                  : 'Upholding integrity, marital duty, and ethical family leadership.' 
                }}
              </p>
            </div>

            <div class="virtue-card">
              <div class="virtue-icon-disc">
                <Bookmark size="18" />
              </div>
              <strong class="virtue-title">{{ lang === 'km' ? 'មេរៀន និងបទពិសោធន៍ពិត' : 'Real-Life Wisdom' }}</strong>
              <p class="virtue-p">
                {{ lang === 'km' 
                  ? 'គូស្វាមីភរិយាចែករំលែកអនុស្សាវរីយ៍ ការលះបង់ និងវិធីដោះស្រាយបញ្ហាប្រឈម។' 
                  : 'Sharing joy, sacrifices, and tested solutions to navigate hardship together.' 
                }}
              </p>
            </div>

            <div class="virtue-card">
              <div class="virtue-icon-disc">
                <Sparkles size="18" />
              </div>
              <strong class="virtue-title">{{ lang === 'km' ? 'បេតិកភណ្ឌ និងបដិសណ្ឋារកិច្ច' : 'Heritage & Hospitality' }}</strong>
              <p class="virtue-p">
                {{ lang === 'km' 
                  ? 'ការស្លៀកពាក់ប្រពៃណី ការប្រគំតន្ត្រី ការច្រៀងរាំ និងបដិសណ្ឋារកិច្ចបែបខ្មែរ។' 
                  : 'Traditional costume, music, dance, sports, and warmth of Khmer hosting.' 
                }}
              </p>
            </div>
          </div>

          <p class="story-p" style="margin-top: 18px;">
            {{ lang === 'km'
              ? 'គូស្វាមីភរិយាចែករំលែកអនុស្សាវរីយ៍ដ៏រីករាយ បញ្ហាប្រឈម ការលះបង់ និងវិធីដែលពួកគេបានរៀនជួយគាំទ្រគ្នា។ រឿងរ៉ាវទាំងនេះផ្ដល់មេរៀនដែលអាចយកទៅអនុវត្តក្នុងជីវិតជាក់ស្ដែងដល់គូស្វាមីភរិយាជំនាន់ក្រោយ ព្រមទាំងលើកតម្លៃបទពិសោធន៍របស់អ្នកដែលបានកសាង និងថែរក្សាចំណងអាពាហ៍ពិពាហ៍យូរអង្វែង។'
              : 'Couples share more than their happiest memories. They also discuss challenges, sacrifices and the ways they have learned to support one another. Their stories offer practical lessons for younger couples while honouring the experience of those who have built lasting relationships.'
            }}
          </p>
          <p class="story-p">
            {{ lang === 'km'
              ? 'ការស្លៀកពាក់ប្រពៃណី ការប្រគំតន្ត្រី ការច្រៀងរាំ សកម្មភាពកីឡា និងបដិសណ្ឋារកិច្ចបែបខ្មែរ ដែលរួមបញ្ចូលក្នុងកម្មវិធីសម្រាកលំហែសម្រាប់គូស្វាមីភរិយា បានបន្ថែមភាពរស់រវើកដល់បទពិសោធន៍ទាំងនេះ និងផ្សារភ្ជាប់អនុស្សាវរីយ៍ផ្ទាល់ខ្លួនទៅនឹងបេតិកភណ្ឌវប្បធម៌រួម។'
              : 'Traditional dress, music, couples’ retreat activities such as singing, dancing and sports, and Khmer hospitality bring these stories to life, connecting personal memories with a wider cultural heritage.'
            }}
          </p>
        </section>

        <!-- Chapter 3: Bringing Couples and Communities Together -->
        <section class="story-chapter-block">
          <div class="chapter-badge-line">
            <span class="chapter-number-pill">03</span>
            <span class="chapter-category">{{ lang === 'km' ? 'ផ្សារភ្ជាប់គូស្វាមីភរិយា និងសហគមន៍' : 'COMMUNITY & RESIDENTIAL RETREATS' }}</span>
          </div>

          <h3 class="story-chapter-title">
            {{ lang === 'km' ? 'ផ្សារភ្ជាប់គូស្វាមីភរិយា និងសហគមន៍' : 'Bringing Couples and Communities Together' }}
          </h3>

          <p class="story-p lead-p">
            {{ lang === 'km'
              ? 'ផ្ដើមពីវេទិកាចែករំលែករឿងរ៉ាវជីវិត «គូព្រេងព្រឹទ្ធ» បានពង្រីកសកម្មភាពរបស់ខ្លួនទៅកាន់សិក្ខាសាលា ការជួបជុំសហគមន៍ និងកម្មវិធីសម្រាកលំហែដោយមានការស្នាក់នៅសម្រាប់គូស្វាមីភរិយា។'
              : 'What began as a storytelling programme grew to include workshops, community gatherings and residential experiences for couples.'
            }}
          </p>

          <p class="story-p">
            {{ lang === 'km'
              ? 'គូស្វាមីភរិយាចំនួន ៦០ គូ ត្រូវបានជ្រើសរើសឱ្យចូលរួមក្នុងកម្មវិធីជជែកកម្សាន្តបែបជីវិតពិត «គូព្រេងព្រឹទ្ធ» តាមរយៈកម្មវិធីរយៈពេល ៣ ថ្ងៃ ២ យប់ នៅកោះស្លាកែត ស្ទូឌីយោ។ កម្មវិធីនេះរួមមានបទសម្ភាសន៍ផ្ទាល់ខ្លួន កិច្ចសន្ទនាអំពីជីវិតអាពាហ៍ពិពាហ៍ ការស្វែងយល់ និងចូលរួមក្នុងសកម្មភាពវប្បធម៌ខ្មែរ ការទទួលទានអាហាររួមគ្នា តន្ត្រី និងការកម្សាន្ត។'
              : 'A total of 60 couples were selected to participate in KouPrenGPret, a reality talk show for couples, through a three-day, two-night programme at Koh Slaket Studios. Across the three days, activities combined personal interviews and conversations about married life with Khmer cultural experiences, shared meals, music and recreation.'
            }}
          </p>

          <!-- Key Program Records / Stat Highlights -->
          <div class="stats-showcase-grid">
            <div class="stat-box">
              <span class="stat-number">60</span>
              <span class="stat-unit">{{ lang === 'km' ? 'គូស្វាមីភរិយា' : 'Couples' }}</span>
              <p class="stat-label">
                {{ lang === 'km' 
                  ? 'គូស្វាមីភរិយាគំរូដែលបានជ្រើសរើសចូលរួម និងសម្ភាសន៍' 
                  : 'Selected exemplary couples interviewed & recorded' 
                }}
              </p>
            </div>

            <div class="stat-box">
              <span class="stat-number">20</span>
              <span class="stat-unit">{{ lang === 'km' ? 'លើក' : 'Workshops' }}</span>
              <p class="stat-label">
                {{ lang === 'km' 
                  ? 'សិក្ខាសាលា និងសកម្មភាពបណ្ដុះបណ្ដាលទូទាំងប្រទេសកម្ពុជា' 
                  : 'Workshops & training activities across Cambodia' 
                }}
              </p>
            </div>

            <div class="stat-box">
              <span class="stat-number">1,500</span>
              <span class="stat-unit">{{ lang === 'km' ? 'នាក់' : 'Participants' }}</span>
              <p class="stat-label">
                {{ lang === 'km' 
                  ? 'អ្នកចូលរួមក្នុងសកម្មភាព និងសិក្ខាសាលាទាំងអស់' 
                  : 'Active attendees across all national workshops' 
                }}
              </p>
            </div>

            <div class="stat-box">
              <span class="stat-number"><Globe2 size="32" class="global-icon" /></span>
              <span class="stat-unit">{{ lang === 'km' ? 'អន្តរជាតិ' : 'Global' }}</span>
              <p class="stat-label">
                {{ lang === 'km' 
                  ? 'ការចូលរួមរបស់គូស្វាមីភរិយាអាមេរិក អាល្លឺម៉ង់ បារាំង...' 
                  : 'Participation from American, German, French & international couples' 
                }}
              </p>
            </div>
          </div>
        </section>

        <!-- Chapter 4: Recognition & Nationwide Reach -->
        <section class="story-chapter-block">
          <div class="chapter-badge-line">
            <span class="chapter-number-pill">04</span>
            <span class="chapter-category">{{ lang === 'km' ? 'ការទទួលស្គាល់ និងការពង្រីកទស្សនិកជន' : 'RECOGNITION & MEDIA REACH' }}</span>
          </div>

          <h3 class="story-chapter-title">
            {{ lang === 'km' ? 'ការទទួលស្គាល់ និងការពង្រីកទស្សនិកជន' : 'Recognition and a Wider Audience' }}
          </h3>

          <!-- Ministry Endorsement Banner & Official Ceremony Photos -->
          <div class="ministry-endorsement-banner">
            <div class="endorsement-main-content">
              <div class="endorsement-header-line">
                <div class="endorsement-ico-box">
                  <Building2 size="24" class="endorsement-ico" />
                </div>
                <div class="endorsement-text">
                  <div class="endorsement-pill">
                    <Award size="13" />
                    <span>{{ lang === 'km' ? 'ក្រសួងព័ត៌មាន • Ministry of Information' : 'Official Recognition' }}</span>
                  </div>
                  <strong>{{ lang === 'km' ? 'ការទទួលស្គាល់ និងគាំទ្រជាផ្លូវការពីរាជរដ្ឋាភិបាលកម្ពុជា' : 'Official Endorsement & Government Recognition' }}</strong>
                  <p>
                    {{ lang === 'km'
                      ? 'កម្មវិធី «គូព្រេងព្រឹទ្ធ» ទទួលបានការទទួលស្គាល់ជាផ្លូវការពី ក្រសួងព័ត៌មាន និងការគាំទ្រពី ក្រសួងវប្បធម៌ និងវិចិត្រសិល្បៈ នៃព្រះរាជាណាចក្រកម្ពុជា ក្នុងការលើកកម្ពស់តម្លៃគ្រួសារ សីលធម៌សង្គម និងចំណងអាពាហ៍ពិពាហ៍រឹងមាំ។'
                      : 'KouPrenGPret is officially recognised by Cambodia’s Ministry of Information and supported by the Ministry of Culture and Fine Arts, honoring its mission in elevating family values and enduring marriage bonds.'
                    }}
                  </p>
                </div>
              </div>

              <!-- Official Ceremony Photo Gallery Grid -->
              <div class="endorsement-gallery-grid">
                <div 
                  v-for="(photo, pIdx) in recognitionPhotos" 
                  :key="pIdx"
                  class="endorsement-photo-card"
                  role="button"
                  tabindex="0"
                  :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពធំ' : 'Click to view full image'"
                  @click="openRecognitionModal(pIdx)"
                  @keydown.enter="openRecognitionModal(pIdx)"
                  @keydown.space.prevent="openRecognitionModal(pIdx)"
                >
                  <div class="photo-img-wrap">
                    <img 
                      :src="photo.src" 
                      :alt="photo.alt" 
                      class="endorsement-img" 
                      loading="lazy" 
                    />
                    <div class="photo-zoom-overlay">
                      <ZoomIn size="15" />
                      <span>{{ lang === 'km' ? 'ពង្រីក' : 'View' }}</span>
                    </div>
                    <span class="photo-index-tag">#{{ pIdx + 1 }}</span>
                  </div>
                  <div class="photo-caption-bar">
                    <p class="photo-caption-text">{{ photo.caption }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p class="story-p">
            {{ lang === 'km'
              ? 'តាមរយៈវីដេអូប្រមាណជាង ១,០០០ ឃ្លីប ដែលបានផ្សព្វផ្សាយលើ Facebook, TikTok, Instagram និង YouTube កម្មវិធីបាននាំយករឿងរ៉ាវអំពីអាពាហ៍ពិពាហ៍ និងជីវិតគ្រួសារទៅកាន់ទស្សនិកជននៅទូទាំងប្រទេសកម្ពុជា និងក្រៅប្រទេស។'
              : 'Through approximately 1,000 videos published on Facebook, TikTok and YouTube, the programme has brought stories of marriage and family life to audiences in Cambodia and overseas.'
            }}
          </p>

          <!-- Social Media Impact Statistics -->
          <div class="social-impact-grid">
            <div class="social-card">
              <div class="social-icon-row">
                <Video size="20" class="social-ico" />
                <span class="social-platform-label">Video Clips</span>
              </div>
              <strong class="social-num">1,000+</strong>
              <span class="social-desc">{{ lang === 'km' ? 'វីដេអូផ្សាយលើបណ្ដាញសង្គម' : 'Videos across FB, TikTok, YT' }}</span>
            </div>

            <div class="social-card">
              <div class="social-icon-row">
                <Eye size="20" class="social-ico" />
                <span class="social-platform-label">Total Views</span>
              </div>
              <strong class="social-num">~1,000,000,000</strong>
              <span class="social-desc">{{ lang === 'km' ? 'ចំនួនមើលសរុបប្រមាណ ១ ពាន់លានដង' : 'Approx. 1 Billion Total Views' }}</span>
            </div>

            <div class="social-card">
              <div class="social-icon-row">
                <ThumbsUp size="20" class="social-ico" />
                <span class="social-platform-label">Likes</span>
              </div>
              <strong class="social-num">30,000,000+</strong>
              <span class="social-desc">{{ lang === 'km' ? 'ការចុចចូលចិត្ត ៣០ លាន' : 'Over 30 Million Likes' }}</span>
            </div>

            <div class="social-card">
              <div class="social-icon-row">
                <Share2 size="20" class="social-ico" />
                <span class="social-platform-label">Shares</span>
              </div>
              <strong class="social-num">3,000,000+</strong>
              <span class="social-desc">{{ lang === 'km' ? 'ការចែករំលែក ៣ លានដង' : 'Over 3 Million Shares' }}</span>
            </div>
          </div>

          <p class="story-p" style="margin-top: 18px;">
            {{ lang === 'km'
              ? 'ការផ្សព្វផ្សាយ និងការចូលរួមទាំងនេះបានរួមចំណែកឱ្យ «គូព្រេងព្រឹទ្ធ» រីកចម្រើនទៅជាសហគមន៍ដែលមានចំណាប់អារម្មណ៍រួមលើការពង្រឹងទំនាក់ទំនង សុខុមាលភាពគ្រួសារ និងការថែរក្សាអត្តសញ្ញាណវប្បធម៌ខ្មែរ។'
              : 'These connections have helped KouPrenGPret grow into a community united by an interest in stronger relationships, family well-being and Khmer cultural identity.'
            }}
          </p>
        </section>

        <!-- Chapter 5: The Next Chapter - Harmony Development Center -->
        <section class="story-chapter-block next-chapter-box">
          <div class="chapter-badge-line">
            <span class="chapter-number-pill">05</span>
            <span class="chapter-category">{{ lang === 'km' ? 'ជំពូកបន្ទាប់នៃដំណើរអភិវឌ្ឍន៍' : 'THE NEXT CHAPTER' }}</span>
          </div>

          <h3 class="story-chapter-title">
            {{ lang === 'km' 
              ? 'ពី «គូព្រេងព្រឹទ្ធ» ឆ្ពោះទៅកាន់ចក្ខុវិស័យនៃមជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា' 
              : 'From KouPrenGPret to Harmony Development Center' 
            }}
          </h3>

          <p class="story-p lead-p">
            {{ lang === 'km'
              ? 'បទពិសោធន៍ដែលបានចែករំលែកតាមរយៈ «គូព្រេងព្រឹទ្ធ» បានពង្រឹងការយល់ដឹងថា ជីវិតគូ អាជីព និងសុខុមាលភាពគ្រួសារ មានទំនាក់ទំនងយ៉ាងជិតស្និទ្ធ និងជះឥទ្ធិពលដល់គ្នាទៅវិញទៅមក។'
              : 'The experiences shared through KouPrenGPret have reinforced an important understanding: relationships, working life and family well-being are closely connected.'
            }}
          </p>

          <p class="story-p">
            {{ lang === 'km'
              ? 'ការយល់ដឹងនេះបានក្លាយជាមូលដ្ឋាននៃចក្ខុវិស័យសម្រាប់ «មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា» ឬ Harmony Development Center ដែលជាគម្រោងបន្តពង្រីកការងាររបស់ស្ថាបនិក ដោយផ្ដោតលើសសរស្ដម្ភស្នូលចំនួនបី៖ គូស្វាមីភរិយា • អាជីព • គ្រួសារ។'
              : 'That understanding informs the vision for Harmony Development Center, a planned extension of the founders’ work organised around three pillars: Couple, Career and Family.'
            }}
          </p>

          <!-- 3 Pillars Integration Cards -->
          <div class="hdc-three-pillars-mini">
            <div class="pillar-mini-card">
              <div class="mini-pill-tag tag-crimson">
                <Heart size="14" />
                <span>{{ lang === 'km' ? 'គូស្វាមីភរិយា' : 'Couple' }}</span>
              </div>
              <p>{{ lang === 'km' ? 'ការគាំទ្រដល់ទំនាក់ទំនង និងសុខដុមរមនាក្នុងជីវិតគូ' : 'Relationship support, marriage enrichment & counselling' }}</p>
            </div>

            <div class="pillar-mini-card">
              <div class="mini-pill-tag tag-navy">
                <Briefcase size="14" />
                <span>{{ lang === 'km' ? 'អាជីព' : 'Career' }}</span>
              </div>
              <p>{{ lang === 'km' ? 'ការអភិវឌ្ឍអាជីព ការបង្វឹក និងស្ថិរភាពជីវភាព' : 'Career development, executive coaching & stability' }}</p>
            </div>

            <div class="pillar-mini-card">
              <div class="mini-pill-tag tag-green">
                <HomeIcon size="14" />
                <span>{{ lang === 'km' ? 'គ្រួសារ' : 'Family' }}</span>
              </div>
              <p>{{ lang === 'km' ? 'ការអប់រំគ្រួសារ និងការចិញ្ចឹមបីបាច់កូនប្រកបដោយគុណធម៌' : 'Family education, parenting skills & enduring values' }}</p>
            </div>
          </div>

          <p class="story-p">
            {{ lang === 'km'
              ? '«គូព្រេងព្រឹទ្ធ» ជាមូលដ្ឋាននៃការចែករំលែករឿងរ៉ាវ និងបទពិសោធន៍សម្រាប់ជំពូកថ្មីនេះ។ ចក្ខុវិស័យរបស់មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា គឺបន្តកសាងលើមូលដ្ឋាននោះ ដោយបម្លែងមេរៀនពីបទពិសោធន៍ជីវិតទៅជាឱកាសសិក្សា និងការគាំទ្រដែលអាចយកទៅអនុវត្តបានជាក់ស្ដែង។'
              : 'KouPrenGPret provides the storytelling foundation for this next chapter. Harmony Development Center’s vision builds on that foundation by turning shared experience into opportunities for learning and practical support.'
            }}
          </p>

          <!-- Mission Inscription Quote -->
          <div class="mission-inscription-quote">
            <Quote size="24" class="inscription-quote-ico" />
            <blockquote class="inscription-text">
              {{ lang === 'km'
                ? '« គោលបំណងរបស់យើងនៅតែប្រកាន់ខ្ជាប់នូវស្មារតីដើមតាំងពីថ្ងៃចាប់ផ្ដើម៖ ជួយឱ្យគូស្វាមីភរិយាយល់ចិត្តគ្នាកាន់តែប្រសើរ ជួយឱ្យគ្រួសាររីកចម្រើនជាមួយគ្នា និងថែរក្សាគុណតម្លៃដែលផ្សារភ្ជាប់មនុស្សពីជំនាន់មួយទៅជំនាន់មួយ ដើម្បីបន្សល់ទុកជាកេរមរតកដ៏មានតម្លៃសម្រាប់មនុស្សជំនាន់ក្រោយ។ »'
                : '“Our purpose remains the same as it was at the beginning: to help couples understand one another, help families grow together and preserve the values that connect generations.”'
              }}
            </blockquote>
          </div>
        </section>
      </article>

      <!-- ============================================================
           4. Section: Preview of 38 Senior Role Model Couples
      ============================================================ -->
      <section class="content-box">
        <div class="detail-header">
          <Award size="20" class="header-icon gold-ico" />
          <h3>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធគំរូផ្លូវការ (Official Role Models)' : 'Official Role Model Couples' }}</h3>
          <router-link to="/kou-prengpret/activities#role-models" class="view-detail-link">
            <span>{{ lang === 'km' ? 'មើលទាំងអស់ ៣៨ គូ' : 'View All 38 Couples' }} &rarr;</span>
          </router-link>
        </div>

        <p class="section-lead-p">
          {{ lang === 'km' 
            ? 'បណ្តាញគូស្វាមីភរិយាគំរូ ទាំង ៣៨ គូ ដែលទទួលបានការទទួលស្គាល់ និងផ្តល់ផ្លាកសញ្ញាកិត្តិយសផ្លូវការពីមជ្ឈមណ្ឌល HDC Center' 
            : '38 distinguished exemplary couples officially recognized and awarded honors by HDC Center' 
          }}
        </p>

        <!-- Preview Grid: Founder & President + Role Model Couples -->
        <div class="couples-preview-grid">
          <div 
            v-for="c in previewCouples" 
            :key="c.id" 
            :class="['couple-preview-card', { 'founder-card': c.isFounder }]"
          >
            <!-- Regular Card Layout (Couples 1 to 6) -->
            <template v-if="!c.isFounder">
              <div class="preview-img-wrap">
                <img 
                  :src="getCouplePrimaryImage(c.number)" 
                  :alt="c.husband"
                  loading="lazy"
                  class="preview-img"
                />
                <span class="preview-num-badge">{{ c.orderLabel }}</span>
              </div>
              <div class="preview-info">
                <strong class="prev-name">{{ c.husband }} &amp; {{ c.wife }}</strong>
                <small class="prev-date">{{ c.date }}</small>
              </div>
            </template>

            <!-- Founder & President Showcase Card Layout -->
            <template v-else>
              <div class="founder-card-horizontal">
                <div class="founder-img-col">
                  <img 
                    :src="getCouplePrimaryImage(0)" 
                    :alt="c.husband + ' & ' + c.wife"
                    loading="lazy"
                    class="founder-preview-img"
                  />
                  <span class="founder-crown-badge">
                    <Sparkles size="12" class="gold-sparkle" />
                    <span>{{ lang === 'km' ? 'ស្ថាបនិក និងប្រធាន' : 'President & Founder' }}</span>
                  </span>
                </div>
                <div class="founder-content-col">
                  <div class="founder-role-tag">
                    <Award size="13" class="gold-ico" />
                    <span>{{ lang === 'km' ? 'គូព្រេងព្រឹទ្ធ • គំរូភាពដឹកនាំ' : 'KouPrenGPret • Leadership Role Model' }}</span>
                  </div>
                  <h4 class="founder-names-text">{{ c.husband }} &amp; {{ c.wife }}</h4>
                  <p class="founder-role-desc">
                    {{ lang === 'km' ? c.role : 'President & Founder of KouPrenGPret Network' }}
                  </p>
                  <p class="founder-highlight-desc">
                    {{ c.highlight }}
                  </p>
                  <div class="founder-footer-row">
                    <span class="founder-status-badge">
                      <Heart size="12" class="heart-ico" />
                      <span>{{ lang === 'km' ? 'គូស្វាមីភរិយាស្ថាបនិក' : 'Founding Couple' }}</span>
                    </span>
                  </div>
                </div>
              </div>
            </template>
          </div>
        </div>

        <div class="preview-bottom-cta">
          <router-link to="/kou-prengpret/activities#role-models" class="btn-full-roster">
            <Award size="16" />
            <span>{{ lang === 'km' ? 'ចូលមើលបញ្ជីរាយនាម និងរូបភាពទាំង ៣៨ គូ' : 'Browse Full Gallery & Roster (38 Couples)' }}</span>
            <ArrowRight size="14" />
          </router-link>
        </div>
      </section>

      <!-- ============================================================
           5. Section: Kou PrenGPret Activities 3 Pillars
      ============================================================ -->
      <section id="activities" class="content-box">
        <div class="detail-header">
          <Activity size="20" class="header-icon" />
          <h3>{{ t.kouPrenGPret.activitiesTitle }}</h3>
          <router-link to="/kou-prengpret/activities" class="view-detail-link">
            <span>{{ lang === 'km' ? 'មើលទំព័រលម្អិត' : 'View Full Page' }} &rarr;</span>
          </router-link>
        </div>

        <div class="activities-grid-cards">
          <div v-for="act in t.kouPrenGPret.activities" :key="act.id" class="activity-card">
            <div class="act-icon-header">
              <Award v-if="act.id === 1" size="24" />
              <UserPlus v-else-if="act.id === 2" size="24" />
              <BookOpenCheck v-else size="24" />
            </div>
            <h4>{{ act.title }}</h4>
            <p>{{ act.desc }}</p>
            <div class="act-card-actions">
              <router-link 
                :to="act.id === 1 ? '/kou-prengpret/activities' : act.id === 2 ? '/kou-prengpret/new-couples' : '/kou-prengpret/workshops'" 
                class="btn-act-join"
              >
                <span>{{ act.id === 1 ? (lang === 'km' ? 'មើលរូបទាំង ៣៨ គូ' : 'View 38 Couples') : (lang === 'km' ? 'ស្វែងយល់បន្ថែម' : 'Learn More') }}</span>
                <ArrowRight size="12" />
              </router-link>
            </div>
          </div>
        </div>
      </section>

      <!-- 6. Section: Strategic Partners & Sponsors (ដៃគូសហការ និងឧបត្ថម្ភផ្លូវការ) -->
      <section id="partners-sponsors" class="content-box partners-sponsors-section">
        <div class="sponsors-section-top-row">
          <div class="detail-header">
            <Handshake size="20" class="header-icon gold-ico" />
            <h3>{{ lang === 'km' ? 'ដៃគូសហការ និងឧបត្ថម្ភផ្លូវការ (Our Partners & Sponsors)' : 'Official Strategic Partners & Sponsors' }}</h3>
          </div>
          <div class="sponsors-header-actions">
            <router-link to="/kou-prengpret/sponsors" class="btn-sponsors-fullpage">
              <span>{{ lang === 'km' ? 'មើលទំព័រផ្លូវការ & ទាញយក' : 'View Dedicated Page & Download' }}</span>
              <ArrowRight size="13" />
            </router-link>
            <a 
              href="/images/sponsor/P01@4x.png" 
              download="KouPrenGPret_Official_Partners_Sponsors_P01@4x.png" 
              class="btn-sponsors-quick-dl"
              target="_blank"
              rel="noopener noreferrer"
              :title="lang === 'km' ? 'ទាញយករូបភាព 4K' : 'Download 4K Banner'"
            >
              <Download size="14" />
              <span>{{ lang === 'km' ? 'ទាញយក 4K' : 'Download 4K' }}</span>
            </a>
          </div>
        </div>
        <p class="section-lead-p">
          {{ lang === 'km' 
            ? 'កិច្ចសហការ និងការគាំទ្រពីដៃគូយុទ្ធសាស្ត្រក្នុងការរួមចំណែកកសាងគ្រួសាររឹងមាំ និងសហគមន៍សុខដុមរមនា' 
            : 'Strategic partners and corporate sponsors collaborating to foster strong families and harmonious communities' 
          }}
        </p>

        <router-link to="/kou-prengpret/sponsors" class="sponsor-banner-card-link" title="ចុចដើម្បីមើលទំព័រដៃគូសហការ និងទាញយក (Click to view full page and download)">
          <div class="sponsor-banner-card">
            <img 
              :src="sponsorBannerImg" 
              alt="ដៃគូសហការ OUR PARTNERS - Davitra, Apitor, Kampot River Inn, LotusPond, The Shore Cafe, ZELL-V, LERTEK" 
              class="sponsor-banner-img"
              loading="lazy"
            />
            <div class="banner-click-overlay">
              <span class="banner-overlay-chip">
                <ArrowRight size="14" />
                {{ lang === 'km' ? 'ចូលទៅកាន់ទំព័រពេញលេញ & ទាញយក (View Full Page & Download)' : 'View Full Sponsors Page & Download' }}
              </span>
            </div>
          </div>
        </router-link>

        <!-- Consultation Button Below Sponsors Banner -->
        <div class="sponsors-bottom-cta">
          <button 
            type="button" 
            class="sidebar-apply-btn sponsors-consultation-btn"
            @click="openInquiryModal({ title: lang === 'km' ? 'ដាក់ពាក្យស្នើសុំប្រឹក្សា' : 'Apply for Consultation', type: 'consultation' })"
          >
            <Send size="15" />
            <span>{{ lang === 'km' ? 'ដាក់ពាក្យស្នើសុំប្រឹក្សាឥឡូវនេះ' : 'Apply for Consultation Now' }}</span>
          </button>
        </div>
      </section>
    </main>

    <RightSidebar />

    <!-- Lightbox Modal for Recognition Photos -->
    <GalleryPhotoModal
      :is-open="isRecognitionModalOpen"
      :photos="recognitionPhotos"
      v-model:current-index="activeRecognitionIdx"
      :title="lang === 'km' ? 'ពិធីទទួលស្គាល់ជាផ្លូវការពីក្រសួងព័ត៌មាន' : 'Official Recognition Ceremony Photos'"
      :subtitle="lang === 'km' ? 'កម្មវិធី «គូព្រេងព្រឹទ្ធ» ទទួលបានការទទួលស្គាល់ជាផ្លូវការពីរាជរដ្ឋាភិបាលកម្ពុជា' : 'Ministry of Information Official Recognition • KouPrenGPret'"
      @close="isRecognitionModalOpen = false"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import GalleryPhotoModal from '../../components/common/GalleryPhotoModal.vue';
import { getCouplePrimaryImage } from '../../assets/images/kou-prengpret/index.js';
import sponsorBannerImg from '@/assets/images/sponsor/P01@4x.png';
import recImg1 from '../../assets/images/kou-prengpret/recognition/1.webp';
import recImg2 from '../../assets/images/kou-prengpret/recognition/2.webp';
import recImg3 from '../../assets/images/kou-prengpret/recognition/3.webp';
import { 
  Activity, 
  Award, 
  UserPlus, 
  BookOpenCheck, 
  ArrowRight, 
  Sparkles,
  Heart,
  ShieldCheck,
  Bookmark,
  Quote,
  Video,
  Eye,
  ThumbsUp,
  Share2,
  Building2,
  Briefcase,
  Home as HomeIcon,
  Globe2,
  Handshake,
  Download,
  Send,
  ZoomIn
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

// Recognition Ceremony Photos
const recognitionPhotos = computed(() => [
  {
    src: recImg1,
    alt: lang.value === 'km' 
      ? 'ពិធីប្រគល់លិខិតទទួលស្គាល់ជាផ្លូវការពីក្រសួងព័ត៌មាន' 
      : 'Official Certificate Presentation Ceremony by Ministry of Information',
    caption: lang.value === 'km'
      ? 'ពិធីប្រគល់លិខិតទទួលស្គាល់ជាផ្លូវការ នៃកម្មវិធី «គូព្រេងព្រឹទ្ធ» ពីក្រសួងព័ត៌មាន ជូនដល់ថ្នាក់ដឹកនាំស្ថាបនិក'
      : 'Official recognition certificate presentation ceremony from the Ministry of Information to KouPrenGPret founders'
  },
  {
    src: recImg2,
    alt: lang.value === 'km' 
      ? 'គណៈប្រតិភូក្រសួងព័ត៌មាន និងថ្នាក់ដឹកនាំគូព្រេងព្រឹទ្ធ' 
      : 'Ministry of Information Delegation & KouPrenGPret Leadership',
    caption: lang.value === 'km'
      ? 'គណៈប្រតិភូជាន់ខ្ពស់នៃក្រសួងព័ត៌មាន ថ្នាក់ដឹកនាំ និងក្រុមការងារគូព្រេងព្រឹទ្ធ នៅកោះស្លាកែតស្ទូឌីយោ'
      : 'High-level delegation from the Ministry of Information with KouPrenGPret leadership at Koh Slaket Studio'
  },
  {
    src: recImg3,
    alt: lang.value === 'km' 
      ? 'គូស្វាមីភរិយាគំរូទទួលប័ណ្ណសរសើរអនុស្សាវរីយ៍' 
      : 'Couple Role Models with Commemorative Certificates',
    caption: lang.value === 'km'
      ? 'គូស្វាមីភរិយាគំរូ និងអ្នកចូលរួម ទទួលប័ណ្ណសរសើរអនុស្សាវរីយ៍ក្នុងពិធីទទួលស្គាល់ជាផ្លូវការ'
      : 'Exemplary couple role models and participants proudly holding commemorative certificates of honor'
  }
]);

const isRecognitionModalOpen = ref(false);
const activeRecognitionIdx = ref(0);

const openRecognitionModal = (index) => {
  activeRecognitionIdx.value = index;
  isRecognitionModalOpen.value = true;
};

const previewCouples = computed(() => {
  const list = t.value?.kouPrenGPret?.senior || [];
  const founder = list.find(c => c.isFounder || c.id === 0);
  const regular = list.filter(c => !c.isFounder && c.number >= 1 && c.number <= 6);
  return founder ? [founder, ...regular] : regular;
});
</script>

<style scoped>
/* 1. Breadcrumbs */
.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  color: var(--text-muted);
  flex-wrap: wrap;
}
.breadcrumb-trail a {
  color: var(--primary-blue);
  font-weight: 600;
  text-decoration: none;
}
.breadcrumb-trail a:hover {
  text-decoration: underline;
  color: var(--accent-red);
}
.crumb-sep {
  color: #94a3b8;
}
.active-crumb {
  color: var(--accent-red);
  font-weight: 600;
}


/* ============================================================
   3. OUR STORY ARTICLE STYLING
============================================================ */
.our-story-article {
  padding: 32px 36px 44px;
  background: #ffffff;
  border-radius: var(--radius-md);
  box-shadow: 0 4px 20px rgba(0, 45, 92, 0.05);
}

/* Cover Header */
.story-cover-header {
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid #eef2f6;
}
.story-meta-badge-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}
.royal-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  background: linear-gradient(135deg, #002D5C, #0a407a);
  color: #ffffff;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.5px;
}
.gold-sparkle {
  color: #D4AF37;
}
.slogan-micro-tag {
  font-size: 0.78rem;
  color: var(--text-muted);
  font-weight: 600;
  letter-spacing: 0.3px;
}

.story-main-title {
  font-size: 1.65rem;
  color: var(--primary-blue);
  line-height: 1.45;
  font-weight: 800;
  margin: 0 0 14px 0;
  text-align: left !important;
}

.vision-quote-banner {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  background: linear-gradient(135deg, #fdf8e6 0%, #fff7db 100%);
  border-left: 4px solid #D4AF37;
  padding: 14px 18px;
  border-radius: 0 10px 10px 0;
  margin-bottom: 14px;
}
.vision-quote-icon {
  color: #D4AF37;
  flex-shrink: 0;
  margin-top: 2px;
}
.vision-quote-text {
  font-size: 1.05rem;
  font-weight: 700;
  color: #78350f;
  margin: 0;
  line-height: 1.85;
  text-align: left !important;
}

.story-meta-footnote {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.82rem;
  color: var(--text-muted);
  flex-wrap: wrap;
}
.dot-sep {
  color: #cbd5e1;
}


/* Chapter blocks */
.story-chapter-block {
  margin-bottom: 36px;
  padding-bottom: 28px;
  border-bottom: 1px solid #f1f5f9;
}
.story-chapter-block:last-of-type {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.chapter-badge-line {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}
.chapter-number-pill {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #002D5C;
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.72rem;
  font-weight: 800;
}
.chapter-category {
  font-size: 0.76rem;
  font-weight: 800;
  color: #D4AF37;
  letter-spacing: 0.6px;
}

.story-chapter-title {
  font-size: 1.25rem;
  color: var(--primary-blue);
  font-weight: 700;
  margin: 0 0 16px 0;
  line-height: 1.5;
  text-align: left !important;
}

.story-p {
  font-family: var(--font-khmer-body);
  font-size: 0.98rem;
  line-height: 1.95;
  color: #334155;
  margin-bottom: 14px;
  text-align: left !important;
}
.story-p.lead-p {
  font-size: 1.04rem;
  color: #0f172a;
  font-weight: 500;
}

/* Chapter 1 Dual Grid */
.story-dual-grid {
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  gap: 22px;
  align-items: start;
}
.highlight-frame-card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
}
.frame-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  font-weight: 800;
  color: #002D5C;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}
.frame-headline {
  font-size: 1.2rem;
  font-weight: 800;
  color: #B22222;
  margin: 0 0 10px 0;
  font-family: 'Outfit', sans-serif;
}
.frame-desc {
  font-family: var(--font-khmer-body);
  font-size: 0.92rem;
  line-height: 1.85;
  color: #475569;
  margin: 0 0 14px 0;
  text-align: left !important;
}
.founder-credit-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 0.78rem;
  color: #002D5C;
  font-weight: 600;
}
.heart-ico {
  color: #B22222;
}

/* Chapter 2: Cultural Virtues */
.cultural-virtues-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
  margin-top: 16px;
}
.virtue-card {
  padding: 16px 18px;
  background: #f8fafc;
  border-radius: 10px;
  border: 1px solid #eef2f6;
  border-top: 3px solid #D4AF37;
}
.virtue-icon-disc {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #002D5C;
  margin-bottom: 10px;
}
.virtue-title {
  display: block;
  font-size: 0.95rem;
  color: #002D5C;
  margin-bottom: 6px;
  font-weight: 700;
}
.virtue-p {
  font-family: var(--font-khmer-body);
  font-size: 0.88rem;
  line-height: 1.8;
  color: #64748b;
  margin: 0;
  text-align: left !important;
}

/* Chapter 3: Stats Showcase */
.stats-showcase-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
  margin-top: 20px;
}
.stat-box {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 18px 14px;
  text-align: center;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.03);
  transition: transform 0.2s ease;
}
.stat-box:hover {
  transform: translateY(-2px);
  border-color: #D4AF37;
}
.stat-number {
  display: block;
  font-size: 1.85rem;
  font-weight: 800;
  color: #002D5C;
  line-height: 1.1;
  font-family: 'Outfit', sans-serif;
}
.global-icon {
  color: #002D5C;
  margin: 0 auto;
}
.stat-unit {
  display: block;
  font-size: 0.82rem;
  font-weight: 700;
  color: #D4AF37;
  margin-top: 4px;
  margin-bottom: 8px;
}
.stat-label {
  font-family: var(--font-khmer-body);
  font-size: 0.8rem;
  line-height: 1.6;
  color: #64748b;
  margin: 0;
  text-align: center;
}

/* Chapter 4: Ministry Endorsement & Social Impact */
.ministry-endorsement-banner {
  display: block;
  background: linear-gradient(180deg, #f0f7ff 0%, #e0effe 100%);
  border: 1px solid #bae6fd;
  border-radius: 14px;
  padding: 22px 24px 24px;
  margin-bottom: 22px;
  box-shadow: 0 4px 16px rgba(2, 132, 199, 0.08);
}

.endorsement-header-line {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 18px;
}

.endorsement-ico-box {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: #ffffff;
  border: 1px solid #bfdbfe;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(30, 58, 138, 0.08);
}

.endorsement-ico {
  color: #1d4ed8;
}

.endorsement-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  background: #dbeafe;
  color: #1e40af;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 700;
  margin-bottom: 6px;
}

.endorsement-text {
  flex: 1;
}

.endorsement-text strong {
  display: block;
  font-size: 1.05rem;
  color: #0f2d59;
  font-weight: 700;
  margin-bottom: 6px;
}

.endorsement-text p {
  font-family: var(--font-khmer-body);
  font-size: 0.92rem;
  line-height: 1.85;
  color: #1e40af;
  margin: 0;
  text-align: left !important;
}

/* 3-Photo Grid for Official Ceremony */
.endorsement-gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin-top: 14px;
}

.endorsement-photo-card {
  background: #ffffff;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid #cbd5e1;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.06);
  cursor: pointer;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
  display: flex;
  flex-direction: column;
}

.endorsement-photo-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 22px rgba(29, 78, 216, 0.16);
  border-color: #3b82f6;
}

.photo-img-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: #0f172a;
}

.endorsement-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease;
}

.endorsement-photo-card:hover .endorsement-img {
  transform: scale(1.05);
}

.photo-zoom-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  background: rgba(15, 23, 42, 0.85);
  backdrop-filter: blur(4px);
  color: #ffffff;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 600;
  opacity: 0;
  transition: opacity 0.25s ease;
  pointer-events: none;
}

.endorsement-photo-card:hover .photo-zoom-overlay {
  opacity: 1;
}

.photo-index-tag {
  position: absolute;
  top: 8px;
  right: 8px;
  background: rgba(15, 23, 42, 0.75);
  color: #ffffff;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 6px;
}

.photo-caption-bar {
  padding: 10px 12px;
  background: #ffffff;
  flex: 1;
  display: flex;
  align-items: center;
  border-top: 1px solid #f1f5f9;
}

.photo-caption-text {
  font-family: var(--font-khmer-body);
  font-size: 0.78rem;
  color: #334155;
  line-height: 1.5;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

@media (max-width: 768px) {
  .endorsement-gallery-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  .endorsement-header-line {
    flex-direction: column;
    gap: 12px;
  }
}

.social-impact-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-top: 16px;
}
.social-card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 14px;
  text-align: center;
}
.social-icon-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 0.74rem;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
  margin-bottom: 6px;
}
.social-ico {
  color: #B22222;
}
.social-num {
  display: block;
  font-size: 1.3rem;
  font-weight: 800;
  color: #002D5C;
  font-family: 'Outfit', sans-serif;
  margin-bottom: 4px;
}
.social-desc {
  font-family: var(--font-khmer-body);
  font-size: 0.78rem;
  color: #64748b;
  line-height: 1.5;
  display: block;
}

/* Chapter 5: Next Chapter Mini Pillars */
.next-chapter-box {
  background: linear-gradient(180deg, #ffffff 0%, #fafcff 100%);
}
.hdc-three-pillars-mini {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin: 18px 0;
}
.pillar-mini-card {
  padding: 16px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.02);
}
.mini-pill-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 700;
  margin-bottom: 8px;
}
.tag-crimson {
  background: #fef2f2;
  color: #991b1b;
}
.tag-navy {
  background: #eff6ff;
  color: #1e40af;
}
.tag-green {
  background: #f0fdf4;
  color: #166534;
}
.pillar-mini-card p {
  font-family: var(--font-khmer-body);
  font-size: 0.85rem;
  line-height: 1.75;
  color: #475569;
  margin: 0;
  text-align: left !important;
}

.mission-inscription-quote {
  margin-top: 20px;
  display: flex;
  align-items: flex-start;
  gap: 14px;
  background: linear-gradient(135deg, #002D5C 0%, #0d3b66 100%);
  color: #ffffff;
  padding: 20px 24px;
  border-radius: 12px;
  border-left: 5px solid #D4AF37;
}
.inscription-quote-ico {
  color: #D4AF37;
  flex-shrink: 0;
  margin-top: 4px;
}
.inscription-text {
  font-family: var(--font-khmer-body);
  font-size: 1.02rem;
  line-height: 2;
  color: #ffffff !important;
  font-weight: 600;
  margin: 0;
  text-align: left !important;
}

/* ============================================================
   4 & 5. ROLE MODELS & ACTIVITIES CARDS (Preserved & Enhanced)
============================================================ */
.detail-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}
.header-icon {
  color: var(--primary-blue);
}
.gold-ico {
  color: #d97706;
}
.detail-header h3 {
  font-size: 1.15rem;
  color: var(--primary-blue);
  font-weight: 700;
  margin: 0;
}
.view-detail-link {
  margin-left: auto;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--accent-gold);
  text-decoration: none;
}
.view-detail-link:hover {
  text-decoration: underline;
  color: var(--primary-blue);
}

.section-lead-p {
  font-family: var(--font-khmer-body);
  font-size: 0.92rem;
  color: var(--text-secondary);
  line-height: 1.7;
  margin-top: 6px;
  margin-bottom: 18px;
  text-align: left !important;
}

/* Couples Preview Grid */
.couples-preview-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 20px;
}
.couple-preview-card {
  background: #f8fafc;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  transition: all var(--transition-fast);
}
.couple-preview-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}
.preview-img-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  background: #0f172a;
}
.preview-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.preview-num-badge {
  position: absolute;
  top: 8px;
  left: 8px;
  padding: 2px 8px;
  background: rgba(15, 23, 42, 0.8);
  color: #fff;
  border-radius: 6px;
  font-size: 0.72rem;
  font-weight: 800;
}
/* Founder & President Featured Card Styling */
.couple-preview-card.founder-card {
  grid-column: 1 / -1;
  background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
  border: 1.5px solid #e2e8f0;
  border-left: 4.5px solid #D4AF37;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 45, 92, 0.06);
}
.founder-card-horizontal {
  display: grid;
  grid-template-columns: 290px 1fr;
  align-items: center;
}
.founder-img-col {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  background: #0f172a;
}
.founder-preview-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.founder-crown-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  background: linear-gradient(135deg, #002D5C, #0a407a);
  color: #ffffff;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 700;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
}
.founder-content-col {
  padding: 22px 28px;
}
.founder-role-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.76rem;
  font-weight: 800;
  color: #D4AF37;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 6px;
}
.founder-names-text {
  font-size: 1.25rem;
  font-weight: 800;
  color: #002D5C;
  margin: 0 0 6px 0;
  line-height: 1.4;
}
.founder-role-desc {
  font-size: 0.9rem;
  font-weight: 600;
  color: #B22222;
  margin: 0 0 8px 0;
}
.founder-highlight-desc {
  font-family: var(--font-khmer-body);
  font-size: 0.92rem;
  line-height: 1.85;
  color: #475569;
  margin: 0 0 12px 0;
  text-align: left !important;
}
.founder-footer-row {
  display: flex;
  align-items: center;
  gap: 10px;
}
.founder-status-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 0.78rem;
  color: #002D5C;
  font-weight: 700;
}
.preview-info {
  padding: 10px 12px;
}
.prev-name {
  display: block;
  font-size: 0.86rem;
  color: var(--primary-blue);
  line-height: 1.35;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.prev-date {
  font-size: 0.75rem;
  color: var(--text-muted);
}
.preview-bottom-cta {
  text-align: center;
  padding-top: 10px;
}
.btn-full-roster {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 24px;
  background: var(--primary-blue);
  color: #fff;
  border-radius: 8px;
  font-size: 0.88rem;
  font-weight: 700;
  text-decoration: none;
  transition: all var(--transition-fast);
}
.btn-full-roster:hover {
  background: var(--accent-red);
  transform: translateY(-1px);
}

/* Activities Grid Cards */
.activities-grid-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-top: 14px;
}
.activity-card {
  padding: 20px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
  display: flex;
  flex-direction: column;
  transition: all var(--transition-fast);
  border: 1px solid #eef2f6;
}
.activity-card:hover {
  background: #ffffff;
  box-shadow: var(--shadow-sm);
  border-color: #cbd5e1;
}
.act-icon-header {
  color: var(--accent-gold);
  margin-bottom: 12px;
}
.activity-card h4 {
  font-size: 0.95rem;
  color: var(--primary-blue);
  margin-bottom: 8px;
}
.activity-card p {
  font-family: var(--font-khmer-body);
  font-size: 0.86rem;
  color: var(--text-secondary);
  line-height: 1.8;
  margin-bottom: 16px;
  flex: 1;
  text-align: left !important;
}
.act-card-actions {
  margin-top: auto;
}
.btn-act-join {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--primary-blue);
  font-weight: 700;
  font-size: 0.82rem;
  text-decoration: none;
  transition: color var(--transition-fast);
}
.btn-act-join:hover {
  color: var(--accent-red);
}

/* Partners & Sponsors Section */
.partners-sponsors-section {
  margin-top: 18px;
}
.sponsors-section-top-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 8px;
}
.sponsors-header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.btn-sponsors-fullpage {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  background: rgba(15, 76, 129, 0.08);
  color: #0f4c81 !important;
  text-decoration: none;
  font-size: 0.82rem;
  font-weight: 700;
  border-radius: 9999px;
  border: 1px solid rgba(15, 76, 129, 0.15);
  transition: all 0.2s ease;
}
.btn-sponsors-fullpage:hover {
  background: #0f4c81;
  color: #ffffff !important;
  border-color: #0f4c81;
}
.btn-sponsors-quick-dl {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background: #f1f5f9;
  color: #334155 !important;
  text-decoration: none;
  font-size: 0.8rem;
  font-weight: 600;
  border-radius: 9999px;
  border: 1px solid #cbd5e1;
  transition: all 0.2s ease;
}
.btn-sponsors-quick-dl:hover {
  background: #D4AF37;
  color: #ffffff !important;
  border-color: #D4AF37;
}
.sponsor-banner-card-link {
  display: block;
  text-decoration: none;
}
.sponsor-banner-card {
  position: relative;
  width: 100%;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  box-shadow: 0 4px 18px rgba(0, 45, 92, 0.05);
  background: #ffffff;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}
.sponsor-banner-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 26px rgba(0, 45, 92, 0.09);
  border-color: #D4AF37;
}
.sponsor-banner-img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: contain;
}
.banner-click-overlay {
  position: absolute;
  inset: 0;
  background: rgba(15, 76, 129, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.2s ease;
}
.sponsor-banner-card:hover .banner-click-overlay {
  opacity: 1;
}
.banner-overlay-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 18px;
  background: rgba(17, 24, 39, 0.85);
  color: #ffffff;
  font-size: 0.84rem;
  font-weight: 600;
  border-radius: 9999px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(4px);
}

.sponsors-bottom-cta {
  margin-top: 18px;
  display: flex;
  justify-content: center;
}
.sponsors-consultation-btn {
  max-width: 320px;
  width: 100%;
  margin: 0;
  padding: 11px 18px;
  font-size: 0.9rem;
  border-radius: 8px;
  background: var(--accent-red, #a31d1d);
  box-shadow: 0 4px 14px rgba(163, 29, 29, 0.35);
}
.sponsors-consultation-btn:hover {
  background: var(--accent-red-hover, #8b1818);
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(163, 29, 29, 0.45);
}

/* Responsive */
@media (max-width: 900px) {
  .story-dual-grid,
  .cultural-virtues-grid,
  .hdc-three-pillars-mini,
  .activities-grid-cards,
  .couples-preview-grid,
  .founder-card-horizontal {
    grid-template-columns: 1fr;
  }

  .stats-showcase-grid,
  .social-impact-grid {
    grid-template-columns: repeat(2, 1fr);
  }

}
</style>

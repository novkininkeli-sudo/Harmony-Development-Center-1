<template>
  <div class="home-page">
    <!-- Main 3-Column Beltei Grid Layout -->
    <div class="container">
      <div class="page-layout-grid">
        <!-- Left Sidebar (A to J Menu & President widget) -->
        <LeftSidebar />

        <!-- Center Main Content -->
        <main class="main-center-content">
          <!-- Official KouPrenGPret Brand Identity & Impact Banner -->
          <section class="content-box brand-identity-showcase-card">
            <div class="brand-identity-inner">
              <div class="brand-identity-top-row">
                <div class="brand-royal-badge">
                  <Sparkles size="13" class="gold-sparkle" />
                  <span>{{ lang === 'km' ? 'អត្តសញ្ញាណម៉ាកសញ្ញាផ្លូវការ' : 'OFFICIAL BRAND IDENTITY' }}</span>
                </div>
                <div class="brand-tagline-capsule">
                  <span class="capsule-pulse-dot"></span>
                  <span class="tagline-lbl">{{ lang === 'km' ? 'ស្លោកខ្លី៖' : 'Short Tagline:' }}</span>
                  <strong class="tagline-val">Couple • Career • Family</strong>
                </div>
              </div>

              <div class="brand-hero-block">
                <div class="brand-hero-emblem-wrap">
                  <img :src="logoImg" alt="KouPrenGPret Emblem" class="brand-mini-emblem" />
                </div>
                <div class="brand-hero-info">
                  <div class="brand-name-group">
                    <h2 class="brand-name-text">KouPrenGPret</h2>
                    <span class="brand-khmer-sub">«គូព្រេងព្រឹទ្ធ»</span>
                  </div>
                  <span class="brand-pillars-subtitle">
                    {{ lang === 'km' ? 'ស្វាមីភរិយា • អាជីព • គ្រួសារ' : 'The Three Enduring Pillars of Life Harmony' }}
                  </span>
                </div>
                <router-link to="/overview/logo" class="brand-explore-btn">
                  <span>{{ lang === 'km' ? 'អត្ថន័យឡូហ្គោ' : 'Logo Meaning' }}</span>
                  <ArrowRight size="13" />
                </router-link>
              </div>

              <!-- Brand Impact Statement Box -->
              <div class="brand-impact-statement-box">
                <div class="impact-statement-tag">
                  <Award size="13" class="impact-gold-ico" />
                  <span>{{ lang === 'km' ? 'សេចក្តីថ្លែងការណ៍ផលប៉ះពាល់ម៉ាកសញ្ញា (Brand Impact Statement)' : 'Brand Impact Statement' }}</span>
                </div>
                <blockquote class="impact-quote-english">
                  “Strong Couples, Thriving Careers, Prosperous Families, and Harmonious Communities.”
                </blockquote>
                <p class="impact-quote-khmer">
                  « ស្វាមីភរិយារឹងមាំ អាជីពរីកចម្រើន គ្រួសាររុងរឿង និងសហគមន៍មានសុខដុមរមនា »
                </p>
              </div>
            </div>
          </section>



          <!-- ══════════════════════════════════════════════════════
               KouPrenGPret AT A GLANCE — Collapsible Overview
               ══════════════════════════════════════════════════════ -->
          <section v-if="t.overview && t.overview.atAGlance" class="content-box home-glance-section">
            <div class="home-glance-header">
              <div class="home-glance-header-left">
                <div class="glance-mini-badge">
                  <Eye size="13" />
                  <span>{{ t.overview.atAGlance.badge }}</span>
                </div>
                <h3 class="home-glance-heading">{{ t.overview.atAGlance.title }}</h3>
              </div>
              <div class="home-glance-header-right">
                <router-link to="/overview/at-a-glance" class="glance-view-page-link">
                  <span>{{ lang === 'km' ? 'ទំព័រលម្អិត' : 'Full Page' }}</span>
                  <ArrowRight size="12" />
                </router-link>
                <button 
                  type="button" 
                  class="glance-toggle-main-btn" 
                  @click="isGlanceBoxOpen = !isGlanceBoxOpen"
                  :aria-expanded="isGlanceBoxOpen"
                  :title="isGlanceBoxOpen ? (lang === 'km' ? 'បង្រួម' : 'Collapse') : (lang === 'km' ? 'ពង្រីក' : 'Expand')"
                >
                  <ChevronDown size="16" :class="{ 'rotated': isGlanceBoxOpen }" />
                </button>
              </div>
            </div>

            <!-- Motto & Intro Strip -->
            <div class="home-glance-motto-strip">
              <p class="home-glance-motto">“{{ t.overview.atAGlance.motto }}”</p>
              <p class="home-glance-intro">{{ t.overview.atAGlance.intro }}</p>
            </div>

            <!-- Collapsible Service Cards (TRAINING, RETREATS, MICE, WEDDINGS) -->
            <transition name="glance-box-slide">
              <div v-show="isGlanceBoxOpen" class="home-glance-accordion">
                <div 
                  v-for="(service, sIdx) in t.overview.atAGlance.services" 
                  :key="service.id"
                  class="home-glance-card"
                  :class="[`theme-${service.color}`, { 'is-active': openGlanceItems[service.id] }]"
                >
                  <button 
                    type="button" 
                    class="home-glance-row-header"
                    @click="toggleGlanceItem(service.id)"
                    :aria-expanded="openGlanceItems[service.id]"
                  >
                    <div class="row-header-left">
                      <div class="service-color-pill" :class="`pill-${service.color}`">
                        <component :is="getGlanceIcon(service.id)" size="15" />
                      </div>
                      <div class="service-title-wrap">
                        <strong class="service-name">{{ service.title }}</strong>
                        <span class="service-tagline-text">{{ service.tagline }}</span>
                      </div>
                    </div>
                    <div class="row-header-right">
                      <ChevronDown size="14" class="row-chevron" :class="{ 'rotated': openGlanceItems[service.id] }" />
                    </div>
                  </button>

                  <transition name="glance-row-expand">
                    <div v-show="openGlanceItems[service.id]" class="home-glance-row-body">
                      <p class="service-desc-para">{{ service.desc }}</p>
                      <router-link :to="service.link" class="service-row-link">
                        <span>{{ service.linkText }}</span>
                        <ArrowRight size="13" />
                      </router-link>
                    </div>
                  </transition>
                </div>

                <!-- Quick Action Footer Links -->
                <div class="home-glance-footer-actions">
                  <span class="footer-actions-label">{{ lang === 'km' ? 'សកម្មភាពរហ័ស៖' : 'Quick Links:' }}</span>
                  <div class="footer-pills-list">
                    <router-link 
                      v-for="(qa, qaIdx) in t.overview.atAGlance.quickActions" 
                      :key="qaIdx"
                      :to="qa.link"
                      class="footer-qa-pill"
                    >
                      <span>{{ qa.label }}</span>
                      <ArrowRight size="11" />
                    </router-link>
                  </div>
                </div>
              </div>
            </transition>
          </section>


          <!-- ══════════════════════════════════════════════════════
               EVENT SPOTLIGHT POPUP (once per session)
               ══════════════════════════════════════════════════════ -->
          <Teleport to="body">
            <transition name="popup-fade">
              <div
                v-if="showWelcomePopup && activePopupEvent"
                class="hdc-popup-overlay"
                @click.self="dismissWelcome"
                role="dialog"
                aria-modal="true"
              >
                <div ref="popupModalRef" class="hdc-popup-modal event-spotlight-modal" :class="{ 'is-newyear-2027': isNewYear2027Popup }">
                  <div v-if="isNewYear2027Popup" class="esp-ny-sparkles" aria-hidden="true">
                    <span class="esp-star st1">✦</span>
                    <span class="esp-star st2">✧</span>
                    <span class="esp-star st3">✦</span>
                    <span class="esp-star st4">✧</span>
                  </div>
                  <!-- Top accent bar -->
                  <div class="esp-top-bar">
                    <span class="esp-live-dot">
                      <span class="dot-pulse"></span>
                      <span>{{ isNewYear2027Popup ? (lang === 'km' ? 'សួស្តីឆ្នាំថ្មី ២០២៧' : 'Happy New Year 2027') : (lang === 'km' ? 'កម្មវិធីពិសេស' : 'Featured Event') }}</span>
                    </span>
                    <div class="esp-top-right">
                      <span class="esp-org-label">HDC</span>
                      <button type="button" class="esp-close-btn" @click="dismissWelcome" aria-label="Close">
                        <X size="15" />
                      </button>
                    </div>
                  </div>

                  <!-- Festive Royal 2027 Hero Header (for New Year 2027 Popup) -->
                  <div v-if="isNewYear2027Popup" class="esp-ny2027-hero-card">
                    <div class="esp-ny2027-hero-stars" aria-hidden="true">
                      <span class="eh-star s1">✦</span>
                      <span class="eh-star s2">✧</span>
                      <span class="eh-star s3">✦</span>
                      <span class="eh-star s4">✧</span>
                    </div>
                    <span class="esp-ny2027-eyebrow">
                      <Sparkles size="12" />
                      <span>{{ lang === 'km' ? 'សារជូនពរឆ្នាំថ្មីផ្លូវការ • ០១ មករា ២០២៧' : 'OFFICIAL NEW YEAR BLESSINGS • 01 JAN 2027' }}</span>
                      <Sparkles size="12" />
                    </span>
                    <div class="esp-ny2027-year">2027</div>
                    <h2 class="esp-ny2027-title">
                      {{ lang === 'km' ? 'ជូនពរឆ្នាំថ្មី ២០២៧ !' : 'Happy New Year 2027!' }}
                    </h2>
                    <p class="esp-ny2027-sub">
                      {{ lang === 'km'
                        ? 'គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា • សុខដុមរមនាក្នុងជីវិត'
                        : 'KouPrenGPret – Harmony Development Center • Harmony in Life' }}
                    </p>
                  </div>

                  <!-- Standard Date block & Divider (for other events) -->
                  <template v-else>
                    <div class="esp-date-block">
                      <div class="esp-date-pill">
                        <span class="esp-month-label">{{ activePopupEvent.popupTopLabel || formatEventDate(activePopupEvent.date).month }}</span>
                        <span class="esp-day-range">{{ activePopupEvent.popupBigLabel || formatEventDate(activePopupEvent.date).day }}</span>
                        <span class="esp-year-label">{{ activePopupEvent.popupSubLabel || formatPopupYear(activePopupEvent.date) }}</span>
                      </div>
                    </div>

                    <div class="esp-divider">
                      <span class="esp-divider-star">✦</span>
                    </div>
                  </template>

                  <!-- Event info -->
                  <div class="esp-event-info">
                    <template v-if="!isNewYear2027Popup">
                      <h2 class="esp-event-title">
                        {{ activePopupEvent.title }}
                      </h2>
                      <p class="esp-event-subtitle">
                        {{ activePopupEvent.subtitle || (lang === 'km' ? 'រួមគ្នាពង្រឹងភាពជាដៃគូ ការទទួលខុសត្រូវ និងកិច្ចសហការ' : 'Strengthening Partnership, Accountability & Collaboration') }}
                      </p>

                      <div class="esp-meta-strip">
                        <div class="esp-meta-chip">
                          <MapPin size="13" class="esp-loc-ico" />
                          <span>{{ activePopupEvent.location }}</span>
                        </div>
                        <div class="esp-meta-chip esp-meta-chip-sm">
                          <Clock size="13" class="esp-dur-ico" />
                          <span>{{ activePopupEvent.durationLabel || (lang === 'km' ? '១ ថ្ងៃពេញ' : 'Full Day Event') }}</span>
                        </div>
                      </div>
                    </template>

                    <!-- Event Spotlight Media (Interactive New Year 2027 Blessing Carousel OR Image/Video) -->
                    <div
                      v-if="isNewYear2027Popup && ny2027PopupPhotos.length"
                      class="esp-image-wrap esp-ny-carousel"
                      @mouseenter="nyPopupPaused = true"
                      @mouseleave="nyPopupPaused = false"
                    >
                      <div class="esp-ny-stage">
                        <img
                          :src="ny2027PopupPhotos[nyPopupIdx]"
                          :alt="activePopupEvent.title + ' #' + (nyPopupIdx + 1)"
                          class="esp-thumb-img esp-ny-poster-img"
                          loading="eager"
                        />
                        <button type="button" class="esp-ny-nav prev" @click="stepNyPopup(-1)" aria-label="Previous blessing">
                          <ChevronLeft size="18" />
                        </button>
                        <button type="button" class="esp-ny-nav next" @click="stepNyPopup(1)" aria-label="Next blessing">
                          <ChevronRight size="18" />
                        </button>
                        <span class="esp-ny-counter">{{ nyPopupIdx + 1 }} / {{ ny2027PopupPhotos.length }}</span>
                      </div>
                      <div class="esp-ny-caption-bar">
                        <span class="esp-ny-recipient">{{ lang === 'km' ? ny2027PopupLabels[nyPopupIdx]?.km : ny2027PopupLabels[nyPopupIdx]?.en }}</span>
                        <div class="esp-ny-dots">
                          <button
                            v-for="(_, dIdx) in ny2027PopupPhotos"
                            :key="dIdx"
                            type="button"
                            class="esp-ny-dot"
                            :class="{ active: nyPopupIdx === dIdx }"
                            @click="nyPopupIdx = dIdx"
                            :aria-label="'Poster ' + (dIdx + 1)"
                          >{{ dIdx + 1 }}</button>
                        </div>
                      </div>
                    </div>
                    <div v-else-if="activePopupEvent.image" class="esp-image-wrap">
                      <img 
                        :src="activePopupEvent.image" 
                        :alt="activePopupEvent.title" 
                        class="esp-thumb-img" 
                        loading="eager" 
                      />
                    </div>
                    <div v-else-if="activePopupEvent.videoIframeUrl" class="esp-video-wrap">
                      <iframe 
                        :src="activePopupEvent.videoIframeUrl" 
                        class="esp-fb-iframe"
                        scrolling="no" 
                        frameborder="0" 
                        allowfullscreen="true" 
                        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                        loading="lazy"
                        title="Event Video Highlight"
                      ></iframe>
                    </div>
                  </div>

                  <!-- Actions (Clean 2-row hierarchy) -->
                  <div class="esp-actions">
                    <router-link :to="activePopupEvent.link || '/events/main-events'" class="esp-detail-btn" @click="closePopupOnNavigate">
                      <CalendarCheck size="16" />
                      <span>{{ lang === 'km' ? 'មើលកម្មវិធីលម្អិត' : 'View Full Program' }}</span>
                    </router-link>

                    <div class="esp-secondary-actions">
                      <button
                        v-if="activePopupEvent.canInquire"
                        type="button"
                        class="esp-frame-btn"
                        @click="openPopupInquiry"
                      >
                        <Send size="13" />
                        <span>{{ lang === 'km' ? 'សាកសួរព័ត៌មាន' : 'Inquire' }}</span>
                      </button>
                      <a
                        v-if="activePopupEvent.externalUrl"
                        :href="activePopupEvent.externalUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="esp-frame-btn"
                      >
                        <Upload size="14" />
                        <span>{{ activePopupEvent.externalLabel || (lang === 'km' ? 'បង្ហោះរូបភាព' : 'Upload Photo') }}</span>
                      </a>
                      <a 
                        v-if="activePopupEvent.youtubeUrl || (activePopupEvent.videoType === 'youtube' && activePopupEvent.videoUrl)"
                        :href="activePopupEvent.youtubeUrl || activePopupEvent.videoUrl" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        class="esp-youtube-btn"
                      >
                        <Play size="14" />
                        <span>YouTube</span>
                      </a>
                      <a 
                        v-if="activePopupEvent.facebookUrl || (activePopupEvent.videoType === 'facebook' && activePopupEvent.videoUrl)"
                        :href="activePopupEvent.facebookUrl || activePopupEvent.videoUrl" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        class="esp-video-btn"
                      >
                        <Play size="14" />
                        <span>Facebook</span>
                      </a>
                      <a 
                        v-if="activePopupEvent.tiktokUrl"
                        :href="activePopupEvent.tiktokUrl" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        class="esp-tiktok-btn"
                      >
                        <Play size="14" />
                        <span>TikTok</span>
                      </a>
                      <button type="button" class="esp-share-btn" @click="popupShareOpen = !popupShareOpen">
                        <Share2 size="14" />
                        <span>{{ lang === 'km' ? 'ចែករំលែក' : 'Share' }}</span>
                      </button>
                      <button type="button" class="esp-dismiss-btn" @click="dismissWelcome">
                        {{ lang === 'km' ? 'យល់ហើយ' : 'Got it' }}
                      </button>
                    </div>

                    <div v-if="popupShareOpen" class="esp-share-drawer">
                      <a :href="popupFacebookShareHref" target="_blank" rel="noopener noreferrer" class="esp-mini-share fb" @click="onPopupFacebookShare">Facebook</a>
                      <a :href="popupTelegramShareHref" target="_blank" rel="noopener noreferrer" class="esp-mini-share tg">Telegram</a>
                      <button type="button" class="esp-mini-share ig" @click="sharePopupInstagramOrMore">Instagram</button>
                      <button type="button" class="esp-mini-share cp" @click="copyPopupShareLink()">
                        {{ popupCopied === 'copied' ? (lang === 'km' ? 'បានចម្លង!' : 'Copied!') : (lang === 'km' ? 'ចម្លង Link' : 'Copy Link') }}
                      </button>
                      <p v-if="popupCopied === 'instagram'" class="esp-share-hint">
                        {{ lang === 'km' ? 'បានចម្លង Link! សូមបិទភ្ជាប់ក្នុង Instagram' : 'Link copied! Paste in Instagram to share.' }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </transition>
          </Teleport>

          <!-- HDC Strategic Foundation: Vision & Institutional Motto Spotlight -->
          <section class="content-box hdc-vision-motto-spotlight">
            <div class="vm-spotlight-inner">
              <!-- Top Bar Badge & Quick Link -->
              <div class="vm-top-bar">
                <div class="vm-badge-group">
                  <div class="vm-header-badge">
                    <Compass size="14" />
                    <span>{{ lang === 'km' ? 'ទស្សនវិស័យ & បាវចនាស្ថាប័ន' : 'VISION & INSTITUTIONAL MOTTOS' }}</span>
                  </div>
                  <span class="vm-status-pill">HDC STRATEGIC HORIZON</span>
                </div>
                <router-link to="/overview/vmg" class="vm-header-link">
                  <span>{{ lang === 'km' ? 'ស្វែងយល់លម្អិតអំពី VMG' : 'Explore VMG' }}</span>
                  <ArrowRight size="13" />
                </router-link>
              </div>

              <!-- Content Grid: 1. Vision Spotlight Box, 2. Mottos Dual Cards -->
              <div class="vm-content-grid">
                <!-- 1. Vision Box -->
                <div class="vm-vision-card">
                  <div class="vm-card-subhead">
                    <div class="vm-icon-bubble">
                      <Eye size="16" />
                    </div>
                    <h4>{{ lang === 'km' ? 'ទស្សនវិស័យ (Vision)' : 'Our Vision' }}</h4>
                  </div>
                  <blockquote class="vm-vision-quote">
                    “{{ t.overview?.vmg?.vision || (lang === 'km' ? 'ក្លាយជាមជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនាដំបូងគេ និងឈានមុខគេនៅប្រទេសកម្ពុជា ដែលឧទ្ទិសដល់ការលើកកម្ពស់ភាពសុខដុមរមនាសម្រាប់មនុស្សជាតិ។' : 'To become the first and leading Harmony Development Center in Cambodia, dedicated to promoting harmony for humanity.') }}”
                  </blockquote>
                  <div class="vm-vision-chips">
                    <span class="vm-chip">
                      <CheckCircle2 size="13" class="vm-chip-ico" />
                      <span>{{ lang === 'km' ? 'មជ្ឈមណ្ឌលដំបូងគេ និងឈានមុខគេនៅកម្ពុជា' : 'First & Leading Center in Cambodia' }}</span>
                    </span>
                    <span class="vm-chip">
                      <CheckCircle2 size="13" class="vm-chip-ico" />
                      <span>{{ lang === 'km' ? 'ឧទ្ទិសដល់ការលើកកម្ពស់ភាពសុខដុមរមនាសម្រាប់មនុស្សជាតិ' : 'Dedicated to Promoting Harmony for Humanity' }}</span>
                    </span>
                  </div>
                </div>

                <!-- 2. Mottos Dual Cards -->
                <div class="vm-mottos-card">
                  <div class="vm-card-subhead">
                    <div class="vm-icon-bubble gold-bubble">
                      <Award size="16" />
                    </div>
                    <h4>{{ lang === 'km' ? 'បាវចនាស្ថាប័ន (Institutional Mottos)' : 'Institutional Mottos' }}</h4>
                  </div>
                  
                  <div class="vm-motto-cards-wrap">
                    <!-- Motto 01 -->
                    <div class="vm-single-motto-pill">
                      <span class="vm-motto-index">{{ lang === 'km' ? '០១' : '01' }}</span>
                      <div class="vm-motto-details">
                        <strong class="vm-motto-kh">«រៀនជាមួយគ្នា រីកចម្រើនជាមួយគ្នា ដឹកនាំជាមួយគ្នា»</strong>
                        <span class="vm-motto-en">Let us learn together. Let us grow together. Let us lead together</span>
                      </div>
                    </div>

                    <!-- Motto 02 -->
                    <div class="vm-single-motto-pill">
                      <span class="vm-motto-index">{{ lang === 'km' ? '០២' : '02' }}</span>
                      <div class="vm-motto-details">
                        <strong class="vm-motto-kh">«រីកចម្រើនជាមួយគ្នាប្រកបដោយភាពសុខដុមរមនា»</strong>
                        <span class="vm-motto-en">Grow together in harmony</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- 1. President Welcome Spotlight -->
          <section class="content-box president-welcome-card">
            <div class="president-welcome-flex">
              <div class="pres-welcome-text">
            
                <h3 class="pres-welcome-title">{{ t.overview.presidentMessage.title }}</h3>
                <p class="pres-welcome-body">{{ t.overview.presidentMessage.content }}</p>
                <div class="pres-quote-box">
                  <em>{{ t.overview.presidentMessage.quote }}</em>
                </div>
              </div>
            </div>
          </section>

          <!-- 2. HDC 5 Core Goals & Public Trust Spotlight (គោលដៅសំខាន់ៗទាំង ៥ របស់ HDC) -->
          <section class="content-box goals-spotlight-box">
            <div class="section-title-box">
             
              <h2 class="section-main-title">{{ t.publicTraining.coreGoals.title }}</h2>
              <p class="section-sub-title">{{ t.publicTraining.coreGoals.subtitle }}</p>
            </div>

            <!-- 5 Goals Cards Grid -->
            <div class="core-goals-cards-grid">
              <router-link 
                v-for="goal in t.publicTraining.coreGoals.list" 
                :key="goal.id"
                :to="goal.route"
                class="core-goal-card"
                :class="`goal-card-${goal.id}`"
              >
                <div class="goal-card-header">
                  <span class="goal-num-badge" :style="{ background: goal.color }">{{ goal.number }}</span>
                  <span class="goal-badge-tag">{{ goal.badge }}</span>
                </div>
                <h3 class="goal-card-name">{{ goal.title }}</h3>
                <span class="goal-card-eng" v-if="lang === 'km'">{{ goal.englishTitle }}</span>
                <p class="goal-card-desc">{{ goal.desc }}</p>
                
                <div class="goal-highlights-list">
                  <span v-for="(hl, hIdx) in goal.highlights" :key="hIdx" class="goal-hl-chip">
                    ✦ {{ hl }}
                  </span>
                </div>

                <div class="goal-card-action">
                  <span>{{ lang === 'km' ? 'ស្វែងយល់បន្ថែម' : 'Learn More' }}</span>
                  <ArrowRight size="13" />
                </div>
              </router-link>
            </div>
          </section>

          <!-- 3. Section B: 3 Main Pillars with 3 Sub-Pillars -->
          <section class="content-box">
            <div class="section-title-box">
              <h2 class="section-main-title">{{ t.pillars.title }}</h2>
              <p class="section-sub-title">{{ t.pillars.subtitle }}</p>
            </div>
            
            <div class="pillars-showcase-list">
              <article 
                v-for="pillar in t.pillars.list" 
                :key="pillar.id" 
                :class="['pillar-showcase-card', `pillar-theme-${pillar.id}`]"
              >
                <!-- Image with subtle overlay and number badge -->
                <div class="pillar-showcase-media">
                  <img :src="getPillarImage(pillar.id)" :alt="pillar.titleKhmer" class="pillar-showcase-img" />
                  <div class="pillar-showcase-badge">
                    <span class="badge-num">{{ pillar.number }}</span>
                  </div>
                </div>

                <!-- Content Area -->
                <div class="pillar-showcase-body">
                  <div class="pillar-showcase-head">
                    <div class="pillar-title-wrap">
                      <div class="pillar-icon-box">
                        <component :is="getPillarIcon(pillar.id)" size="18" />
                      </div>
                      <div>
                        <h3 class="pillar-main-name">{{ lang === 'km' ? pillar.titleKhmer : pillar.titleEng }}</h3>
                        <span class="pillar-sub-name">{{ lang === 'km' ? pillar.titleEng : pillar.titleKhmer }}</span>
                      </div>
                    </div>

                    <router-link :to="getPillarRoute(pillar.id)" class="pillar-detail-btn">
                      <span>{{ lang === 'km' ? 'ព័ត៌មានលម្អិត' : 'Learn More' }}</span>
                      <ArrowRight size="14" />
                    </router-link>
                  </div>

                  <p class="pillar-summary-text">{{ pillar.tagline || pillar.philosophy }}</p>

                  <!-- 3 Core Focuses per Pillar -->
                  <div class="pillar-features-box">
                    <div class="features-grid-items">
                      <div 
                        v-for="(sub, idx) in (pillar.coreSubPillars || [])" 
                        :key="idx" 
                        class="feature-bullet-item"
                        :title="sub.desc"
                      >
                        <CheckCircle2 size="15" class="bullet-check-ico" />
                        <span class="feature-text"><strong>{{ sub.title }}</strong>{{ lang === 'km' ? '៖ ' : ': ' }}{{ sub.desc }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </section>

          <!-- 4. Section C: Public Training & Learning Materials Spotlight (Goal 4) -->
          <section class="content-box public-training-showcase-box">
            <div class="section-title-box">
              <div class="goals-badge-pill gold-style">
                <GraduationCap size="14" />
                <span>{{ lang === 'km' ? 'បណ្តុះបណ្តាលសាធារណជន' : 'PUBLIC EDUCATION & WORKSHOPS' }}</span>
              </div>
              <h2 class="section-main-title">{{ t.publicTraining.workshops.title }}</h2>
              <p class="section-sub-title">{{ t.publicTraining.workshops.subtitle }}</p>
            </div>

            <!-- Workshop Calendar Preview Grid -->
            <div class="home-workshops-grid">
              <div 
                v-for="ws in t.publicTraining.workshops.list.slice(0, 2)" 
                :key="ws.id" 
                class="home-ws-card"
              >
                <div class="home-ws-top">
                  <span class="home-ws-cat" :class="`cat-${ws.category}`">
                    {{ ws.category === 'couples' ? (lang === 'km' ? 'ជីវិតគូ' : 'Couples') : ws.category === 'careers' ? (lang === 'km' ? 'អាជីព' : 'Careers') : (lang === 'km' ? 'គ្រួសារ' : 'Families') }}
                  </span>
                  <span class="home-ws-seats"><UserCheck size="12" /> {{ ws.seats }}</span>
                </div>
                <h4 class="home-ws-title">{{ ws.title }}</h4>
                <div class="home-ws-meta">
                  <span>📅 {{ ws.date }}</span>
                  <span>📍 {{ ws.location }}</span>
                </div>
                <div class="home-ws-bottom">
                  <span class="home-ws-fee">{{ ws.fee }}</span>
                  <button 
                    type="button" 
                    @click="openInquiryModal({ title: ws.title, type: 'workshop' })"
                    class="home-ws-reg-btn"
                  >
                    <Send size="13" />
                    <span>{{ lang === 'km' ? 'ចុះឈ្មោះ' : 'Register' }}</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          <!-- 5. Section D: 5 Main Revenue Streams -->
          <section class="content-box">
            <div class="section-title-box">
              <h2 class="section-main-title">{{ t.revenue.title }}</h2>
              <p class="section-sub-title">{{ t.revenue.subtitle }}</p>
            </div>
            <div class="revenue-grid">
              <div v-for="rev in t.revenue.list" :key="rev.id" class="revenue-card">
                <div class="rev-icon-wrap">
                  <Sparkles size="20" />
                </div>
                <div class="rev-info">
                  <h4>{{ rev.title }}</h4>
                  <p>{{ rev.desc }}</p>
                  <button @click="openInquiryModal({ title: rev.title, type: rev.id })" class="rev-action-link">
                    <span>{{ rev.action }}</span>
                    <ArrowRight size="12" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          <!-- 6. Section G: Package Products Highlight -->
          <section class="content-box">
            <div class="section-title-box">
              <h2 class="section-main-title">{{ t.packages.title }}</h2>
              <p class="section-sub-title">{{ t.packages.subtitle }}</p>
            </div>

            <!-- Quick Sub-navigation Cards -->
            <div class="pkg-subnav-grid">
              <router-link to="/packages/micro-wedding" class="pkg-subnav-card">
                <HeartHandshake size="20" class="subnav-card-ico" />
                <div class="subnav-card-info">
                  <strong>1. Micro Wedding</strong>
                  <small>{{ lang === 'km' ? 'អាពាហ៍ពិពាហ៍ខ្នាតតូច' : 'Intimate Celebrations' }}</small>
                </div>
              </router-link>
              <router-link to="/packages/transforming-life" class="pkg-subnav-card">
                <Sparkles size="20" class="subnav-card-ico" />
                <div class="subnav-card-info">
                  <strong>2. Transforming Life</strong>
                  <small>{{ lang === 'km' ? 'ការផ្លាស់ប្តូរជីវិត' : 'Mindset & Personal Growth' }}</small>
                </div>
              </router-link>
              <router-link to="/packages/parenting" class="pkg-subnav-card">
                <Users size="20" class="subnav-card-ico" />
                <div class="subnav-card-info">
                  <strong>3. Parenting</strong>
                  <small>{{ lang === 'km' ? 'ភាពជាឪពុកម្តាយ' : 'Parenting Masterclasses' }}</small>
                </div>
              </router-link>
            </div>

            <!-- Packages Cards Grid (Text-Only, No Images, No Prices) -->
            <div class="packages-grid-container">
              <article v-for="pkg in packageList" :key="pkg.id" class="package-card-layout text-only-card">
                <div class="pkg-body">
                  <div class="pkg-header-row">
                    <div class="pkg-title-wrap">
                      <span class="pkg-num-badge">{{ pkg.number }}</span>
                      <h3 class="pkg-title">{{ pkg.name }}</h3>
                    </div>
                    <router-link :to="getPackageRoute(pkg.id)" class="pkg-detail-link">
                      <span>{{ lang === 'km' ? 'មើលទំព័រ' : 'View Page' }}</span>
                      <ArrowRight size="13" />
                    </router-link>
                  </div>

                  <p class="pkg-desc">{{ pkg.desc }}</p>

                  <div class="pkg-features" v-if="pkg.features && pkg.features.length">
                    <h4>{{ lang === 'km' ? 'អត្ថប្រយោជន៍ និងខ្លឹមសារសំខាន់ៗ៖' : 'Package Inclusions & Highlights:' }}</h4>
                    <ul class="features-checklist">
                      <li v-for="(feat, fIdx) in pkg.features" :key="fIdx">
                        <Check size="15" class="check-icon" />
                        <span>{{ feat }}</span>
                      </li>
                    </ul>
                  </div>

                  <div class="pkg-action-row">
                    <router-link :to="getPackageRoute(pkg.id)" class="btn-view-package">
                      <span>{{ lang === 'km' ? 'អានខ្លឹមសារលម្អិត' : 'Read Full Package' }}</span>
                      <ArrowRight size="13" />
                    </router-link>
                    <button @click="openInquiryModal({ title: pkg.name, type: 'package' })" class="btn-enroll">
                      <Send size="14" />
                      <span>{{ lang === 'km' ? 'ចុះឈ្មោះ ឬសាកសួរព័ត៌មាន' : 'Inquire or Enroll' }}</span>
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </section>

          <!-- 7. Section F: Facilities Preview -->
          <section class="content-box">
            <div class="section-title-box">
              <h2 class="section-main-title">{{ t.facilities.title }}</h2>
              <p class="section-sub-title">{{ t.facilities.subtitle }}</p>
            </div>
            <div class="facilities-preview-grid">
              <div v-for="fac in t.facilities.list.slice(0, 4)" :key="fac.id" class="fac-preview-card">
                <img :src="fac.image" :alt="fac.name" class="fac-preview-img" />
                <div class="fac-preview-overlay">
                  <h5>{{ fac.name }}</h5>
                  <p>{{ fac.desc }}</p>
                </div>
              </div>
            </div>
            <div style="text-align: center; margin-top: 16px;">
              <router-link to="/facilities" class="btn-view-all-fac">
                <span>{{ lang === 'km' ? 'ទស្សនាហេដ្ឋារចនាសម្ព័ន្ធទាំង ៨ របស់ HDC' : 'View All 8 HDC Facilities' }}</span>
                <ArrowRight size="14" />
              </router-link>
            </div>
          </section>

          <!-- 8. Section D: HDC Merchandise Store Showcase -->
          <section class="content-box">
            <div class="section-title-box">
              <h2 class="section-main-title">{{ t.merchandise.title }}</h2>
              <p class="section-sub-title">{{ t.merchandise.subtitle }}</p>
            </div>
            <div class="merch-showcase-grid">
              <router-link 
                v-for="item in t.merchandise.items" 
                :key="item.id" 
                to="/merchandise"
                class="merch-card"
                :title="item.name"
              >
                <div class="merch-card-img-wrap">
                  <img :src="item.image" :alt="item.name" class="merch-img" loading="lazy" />
                  <span class="merch-name-tag">{{ item.name }}</span>
                </div>
              </router-link>
            </div>
            <div style="text-align: center; margin-top: 18px;">
              <router-link to="/merchandise" class="btn-view-all-fac">
                <span>{{ lang === 'km' ? 'ទស្សនាទំនិញ និងសម្ភារ HDC ទាំងអស់ (' + t.merchandise.items.length + ' មុខ)' : 'View All HDC Merchandise (' + t.merchandise.items.length + ' items)' }}</span>
                <ArrowRight size="14" />
              </router-link>
            </div>
          </section>
        </main>

        <!-- Right Sidebar (Events & Announcements) -->
        <RightSidebar />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue';
import { useLanguage } from '../composables/useLanguage.js';
import { getPublicShareOrigin, buildFacebookShareUrl, buildReadMoreCaption, copyCaptionForFacebook } from '../utils/shareUrl.js';
import { packagesData } from '../data/packages.js';
import { getJan012027EventPhotos } from '../assets/images/main events/index.js';
import LeftSidebar from '../components/layout/LeftSidebar.vue';
import RightSidebar from '../components/layout/RightSidebar.vue';
import logoImg from '@/assets/images/logo/logo.png';
import pillar1Img from '@/assets/images/home/image1.webp';
import pillar2Img from '@/assets/images/home/image2.webp';
import pillar3Img from '@/assets/images/home/image3.webp';
import { 
  Award, 
  ArrowRight, 
  CalendarCheck, 
  Quote, 
  CheckCircle2, 
  Check,
  Sparkles, 
  ShoppingBag,
  HeartHandshake,
  Briefcase,
  Home as HomeIcon,
  GraduationCap,
  ShieldCheck,
  Users,
  FileText,
  Download,
  BookOpen,
  UserCheck,
  Send,
  Compass,
  Eye,
  Bell,
  BellRing,
  X,
  MapPin,
  Clock,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Megaphone,
  Star,
  Zap,
  Upload,
  Play,
  Share2
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

/* ── Format event date for badge/spotlight ── */
const formatEventDate = (dateStr) => {
  if (!dateStr) return { month: 'វិច្ឆិកា', day: '០៣' };
  if (lang.value === 'km') {
    // Robust extraction for Khmer formats like "ថ្ងៃទី ០៧ ខែ វិច្ឆិកា ឆ្នាំ ២០២៦" or "០៧ វិច្ឆិកា ២០២៦"
    let day = '';
    let month = '';
    const dayMatch = dateStr.match(/ថ្ងៃទី\s*([^\s]+)/);
    const monthMatch = dateStr.match(/ខែ\s*([^\s]+)/);
    if (dayMatch && dayMatch[1]) {
      day = dayMatch[1];
    }
    if (monthMatch && monthMatch[1]) {
      month = monthMatch[1];
    }
    if (!day || !month) {
      const parts = dateStr.replace(/,/g, '').trim().split(/\s+/);
      // If starts with "ថ្ងៃទី"
      if (parts[0] === 'ថ្ងៃទី') {
        day = parts[1] || '០១';
        month = parts[3] || 'វិច្ឆិកា';
      } else {
        day = parts[0] || '០១';
        month = parts[1] || 'វិច្ឆិកា';
      }
    }
    return { month, day };
  } else {
    const parts = dateStr.replace(/,/g, '').trim().split(/\s+/);
    const rawMonth = parts[0] || 'Nov';
    const month = rawMonth.slice(0, 3).toUpperCase();
    const day = parts[1] || '03';
    return { month, day };
  }
};


/* ── At a Glance Collapsible State ── */
const isGlanceBoxOpen = ref(true);
const openGlanceItems = ref({
  training: true,
  retreats: false,
  mice: false,
  weddings: false
});
const toggleGlanceItem = (id) => {
  openGlanceItems.value[id] = !openGlanceItems.value[id];
};
const getGlanceIcon = (id) => {
  switch (id) {
    case 'training': return GraduationCap;
    case 'retreats': return Compass;
    case 'mice': return Users;
    case 'weddings': return HeartHandshake;
    default: return Sparkles;
  }
};

/* ── Ticker animation index ── */
const tickerIdx = ref(0);
let tickerTimer = null;
const startTicker = () => {
  tickerTimer = setInterval(() => {
    tickerIdx.value = (tickerIdx.value + 1) % (t.value?.events?.announcements?.length || 1);
  }, 4000);
};
onMounted(() => startTicker());
onUnmounted(() => { if (tickerTimer) clearInterval(tickerTimer); document.body.style.overflow = ''; });

/* ── Dismiss welcome popup (single latest event, once per session) ── */
const POPUP_STORAGE_KEY = 'hdc_event_popup_seen_brand_leadership_2027_v30';
const POPUP_EVENT_SLUG = '31-dec-2026';
const popupModalRef = ref(null);
const showWelcomePopup = ref(false);
const welcomeDismissed = ref(false);
const activePopupEvent = computed(() =>
  (t.value?.events?.mainEvents || []).find(e => e.id === 114) || t.value?.events?.mainEvents?.[0] || null
);
const isNewYear2027Popup = computed(() => activePopupEvent.value?.id === 115);
const ny2027PopupPhotos = getJan012027EventPhotos();
const ny2027PopupLabels = [
  { km: '០១ • លោក ពេជ្រ ចិត្រា និង លោកស្រី ច័ន្ទ ដាវី', en: '01 • Mr. Pich Chetra & Mrs. Chan Davy' },
  { km: '០២ • អ្នកស្រី ឌុច លីនដា', en: '02 • Mrs. Duch Linda' },
  { km: '០៣ • លោកស្រី ស៊ុំ ស៊ីណែត', en: '03 • Mrs. Sum Sinet' },
  { km: '០៤ • លោកស្រី ពុធ មរកត', en: '04 • Mrs. Puth Morokot' },
  { km: '០៥ • លោកជំទាវ ឌី រដ្ឋា', en: '05 • Lok Chumteav Dy Ratha' },
  { km: '០៦ • សារីបុត្រ ចរិយា', en: '06 • Mrs. Saryboth Chariya' },
  { km: '០៧ • លោកជំទាវ ចាន់ ភារី', en: '07 • Lok Chumteav Chan Pheary (CWEA)' }
];
const nyPopupIdx = ref(0);
const nyPopupPaused = ref(false);
let nyPopupTimer = null;
const stepNyPopup = (delta) => {
  if (!ny2027PopupPhotos.length) return;
  nyPopupIdx.value = (nyPopupIdx.value + delta + ny2027PopupPhotos.length) % ny2027PopupPhotos.length;
};

const formatPopupYear = (dateStr) => {
  const str = String(dateStr || '');
  const kmMatch = str.match(/ឆ្នាំ\s*([០-៩]{4})/);
  if (lang.value === 'km') {
    return kmMatch ? `ឆ្នាំ ${kmMatch[1]}` : 'ឆ្នាំ ២០២៧';
  }
  const enMatch = str.match(/\b(20\d{2})\b/);
  return enMatch ? enMatch[1] : '2027';
};

onMounted(() => {
  if (!sessionStorage.getItem(POPUP_STORAGE_KEY)) {
    setTimeout(() => { showWelcomePopup.value = true; }, 800);
  } else {
    showWelcomePopup.value = false;
  }
  nyPopupTimer = setInterval(() => {
    if (showWelcomePopup.value && isNewYear2027Popup.value && !nyPopupPaused.value) {
      stepNyPopup(1);
    }
  }, 4500);
});
onUnmounted(() => { if (nyPopupTimer) clearInterval(nyPopupTimer); });

const dismissWelcome = () => {
  showWelcomePopup.value = false;
  welcomeDismissed.value = true;
  popupShareOpen.value = false;
  popupCopied.value = '';
  sessionStorage.setItem(POPUP_STORAGE_KEY, '1');
};

const closePopupOnNavigate = () => {
  popupShareOpen.value = false;
  popupCopied.value = '';
  showWelcomePopup.value = false;
  sessionStorage.setItem(POPUP_STORAGE_KEY, '1');
};

const openPopupInquiry = () => {
  const evTitle = activePopupEvent.value?.title || 'BRAND LEADERSHIP 2027';
  popupShareOpen.value = false;
  popupCopied.value = '';
  showWelcomePopup.value = false;
  sessionStorage.setItem(POPUP_STORAGE_KEY, '1');
  openInquiryModal({ title: evTitle, type: 'event' });
};

const popupShareOpen = ref(false);
const popupCopied = ref('');
const popupShareUrl = computed(() => {
  const base = getPublicShareOrigin();
  const slug = activePopupEvent.value?.slug || POPUP_EVENT_SLUG;
  return `${base}/events/main-events?event=${slug}`;
});
const popupShareText = computed(() => {
  const ev = activePopupEvent.value;
  const parts = String(ev?.desc || ev?.subtitle || '')
    .split(/\n+/)
    .map(p => p.replace(/\s+/g, ' ').trim())
    .filter(Boolean);
  const normTitle = String(ev?.title || '').replace(/[។.\s]+/g, '').toLowerCase();
  const body = parts.find((p, i) => !(i === 0 && p.replace(/[។.\s]+/g, '').toLowerCase() === normTitle)) || parts[0] || '';
  const paragraph = body.length > 320 ? `${body.slice(0, 317)}...` : body;
  return paragraph ? `${ev?.title || ''}\n\n${paragraph}` : (ev?.title || 'KouPrenGPret HDC');
});
const popupFacebookShareHref = computed(() => {
  const ev = activePopupEvent.value;
  return buildFacebookShareUrl(popupShareUrl.value, buildReadMoreCaption(ev?.title || 'KouPrenGPret HDC', popupShareText.value));
});
const onPopupFacebookShare = () => {
  const ev = activePopupEvent.value;
  copyCaptionForFacebook(buildReadMoreCaption(ev?.title || 'KouPrenGPret HDC', popupShareText.value, popupShareUrl.value));
};
const popupTelegramShareHref = computed(() =>
  `https://t.me/share/url?url=${encodeURIComponent(popupShareUrl.value)}&text=${encodeURIComponent(popupShareText.value)}`
);
const copyPopupShareLink = async (mode = 'copied') => {
  try {
    await navigator.clipboard?.writeText(popupShareUrl.value);
  } catch { /* ignore */ }
  popupCopied.value = mode;
  setTimeout(() => { popupCopied.value = ''; }, 2500);
};
const sharePopupInstagramOrMore = async () => {
  const ev = activePopupEvent.value;
  if (typeof navigator !== 'undefined' && navigator.share) {
    try {
      await navigator.share({ title: ev?.title || 'KouPrenGPret HDC', text: popupShareText.value, url: popupShareUrl.value });
      return;
    } catch { /* fallback */ }
  }
  await copyPopupShareLink('instagram');
};

const packageList = computed(() => {
  return (packagesData[lang.value] || packagesData.km).list;
});

const getPackageRoute = (id) => {
  if (id === 'a-phear-pi-phea' || id === 'a-phear-pi-phea-kou-pren-pret') return '/packages/a-phear-pi-phea-kou-pren-pret';
  if (id === 'macro-wedding') return '/packages/macro-wedding';
  if (id === 'micro-wedding') return '/packages/micro-wedding';
  if (id === 'large-wedding') return '/packages/large-wedding';
  if (id === 'transforming-life' || id === 'transforming-lives') return '/packages/transforming-lives';
  if (id === 'liberation-package' || id === 'romdoh-khluon') return '/packages/liberation-package';
  if (id === 'mean-sambok-tae-rongiea') return '/packages/mean-sambok-tae-rongiea';
  if (id === 'parenting') return '/packages/parenting';
  return '/packages';
};

const getPillarRoute = (id) => {
  if (id === 'couples') return '/pillars/priceless-couples';
  if (id === 'careers') return '/pillars/great-careers';
  if (id === 'families') return '/pillars/wonderful-families';
  return '/pillars';
};

const getPillarIcon = (id) => {
  if (id === 'couples') return HeartHandshake;
  if (id === 'careers') return Briefcase;
  if (id === 'families') return HomeIcon;
  return Sparkles;
};

const getPillarImage = (id) => {
  if (id === 'couples') return pillar1Img;
  if (id === 'careers') return pillar2Img;
  if (id === 'families') return pillar3Img;
  return pillar1Img;
};

const getStatIcon = (iconName) => {
  if (iconName === 'Users') return Users;
  if (iconName === 'HeartHandshake') return HeartHandshake;
  if (iconName === 'CalendarCheck') return CalendarCheck;
  if (iconName === 'ShieldCheck') return ShieldCheck;
  return Award;
};

const downloadResource = (mat) => {
  alert(lang.value === 'km' 
    ? `ឯកសារ «${mat.title}» ត្រូវបានទាញយកដោយជោគជ័យ! សូមអរគុណដែលបានប្រើប្រាស់ធនធាន HDC។` 
    : `Resource "${mat.title}" download initiated successfully! Thank you for using HDC resources.`
  );
};
</script>

<style scoped>
/* Official KouPrenGPret Brand Identity Showcase Card */
.brand-identity-showcase-card {
  background: linear-gradient(135deg, #162646 0%, #0d1a33 100%);
  color: #ffffff;
  border-radius: 14px;
  padding: 22px 24px;
  margin-bottom: 18px;
  border: 1px solid rgba(229, 169, 27, 0.28);
  box-shadow: 0 8px 24px rgba(13, 26, 51, 0.18);
  position: relative;
  overflow: hidden;
}
.brand-identity-inner {
  position: relative;
  z-index: 1;
}
.brand-identity-top-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.brand-royal-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(229, 169, 27, 0.15);
  border: 1px solid rgba(229, 169, 27, 0.4);
  color: #ffea79;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.6px;
}
.brand-tagline-capsule {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.16);
  padding: 4px 12px;
  border-radius: 999px;
}
.capsule-pulse-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #ffea79;
  box-shadow: 0 0 8px #ffea79;
}
.tagline-lbl {
  font-size: 0.72rem;
  color: #cbd5e1;
}
.tagline-val {
  font-family: var(--font-eng-title);
  font-size: 0.84rem;
  color: #ffea79;
  letter-spacing: 0.5px;
}
.brand-hero-block {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}
.brand-hero-emblem-wrap {
  width: 56px;
  height: 56px;
  border-radius: 50%;

  padding: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  flex-shrink: 0;
}
.brand-mini-emblem {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 50%;
}
.brand-hero-info {
  flex: 1;
  min-width: 200px;
}
.brand-name-group {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-wrap: wrap;
}
.brand-name-text,
h2.brand-name-text {
  font-family: var(--font-eng-title) !important;
  font-size: 1.55rem !important;
  font-weight: 800 !important;
  color: #ffffff !important;
  margin: 0 !important;
  letter-spacing: 0.5px !important;
  line-height: 1.2 !important;
}
.brand-khmer-sub {
  font-family: var(--font-khmer-title) !important;
  font-size: 1.15rem !important;
  font-weight: 700 !important;
  color: #ffea79 !important;
}
.brand-pillars-subtitle {
  display: block !important;
  font-size: 0.82rem !important;
  color: #cbd5e1 !important;
  margin-top: 2px !important;
}
.brand-explore-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(229, 169, 27, 0.16);
  border: 1px solid rgba(229, 169, 27, 0.35);
  color: #ffea79;
  text-decoration: none;
  font-size: 0.82rem;
  font-weight: 700;
  padding: 6px 14px;
  border-radius: 6px;
  transition: all 0.2s ease;
}
.brand-explore-btn:hover {
  background: #e5a91b;
  color: #162646;
  border-color: #e5a91b;
}
.brand-impact-statement-box {
  background: rgba(0, 0, 0, 0.2);
  border: 1px dashed rgba(229, 169, 27, 0.35);
  border-radius: 10px;
  padding: 14px 18px;
  text-align: center;
}
.impact-statement-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #ffea79;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  margin-bottom: 6px;
}
.impact-gold-ico {
  color: #ffd700;
}
.impact-quote-english,
blockquote.impact-quote-english {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  font-family: var(--font-eng-title) !important;
  font-size: 1.05rem !important;
  font-weight: 700 !important;
  color: #ffffff !important;
  line-height: 1.5 !important;
  margin: 0 0 4px 0 !important;
  padding: 0 !important;
  font-style: normal !important;
  letter-spacing: 0.3px;
  text-align: center !important;
}
.impact-quote-khmer,
p.impact-quote-khmer {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  font-family: var(--font-khmer-title) !important;
  font-size: 1rem !important;
  font-weight: 700 !important;
  color: #ffea79 !important;
  line-height: 1.6 !important;
  margin: 0 !important;
  padding: 0 !important;
  text-align: center !important;
}


/* HDC Strategic Foundation: Vision & Institutional Motto Spotlight */
.hdc-vision-motto-spotlight {
  background: linear-gradient(135deg, #f8fafc 0%, #f0f7ff 100%);
  border-radius: 12px;
  border: 1px solid rgba(2, 132, 199, 0.15);
  padding: 20px 22px;
  margin-bottom: 20px;
  box-shadow: 0 4px 18px rgba(0, 45, 92, 0.04);
  transition: all var(--transition-fast);
}

.hdc-vision-motto-spotlight:hover {
  box-shadow: 0 8px 24px rgba(0, 45, 92, 0.08);
}

.vm-top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px dashed rgba(2, 132, 199, 0.2);
}

.vm-badge-group {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.vm-header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--primary-blue);
  color: #ffd700;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.5px;
}

.vm-status-pill {
  font-size: 0.72rem;
  color: #64748b;
  font-weight: 700;
  letter-spacing: 0.5px;
  background: #ffffff;
  padding: 3px 8px;
  border-radius: 4px;
  border: 1px solid #e2e8f0;
}

.vm-header-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--primary-blue);
  font-size: 0.82rem;
  font-weight: 700;
  text-decoration: none;
  transition: all var(--transition-fast);
}

.vm-header-link:hover {
  color: var(--accent-red);
  transform: translateX(2px);
}

.vm-content-grid {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 16px;
}

.vm-vision-card,
.vm-mottos-card {
  background: #ffffff;
  border-radius: 10px;
  padding: 16px 18px;
  border: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.02);
}

.vm-card-subhead {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.vm-icon-bubble {
  width: 28px;
  height: 28px;
  border-radius: 7px;
  background: #e0f2fe;
  color: #0284c7;
  display: flex;
  align-items: center;
  justify-content: center;
}

.vm-icon-bubble.gold-bubble {
  background: #fef3c7;
  color: #b45309;
}

.vm-card-subhead h4 {
  font-family: var(--font-khmer-title);
  color: var(--primary-blue);
  font-size: 0.95rem;
  font-weight: 700;
  margin: 0;
}

.vm-vision-quote {
  font-family: var(--font-khmer-title);
  color: #1e293b;
  font-size: 0.96rem;
  line-height: 1.7;
  font-weight: 600;
  margin: 0 0 12px 0;
  padding-left: 10px;
  border-left: 3px solid var(--accent-gold);
}

.vm-vision-chips {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: auto;
}

.vm-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.78rem;
  color: #475569;
  background: #f8fafc;
  padding: 4px 8px;
  border-radius: 5px;
  border: 1px solid #edf2f7;
}

.vm-chip-ico {
  color: #0284c7;
  flex-shrink: 0;
}

.vm-motto-cards-wrap {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: auto;
}

.vm-single-motto-pill {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  background: #f8fafc;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  transition: all var(--transition-fast);
}

.vm-single-motto-pill:hover {
  background: #f0fdf4;
  border-color: #86efac;
  transform: translateX(2px);
}

.vm-motto-index {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--accent-gold);
  color: var(--primary-blue);
  font-size: 0.72rem;
  font-weight: 800;
  flex-shrink: 0;
  margin-top: 1px;
}

.vm-motto-details {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.vm-motto-kh {
  font-family: var(--font-khmer-title);
  color: var(--primary-blue);
  font-size: 0.88rem;
  line-height: 1.45;
}

.vm-motto-en {
  font-family: var(--font-eng-title);
  color: #64748b;
  font-size: 0.76rem;
  font-style: italic;
  line-height: 1.35;
}

@media (max-width: 900px) {
  .vm-content-grid {
    grid-template-columns: 1fr;
  }
}

/* President Welcome Card */
.president-welcome-card {
  border-left: none;
}

.president-welcome-flex {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}

.pres-welcome-img {
  width: 220px;
  height: auto;
  aspect-ratio: 3 / 4;
  object-fit: contain;
  object-position: center;
  background: #ffffff;
  border-radius: 12px;
  border: none;
  box-shadow: 0 8px 24px rgba(0, 45, 92, 0.15);
  flex-shrink: 0;
}

.section-tag {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--accent-red);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.pres-welcome-title {
  color: var(--primary-blue);
  font-size: var(--font-size-section-title);
  line-height: var(--line-height-title);
  margin: 4px 0 8px;
}

.pres-welcome-body {
  font-size: var(--font-size-body);
  color: #334155;
  line-height: var(--line-height-body);
  text-align: left;
  text-indent: 0;
}

.pres-quote-box {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #f8fafc;
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  margin-top: 12px;
  color: var(--primary-blue);
  font-size: var(--font-size-quote);
  line-height: var(--line-height-quote);
}

.quote-icon {
  color: var(--accent-gold);
  flex-shrink: 0;
}

/* 3 Pillars Modern Showcase */
.pillars-showcase-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.pillar-showcase-card {
  display: grid;
  grid-template-columns: 1fr;
  background: #ffffff;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  overflow: hidden;
  box-shadow: 0 3px 12px rgba(15, 23, 42, 0.05);
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.pillar-showcase-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0, 45, 92, 0.09);
  border-color: var(--accent-gold, #cbd5e1);
}

.pillar-showcase-media {
  position: relative;
  overflow: hidden;
  background: #0f172a;
  height: 215px;
  width: 100%;
}

.pillar-showcase-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
  opacity: 0.95;
}

.pillar-showcase-card:hover .pillar-showcase-img {
  transform: scale(1.05);
  opacity: 1;
}

.pillar-showcase-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: linear-gradient(135deg, var(--primary-blue) 0%, var(--primary-dark) 100%);
  color: var(--accent-gold);
  font-weight: 800;
  font-size: 0.82rem;
  padding: 3px 9px;
  border-radius: 4px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  letter-spacing: 0.5px;
}

.pillar-showcase-body {
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
}

.pillar-showcase-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.pillar-title-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
}

.pillar-icon-box {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.pillar-theme-couples .pillar-icon-box {
  background: #fff1f2;
  color: #e11d48;
}

.pillar-theme-careers .pillar-icon-box {
  background: #f0fdf4;
  color: #0d9488;
}

.pillar-theme-families .pillar-icon-box {
  background: #fffbeb;
  color: #d97706;
}

.pillar-main-name {
  color: var(--primary-blue);
  font-size: 1.12rem;
  font-weight: 700;
  line-height: 1.35;
  margin: 0;
}

.pillar-sub-name {
  display: block;
  font-size: 0.8rem;
  font-weight: 600;
  color: #64748b;
  margin-top: 1px;
}

.pillar-detail-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f1f5f9;
  color: var(--primary-blue);
  font-size: 0.84rem;
  font-weight: 600;
  padding: 6px 14px;
  border-radius: 6px;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.pillar-detail-btn:hover {
  background: var(--primary-blue);
  color: #ffffff;
}

.pillar-summary-text {
  font-size: 0.92rem;
  color: #334155;
  line-height: 1.7;
  margin: 0;
}

.pillar-features-box {
  background: #f8fafc;
  padding: 12px 14px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
}

.features-grid-items {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
}

.feature-bullet-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.86rem;
  color: #1e293b;
  line-height: 1.6;
}

.bullet-check-ico {
  color: #16a34a;
  flex-shrink: 0;
  margin-top: 3px;
}

@media (max-width: 900px) {
  .pillar-showcase-media {
    height: 185px;
  }
}

/* Revenue Streams / 5 Core Service Pillars */
.revenue-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}

.revenue-card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 16px 18px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background: #ffffff;
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04);
  transition: all 0.2s ease;
}

.revenue-card:hover {
  background: #ffffff;
  border-color: var(--accent-gold);
  box-shadow: 0 8px 20px rgba(0, 45, 92, 0.08);
  transform: translateY(-2px);
}

.rev-icon-wrap {
  width: 42px;
  height: 42px;
  background: var(--primary-blue);
  color: var(--accent-gold);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.rev-info {
  flex: 1;
  min-width: 0;
}

.rev-info h4 {
  font-size: 1rem;
  color: var(--primary-blue);
  margin: 0 0 6px;
  line-height: 1.45;
}

.rev-info p {
  font-size: 0.88rem;
  color: #475569;
  line-height: 1.65;
  margin: 0 0 8px;
}

.rev-action-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--accent-red);
  font-size: 0.86rem;
  font-weight: 700;
}

.rev-action-link:hover {
  text-decoration: underline;
}

/* Packages Highlight (Imported from Package Product) */
.pkg-subnav-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin-bottom: 20px;
}

.pkg-subnav-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
  text-decoration: none;
}

.pkg-subnav-card:hover {
  background: #ffffff;
  border-color: var(--accent-gold);
  transform: translateY(-2px);
  box-shadow: var(--shadow-sm);
}

.pkg-subnav-card .subnav-card-ico {
  color: var(--accent-gold);
  flex-shrink: 0;
}

.pkg-subnav-card .subnav-card-info strong {
  font-size: 0.85rem;
  color: var(--primary-blue);
  display: block;
}

.pkg-subnav-card .subnav-card-info small {
  font-size: 0.72rem;
  color: var(--text-muted);
}

.packages-grid-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.package-card-layout.text-only-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-left: 4px solid var(--primary-blue);
  border-radius: var(--radius-sm);
  padding: 18px 22px;
  box-shadow: 0 2px 10px rgba(0, 45, 92, 0.03);
  transition: all var(--transition-fast);
}

.package-card-layout.text-only-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 45, 92, 0.08);
  border-left-color: var(--accent-gold);
}

.pkg-body {
  width: 100%;
  display: flex;
  flex-direction: column;
}

.pkg-header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  gap: 12px;
  flex-wrap: wrap;
}

.pkg-title-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.pkg-num-badge {
  background: var(--primary-blue);
  color: #ffd700;
  font-weight: 800;
  font-size: 0.8rem;
  padding: 3px 9px;
  border-radius: 4px;
  letter-spacing: 0.5px;
  line-height: 1.2;
}

.pkg-title {
  font-size: 1.08rem;
  color: var(--primary-blue);
  margin: 0;
  font-weight: 700;
}

.pkg-detail-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--accent-gold);
  text-decoration: none;
  padding: 4px 10px;
  border: 1px solid rgba(229, 169, 27, 0.3);
  border-radius: var(--radius-sm);
  white-space: nowrap;
  transition: all var(--transition-fast);
}

.pkg-detail-link:hover {
  background: var(--accent-gold);
  color: #fff;
}

.pkg-desc {
  font-size: 0.88rem;
  line-height: 1.65;
  color: var(--text-secondary);
  margin-bottom: 12px;
  text-align: left;
}

.pkg-features h4 {
  font-size: 0.82rem;
  color: var(--primary-blue);
  margin-bottom: 8px;
  font-weight: 700;
}

.features-checklist {
  list-style: none;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 6px 14px;
  margin-bottom: 14px;
}

.features-checklist li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.82rem;
  color: #475569;
  line-height: 1.45;
  text-align: left;
}

.check-icon {
  color: var(--accent-gold);
  flex-shrink: 0;
  margin-top: 2px;
}

.pkg-action-row {
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px dashed #e2e8f0;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.btn-view-package {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  background: #f8fafc;
  color: var(--primary-blue);
  border: 1px solid #cbd5e1;
  border-radius: var(--radius-sm);
  font-size: 0.8rem;
  font-weight: 600;
  text-decoration: none;
  transition: all var(--transition-fast);
}

.btn-view-package:hover {
  background: #f1f5f9;
  border-color: var(--primary-blue);
}

.btn-enroll {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 16px;
  background: var(--primary-blue);
  color: #fff;
  border: none;
  border-radius: var(--radius-sm);
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.btn-enroll:hover {
  background: var(--accent-red);
}

@media (max-width: 900px) {
  .pkg-subnav-grid {
    grid-template-columns: 1fr;
  }
  .features-checklist {
    grid-template-columns: 1fr;
  }
  .pkg-action-row {
    justify-content: stretch;
  }
  .btn-view-package,
  .btn-enroll {
    width: 100%;
    justify-content: center;
  }
}

/* Facilities Preview */
.facilities-preview-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.fac-preview-card {
  position: relative;
  height: 130px;
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.fac-preview-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.fac-preview-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(0deg, rgba(4, 36, 66, 0.95) 0%, rgba(4, 36, 66, 0.3) 100%);
  color: #fff;
  padding: 8px 12px;
}

.fac-preview-overlay h5 {
  font-size: 0.92rem;
  color: var(--text-gold);
}

.fac-preview-overlay p {
  font-size: 0.8rem;
  color: #cbd5e1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.btn-view-all-fac {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--primary-blue);
  color: #fff;
  font-size: 0.9rem;
  font-weight: 600;
  padding: 9px 20px;
  border-radius: var(--radius-sm);
  border: none;
  box-shadow: 0 2px 8px rgba(8, 59, 102, 0.2);
}

.btn-view-all-fac:hover {
  background: var(--accent-gold);
  color: var(--primary-dark);
}

/* Merchandise Showcase */
.merch-showcase-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.merch-card {
  position: relative;
  border: 1px solid #e2e8f0;
  border-radius: var(--radius-sm);
  overflow: hidden;
  background: #fff;
  box-shadow: 0 2px 10px rgba(0, 45, 92, 0.04);
  text-decoration: none;
  display: flex;
  flex-direction: column;
  transition: all var(--transition-fast);
}

.merch-card:hover {
  transform: translateY(-3px);
  border-color: var(--accent-gold);
  box-shadow: 0 8px 20px rgba(8, 59, 102, 0.1);
}

.merch-card-img-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  background: #f8fafc;
}

.merch-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease;
}

.merch-card:hover .merch-img {
  transform: scale(1.05);
}

.merch-name-tag {
  position: absolute;
  top: 8px;
  left: 8px;
  max-width: calc(100% - 16px);
  background: rgba(8, 59, 102, 0.88);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  color: #ffffff;
  font-size: 0.65rem;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 4px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  z-index: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  pointer-events: none;
}

/* =========================================================
   HDC 5 Core Goals Spotlight & Brand Identity Styling
   ========================================================= */
.goals-spotlight-box {
  background: #ffffff;
  border-radius: var(--radius-lg, 14px);
  padding: 24px;
  box-shadow: 0 4px 20px rgba(22, 38, 70, 0.05);
  margin-bottom: 20px;
}

.goals-badge-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(189, 147, 80, 0.12);
  color: var(--hdc-gold);
  border: 1px solid rgba(189, 147, 80, 0.35);
  font-size: 0.78rem;
  font-weight: 700;
  padding: 4px 14px;
  border-radius: 9999px;
  text-transform: uppercase;
  margin-bottom: 8px;
}

.goals-badge-pill.gold-style {
  background: rgba(18, 85, 53, 0.08);
  color: var(--hdc-green);
  border-color: rgba(18, 85, 53, 0.3);
}

.core-goals-cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
  margin-top: 18px;
}

.core-goal-card {
  background: #ffffff;
  border: 1px solid #e8e2d8;
  border-radius: 12px;
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  transition: all 0.25s ease;
  text-decoration: none;
  box-shadow: 0 2px 8px rgba(22, 38, 70, 0.04);
}

.core-goal-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(22, 38, 70, 0.1);
  border-color: var(--hdc-gold);
}

.goal-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.goal-num-badge {
  color: #ffffff;
  font-family: var(--font-heading);
  font-weight: 800;
  font-size: 0.85rem;
  padding: 3px 9px;
  border-radius: 6px;
}

.goal-badge-tag {
  font-size: 0.72rem;
  color: var(--text-muted);
  font-weight: 600;
}

.goal-card-name {
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--hdc-navy);
  margin-bottom: 3px;
  line-height: 1.35;
}

.goal-card-eng {
  font-size: 0.78rem;
  color: var(--text-muted);
  font-style: italic;
  margin-bottom: 8px;
}

.goal-card-desc {
  font-size: 0.86rem;
  color: var(--text-secondary);
  line-height: 1.55;
  margin-bottom: 12px;
  flex: 1;
}

.goal-highlights-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
  background: #fbf9f5;
  padding: 10px 12px;
  border-radius: 8px;
}

.goal-hl-chip {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--hdc-navy);
  background: #ffffff;
  border: 1px solid #ece4d8;
  padding: 4px 10px;
  border-radius: 999px;
}

.goal-card-action {
  margin-top: auto;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--hdc-navy);
  transition: color 0.2s ease;
}

.core-goal-card:hover .goal-card-action {
  color: var(--hdc-gold);
}

/* Measurable Impact Container */
.measurable-impact-container {
  background: linear-gradient(135deg, var(--hdc-navy) 0%, #0e192f 100%);
  border-radius: 14px;
  padding: 24px;
  margin-top: 24px;
  color: #ffffff;
  border: 1px solid rgba(189, 147, 80, 0.4);
}

.impact-header-strip {
  text-align: center;
  margin-bottom: 20px;
}

.impact-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(189, 147, 80, 0.2);
  color: var(--hdc-gold);
  border: 1px solid rgba(189, 147, 80, 0.5);
  font-size: 0.76rem;
  font-weight: 700;
  padding: 4px 14px;
  border-radius: 9999px;
  margin-bottom: 8px;
  text-transform: uppercase;
}

.impact-main-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.4rem;
  color: #ffffff;
  font-weight: 700;
  margin-bottom: 6px;
}

.impact-sub-heading {
  font-size: 0.94rem;
  color: #e2e8f0;
  max-width: 650px;
  margin: 0 auto;
  line-height: 1.6;
}

.impact-stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
}

@media (max-width: 900px) {
  .impact-stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 500px) {
  .impact-stats-grid {
    grid-template-columns: 1fr;
  }
}

.impact-stat-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  padding: 16px 12px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: all 0.2s ease;
}

.impact-stat-card:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: var(--hdc-gold);
  transform: translateY(-2px);
}

.impact-icon-circle {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(189, 147, 80, 0.15);
  color: var(--hdc-gold);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
}

.impact-big-number {
  font-family: var(--font-heading);
  font-size: 1.6rem;
  font-weight: 800;
  color: var(--hdc-gold);
  line-height: 1.1;
  margin-bottom: 4px;
}

.impact-stat-title {
  font-size: 0.88rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 4px;
}

.impact-stat-sub {
  font-size: 0.78rem;
  color: #cbd5e1;
  line-height: 1.4;
}

/* Public Training Spotlight on Home */
.public-training-showcase-box {
  background: #ffffff;
  border-radius: var(--radius-lg, 14px);
  padding: 24px;
  margin-bottom: 20px;
}

.home-workshops-grid {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 0;
}

.home-ws-card {
  background: #ffffff;
  border: 1px solid #e8e2d8;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(22, 38, 70, 0.04);
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.home-ws-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(22, 38, 70, 0.08);
  border-color: var(--hdc-gold, #c5a059);
}

.home-ws-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.home-ws-cat {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 4px;
  text-transform: uppercase;
}

.cat-couples {
  background: rgba(129, 24, 47, 0.1);
  color: var(--hdc-crimson);
}

.cat-careers {
  background: rgba(22, 38, 70, 0.1);
  color: var(--hdc-navy);
}

.cat-families {
  background: rgba(18, 85, 53, 0.1);
  color: var(--hdc-green);
}

.home-ws-seats {
  font-size: 0.76rem;
  color: var(--hdc-gold);
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.home-ws-title {
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--hdc-navy);
  margin-bottom: 2px;
  line-height: 1.45;
}

.home-ws-meta {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
  font-size: 0.85rem;
  color: var(--text-secondary);
  background: #fbf9f5;
  padding: 8px 14px;
  border-radius: 6px;
  margin-bottom: 4px;
}

.home-ws-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.home-ws-fee {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--hdc-green);
}

.home-ws-reg-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--hdc-crimson);
  color: #ffffff;
  font-size: 0.85rem;
  font-weight: 700;
  padding: 7px 16px;
  border-radius: 6px;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: all 0.2s ease;
}

.home-ws-reg-btn:hover {
  background: #9e1f3a;
}

@media (max-width: 768px) {
  .hero-stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .president-welcome-flex {
    flex-direction: column;
    text-align: left;
  }
  .pres-welcome-text {
    text-align: left;
  }
  .pres-welcome-title {
    font-size: 1.1rem !important;
    line-height: 1.45 !important;
    text-align: left !important;
    margin: 6px 0 10px 0 !important;
  }
  .pres-welcome-body {
    font-size: 1.02rem !important;
    line-height: 1.85 !important;
    color: #334155 !important;
    text-align: left !important;
    text-indent: 0 !important;
    margin-bottom: 14px !important;
  }
  .pres-quote-box {
    font-size: 0.98rem !important;
    line-height: 1.7 !important;
    text-align: left !important;
    justify-content: flex-start !important;
    padding: 12px 14px !important;
  }
  .pres-quote-box em {
    font-size: 0.98rem !important;
    line-height: 1.7 !important;
    text-align: left !important;
  }
  .section-main-title {
    font-size: 1.15rem !important;
    line-height: 1.4 !important;
    text-align: left !important;
  }
  .section-sub-title {
    font-size: 0.92rem !important;
    line-height: 1.55 !important;
    text-align: left !important;
  }
  .pillars-grid-cards,
  .revenue-grid,
  .packages-grid,
  .facilities-preview-grid,
  .merch-showcase-grid {
    grid-template-columns: 1fr;
  }
}

/* ═══════════════════════════════════════════════════════════════
   KouPrenGPret AT A GLANCE — Compact Collapsible Box
   ═══════════════════════════════════════════════════════════════ */
.home-glance-section {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 18px 20px 20px;
  box-shadow: 0 4px 18px rgba(0, 45, 92, 0.05);
  margin-bottom: 18px;
  border-left: 4px solid var(--hdc-gold, #BD9350);
}

.home-glance-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}

.home-glance-header-left {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.glance-mini-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: rgba(189, 147, 80, 0.12);
  border: 1px solid rgba(189, 147, 80, 0.4);
  color: #936a24;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.home-glance-heading {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 800;
  color: #0f172a;
  margin: 0;
  line-height: 1.35;
}

.home-glance-header-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.glance-view-page-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: #f1f5f9;
  border: 1px solid #cbd5e1;
  color: var(--primary-blue);
  font-size: 0.74rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 6px;
  text-decoration: none;
  font-family: var(--font-khmer-title);
  transition: all 0.2s ease;
}

.glance-view-page-link:hover {
  background: var(--primary-blue);
  color: #ffffff;
  border-color: var(--primary-blue);
}

.glance-toggle-main-btn {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  color: #475569;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.glance-toggle-main-btn:hover {
  background: #0f172a;
  color: #ffffff;
  border-color: #0f172a;
}

.glance-toggle-main-btn .rotated {
  transform: rotate(180deg);
}

.home-glance-motto-strip {
  background: #f8fafc;
  border-radius: 8px;
  padding: 10px 14px;
  margin-bottom: 14px;
  border: 1px solid #eef2f6;
}

.home-glance-motto {
  font-family: var(--font-khmer-title);
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--hdc-navy, #162646);
  margin: 0 0 4px;
  line-height: 1.4;
}

.home-glance-intro {
  font-size: 0.82rem;
  color: #475569;
  line-height: 1.55;
  margin: 0;
}

.home-glance-accordion {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.home-glance-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  overflow: hidden;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.home-glance-card:hover {
  border-color: #cbd5e1;
}

.home-glance-card.is-active {
  box-shadow: 0 2px 8px rgba(0, 45, 92, 0.05);
}

.home-glance-card.theme-crimson.is-active { border-color: rgba(129, 24, 47, 0.4); }
.home-glance-card.theme-navy.is-active    { border-color: rgba(22, 38, 70, 0.4); }
.home-glance-card.theme-gold.is-active    { border-color: rgba(189, 147, 80, 0.45); }
.home-glance-card.theme-green.is-active   { border-color: rgba(18, 85, 53, 0.4); }

.home-glance-row-header {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  background: none;
  border: none;
  cursor: pointer;
  text-align: left;
  transition: background 0.18s ease;
}

.home-glance-row-header:hover {
  background: #f8fafc;
}

.row-header-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  flex: 1;
}

.service-color-pill {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  flex-shrink: 0;
}

.pill-crimson { background: linear-gradient(135deg, #a31d1d, #81182F); }
.pill-navy    { background: linear-gradient(135deg, #162646, #0d3472); }
.pill-gold    { background: linear-gradient(135deg, #BD9350, #966f2a); }
.pill-green   { background: linear-gradient(135deg, #16a34a, #125535); }

.service-title-wrap {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.service-name {
  font-family: var(--font-khmer-title);
  font-size: 0.86rem;
  font-weight: 700;
  color: #1e293b;
  line-height: 1.3;
}

.service-tagline-text {
  font-size: 0.7rem;
  color: #64748b;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.row-chevron {
  color: #94a3b8;
  transition: transform 0.2s ease, color 0.2s;
  flex-shrink: 0;
}

.row-chevron.rotated {
  transform: rotate(180deg);
  color: var(--primary-blue);
}

.home-glance-row-body {
  padding: 10px 14px 14px 48px;
  background: #fcfcfd;
  border-top: 1px solid #f1f5f9;
}

.service-desc-para {
  font-size: 0.84rem;
  color: #334155;
  line-height: 1.6;
  margin: 0 0 10px;
}

.service-row-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--primary-blue);
  text-decoration: none;
  font-family: var(--font-khmer-title);
  transition: all 0.2s ease;
}

.service-row-link:hover {
  color: var(--accent-red);
  transform: translateX(2px);
}

.home-glance-footer-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
  padding-top: 10px;
  border-top: 1px dashed #e2e8f0;
  flex-wrap: wrap;
}

.footer-actions-label {
  font-size: 0.74rem;
  font-weight: 700;
  color: #64748b;
  font-family: var(--font-khmer-title);
}

.footer-pills-list {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.footer-qa-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  color: #334155;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 600;
  text-decoration: none;
  font-family: var(--font-khmer-title);
  transition: all 0.18s ease;
}

.footer-qa-pill:hover {
  background: var(--primary-blue);
  color: #ffffff;
  border-color: var(--primary-blue);
}

/* Transitions */
.glance-box-slide-enter-active,
.glance-box-slide-leave-active,
.glance-row-expand-enter-active,
.glance-row-expand-leave-active {
  transition: all 0.25s ease;
}

.glance-box-slide-enter-from,
.glance-box-slide-leave-to,
.glance-row-expand-enter-from,
.glance-row-expand-leave-to {
  opacity: 0;
  max-height: 0;
  overflow: hidden;
}

/* ═══════════════════════════════════════════════════════════════
   EVENTS & ANNOUNCEMENTS HUB — compact animated
   ═══════════════════════════════════════════════════════════════ */
.hdc-events-hub-section {
  display: grid;
  grid-template-columns: 1fr 1px 1fr;
  gap: 0;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 4px 18px rgba(0, 45, 92, 0.06);
  margin-bottom: 18px;
}

.ehub-col {
  padding: 20px 20px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ehub-divider {
  width: 1px;
  background: linear-gradient(180deg, transparent 0%, #e2e8f0 20%, #e2e8f0 80%, transparent 100%);
  align-self: stretch;
}

/* header badge */
.ehub-col-header { display: flex; align-items: center; }
.ehub-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 11px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.5px;
}
.events-badge {
  background: linear-gradient(90deg, #162646, #0d1a33);
  color: var(--hdc-gold, #BD9350);
  border: 1px solid rgba(189, 147, 80, 0.4);
}
.anno-badge {
  background: linear-gradient(90deg, #162646, #0e192f);
  color: var(--hdc-gold, #BD9350);
  border: 1px solid rgba(189, 147, 80, 0.4);
}

/* ── Event rows ── */
.ehub-events-list { display: flex; flex-direction: column; gap: 8px; flex: 1; }

.ehub-event-row {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 10px 10px 10px 10px;
  transition: box-shadow 0.2s, border-color 0.2s, transform 0.2s;
}
.ehub-event-row:hover {
  border-color: #e5a91b;
  box-shadow: 0 4px 14px rgba(229,169,27,0.1);
  transform: translateX(2px);
}
.ehub-date-badge {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #162646, #0d3472);
  border-radius: 8px;
  padding: 6px 4px;
  width: 58px;
  min-width: 58px;
  flex-shrink: 0;
  text-align: center;
  border: 1px solid rgba(189, 147, 80, 0.35);
  box-shadow: 0 2px 6px rgba(22, 38, 70, 0.12);
}
.ehub-date-month {
  font-family: var(--font-khmer-title);
  font-size: 0.68rem;
  font-weight: 700;
  color: var(--hdc-gold, #BD9350);
  line-height: 1.2;
  margin-bottom: 2px;
  white-space: nowrap;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ehub-date-day {
  font-family: var(--font-khmer-title);
  font-size: 1.15rem;
  font-weight: 900;
  color: #ffffff;
  line-height: 1.1;
}
.ehub-event-info { flex: 1; min-width: 0; }
.ehub-event-tag-row { margin-bottom: 3px; }
.ehub-live-tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.66rem;
  font-weight: 700;
  color: #16a34a;
}
.ehub-event-title {
  font-family: var(--font-khmer-title);
  font-size: 0.88rem;
  font-weight: 800;
  color: #1e293b;
  margin: 0 0 4px;
  line-height: 1.45;
  white-space: normal;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: break-word;
  overflow-wrap: break-word;
}
.ehub-event-meta {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 0.74rem;
  color: #64748b;
  font-family: var(--font-khmer-title);
}
.ehub-event-meta span {
  display: flex; align-items: center; gap: 3px;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.ehub-row-arrow {
  color: #cbd5e1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 7px;
  border: 1px solid #e2e8f0;
  flex-shrink: 0;
  transition: all 0.2s;
  text-decoration: none;
}
.ehub-row-arrow:hover { background: var(--primary-blue); color: var(--hdc-gold, #BD9350); border-color: var(--primary-blue); }

/* ── Announcement rows ── */
.ehub-anno-list { display: flex; flex-direction: column; gap: 8px; flex: 1; }

.ehub-anno-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  background: none;
  border: none;
  border-radius: 10px;
  padding: 10px 8px;
  cursor: pointer;
  text-align: left;
  transition: background 0.18s, transform 0.18s;
  width: 100%;
}
.ehub-anno-row:hover { background: #f8fafc; transform: translateX(3px); }
.ehub-anno-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-top: 5px;
}
.adot-1 { background: var(--hdc-crimson, #81182F); }
.adot-2 { background: var(--hdc-navy, #162646); }
.adot-3 { background: var(--hdc-green, #125535); }
.adot-4 { background: var(--hdc-gold, #BD9350); }

.ehub-anno-content { flex: 1; min-width: 0; }
.ehub-anno-cat {
  font-size: 0.66rem;
  font-weight: 800;
  color: var(--hdc-crimson, #81182F);
  text-transform: uppercase;
  letter-spacing: 0.4px;
  display: block;
  margin-bottom: 2px;
}
.ehub-anno-row:nth-child(2) .ehub-anno-cat { color: var(--hdc-navy, #162646); }
.ehub-anno-row:nth-child(3) .ehub-anno-cat { color: var(--hdc-green, #125535); }
.ehub-anno-title {
  font-family: var(--font-khmer-title);
  font-size: 0.85rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0 0 4px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.ehub-anno-date {
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 0.72rem;
  color: #94a3b8;
}
.ehub-anno-chevron { color: #cbd5e1; flex-shrink: 0; margin-top: 3px; transition: transform 0.2s; }
.ehub-anno-row:hover .ehub-anno-chevron { transform: translateX(3px); color: var(--hdc-gold, #BD9350); }

/* view-all button */
.ehub-view-all-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: linear-gradient(135deg, var(--hdc-navy, #162646) 0%, #0e192f 100%);
  color: var(--hdc-gold, #BD9350);
  border: 1px solid rgba(189, 147, 80, 0.4);
  text-decoration: none;
  font-family: var(--font-khmer-title);
  font-size: 0.82rem;
  font-weight: 700;
  padding: 9px 14px;
  border-radius: 8px;
  transition: opacity 0.2s, transform 0.15s;
  cursor: pointer;
  justify-content: center;
}
.ehub-view-all-btn:hover { opacity: 0.88; transform: translateY(-1px); }
.anno-view-btn {
  background: linear-gradient(135deg, var(--hdc-navy, #162646) 0%, #0e192f 100%);
  color: var(--hdc-gold, #BD9350);
  border: 1px solid rgba(189, 147, 80, 0.4);
}

/* ═══════════════════════════════════════════════════════════════
   SCROLL REVEAL ANIMATIONS
   ═══════════════════════════════════════════════════════════════ */
@keyframes slideDown {
  from { opacity: 0; transform: translateY(-14px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes slideRight {
  from { opacity: 0; transform: translateX(-18px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes slideLeft {
  from { opacity: 0; transform: translateX(18px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}

.animate-slide-down  { animation: slideDown  0.45s cubic-bezier(.22,.68,0,1.2) both; }
.animate-slide-right { animation: slideRight 0.42s cubic-bezier(.22,.68,0,1.2) both; }
.animate-slide-left  { animation: slideLeft  0.42s cubic-bezier(.22,.68,0,1.2) both; }
.animate-fade-up     { animation: fadeUp     0.4s  ease both; }
.animate-fade-in     { animation: fadeIn     0.5s  ease both; }

/* Responsive: stack on small screens */
@media (max-width: 640px) {
  .hdc-events-hub-section {
    grid-template-columns: 1fr;
  }
  .ehub-divider {
    width: auto;
    height: 1px;
    background: linear-gradient(90deg, transparent, #e2e8f0, transparent);
  }
  .ehub-event-title { white-space: normal; }
}

/* ═══════════════════════════════════════════════════════════════
   POPUP / MODAL OVERLAY
   ═══════════════════════════════════════════════════════════════ */
.hdc-popup-overlay {
  position: fixed;
  inset: 0;
  background: rgba(13, 26, 51, 0.65);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 14px;
}
.hdc-popup-modal {
  background: #ffffff;
  border-radius: 16px;
  width: 100%;
  max-width: 480px;
  max-height: calc(100dvh - 28px);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.28);
  overflow-y: auto;
  position: relative;
}

/* Announcement popup */
.anno-popup-modal .popup-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background: linear-gradient(135deg, #162646 0%, #0d1a33 100%);
  padding: 16px 20px;
}
.popup-header-badge {
  display: flex;
  align-items: center;
  gap: 7px;
  color: var(--hdc-gold, #BD9350);
  font-size: 0.82rem;
  font-weight: 800;
  letter-spacing: 0.4px;
}
.popup-close-btn {
  background: rgba(255,255,255,0.12);
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 6px;
  color: #ffffff;
  padding: 5px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
  flex-shrink: 0;
}
.popup-close-btn:hover { background: rgba(255,255,255,0.25); }
.popup-modal-body { padding: 22px 22px 18px; }
.popup-anno-title {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--primary-blue);
  line-height: 1.5;
  margin: 0 0 10px;
}
.popup-anno-date {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.78rem;
  color: #64748b;
  margin-bottom: 14px;
}
.popup-anno-desc {
  font-family: var(--font-khmer-title);
  font-size: 0.9rem;
  color: #334155;
  line-height: 1.7;
  margin: 0;
  background: #f8fafc;
  border-left: 3px solid var(--hdc-crimson, #81182F);
  padding: 12px 14px;
  border-radius: 0 8px 8px 0;
}
.popup-modal-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 14px 22px 18px;
  border-top: 1px solid #f1f5f9;
  flex-wrap: wrap;
}
.popup-full-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--primary-blue);
  color: var(--hdc-gold, #BD9350);
  border: 1px solid rgba(189, 147, 80, 0.4);
  text-decoration: none;
  font-size: 0.83rem;
  font-weight: 700;
  padding: 8px 16px;
  border-radius: 7px;
  transition: opacity 0.2s;
}
.popup-full-link:hover { opacity: 0.88; }
.popup-close-text-btn {
  background: none;
  border: 1.5px solid #e2e8f0;
  color: #64748b;
  font-size: 0.82rem;
  font-weight: 700;
  padding: 7px 16px;
  border-radius: 7px;
  cursor: pointer;
  transition: all 0.2s;
}
.popup-close-text-btn:hover { border-color: #94a3b8; color: #334155; }

/* Welcome popup */
.welcome-overlay { }
.welcome-popup-modal {
  max-width: 420px;
  background: linear-gradient(145deg, #0d1a33 0%, #162646 60%, #1a2d4a 100%);
  border: 1px solid rgba(229, 169, 27, 0.3);
  position: relative;
}
.welcome-close-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  background: rgba(255,255,255,0.1);
  border-color: rgba(255,255,255,0.18);
  z-index: 1;
}
.welcome-popup-inner {
  padding: 32px 28px 26px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 14px;
}
.welcome-popup-icon {
  width: 58px;
  height: 58px;
  border-radius: 50%;
  background: rgba(229, 169, 27, 0.18);
  border: 2px solid rgba(229, 169, 27, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffea79;
  animation: icon-bounce 1.5s ease-in-out infinite;
}
@keyframes icon-bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}
.welcome-popup-title {
  font-family: var(--font-khmer-title);
  font-size: 1.25rem;
  font-weight: 800;
  color: #ffffff;
  margin: 0;
  line-height: 1.35;
}
.welcome-popup-sub {
  font-size: 0.85rem;
  color: #94a3b8;
  margin: 0;
  line-height: 1.5;
}
.welcome-popup-highlights {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}
.welcome-highlight-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 8px;
  padding: 9px 12px;
  font-family: var(--font-khmer-title);
  font-size: 0.82rem;
  color: #e2e8f0;
  text-align: left;
  line-height: 1.45;
}
.uev-highlight { border-left: 3px solid #e5a91b; }
.uev-highlight svg { color: #ffea79; flex-shrink: 0; margin-top: 1px; }
.anno-highlight { border-left: 3px solid #818cf8; }
.anno-highlight svg { color: #a5b4fc; flex-shrink: 0; margin-top: 1px; }
.welcome-popup-actions {
  display: flex;
  gap: 10px;
  width: 100%;
  flex-wrap: wrap;
}
.welcome-events-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #e5a91b;
  color: #162646;
  text-decoration: none;
  font-size: 0.83rem;
  font-weight: 800;
  padding: 9px 16px;
  border-radius: 8px;
  flex: 1;
  justify-content: center;
  transition: opacity 0.2s;
}
.welcome-events-btn:hover { opacity: 0.88; }
.welcome-dismiss-btn {
  background: rgba(255,255,255,0.08);
  border: 1.5px solid rgba(255,255,255,0.18);
  color: #94a3b8;
  font-size: 0.83rem;
  font-weight: 700;
  padding: 9px 16px;
  border-radius: 8px;
  cursor: pointer;
  flex: 1;
  transition: all 0.2s;
}
.welcome-dismiss-btn:hover { background: rgba(255,255,255,0.15); color: #e2e8f0; }

/* ═══════════════════════════════════════════════════════════════
   EVENT SPOTLIGHT POPUP
   ═══════════════════════════════════════════════════════════════ */
.event-spotlight-modal {
  max-width: 470px;
  width: 100%;
  max-height: calc(100dvh - 32px);
  background: linear-gradient(165deg, #4b0918 0%, var(--hdc-crimson, #7c142b) 50%, #5c0d1f 100%);
  border: 1px solid rgba(212, 175, 106, 0.5);
  border-radius: 20px;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: none;
  position: relative;
  text-align: center;
  box-shadow:
    0 24px 60px rgba(24, 3, 9, 0.65),
    inset 0 1px 0 rgba(255, 232, 185, 0.22);
}
.event-spotlight-modal::-webkit-scrollbar {
  display: none;
}
.event-spotlight-modal::before {
  content: '';
  position: absolute;
  top: -60px;
  left: 50%;
  transform: translateX(-50%);
  width: 260px;
  height: 220px;
  background: radial-gradient(circle, rgba(212, 175, 106, 0.26) 0%, transparent 70%);
  pointer-events: none;
}
.esp-top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 18px 0;
  position: relative;
  z-index: 2;
}
.esp-top-right {
  display: flex;
  align-items: center;
  gap: 10px;
}
.esp-close-btn {
  width: 30px;
  height: 30px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  color: rgba(255, 255, 255, 0.85);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}
.esp-close-btn:hover {
  background: rgba(255, 255, 255, 0.22);
  color: #ffffff;
  transform: rotate(90deg);
}
.esp-live-dot {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-family: var(--font-khmer-title);
  font-size: 0.72rem;
  font-weight: 700;
  color: #fde68a;
  background: rgba(212, 175, 106, 0.16);
  padding: 4px 11px;
  border-radius: 999px;
  border: 1px solid rgba(253, 230, 138, 0.35);
  letter-spacing: 0.3px;
}
.esp-live-dot .dot-pulse {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #fbbf24;
  box-shadow: 0 0 8px rgba(251, 191, 36, 0.9);
}
.esp-org-label {
  font-size: 0.74rem;
  font-weight: 800;
  color: rgba(253, 230, 138, 0.9);
  letter-spacing: 1.4px;
}
.esp-date-block {
  padding: 10px 20px 4px;
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: center;
}
.esp-date-pill {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}
.esp-month-label {
  font-family: var(--font-khmer-title);
  font-size: 0.85rem;
  font-weight: 700;
  color: #f3d08a;
  letter-spacing: 1.5px;
  text-transform: uppercase;
}
.esp-day-range {
  font-size: 2.5rem;
  font-weight: 900;
  color: #ffffff;
  line-height: 1.02;
  letter-spacing: -0.5px;
  text-shadow: 0 4px 18px rgba(212, 175, 106, 0.4);
}
.esp-year-label {
  font-family: var(--font-khmer-title);
  font-size: 0.76rem;
  color: rgba(255, 255, 255, 0.78);
  margin-top: 2px;
}
.esp-divider {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 28px 8px;
  position: relative;
  z-index: 1;
}
.esp-divider::before,
.esp-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(212, 175, 106, 0.6), transparent);
}
.esp-divider-star {
  color: #f3d08a;
  font-size: 0.8rem;
}
.esp-event-info {
  padding: 2px 22px 14px;
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.esp-event-title {
  font-family: var(--font-khmer-title);
  font-size: 1.05rem;
  font-weight: 800;
  color: #ffffff;
  margin: 0;
  line-height: 1.58;
  text-align: center;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.25);
}
.esp-event-subtitle {
  font-family: var(--font-khmer-title);
  font-size: 0.8rem;
  font-style: normal;
  color: rgba(254, 243, 199, 0.84);
  margin: -2px 0 0;
  line-height: 1.55;
  text-align: center;
}
.esp-meta-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
}
.esp-meta-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-khmer-title);
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.92);
  line-height: 1.35;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(212, 175, 106, 0.28);
  border-radius: 999px;
  padding: 5px 12px;
}
.esp-loc-ico,
.esp-dur-ico {
  color: #f3d08a;
  flex-shrink: 0;
}
.esp-video-wrap {
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid rgba(212, 175, 106, 0.4);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.35);
  margin-top: 2px;
  background: #000000;
  position: relative;
  padding-bottom: 56.25%;
  height: 0;
}
.esp-fb-iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: none;
}
.esp-image-wrap {
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid rgba(212, 175, 106, 0.42);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.38);
  margin-top: 2px;
  background: transparent;
}
.esp-thumb-img {
  width: 100%;
  height: auto;
  display: block;
  transition: transform 0.35s ease;
}
.esp-image-wrap:hover .esp-thumb-img {
  transform: scale(1.03);
}

/* ── Royal Midnight Navy & Gold New Year 2027 Popup Edition ── */
.event-spotlight-modal.is-newyear-2027 {
  background: linear-gradient(165deg, #061530 0%, #0d2a58 48%, #07193a 100%);
  border: 1.5px solid rgba(243, 208, 138, 0.7);
  box-shadow:
    0 26px 70px rgba(3, 10, 28, 0.78),
    0 0 36px rgba(212, 175, 55, 0.25),
    inset 0 1px 0 rgba(254, 240, 138, 0.32);
}
.event-spotlight-modal.is-newyear-2027::before {
  background: radial-gradient(circle, rgba(253, 224, 71, 0.32) 0%, transparent 72%);
}
.event-spotlight-modal.is-newyear-2027 .esp-day-range {
  background: linear-gradient(180deg, #fffbeb 0%, #fde68a 48%, #d4af37 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 4px 16px rgba(212, 175, 55, 0.45));
}
.event-spotlight-modal.is-newyear-2027 .esp-year-label {
  color: #fde68a;
  font-weight: 800;
  letter-spacing: 1.2px;
}
.esp-ny-sparkles {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 0;
}
.esp-star {
  position: absolute;
  color: #fde68a;
  text-shadow: 0 0 10px rgba(253, 224, 71, 0.9);
  animation: espNyTwinkle 3s ease-in-out infinite;
}
.esp-star.st1 { top: 46px; left: 26px; font-size: 14px; animation-delay: 0s; }
.esp-star.st2 { top: 64px; right: 32px; font-size: 16px; animation-delay: 0.8s; }
.esp-star.st3 { top: 132px; left: 48px; font-size: 11px; animation-delay: 1.5s; }
.esp-star.st4 { top: 126px; right: 54px; font-size: 12px; animation-delay: 2.2s; }
@keyframes espNyTwinkle {
  0%, 100% { opacity: 0.3; transform: scale(0.85); }
  50% { opacity: 1; transform: scale(1.25); }
}
.esp-ny-carousel {
  border: 1.5px solid rgba(243, 208, 138, 0.65);
  background: #06142e;
}
.esp-ny2027-hero-card {
  position: relative;
  overflow: hidden;
  margin: 12px 22px 10px;
  padding: 18px 14px 16px;
  border-radius: 14px;
  background: radial-gradient(circle at 50% 25%, rgba(28, 74, 145, 0.85) 0%, rgba(7, 23, 52, 0.96) 78%);
  border: 1.5px solid rgba(243, 208, 138, 0.52);
  box-shadow: inset 0 0 32px rgba(212, 175, 55, 0.14), 0 8px 22px rgba(0, 0, 0, 0.3);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  text-align: center;
  z-index: 1;
}
.esp-ny2027-hero-stars {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.eh-star {
  position: absolute;
  color: #fde68a;
  text-shadow: 0 0 10px rgba(253, 224, 71, 0.85);
  animation: espNyTwinkle 3.2s ease-in-out infinite;
}
.eh-star.s1 { top: 14%; left: 8%; font-size: 13px; animation-delay: 0s; }
.eh-star.s2 { top: 20%; right: 9%; font-size: 15px; animation-delay: 0.7s; }
.eh-star.s3 { bottom: 18%; left: 12%; font-size: 11px; animation-delay: 1.4s; }
.eh-star.s4 { bottom: 16%; right: 11%; font-size: 13px; animation-delay: 2.1s; }
.esp-ny2027-eyebrow {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 999px;
  background: rgba(212, 175, 55, 0.16);
  border: 1px solid rgba(253, 230, 138, 0.45);
  color: #fde68a;
  font-family: var(--font-khmer-title);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.6px;
}
.esp-ny2027-year {
  position: relative;
  z-index: 1;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 2.85rem;
  font-weight: 900;
  line-height: 1;
  letter-spacing: 5px;
  background: linear-gradient(180deg, #fffbeb 0%, #fde68a 42%, #d4af37 85%, #a16207 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 4px 16px rgba(212, 175, 55, 0.45));
  margin-top: 2px;
}
.esp-ny2027-title {
  position: relative;
  z-index: 1;
  margin: 0;
  font-family: var(--font-khmer-title);
  font-size: 1.18rem;
  font-weight: 800;
  color: #ffffff;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.35);
}
.esp-ny2027-sub {
  position: relative;
  z-index: 1;
  margin: 0;
  font-family: var(--font-khmer-title);
  font-size: 0.76rem;
  font-weight: 600;
  color: #fef3c7 !important;
  opacity: 0.94;
  line-height: 1.45;
}
.esp-ny-stage {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background: #06142e;
}
.esp-ny-poster-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.esp-ny-carousel:hover .esp-ny-poster-img {
  transform: none;
}
.esp-ny-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid rgba(253, 230, 138, 0.6);
  background: rgba(6, 21, 48, 0.72);
  color: #fde68a;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  backdrop-filter: blur(5px);
  transition: background 0.2s ease, transform 0.2s ease;
  z-index: 2;
}
.esp-ny-nav:hover {
  background: #d4af37;
  color: #061530;
  transform: translateY(-50%) scale(1.08);
}
.esp-ny-nav.prev { left: 10px; }
.esp-ny-nav.next { right: 10px; }
.esp-ny-counter {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 3px 10px;
  border-radius: 999px;
  background: rgba(6, 21, 48, 0.78);
  border: 1px solid rgba(253, 230, 138, 0.55);
  color: #fde68a;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.4px;
}
.esp-ny-caption-bar {
  padding: 10px 12px 11px;
  background: linear-gradient(180deg, rgba(10, 31, 68, 0.96) 0%, rgba(6, 20, 46, 0.98) 100%);
  border-top: 1px solid rgba(212, 175, 55, 0.42);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.esp-ny-recipient {
  font-family: var(--font-khmer-title);
  font-size: 0.78rem;
  font-weight: 700;
  color: #fef3c7;
  line-height: 1.35;
}
.esp-ny-dots {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}
.esp-ny-dot {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 1px solid rgba(212, 175, 55, 0.5);
  background: rgba(255, 255, 255, 0.08);
  color: rgba(254, 243, 199, 0.8);
  font-size: 0.7rem;
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}
.esp-ny-dot:hover {
  border-color: #fde68a;
  color: #ffffff;
}
.esp-ny-dot.active {
  background: linear-gradient(135deg, #fde68a 0%, #d4af37 100%);
  color: #061530;
  border-color: #fffbeb;
  box-shadow: 0 0 10px rgba(253, 224, 71, 0.55);
}
.esp-actions {
  display: flex;
  flex-direction: column;
  gap: 9px;
  padding: 2px 22px 20px;
  position: relative;
  z-index: 1;
}
.esp-detail-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  box-sizing: border-box;
  background: linear-gradient(135deg, #d4a657 0%, #b58435 100%);
  color: #ffffff;
  text-decoration: none;
  font-size: 0.88rem;
  font-weight: 800;
  padding: 11px 16px;
  border-radius: 11px;
  transition: all 0.2s ease;
  font-family: var(--font-khmer-title);
  box-shadow: 0 6px 18px rgba(181, 132, 53, 0.38);
  white-space: nowrap;
}
.esp-detail-btn:hover {
  filter: brightness(1.06);
  transform: translateY(-1px);
  box-shadow: 0 8px 22px rgba(181, 132, 53, 0.48);
}
.esp-secondary-actions {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(0, 1fr));
  gap: 8px;
  width: 100%;
}
.esp-youtube-btn,
.esp-video-btn,
.esp-tiktok-btn,
.esp-frame-btn,
.esp-share-btn,
.esp-dismiss-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 38px;
  padding: 0 12px;
  border-radius: 10px;
  font-family: var(--font-khmer-title);
  font-size: 0.8rem;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition: all 0.2s ease;
  box-sizing: border-box;
}
.esp-youtube-btn {
  background: #dc2626;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 4px 12px rgba(220, 38, 38, 0.3);
}
.esp-youtube-btn:hover {
  background: #b91c1c;
  transform: translateY(-1px);
}
.esp-video-btn {
  background: #1877f2;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 4px 12px rgba(24, 119, 242, 0.3);
}
.esp-video-btn:hover {
  background: #1464cc;
  transform: translateY(-1px);
}
.esp-tiktok-btn {
  background: linear-gradient(135deg, #111827 0%, #1f2937 100%);
  color: #ffffff;
  border: 1px solid rgba(37, 244, 238, 0.45);
  box-shadow: 0 4px 12px rgba(17, 24, 39, 0.35);
}
.esp-tiktok-btn:hover {
  background: #000000;
  border-color: rgba(254, 44, 85, 0.7);
  transform: translateY(-1px);
}
.esp-share-btn {
  background: linear-gradient(135deg, #0b1c3c 0%, #1e3a8a 100%);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 4px 12px rgba(11, 28, 60, 0.35);
}
.esp-share-btn:hover {
  background: #1e3a8a;
  transform: translateY(-1px);
}
.esp-share-drawer {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  width: 100%;
  margin-top: 8px;
  padding: 10px;
  border-radius: 12px;
  background: rgba(15, 23, 42, 0.45);
  border: 1px solid rgba(255, 255, 255, 0.16);
}
.esp-mini-share {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  padding: 0 12px;
  border-radius: 999px;
  font-family: var(--font-khmer-title);
  font-size: 0.76rem;
  font-weight: 700;
  color: #ffffff;
  text-decoration: none;
  border: 1px solid rgba(255, 255, 255, 0.2);
  cursor: pointer;
}
.esp-mini-share.fb { background: #1877f2; }
.esp-mini-share.tg { background: #0088cc; }
.esp-mini-share.ig { background: linear-gradient(135deg, #f58529 0%, #dd2a7b 55%, #8134af 100%); }
.esp-mini-share.cp { background: #334155; }
.esp-share-hint {
  width: 100%;
  margin: 2px 0 0;
  text-align: center;
  font-size: 0.75rem;
  color: #fde68a;
}
.esp-frame-btn {
  background: #81182f;
  color: #fde68a;
  border: 1px solid rgba(253, 230, 138, 0.45);
  box-shadow: 0 4px 12px rgba(129, 24, 47, 0.35);
}
.esp-frame-btn:hover {
  background: #9a1d39;
  color: #ffffff;
  transform: translateY(-1px);
}
.esp-dismiss-btn {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(212, 175, 106, 0.35);
  color: rgba(255, 255, 255, 0.9);
}
.esp-dismiss-btn:hover {
  background: rgba(255, 255, 255, 0.16);
  color: #ffffff;
  border-color: #f3d08a;
}

/* Popup transitions */
.popup-fade-enter-active { transition: opacity 0.3s ease, transform 0.3s ease; }
.popup-fade-leave-active { transition: opacity 0.2s ease, transform 0.2s ease; }
.popup-fade-enter-from { opacity: 0; transform: scale(0.95); }
.popup-fade-leave-to { opacity: 0; transform: scale(0.97); }

/* Responsive */
@media (max-width: 640px) {
  .hdc-ticker-banner { border-radius: 8px; }
  .ticker-left-badge { padding: 0 10px; font-size: 0.68rem; }
  .ticker-title-txt { font-size: 0.8rem; }
  .uev-cards-grid { grid-template-columns: 1fr; }
  .anno-item-title { white-space: normal; }
  .welcome-popup-inner { padding: 28px 18px 22px; }
  .event-spotlight-modal {
    max-width: calc(100vw - 24px);
    max-height: calc(100dvh - 24px);
    border-radius: 16px;
  }
  .esp-event-info {
    padding: 2px 16px 12px;
  }
  .esp-actions {
    padding: 2px 16px 16px;
  }
  .esp-day-range {
    font-size: 2.1rem;
  }
  .esp-event-title {
    font-size: 0.96rem;
  }
}
</style>

<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <!-- Breadcrumb and Page Header -->
      <div class="content-box">
        <div class="breadcrumb-trail">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span>/</span>
          <router-link to="/events">{{ t.events.title }}</router-link>
          <span>/</span>
          <span class="active-crumb">{{ lang === 'km' ? 'កម្មវិធីធំៗប្រចាំឆ្នាំ' : 'Main Events' }}</span>
        </div>

        <!-- Event Switcher Bar (Dropdown + Prev/Next) -->
        <div class="event-switcher-bar" ref="dropdownRef">
          <div class="event-dropdown-container">
            <button
              type="button"
              class="event-dropdown-trigger"
              :class="{ open: isDropdownOpen }"
              :aria-expanded="isDropdownOpen"
              aria-haspopup="listbox"
              @click="isDropdownOpen = !isDropdownOpen"
            >
              <div class="trigger-main">
                <component :is="isFeaturedEvent(activeEvent.id) ? Sparkles : Calendar" size="15" class="trigger-ico" />
                <span class="trigger-date">{{ activeEvent.tabLabel }}</span>
                <span class="tab-badge-pill" :class="{ 'badge-today': isRecentEvent(activeEvent.id) }">
                  {{ activeEvent.tabBadge }}
                </span>
                <span class="trigger-count">({{ activeEvent.photos.length }})</span>
              </div>
              <div class="trigger-right">
                <span class="event-position-tag">{{ currentEventIndex + 1 }} / {{ eventsList.length }}</span>
                <ChevronDown size="16" class="chevron-ico" :class="{ rotated: isDropdownOpen }" />
              </div>
            </button>

            <Transition name="dropdown-fade">
              <div v-if="isDropdownOpen" class="event-dropdown-menu" role="listbox">
                <button
                  v-for="(ev, idx) in eventsList"
                  :key="ev.id"
                  type="button"
                  role="option"
                  :aria-selected="currentEventId === ev.id"
                  class="event-dropdown-item"
                  :class="{ active: currentEventId === ev.id }"
                  @click="selectEvent(ev.id)"
                >
                  <div class="dropdown-item-top">
                    <div class="dropdown-item-meta">
                      <component :is="isFeaturedEvent(ev.id) ? Sparkles : Calendar" size="13" class="item-ico" />
                      <span class="item-date">{{ ev.tabLabel }}</span>
                      <span class="tab-badge-pill" :class="{ 'badge-today': isRecentEvent(ev.id) }">
                        {{ ev.tabBadge }}
                      </span>
                    </div>
                    <div class="dropdown-item-right">
                      <span class="item-photo-count">({{ ev.photos.length }})</span>
                      <Check v-if="currentEventId === ev.id" size="14" class="item-check-ico" />
                    </div>
                  </div>
                  <div class="dropdown-item-title">{{ ev.title }}</div>
                </button>
              </div>
            </Transition>
          </div>

          <div class="event-nav-arrows">
            <button
              type="button"
              class="nav-arrow-btn"
              :disabled="currentEventIndex <= 0"
              :title="lang === 'km' ? 'កម្មវិធីថ្មីជាងនេះ' : 'Newer Event'"
              @click="goToPrevEvent"
            >
              <ChevronLeft size="16" />
              <span class="arrow-label">{{ lang === 'km' ? 'មុន' : 'Prev' }}</span>
            </button>
            <button
              type="button"
              class="nav-arrow-btn"
              :disabled="currentEventIndex >= eventsList.length - 1"
              :title="lang === 'km' ? 'កម្មវិធីបន្ទាប់' : 'Older Event'"
              @click="goToNextEvent"
            >
              <span class="arrow-label">{{ lang === 'km' ? 'បន្ទាប់' : 'Next' }}</span>
              <ChevronRight size="16" />
            </button>
          </div>
        </div>

        <div class="section-title-box" style="margin-top: 22px;">
          <h1 class="section-main-title">
            {{ activeEvent.title }}
          </h1>
          <p class="section-sub-title" style="white-space: pre-line;"><template v-for="(seg, idx) in activeEventDescSegments" :key="idx"><span v-if="seg.isDate" class="inline-cal-row"><span class="inline-cal-icon" aria-hidden="true"><span class="inline-cal-month">{{ activeEventCalendarParts.month }}</span><span class="inline-cal-day">{{ activeEventCalendarParts.day }}</span></span><span>{{ seg.text }}</span></span><template v-else>{{ seg.text }}</template></template></p>

          <!-- Share Event Domain Link Bar -->
          <div class="event-share-bar" ref="shareRef">
            <div class="event-share-actions">
              <button
                type="button"
                class="share-main-btn"
                @click="isShareOpen = !isShareOpen"
                :aria-expanded="isShareOpen"
              >
                <Share2 size="15" />
                <span>{{ lang === 'km' ? 'ចែករំលែក (Share)' : 'Share Event' }}</span>
              </button>

              <a
                :href="facebookShareHref"
                target="_blank"
                rel="noopener noreferrer"
                class="share-platform-btn share-fb"
                :title="lang === 'km' ? 'ចែករំលែកទៅ Facebook' : 'Share on Facebook'"
                @click="onFacebookEventShare"
              >
                <span>Facebook</span>
              </a>

              <a
                :href="telegramShareHref"
                target="_blank"
                rel="noopener noreferrer"
                class="share-platform-btn share-tg"
                :title="lang === 'km' ? 'ចែករំលែកទៅ Telegram' : 'Share on Telegram'"
              >
                <Send size="13" />
                <span>Telegram</span>
              </a>

              <button
                type="button"
                class="share-platform-btn share-ig"
                @click="shareToInstagramOrMore"
                :title="lang === 'km' ? 'ចែករំលែកទៅ Instagram / កម្មវិធីផ្សេងៗ' : 'Share to Instagram / More Apps'"
              >
                <span>Instagram</span>
              </button>

              <button
                type="button"
                class="share-platform-btn share-copy"
                @click="copyShareLink()"
              >
                <Check v-if="copiedState === 'copied'" size="13" />
                <Copy v-else size="13" />
                <span>{{ copiedState === 'copied' ? (lang === 'km' ? 'បានចម្លង!' : 'Copied!') : (lang === 'km' ? 'ចម្លង Link' : 'Copy Link') }}</span>
              </button>
            </div>

            <Transition name="dropdown-fade">
              <div v-if="isShareOpen || copiedState" class="share-link-drawer">
                <div class="share-url-row">
                  <input
                    type="text"
                    readonly
                    :value="shareableEventUrl"
                    class="share-url-input"
                    @focus="$event.target.select()"
                    aria-label="Shareable event URL"
                  />
                  <button type="button" class="share-drawer-copy-btn" @click="copyShareLink()">
                    <Check v-if="copiedState === 'copied'" size="14" />
                    <Copy v-else size="14" />
                    <span>{{ copiedState === 'copied' ? (lang === 'km' ? 'រួចរាល់' : 'Copied') : (lang === 'km' ? 'ចម្លង' : 'Copy') }}</span>
                  </button>
                </div>
                <p v-if="copiedState === 'instagram'" class="share-hint-msg">
                  {{ lang === 'km'
                    ? 'បានចម្លងតំណភ្ជាប់រួចរាល់! សូមបើក Instagram ហើយបិទភ្ជាប់ (Paste) ដើម្បីចែករំលែក។'
                    : 'Link copied! Open Instagram and paste the link to share.' }}
                </p>
              </div>
            </Transition>
          </div>

          <div
            v-if="activeEvent.externalLink"
            class="twibbon-campaign-card"
            style="margin-top: 18px; padding: 24px 20px; border-radius: 16px; background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%); border: 2px solid #d4af37; box-shadow: 0 8px 24px rgba(180, 130, 30, 0.14); display: flex; flex-direction: column; align-items: center; text-align: center; gap: 16px;"
          >
            <div
              v-if="activeEvent.externalPreview"
              class="twibbon-preview-thumb"
              style="width: 100%; max-width: 340px; aspect-ratio: 1 / 1; border-radius: 16px; overflow: hidden; border: 3px solid #d4af37; box-shadow: 0 12px 28px rgba(129, 24, 47, 0.18); background: #ffffff; cursor: pointer;"
              @click="openGalleryModal(0)"
              :title="lang === 'km' ? 'ចុចដើម្បីពង្រីករូបភាពគំរូ' : 'Click to enlarge preview'"
            >
              <img
                :src="activeEvent.externalPreview"
                :alt="activeEvent.externalCardTitle || activeEvent.title"
                style="width: 100%; height: 100%; object-fit: cover; display: block;"
                loading="lazy"
              />
            </div>

            <div class="twibbon-card-info" style="max-width: 560px; text-align: center;">
              <span class="twibbon-pill">
                <Sparkles size="12" />
                <span>{{ activeEvent.externalBadge || 'UNESCO Campaign' }}</span>
              </span>
              <h3 class="twibbon-card-title">{{ activeEvent.externalCardTitle }}</h3>
              <p class="twibbon-card-desc">{{ activeEvent.externalCardDesc }}</p>
            </div>

            <a
              :href="activeEvent.externalLink"
              target="_blank"
              rel="noopener noreferrer"
              class="twibbon-upload-btn"
              style="display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 13px 30px; border-radius: 999px; background: linear-gradient(135deg, #9a1d39 0%, #c81e42 55%, #d97706 100%); color: #ffffff; border: 2px solid #fde68a; box-shadow: 0 6px 18px rgba(154, 29, 57, 0.34), 0 0 0 3px rgba(245, 158, 11, 0.25); text-decoration: none; font-weight: 700;"
            >
              <Upload size="17" />
              <span>{{ activeEvent.externalLinkLabel || 'Upload Photo' }}</span>
              <ExternalLink size="15" />
            </a>
          </div>
        </div>
      </div>

      <!-- Photo Gallery Section -->
      <section v-if="!activeEvent.hideGallery" class="content-box gallery-main-card" :class="{ 'ny2027-showcase-section': activeEvent.isBlessingGallery }">
        <!-- Festive Royal New Year 2027 Banner (shown for 01-jan-2027) -->
        <div v-if="activeEvent.isBlessingGallery" class="ny2027-royal-hero">
          <div class="ny2027-sparkles" aria-hidden="true">
            <span class="ny-star s1">✦</span>
            <span class="ny-star s2">✧</span>
            <span class="ny-star s3">✦</span>
            <span class="ny-star s4">✧</span>
            <span class="ny-star s5">✦</span>
            <span class="ny-star s6">✧</span>
          </div>
          <div class="ny2027-hero-inner">
            <span class="ny2027-eyebrow">
              <Sparkles size="13" />
              <span>{{ lang === 'km' ? 'សារជូនពរឆ្នាំថ្មីផ្លូវការ • ០១ មករា ២០២៧' : 'OFFICIAL NEW YEAR BLESSINGS • 01 JAN 2027' }}</span>
              <Sparkles size="13" />
            </span>
            <div class="ny2027-year-display">2027</div>
            <h2 class="ny2027-hero-title">
              {{ lang === 'km' ? 'ជូនពរឆ្នាំថ្មី ២០២៧ !' : 'Happy New Year 2027!' }}
            </h2>
            <p class="ny2027-hero-sub">
              {{ lang === 'km'
                ? 'គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា • សុខដុមរមនាក្នុងជីវិត'
                : 'KouPrenGPret – Harmony Development Center • Harmony in Life' }}
            </p>
          </div>
        </div>

        <div class="gallery-controls-header">
          <div class="header-left">
            <Camera size="18" class="gold-ico" />
            <h3 class="gallery-heading">
              {{ lang === 'km' ? 'កម្រងរូបភាព' : 'Photo Gallery' }} — {{ activeEvent.tabLabel }}
            </h3>
            <span class="count-pill">
              {{ filteredPhotos.length }} / {{ activeEvent.photos.length }} {{ lang === 'km' ? 'សន្លឹក' : 'Photos' }}
            </span>
          </div>

          <!-- Filter Category Tabs (for events with categories) -->
          <div v-if="activeEvent.hasCategories && activeEvent.categories" class="filter-tab-pills">
            <button 
              v-for="cat in activeEvent.categories"
              :key="cat.id"
              type="button" 
              class="tab-pill" 
              :class="{ active: selectedCategory === cat.id }"
              @click="selectedCategory = cat.id"
            >
              {{ cat.label }} ({{ getCategoryPhotoCount(cat.id) }})
            </button>
          </div>
          <div v-else-if="activeEvent.hasCategories" class="filter-tab-pills">
            <button 
              type="button" 
              class="tab-pill" 
              :class="{ active: selectedCategory === 'all' }"
              @click="selectedCategory = 'all'"
            >
              {{ lang === 'km' ? 'ទាំងអស់' : 'All Photos' }} ({{ activeEvent.photos.length }})
            </button>
            <button 
              type="button" 
              class="tab-pill" 
              :class="{ active: selectedCategory === 'drone' }"
              @click="selectedCategory = 'drone'"
            >
              {{ lang === 'km' ? 'ទិដ្ឋភាពពីលើអាកាស (Drone)' : 'Drone / Aerial' }} ({{ droneCount }})
            </button>
            <button 
              type="button" 
              class="tab-pill" 
              :class="{ active: selectedCategory === 'ground' }"
              @click="selectedCategory = 'ground'"
            >
              {{ lang === 'km' ? 'សកម្មភាពកម្មវិធី' : 'Ceremonies' }} ({{ groundCount }})
            </button>
          </div>
        </div>

        <!-- Photos Grid -->
        <div
          v-if="filteredPhotos.length > 0 && activeEvent.isBlessingGallery"
          class="ny2027-blessing-grid"
        >
          <article
            v-for="photo in filteredPhotos"
            :key="photo.id"
            class="ny2027-blessing-card"
            role="button"
            tabindex="0"
            :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពធំ' : 'Click to view full poster'"
            @click="openGalleryModal(photo.originalIndex)"
            @keydown.enter="openGalleryModal(photo.originalIndex)"
            @keydown.space.prevent="openGalleryModal(photo.originalIndex)"
          >
            <div class="ny2027-card-frame">
              <img
                :src="photo.src"
                :alt="photo.alt"
                class="ny2027-poster-img"
                loading="lazy"
              />
              <span class="ny2027-order-ribbon">{{ String(photo.originalIndex + 1).padStart(2, '0') }}</span>
              <button
                type="button"
                class="ny2027-share-fab"
                @click.stop="openGalleryModal(photo.originalIndex, true)"
                :title="lang === 'km' ? 'ចែករំលែកសារជូនពរនេះ' : 'Share this blessing poster'"
                aria-label="Share blessing poster"
              >
                <Share2 size="14" />
              </button>
              <div class="ny2027-hover-veil">
                <span class="ny2027-zoom-chip">
                  <ZoomIn size="14" />
                  <span>{{ lang === 'km' ? 'ពង្រីកមើលច្បាស់' : 'View Full Poster' }}</span>
                </span>
              </div>
            </div>
            <div class="ny2027-card-footer">
              <span class="ny2027-honoree-name">{{ lang === 'km' ? photo.captionKm : photo.captionEn }}</span>
              <span class="ny2027-honoree-role">{{ lang === 'km' ? photo.roleKm : photo.roleEn }}</span>
            </div>
          </article>
        </div>

        <div
          v-else-if="filteredPhotos.length > 0"
          class="photos-grid"
          :class="{ 'is-single-photo': filteredPhotos.length === 1 }"
        >
          <div 
            v-for="(photo, idx) in filteredPhotos" 
            :key="photo.id"
            class="photo-card"
            role="button"
            tabindex="0"
            :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពធំ' : 'Click to view full image'"
            @click="openGalleryModal(photo.originalIndex)"
            @keydown.enter="openGalleryModal(photo.originalIndex)"
            @keydown.space.prevent="openGalleryModal(photo.originalIndex)"
          >
            <div class="img-wrapper">
              <img 
                :src="photo.src" 
                :alt="photo.alt" 
                class="gallery-img" 
                loading="lazy" 
              />
              <div class="photo-overlay">
                <div class="zoom-pill">
                  <ZoomIn size="14" />
                  <span>{{ lang === 'km' ? 'ពង្រីក' : 'Zoom' }}</span>
                </div>
                <button
                  type="button"
                  class="photo-share-pill-btn"
                  @click.stop="openGalleryModal(photo.originalIndex, true)"
                  :title="lang === 'km' ? 'ចែករំលែករូបនេះ' : 'Share this photo'"
                  aria-label="Share photo"
                >
                  <Share2 size="13" />
                </button>
                <span v-if="photo.isDrone" class="drone-tag">Drone</span>
                <span class="photo-idx-tag">#{{ photo.originalIndex + 1 }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty state placeholder when photos are pending upload -->
        <div v-else class="event-photos-pending-card">
          <div class="pending-icon-circle">
            <Camera size="28" class="pending-ico" />
          </div>
          <h4 class="pending-title">
            {{ lang === 'km' ? 'កម្រងរូបភាពសកម្មភាពកំពុងរៀបចំ និងត្រៀមបញ្ចូល' : 'Event Photos Coming Soon' }}
          </h4>
          <p class="pending-desc">
            {{ lang === 'km' 
              ? 'រូបភាពសកម្មភាពជាក់ស្តែងនៃកម្មវិធីនេះ កំពុងស្ថិតក្រោមការរៀបចំ និងបង្រួមទំហំដើម្បីបង្ហាញជូនឆាប់ៗនេះ។' 
              : 'Official photo highlights and gallery from this event are currently being processed and will be available shortly.' }}
          </p>
        </div>
      </section>

      <!-- Video Highlights Section (YouTube or Facebook Video) -->
      <section v-if="activeEvent.hasVideo" class="content-box video-section-card">
        <div class="video-header">
          <div class="header-left">
            <Film size="18" class="gold-ico" />
            <h3 class="video-heading">
              {{ lang === 'km' ? 'វីដេអូសកម្មភាពកម្មវិធី (Event Video)' : 'Event Highlights Video' }}
            </h3>
            <span class="video-badge-pill" :class="{ 'youtube-badge': activeEvent.videoType === 'youtube' }">
              <Play size="11" />
              <span>{{ activeEvent.videoType === 'youtube' ? 'YouTube' : (activeEvent.facebookUrl && activeEvent.tiktokUrl ? 'Facebook & TikTok' : 'Facebook Video') }}</span>
            </span>
          </div>

          <div class="header-video-actions">
            <a 
              v-if="activeEvent.youtubeUrl"
              :href="activeEvent.youtubeUrl" 
              target="_blank" 
              rel="noopener noreferrer" 
              class="yt-watch-btn"
            >
              <span>{{ lang === 'km' ? 'មើលនៅលើ YouTube' : 'Watch on YouTube' }}</span>
              <ExternalLink size="14" />
            </a>

            <a 
              v-if="activeEvent.facebookUrl || (!activeEvent.youtubeUrl && activeEvent.videoUrl)"
              :href="activeEvent.facebookUrl || activeEvent.videoUrl" 
              target="_blank" 
              rel="noopener noreferrer" 
              class="fb-watch-btn"
            >
              <span>{{ lang === 'km' ? 'មើលនៅលើ Facebook' : 'Watch on Facebook' }}</span>
              <ExternalLink size="14" />
            </a>

            <a 
              v-if="activeEvent.tiktokUrl"
              :href="activeEvent.tiktokUrl" 
              target="_blank" 
              rel="noopener noreferrer" 
              class="tiktok-watch-btn"
            >
              <span>{{ lang === 'km' ? 'មើលនៅលើ TikTok' : 'Watch on TikTok' }}</span>
              <ExternalLink size="14" />
            </a>
          </div>
        </div>

        <!-- Multiple Facebook Links / Reels Section -->
        <div v-if="activeReelsList && activeReelsList.length" class="fb-links-container">
          <div class="fb-links-header">
            <div class="fb-links-title-wrap">
              <Play size="14" class="fb-title-icon" />
              <span class="fb-links-title">{{ lang === 'km' ? 'វីដេអូខ្លីៗ (Facebook Reels & Highlights) សម្រាប់ពិធីនេះ៖' : 'Short Clips & Highlights (Facebook Reels):' }}</span>
              <span class="fb-reels-count-pill">{{ activeReelsList.length }}</span>
            </div>

            <!-- TikTok Vertical Scroll View Mode Trigger Button -->
            <button 
              type="button" 
              class="tiktok-play-mode-btn"
              @click="openReelsModal(0)"
              :title="lang === 'km' ? 'បើកទស្សនាវីដេអូទាំងអស់បញ្ឈរដូច TikTok' : 'Play all reels in vertical TikTok snap feed'"
            >
              <div class="tiktok-btn-icon-wrap">
                <Play size="13" class="tiktok-btn-play-ico" />
              </div>
              <span class="tiktok-btn-label">
                {{ lang === 'km' ? 'ទស្សនាជា TikTok Vertical View' : 'Play as TikTok Vertical View' }}
              </span>
            </button>
          </div>

          <div class="fb-reels-cards-grid">
            <div 
              v-for="(link, lIdx) in activeReelsList" 
              :key="link.id || lIdx"
              class="reel-video-card"
              @click="openReelsModal(lIdx)"
            >
              <!-- Poster Thumbnail with Play Glow -->
              <div class="reel-card-thumb-wrap">
                <img 
                  v-if="link.poster" 
                  :src="link.poster" 
                  :alt="link.title" 
                  class="reel-card-thumb-img" 
                  loading="lazy" 
                />
                <div v-else class="reel-card-thumb-fallback">
                  <Film size="28" />
                </div>
                
                <div class="reel-card-overlay">
                  <div class="reel-play-circle">
                    <Play size="18" class="reel-play-svg" />
                  </div>
                  <span class="reel-duration-tag">Reel</span>
                </div>

                <div class="reel-top-badges">
                  <span class="reel-num-badge">#{{ lIdx + 1 }}</span>
                  <span v-if="link.tag" class="reel-custom-tag">{{ link.tag }}</span>
                </div>
              </div>

              <!-- Card Content Info -->
              <div class="reel-card-content">
                <h4 class="reel-card-title">{{ link.title }}</h4>
                <div class="reel-card-footer">
                  <span class="reel-watch-hint">{{ lang === 'km' ? 'ចុចមើលវីដេអូ' : 'Watch Reel' }}</span>
                  <a 
                    :href="link.facebookUrl || link.url" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    class="reel-card-fb-link"
                    @click.stop
                    :title="lang === 'km' ? 'បើកលើ Facebook' : 'Open in Facebook'"
                  >
                    <span>FB</span>
                    <ExternalLink size="11" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div v-if="activeEvent.videoIframeUrl && activeEvent.tiktokIframeUrl" class="dual-video-players-grid">
          <div class="dual-video-card">
            <div class="dual-video-card-label fb-label">
              <Play size="13" />
              <span>Facebook Reel</span>
            </div>
            <div class="dual-video-frame-wrap">
              <iframe
                :src="activeEvent.videoIframeUrl"
                class="video-iframe-player fb-video-iframe"
                scrolling="no"
                frameborder="0"
                allowfullscreen="true"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                loading="lazy"
                title="Facebook Reel Video"
              ></iframe>
            </div>
          </div>

          <div class="dual-video-card">
            <div class="dual-video-card-label tiktok-label">
              <Play size="13" />
              <span>TikTok Video</span>
            </div>
            <div class="dual-video-frame-wrap">
              <iframe
                :src="activeEvent.tiktokIframeUrl"
                class="video-iframe-player"
                scrolling="no"
                frameborder="0"
                allowfullscreen="true"
                allow="autoplay; encrypted-media; picture-in-picture; web-share"
                loading="lazy"
                title="TikTok Video"
              ></iframe>
            </div>
          </div>
        </div>

        <div v-else-if="activeEvent.videoIframeUrl" class="video-player-wrapper" :class="{ 'video-short-wrapper': activeEvent.isShort }">
          <!-- YouTube Embedded Player (Smooth & Direct on all mobile phones & PCs) -->
          <iframe 
            v-if="activeEvent.videoType === 'youtube'"
            :src="activeEvent.videoIframeUrl" 
            class="video-iframe-player"
            frameborder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            allowfullscreen
            loading="lazy"
            title="Event Highlights Video"
          ></iframe>

          <!-- Facebook Embedded Player fallback -->
          <iframe 
            v-else
            :src="activeEvent.videoIframeUrl" 
            class="video-iframe-player fb-video-iframe"
            scrolling="no" 
            frameborder="0" 
            allowfullscreen="true" 
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            loading="lazy"
            title="Main Events Facebook Video"
          ></iframe>
        </div>

        <div class="video-helper-bar">
          <span class="video-helper-text">
            {{ lang === 'km' 
              ? (activeEvent.tiktokUrl ? 'លោកអ្នកអាចទស្សនាវីដេអូដោយផ្ទាល់នៅលើគេហទំព័រ ឬចុចប៊ូតុងខាងលើដើម្បីទស្សនានៅលើ Facebook / TikTok។' : 'លោកអ្នកអាចទស្សនាវីដេអូដោយផ្ទាល់នៅលើគេហទំព័រ ឬចុចប៊ូតុងខាងលើដើម្បីទស្សនានៅលើ YouTube / Facebook។')
              : (activeEvent.tiktokUrl ? 'You can watch both videos directly on the website or click above to open on Facebook / TikTok.' : 'You can watch the video directly on the website or click above to watch on YouTube / Facebook.') }}
          </span>
        </div>
      </section>
    </main>

    <RightSidebar />

    <!-- Lightbox Modal -->
    <GalleryPhotoModal
      :is-open="isModalOpen"
      :photos="activeEvent.photos"
      v-model:current-index="currentPhotoIndex"
      :title="activeEvent.title"
      :subtitle="lang === 'km' ? 'កោះស្លាកែត ស្ទូឌីយោ និងរីសត • កម្រងរូបភាពគុណភាពខ្ពស់' : 'Koh Slaket Studios & Resort • Official High-Res Highlights'"
      :event-id="activeEvent.id"
      :description="activeEvent.desc"
      :initial-share-open="openModalWithShare"
      @close="closeGalleryModal"
    />

    <!-- TikTok Vertical Scroll Reels Modal -->
    <TikTokReelsModal
      :is-open="isReelsModalOpen"
      :reels="activeReelsList"
      :initial-index="activeReelIndex"
      :event-title="activeEvent.title"
      :lang="lang"
      @close="closeReelsModal"
    />
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useLanguage } from '../../composables/useLanguage.js';
import { getPublicShareOrigin, buildFacebookShareUrl, buildReadMoreCaption, copyCaptionForFacebook } from '../../utils/shareUrl.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import GalleryPhotoModal from '../../components/common/GalleryPhotoModal.vue';
import TikTokReelsModal from '../../components/common/TikTokReelsModal.vue';
import { getNov28ReelsList } from '../../data/nov28Reels.js';
import { getJan012027EventPhotos, getDec31EventPhotos, getDec27EventPhotos, getDec24EventPhotos, getDec21EventPhotos, getDec17EventPhotos, getDec05EventPhotos, getDec03EventPhotos, getDec02EventPhotos, getNov28PreahThongPhotos, getNov28SoatMonPhotos, getNov28KroungPealyPhotos, getNov28GateOpeningPhotos, getNov28PhkaSlaPhotos, getNov28HairStylingPhotos, getNov28EventPhotos, getNov24EventPhotos, getMainEventPhotos, getTodayEventPhotos, getNov07EventPhotos, getNov12EventPhotos, getNov14EventPhotos, getNov15EventPhotos, getNov16EventPhotos, getNov17EventPhotos, getNov22EventPhotos, getNov23EventPhotos, getSep25EventPhotos } from '../../assets/images/main events/index.js';
import { 
  Calendar, 
  MapPin, 
  Building, 
  Sparkles, 
  Camera, 
  ZoomIn,
  Film,
  Play,
  ExternalLink,
  Upload,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Check,
  Share2,
  Copy,
  Send
} from 'lucide-vue-next';

const { t, lang } = useLanguage();
const route = useRoute();
const router = useRouter();

// Current active event selection (defaults to Latest Event: 01-jan-2027)
const currentEventId = ref('01-jan-2027');

// Load photos from assets
const nov28PreahThongRawUrls = getNov28PreahThongPhotos();
const nov28SoatMonRawUrls = getNov28SoatMonPhotos();
const nov28KroungPealyRawUrls = getNov28KroungPealyPhotos();
const nov28GateOpeningRawUrls = getNov28GateOpeningPhotos();
const nov28PhkaSlaRawUrls = getNov28PhkaSlaPhotos();
const nov28HairStylingRawUrls = getNov28HairStylingPhotos();
const nov28RawUrls = getNov28EventPhotos();

// Unified Nov 28 Photos with ceremony tags
const allNov28Photos = computed(() => {
  const combined = [];
  let indexCounter = 0;

  nov28PreahThongRawUrls.forEach((src) => {
    combined.push({
      id: indexCounter,
      src,
      category: 'preah-thong',
      isDrone: false,
      originalIndex: indexCounter++,
      alt: `28 Nov 2026 Preah Thong Holding Neang Neak's Sbai Photo ${indexCounter}`
    });
  });

  nov28RawUrls.forEach((src) => {
    combined.push({
      id: indexCounter,
      src,
      category: 'wedding',
      isDrone: false,
      originalIndex: indexCounter++,
      alt: `28 Nov 2026 Grand Wedding Photo ${indexCounter}`
    });
  });

  nov28SoatMonRawUrls.forEach((src) => {
    combined.push({
      id: indexCounter,
      src,
      category: 'soat-mon',
      isDrone: false,
      originalIndex: indexCounter++,
      alt: `28 Nov 2026 Buddhist Blessing Ceremony (Soat Mon) Photo ${indexCounter}`
    });
  });

  nov28KroungPealyRawUrls.forEach((src) => {
    combined.push({
      id: indexCounter,
      src,
      category: 'kroung-pealy',
      isDrone: false,
      originalIndex: indexCounter++,
      alt: `28 Nov 2026 Kroung Pealy Ceremony Photo ${indexCounter}`
    });
  });

  nov28GateOpeningRawUrls.forEach((src) => {
    combined.push({
      id: indexCounter,
      src,
      category: 'gate-opening',
      isDrone: false,
      originalIndex: indexCounter++,
      alt: `28 Nov 2026 Gate Opening Ceremony Photo ${indexCounter}`
    });
  });

  nov28PhkaSlaRawUrls.forEach((src) => {
    combined.push({
      id: indexCounter,
      src,
      category: 'phka-sla',
      isDrone: false,
      originalIndex: indexCounter++,
      alt: `28 Nov 2026 Phka Sla Ceremony Photo ${indexCounter}`
    });
  });

  nov28HairStylingRawUrls.forEach((src) => {
    combined.push({
      id: indexCounter,
      src,
      category: 'hair-styling',
      isDrone: false,
      originalIndex: indexCounter++,
      alt: `28 Nov 2026 Hair-Styling Ceremony Photo ${indexCounter}`
    });
  });

  return combined;
});

const jan012027RawUrls = getJan012027EventPhotos();
const jan012027BlessingMeta = [
  {
    captionKm: 'លោក ពេជ្រ ចិត្រា និង លោកស្រី ច័ន្ទ ដាវី',
    roleKm: 'ស្ថាបនិក & ប្រធានក្រុមប្រឹក្សាភិបាល • សហស្ថាបនិក & អគ្គនាយិកា',
    captionEn: 'Mr. Pich Chetra & Mrs. Chan Davy',
    roleEn: 'Founder & Chairman • Co-Founder & President'
  },
  {
    captionKm: 'អ្នកស្រី ឌុច លីនដា',
    roleKm: 'អគ្គលេខា និងអ្នកនាំពាក្យ',
    captionEn: 'Mrs. Duch Linda',
    roleEn: 'Secretary General & Spokesperson'
  },
  {
    captionKm: 'លោកស្រី ស៊ុំ ស៊ីណែត',
    roleKm: 'សមាជិកក្រុមប្រឹក្សាភិបាល',
    captionEn: 'Mrs. Sum Sinet',
    roleEn: 'Board Member'
  },
  {
    captionKm: 'លោកស្រី ពុធ មរកត',
    roleKm: 'នាយិកាអភិវឌ្ឍន៍សហគមន៍',
    captionEn: 'Mrs. Puth Morokot',
    roleEn: 'Director of Community Development'
  },
  {
    captionKm: 'លោកជំទាវ ឌី រដ្ឋា',
    roleKm: 'សមាជិកក្រុមប្រឹក្សាភិបាល និងនាយិកាប្រតិបត្តិ',
    captionEn: 'Lok Chumteav Dy Ratha',
    roleEn: 'Board Member & Executive Director'
  },
  {
    captionKm: 'សារីបុត្រ ចរិយា',
    roleKm: 'សមាជិកក្រុមប្រឹក្សាភិបាល និងទីប្រឹក្សាច្បាប់',
    captionEn: 'Mrs. Saryboth Chariya',
    roleEn: 'Board Member & Legal Advisor'
  },
  {
    captionKm: 'លោកជំទាវ ចាន់ ភារី',
    roleKm: 'ប្រធានសមាគមសហគ្រិនស្ត្រីកម្ពុជា',
    captionEn: 'Lok Chumteav Chan Pheary',
    roleEn: 'President of Cambodia Women Entrepreneurs Association (CWEA)'
  }
];
const dec31RawUrls = getDec31EventPhotos();
const dec27RawUrls = getDec27EventPhotos();
const dec24RawUrls = getDec24EventPhotos();
const dec21RawUrls = getDec21EventPhotos();
const dec17RawUrls = getDec17EventPhotos();
const dec05RawUrls = getDec05EventPhotos();
const dec03RawUrls = getDec03EventPhotos();
const dec02RawUrls = getDec02EventPhotos();
const nov24RawUrls = getNov24EventPhotos();
const nov23RawUrls = getNov23EventPhotos();
const nov22RawUrls = getNov22EventPhotos();
const nov17RawUrls = getNov17EventPhotos();
const nov16RawUrls = getNov16EventPhotos();
const nov15RawUrls = getNov15EventPhotos();
const nov14RawUrls = getNov14EventPhotos();
const nov12RawUrls = getNov12EventPhotos();
const nov07RawUrls = getNov07EventPhotos();
const nov03RawUrls = getTodayEventPhotos();
const nov01RawUrls = getMainEventPhotos();
const sep25RawUrls = getSep25EventPhotos();

const eventsList = computed(() => [
  {
    id: '01-jan-2027',
    dateLabel: lang.value === 'km' ? '០១ មករា ២០២៧ (ថ្មី)' : '01 January 2027 (Latest)',
    tabLabel: lang.value === 'km' ? '០១ មករា ២០២៧' : '01 Jan 2027',
    tabBadge: lang.value === 'km' ? 'ឆ្នាំថ្មី ២០២៧' : 'New Year 2027',
    title: lang.value === 'km'
      ? 'ជូនពរឆ្នាំថ្មី ២០២៧ ! — សុខភាពល្អបរិបូរណ៍ សុភមង្គល វិបុលសុខ និងជោគជ័យគ្រប់ភារកិច្ច'
      : 'Happy New Year 2027! — Wishing You Abundant Health, Happiness, Prosperity & Success',
    desc: lang.value === 'km'
      ? `ជូនពរឆ្នាំថ្មី ២០២៧ !\n\nក្នុងឱកាសដ៏មង្គលសួស្តីនៃឆ្នាំថ្មី ឆ្នាំសកល ២០២៧ យើងខ្ញុំតំណាងឱ្យ គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា សូមគោរពជូនពរជ័យ សិរីមង្គល វិបុលសុខ មហាប្រសើរ ជូនចំពោះថ្នាក់ដឹកនាំ ស្ថាបនិក សមាជិកក្រុមប្រឹក្សាភិបាល ទីប្រឹក្សា ដៃគូសហការ និងសមាជិក សមាជិកាទាំងអស់ ព្រមទាំងក្រុមគ្រួសារ សូមប្រកបដោយសុខភាពល្អបរិបូរណ៍ សុភមង្គល វិបុលសុខ និងជោគជ័យត្រចះត្រចង់គ្រប់ភារកិច្ច។\n\nសូមឱ្យឆ្នាំថ្មី ២០២៧ នាំមកនូវថាមពលថ្មី ឱកាសថ្មីៗ និងសមិទ្ធផលដ៏ត្រចះត្រចង់ ដើម្បីរួមចំណែកលើកកម្ពស់សុខដុមរមនាក្នុងជីវិត គ្រួសារ និងសង្គមជាតិ។\n\nគូព្រេងព្រឹទ្ធ – សុខដុមរមនាក្នុងជីវិត\nKouPrenGPret – Harmony in Life`
      : `Happy New Year 2027!\n\nOn the joyous occasion of New Year 2027, KouPrenGPret – Harmony Development Center extends our warmest wishes and heartfelt blessings to our Founders, Chairman, President, Board of Directors, Advisors, valued partners, and beloved members, along with their families, for abundant health, happiness, prosperity, and resounding success in every endeavor.\n\nMay the New Year 2027 bring renewed energy, inspiring opportunities, and remarkable achievements as we continue promoting harmony in life, families, and society.\n\nKouPrenGPret – Harmony in Life`,
    photos: jan012027RawUrls.map((src, index) => {
      const meta = jan012027BlessingMeta[index] || {
        captionKm: `សារជូនពរឆ្នាំថ្មី ២០២៧ #${index + 1}`,
        roleKm: 'គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា',
        captionEn: `Happy New Year 2027 Blessing #${index + 1}`,
        roleEn: 'KouPrenGPret Harmony Development Center'
      };
      return {
        id: index,
        src,
        isDrone: false,
        originalIndex: index,
        captionKm: meta.captionKm,
        roleKm: meta.roleKm,
        captionEn: meta.captionEn,
        roleEn: meta.roleEn,
        alt: `Happy New Year 2027 Blessing Poster ${index + 1} - ${meta.captionEn}`
      };
    }),
    isBlessingGallery: true,
    hasCategories: false,
    hasVideo: false
  },
  {
    id: '31-dec-2026',
    dateLabel: lang.value === 'km' ? '៣១ ធ្នូ ២០២៦' : '31 December 2026',
    tabLabel: lang.value === 'km' ? '៣១ ធ្នូ ២០២៦' : '31 Dec 2026',
    tabBadge: 'Brand Leadership 2027',
    title: lang.value === 'km'
      ? 'BRAND LEADERSHIP 2027 — ពីផលិតផលខ្មែរ ឆ្ពោះទៅម៉ាកយីហោសកល (From Khmer Products to Global Brands)'
      : 'BRAND LEADERSHIP 2027 — From Khmer Products to Global Brands',
    desc: lang.value === 'km'
      ? `BRAND LEADERSHIP 2027 — ពីផលិតផលខ្មែរ ឆ្ពោះទៅម៉ាកយីហោសកល (From Khmer Products to Global Brands)\nកសាងម៉ាកយីហោកម្ពុជាសម្រាប់ពិភពលោក (Building Cambodian Brands for the World)\n\nគូព្រេងព្រឹទ្ធ – មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (KouPrenGPret – Harmony Development Center) មានមោទនភាពសូមប្រកាសអំពីកម្មវិធីដ៏ធំប្រចាំឆ្នាំ «BRAND LEADERSHIP 2027» ក្រោមមូលបទ «ពីផលិតផលខ្មែរ ឆ្ពោះទៅម៉ាកយីហោសកល — កសាងម៉ាកយីហោកម្ពុជាសម្រាប់ពិភពលោក» ដែលនឹងប្រព្រឹត្តទៅនៅ កោះស្លាកែតស្ទូឌីយោ (Koh Slaket Studios)។\n\nកម្មវិធីនេះត្រូវបានរៀបចំឡើងក្នុងគោលបំណងជំរុញ និងលើកកម្ពស់សមត្ថភាពភាពជាអ្នកដឹកនាំម៉ាកយីហោ សហគ្រិនភាព និងការកសាងគុណតម្លៃផលិតផលខ្មែរ ឱ្យឈានឆ្ពោះទៅកាន់ស្តង់ដារ និងទីផ្សារអន្តរជាតិ ដោយរួមបញ្ចូលនូវអត្តសញ្ញាណជាតិ នវានុវត្តន៍ គុណភាព និងការអភិវឌ្ឍប្រកបដោយសុខដុមរមនា និងចីរភាព។\n\n✨ ចាប់បើកទទួលចុះឈ្មោះឆាប់ៗនេះ (REGISTRATION OPENS SOON)\n🏛️ រៀបចំដោយ៖ គូព្រេងព្រឹទ្ធ – មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (KouPrenGPret – Harmony Development Center)\n📍 ទីតាំង៖ កោះស្លាកែតស្ទូឌីយោ (Koh Slaket Studios)\n\nKouPrenGPret – Harmony in Life\nគូព្រេងព្រឹទ្ធ សុខដុមរមនាក្នុងជីវិត`
      : `BRAND LEADERSHIP 2027 — From Khmer Products to Global Brands\nBuilding Cambodian Brands for the World\n\nKouPrenGPret – Harmony Development Center is proud to announce BRAND LEADERSHIP 2027 under the theme “From Khmer Products to Global Brands — Building Cambodian Brands for the World,” to be hosted at Koh Slaket Studios.\n\nThis flagship initiative is designed to empower Cambodian entrepreneurs, producers, and business leaders with strategic brand leadership, global positioning, and sustainable value creation—elevating authentic Khmer products into competitive, trusted brands on the world stage.\n\n✨ REGISTRATION OPENS SOON\n🏛️ Organized by: KouPrenGPret – Harmony Development Center\n📍 Venue: Koh Slaket Studios\n\nKouPrenGPret – Harmony in Life`,
    photos: dec31RawUrls.map((src, index) => ({
      id: index,
      src,
      isDrone: false,
      originalIndex: index,
      alt: `BRAND LEADERSHIP 2027 — From Khmer Products to Global Brands Poster ${index + 1}`
    })),
    hasCategories: false,
    hasVideo: false
  },
  {
    id: '27-dec-2026',
    dateLabel: lang.value === 'km' ? '២៧ ធ្នូ ២០២៦' : '27 December 2026',
    tabLabel: lang.value === 'km' ? '២៧ ធ្នូ ២០២៦' : '27 Dec 2026',
    tabBadge: lang.value === 'km' ? 'កិច្ចប្រជុំ BOD' : 'BOD Meeting',
    title: lang.value === 'km'
      ? 'កិច្ចប្រជុំក្រុមប្រឹក្សាភិបាល KouPrenGPret ស្តីពីការពិនិត្យវឌ្ឍនភាពការងារឆ្នាំ២០២៦ និងការកំណត់ទិសដៅយុទ្ធសាស្ត្រឆ្នាំ២០២៧'
      : 'KouPrenGPret Board of Directors Meeting — On the 2026 Progress Review and 2027 Strategic Direction',
    desc: lang.value === 'km'
      ? `ពីទិសដៅយុទ្ធសាស្ត្រ ឆ្ពោះទៅរកការអនុវត្តប្រកបដោយប្រសិទ្ធភាព និងលទ្ធផលជាក់ស្តែង\n\nនារសៀលថ្ងៃអាទិត្យ ទី២៧ ខែធ្នូ ឆ្នាំ២០២៦ វេលាម៉ោង ៣:៣០ នាទីរសៀល KouPrenGPret បានរៀបចំកិច្ចប្រជុំក្រុមប្រឹក្សាភិបាល នៅសាលសុខដុមរមនា នៃកោះស្លាកែតស្ទូឌីយោ ក្រោមការដឹកនាំរបស់លោក ពេជ្រ ចិត្រា ស្ថាបនិក និងប្រធានក្រុមប្រឹក្សាភិបាល ដោយមានវត្តមានចូលរួមពីសមាជិកក្រុមប្រឹក្សាភិបាលគ្រប់ៗរូប។\n\nកិច្ចប្រជុំនេះមានគោលបំណងពិនិត្យឡើងវិញនូវវឌ្ឍនភាព សមិទ្ធផល បទពិសោធន៍ និងបញ្ហាប្រឈមនានាក្នុងឆ្នាំ២០២៦ ព្រមទាំងពិភាក្សាកំណត់ទិសដៅយុទ្ធសាស្ត្រ និងអាទិភាពការងារសម្រាប់ឆ្នាំ២០២៧ ដោយផ្អែកលើគោលដៅ គោលការណ៍ និងទិសដៅអភិវឌ្ឍន៍របស់ KouPrenGPret។\n\nតាមរយៈការពិភាក្សា ក្រុមប្រឹក្សាភិបាលបានផ្តោតលើការបន្តពង្រឹងមូលដ្ឋានការងារ និងការរៀបចំផែនការអនុវត្តឱ្យកាន់តែមានភាពច្បាស់លាស់។ ចាប់ពីខែមករា ឆ្នាំ២០២៧ តទៅ ទិសដៅយុទ្ធសាស្ត្រនឹងត្រូវបម្លែងទៅជាផែនការប្រតិបត្តិការ ដែលមានការកំណត់គោលដៅ អាទិភាព សកម្មភាព ទំនួលខុសត្រូវ កាលកំណត់ និងសូចនាករវាស់វែងលទ្ធផល ព្រមទាំងមានយន្តការតាមដាន និងវាយតម្លៃការអនុវត្តជាបន្តបន្ទាប់។\n\nដើម្បីធានាបាននូវភាពស្របគ្នារវាងទិសដៅយុទ្ធសាស្ត្រ និងផែនការប្រតិបត្តិការ ព្រមទាំងប្រសិទ្ធភាពនៃការអនុវត្ត ផែនការនឹងត្រូវរៀបចំជាកម្រិតប្រចាំខែ ប្រចាំត្រីមាស និងប្រចាំឆ្នាំ ដោយមានការកំណត់អាទិភាព និងការត្រួតពិនិត្យវឌ្ឍនភាពជាបន្តបន្ទាប់។\n\nជាមួយគ្នានេះ កិច្ចប្រជុំក៏បានពិភាក្សាអំពីការពង្រឹងកិច្ចសហប្រតិបត្តិការ ការពង្រីកភាពជាដៃគូ និងការកៀរគរធនធាន ការគាំទ្រ និងការចូលរួមពីដៃគូពាក់ព័ន្ធ និងអ្នកមានសក្តានុពល ដើម្បីរួមចំណែកជំរុញការអភិវឌ្ឍសមត្ថភាពបុគ្គល ការរីកចម្រើនក្នុងអាជីព ទំនាក់ទំនងគូស្វាមីភរិយា សុខុមាលភាពគ្រួសារ និងការចូលរួមអភិវឌ្ឍសង្គម ស្របតាមគោលបំណង និងបេសកកម្មរបស់ KouPrenGPret។\n\nកិច្ចប្រជុំបានបញ្ចប់ទៅប្រកបដោយបរិយាកាសនៃការយោគយល់គ្នា ការផ្លាស់ប្តូរទស្សនៈប្រកបដោយស្ថាបនា និងការឯកភាពលើទិសដៅយុទ្ធសាស្ត្ររួម។ សមាជិកក្រុមប្រឹក្សាភិបាលបានបង្ហាញនូវស្មារតីសាមគ្គីភាព ការទទួលខុសត្រូវ និងការប្តេជ្ញាចិត្តរួម ក្នុងការរួមចំណែកជំរុញបេសកកម្ម និងការអភិវឌ្ឍរបស់ KouPrenGPret ឱ្យកាន់តែរីកចម្រើន និងមានប្រសិទ្ធភាពខ្ពស់។\n\nKouPrenGPret\nHarmony in Life\nសុខដុមរមនាក្នុងជីវិត`
      : `From Strategic Direction to Effective Execution and Tangible Results\n\nOn the afternoon of Sunday, December 27, 2026, at 3:30 PM, KouPrenGPret held its Board of Directors meeting at Harmony Hall, Koh Slaket Studios. The meeting was chaired by Mr. Pich Chetra, Founder and Chairman of the Board, with all board members in attendance.\n\nThe meeting aimed to review the progress, achievements, experiences, and challenges of 2026, while also discussing and setting strategic directions and work priorities for 2027 based on KouPrenGPret’s goals, principles, and development roadmap.\n\nDuring the discussions, the Board focused on continuing to strengthen the organization's foundation and creating clearer implementation plans. Starting in January 2027, these strategic directions will be translated into operational plans that define clear objectives, priorities, activities, responsibilities, timelines, and key performance indicators, along with ongoing monitoring and evaluation mechanisms.\n\nTo ensure alignment between strategic direction and operational plans—as well as effective execution—the plans will be organized on a monthly, quarterly, and annual basis, with clear priorities and continuous progress reviews.\n\nIn addition, the meeting discussed strengthening cooperation, expanding partnerships, and mobilizing resources, support, and participation from relevant partners and potential stakeholders. These efforts aim to promote personal development, career growth, marital relationships, family well-being, and social development, in line with KouPrenGPret’s purpose and mission.\n\nThe meeting concluded in an atmosphere of mutual understanding, constructive exchange of views, and agreement on a shared strategic direction. All board members demonstrated solidarity, responsibility, and a shared commitment to advancing KouPrenGPret’s mission and growth even more effectively.\n\nKouPrenGPret\nHarmony in Life`,
    photos: dec27RawUrls.map((src, index) => ({
      id: index,
      src,
      isDrone: false,
      originalIndex: index,
      alt: `27 Dec 2026 KouPrenGPret Board of Directors Meeting Photo ${index + 1}`
    })),
    hasCategories: false,
    hasVideo: false
  },
  {
    id: '24-dec-2026',
    dateLabel: lang.value === 'km' ? '២៤ ធ្នូ ២០២៦' : '24 December 2026',
    tabLabel: lang.value === 'km' ? '២៤ ធ្នូ ២០២៦' : '24 Dec 2026',
    tabBadge: lang.value === 'km' ? 'អនុស្សរណៈ CWEA' : 'CWEA MOU',
    title: lang.value === 'km'
      ? 'CWEA និង KouPrenGPret រួមគ្នាលើកកម្ពស់សហគ្រិនភាពស្ត្រី និងពង្រឹងសុខដុមរមនាក្នុងគ្រួសារ'
      : 'CWEA and KouPrenGPret Partner to Promote Women’s Entrepreneurship and Strengthen Family Harmony',
    desc: lang.value === 'km'
      ? `ភាពជាដៃគូយុទ្ធសាស្ត្ររយៈពេល ៣ ឆ្នាំ ដើម្បីភ្ជាប់ការរីកចម្រើនផ្នែកសេដ្ឋកិច្ច និងភាពជាអ្នកដឹកនាំរបស់ស្ត្រី ជាមួយការអភិវឌ្ឍមនុស្ស ទំនាក់ទំនងគ្រួសារ និងគុណភាពជីវិតប្រកបដោយចីរភាព។\n\n📅 កាលបរិច្ឆេទ៖ ថ្ងៃទី២៤ ខែធ្នូ ឆ្នាំ២០២៦\n\nកោះស្លាកែត ស្ទូឌីយោ – សមាគមសហគ្រិនស្ត្រីកម្ពុជា (CWEA) និង KouPrenGPret មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា បានបង្កើតភាពជាដៃគូសហប្រតិបត្តិការរយៈពេល ៣ ឆ្នាំ ដើម្បីរួមចំណែកលើកកម្ពស់សហគ្រិនភាព ភាពជាអ្នកដឹកនាំ និងសមត្ថភាពវិជ្ជាជីវៈរបស់ស្ត្រី ព្រមទាំងជំរុញការអភិវឌ្ឍខ្លួន ទំនាក់ទំនងល្អក្នុងគ្រួសារ និងតុល្យភាពប្រកបដោយចីរភាពរវាងអាជីវកម្ម ការងារ និងជីវិតផ្ទាល់ខ្លួន។\n\nភាពជាដៃគូនេះ គឺជាការរួមបញ្ចូលចំណុចខ្លាំង និងជំនាញស្នូលរបស់ស្ថាប័នទាំងពីរ ដោយ CWEA នាំមកនូវបណ្តាញសហគ្រិនស្ត្រី បទពិសោធន៍ និងឱកាសក្នុងការអភិវឌ្ឍអាជីវកម្ម ខណៈដែល KouPrenGPret រួមចំណែកតាមរយៈជំនាញ និងបទពិសោធន៍លើការអភិវឌ្ឍមនុស្ស ទំនាក់ទំនងគូស្វាមីភរិយា សុខុមាលភាពគ្រួសារ និងការកសាងសុខដុមរមនាក្នុងជីវិត។\n\nតាមរយៈការរួមបញ្ចូលធនធាន ចំណេះដឹង បទពិសោធន៍ និងបណ្តាញរបស់ស្ថាប័នទាំងពីរ កិច្ចសហប្រតិបត្តិការនេះនឹងបង្កើតឱកាសឱ្យសមាជិកទទួលបានការអភិវឌ្ឍកាន់តែទូលំទូលាយ តាមរយៈវគ្គបណ្តុះបណ្តាល សិក្ខាសាលា ការប្រឹក្សា ការណែនាំ ការតភ្ជាប់បណ្តាញអាជីវកម្ម និងវេទិកាចែករំលែកបទពិសោធន៍។\n\nអ្វីដែលសំខាន់ជាងនេះ គឺភាពជាដៃគូនេះផ្តល់នូវទស្សនៈថ្មីមួយចំពោះការអភិវឌ្ឍស្ត្រី ដោយមិនបែងចែកភាពជោគជ័យក្នុងអាជីពចេញពីគុណភាពជីវិតផ្ទាល់ខ្លួនឡើយ។ ពោលគឺ ការរីកចម្រើនផ្នែកសេដ្ឋកិច្ច និងវិជ្ជាជីវៈរបស់ស្ត្រី គួរតែដើរទន្ទឹមនឹងសុខុមាលភាពផ្លូវកាយ ផ្លូវចិត្ត ទំនាក់ទំនងគូស្វាមីភរិយា និងស្ថិរភាពគ្រួសារ។\n\nដូច្នេះ កម្មវិធីរួមនឹងផ្តោតលើជំនាញអាជីវកម្មជាក់ស្តែង ដូចជា ភាពជាអ្នកដឹកនាំ ការគ្រប់គ្រង នវានុវត្តន៍ និងការតភ្ជាប់ទីផ្សារ ព្រមជាមួយការពង្រឹងការប្រាស្រ័យទាក់ទង ការយោគយល់គ្នា សីលធម៌ គុណធម៌ សុខុមាលភាព និងគុណភាពជីវិត។\n\nលោកស្រី ច័ន្ទ ដាវី សហស្ថាបនិក និងអគ្គនាយិកា KouPrenGPret បានមានប្រសាសន៍ថា៖\n\n«យើងជឿជាក់ថា ភាពជោគជ័យដ៏មានតម្លៃរបស់ស្ត្រី មិនគួរត្រូវបានវាស់វែងត្រឹមតែការរីកចម្រើនក្នុងអាជីវកម្ម ឬអាជីពប៉ុណ្ណោះទេ ប៉ុន្តែត្រូវរួមបញ្ចូលទាំងសុខុមាលភាពផ្ទាល់ខ្លួន ទំនាក់ទំនងគូស្វាមីភរិយា និងគ្រួសារដែលមានសុខដុមរមនាផងដែរ។\n\nតាមរយៈភាពជាដៃគូនេះ KouPrenGPret មានបំណងចូលរួមបំពេញបន្ថែមលើការអភិវឌ្ឍសហគ្រិនភាព និងភាពជាអ្នកដឹកនាំរបស់ស្ត្រី ដោយនាំយកទស្សនៈនៃការអភិវឌ្ឍមនុស្ស និងសុខដុមរមនាក្នុងជីវិតមកភ្ជាប់ជាមួយគ្នា ដើម្បីឱ្យស្ត្រីអាចរីកចម្រើនក្នុងអាជីព មានទំនាក់ទំនងល្អ និងកសាងគ្រួសារដែលមានភាពរឹងមាំ និងសុខដុមរមនា»។\n\nលោកជំទាវ ចាន់ ភារី ប្រធានសមាគមសហគ្រិនស្ត្រីកម្ពុជា (CWEA) បានមានប្រសាសន៍ថា៖\n\n«CWEA ប្តេជ្ញាពង្រីកចំណេះដឹង បណ្តាញ និងឱកាស ដើម្បីជួយឱ្យសហគ្រិនស្ត្រីកម្ពុជាអាចពង្រឹងសមត្ថភាព ដឹកនាំ និងពង្រីកអាជីវកម្មរបស់ខ្លួន។ កិច្ចសហប្រតិបត្តិការជាមួយ KouPrenGPret នឹងជួយពង្រីកវិសាលភាពនៃការគាំទ្រសមាជិកឱ្យកាន់តែគ្រប់ជ្រុងជ្រោយ ដោយមិនត្រឹមតែផ្តោតលើភាពជោគជ័យក្នុងអាជីវកម្មទេ ប៉ុន្តែថែមទាំងលើការអភិវឌ្ឍខ្លួន សុខុមាលភាព និងជីវិតគ្រួសារផងដែរ។\n\nយើងរំពឹងថា ភាពជាដៃគូនេះនឹងក្លាយជាវេទិកានៃការរៀនសូត្រ ការចែករំលែក និងការបង្កើតឱកាសថ្មីៗ ដែលផ្តល់អត្ថប្រយោជន៍ជាក់ស្តែងដល់សមាជិក និងចូលរួមចំណែកដល់ការរីកចម្រើនរបស់សហគ្រិនស្ត្រីកម្ពុជាប្រកបដោយចីរភាព»។\n\nលទ្ធផលសំខាន់ៗដែលកិច្ចសហប្រតិបត្តិការនឹងផ្តល់ជូន\n\n- វគ្គបណ្តុះបណ្តាល និងសិក្ខាសាលាស្តីពីសហគ្រិនភាព ភាពជាអ្នកដឹកនាំ ការគ្រប់គ្រងអាជីវកម្ម និងការអភិវឌ្ឍវិជ្ជាជីវៈ។\n- កម្មវិធីអភិវឌ្ឍខ្លួន ទំនាក់ទំនងគូស្វាមីភរិយា សុខុមាលភាពគ្រួសារ និងតុល្យភាពរវាងការងារ អាជីវកម្ម និងជីវិតផ្ទាល់ខ្លួន។\n- ការប្រឹក្សា ការណែនាំ និងការចែករំលែកបទពិសោធន៍ពីអ្នកជំនាញ និងអ្នកមានបទពិសោធន៍។\n- ការតភ្ជាប់បណ្តាញអាជីវកម្ម ការផ្គូផ្គងដៃគូ ការស្វែងរកទីផ្សារ និងការជំរុញកិច្ចសហការរវាងសហគ្រិនស្ត្រី។\n- កម្មវិធីរួមដែលភ្ជាប់ភាពជោគជ័យក្នុងអាជីព និងអាជីវកម្ម ជាមួយការកសាងគ្រួសារដែលមានសុខុមាលភាព និងសុខដុមរមនា។\n- ឱកាសចូលរួម និងអត្ថប្រយោជន៍ពិសេសតាមការព្រមព្រៀង សម្រាប់សមាជិក CWEA ក្នុងកម្មវិធី និងសេវាកម្មដែលមានលក្ខណៈសម្បត្តិគ្រប់គ្រាន់។\n\nភាពជាដៃគូរវាង CWEA និង KouPrenGPret មិនមែនគ្រាន់តែជាការរួមគ្នាអនុវត្តសកម្មភាពនោះទេ ប៉ុន្តែជាការភ្ជាប់កម្លាំង និងចក្ខុវិស័យ ដើម្បីបង្កើតគុណតម្លៃរួម និងការផ្លាស់ប្តូរជាវិជ្ជមានក្នុងជីវិតស្ត្រី គ្រួសារ និងសង្គម។\n\nតាមរយៈការប្តេជ្ញាចិត្តរួមនេះ ស្ថាប័នទាំងពីររំពឹងថានឹងចូលរួមកសាងស្ត្រីដែលមានសមត្ថភាព មានភាពជឿជាក់ មានសុខុមាលភាព និងអាចបន្តរីកចម្រើនទាំងក្នុងអាជីព និងជីវិតគ្រួសារ ប្រកបដោយសុខដុមរមនា និងនិរន្តរភាព។`
      : `A 3-year strategic partnership connecting women’s economic growth and leadership with human development, family relationships, and sustainable quality of life.\n\n📅 Date: December 24, 2026\n\nKoh Slaket Studios – The Cambodia Women Entrepreneurs Association (CWEA) and KouPrenGPret, a Harmony Development Center, have established a 3-year strategic partnership to promote women’s entrepreneurship, leadership, and professional capacity, while fostering personal development, healthy family relationships, and a sustainable balance between business, work, and personal life.\n\nThis partnership combines the core strengths and expertise of both institutions. CWEA brings its network of women entrepreneurs, experience, and business development opportunities, while KouPrenGPret contributes its expertise and experience in human development, marital relationships, family well-being, and building harmony in life.\n\nBy integrating the resources, knowledge, experience, and networks of both organizations, this collaboration will provide members with broader development opportunities through training courses, workshops, counseling, mentorship, business networking, and experience-sharing forums.\n\nMore importantly, this partnership introduces a fresh perspective on women’s development by not separating professional success from personal quality of life. Women’s economic and professional growth should go hand in hand with physical and mental well-being, healthy spousal relationships, and family stability.\n\nAccordingly, the joint programs will focus on practical business skills—such as leadership, management, innovation, and market linkage—alongside strengthening communication, mutual understanding, ethics, virtues, well-being, and overall quality of life.\n\nMrs. Chan Davy, Co-founder and President of KouPrenGPret, stated:\n\n“We believe that meaningful success for women should not be measured solely by business or career growth, but must also encompass personal well-being, spousal relationships, and a harmonious family.\n\nThrough this partnership, KouPrenGPret aims to complement the development of women’s entrepreneurship and leadership by integrating human development and life harmony, enabling women to thrive in their careers, build strong relationships, and cultivate resilient, harmonious families.”\n\nLok Chumteav Chan Pheary, President of the Cambodia Women Entrepreneurs Association (CWEA), stated:\n\n“CWEA is committed to expanding knowledge, networks, and opportunities to help Cambodian women entrepreneurs strengthen their capacity, lead, and grow their businesses. Collaborating with KouPrenGPret will broaden the scope of our member support to be more holistic—focusing not only on business success, but also on personal growth, well-being, and family life.\n\nWe expect this partnership to become a platform for learning, sharing, and creating new opportunities that deliver tangible benefits to our members and contribute to the sustainable growth of Cambodian women entrepreneurs.”\n\nKey Deliverables of the Collaboration\n\n- Training courses and workshops on entrepreneurship, leadership, business management, and professional development.\n- Programs on personal development, marital relationships, family well-being, and work-life-business balance.\n- Counseling, mentorship, and experience-sharing sessions led by experts and seasoned practitioners.\n- Business networking, partner matching, market exploration, and fostering collaboration among women entrepreneurs.\n- Joint programs connecting career and business success with building healthy, harmonious families.\n- Participation opportunities and special mutually agreed benefits for CWEA members in eligible programs and services.\n\nThe partnership between CWEA and KouPrenGPret is not merely about co-implementing activities; it is about uniting strengths and visions to create shared value and positive change in the lives of women, families, and society.\n\nThrough this shared commitment, both institutions aim to help build capable, confident, and thriving women who can continue to grow both professionally and personally in harmony and sustainability.`,
    photos: dec24RawUrls.map((src, index) => ({
      id: index,
      src,
      isDrone: false,
      originalIndex: index,
      alt: `24 Dec 2026 CWEA and KouPrenGPret Strategic Partnership MOU Photo ${index + 1}`
    })),
    hasCategories: false,
    hasVideo: false
  },
  {
    id: '21-dec-2026',
    dateLabel: lang.value === 'km' ? '២១ ធ្នូ ២០២៦' : '21 December 2026',
    tabLabel: lang.value === 'km' ? '២១ ធ្នូ ២០២៦' : '21 Dec 2026',
    tabBadge: lang.value === 'km' ? 'សហគ្រិនស្ត្រីកម្ពុជា' : 'Women Leaders',
    title: lang.value === 'km'
      ? 'គូព្រេងព្រឹទ្ធ ចូលរួមក្នុងពិធីសំណេះសំណាលជាមួយស្ត្រីជាថ្នាក់ដឹកនាំក្នុងវិស័យធុរកិច្ច និងសហគ្រិនស្ត្រីកម្ពុជា ក្រោមអធិបតីភាពដ៏ខ្ពង់ខ្ពស់របស់ សម្តេចអគ្គមហាសេនាបតីតេជោ ហ៊ុន សែន'
      : 'KouPrenGPret Participates in a Gathering with Female Business Leaders and Women Entrepreneurs of Cambodia, Presided Over by Samdech Akka Moha Sena Padei Techo Hun Sen',
    desc: lang.value === 'km'
      ? `នាព្រឹកថ្ងៃចន្ទ ទី២១ ខែធ្នូ ឆ្នាំ២០២៦ លោកស្រី ច័ន្ទ ដាវី អគ្គនាយិកា គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា ព្រមទាំងសមាជិកក្រុមប្រឹក្សាភិបាល និងសមាជិក គូព្រេងព្រឹទ្ធ ជាច្រើនរូប បានអញ្ជើញចូលរួមក្នុងពិធីសំណេះសំណាលជាមួយស្ត្រីជាថ្នាក់ដឹកនាំក្នុងវិស័យធុរកិច្ច និងសហគ្រិនស្ត្រីកម្ពុជា ក្រោមអធិបតីភាពដ៏ខ្ពង់ខ្ពស់របស់ សម្តេចអគ្គមហាសេនាបតីតេជោ ហ៊ុន សែន ប្រធានព្រឹទ្ធសភានៃព្រះរាជាណាចក្រកម្ពុជា នៅវិមានសាមគ្គីភាព រាជធានីភ្នំពេញ។\n\nការចូលរួមនេះ ឆ្លុះបញ្ចាំងពីស្មារតីសាមគ្គីភាព និងការចូលរួមយ៉ាងសកម្មរបស់ គូព្រេងព្រឹទ្ធ ក្នុងកិច្ចការសង្គម ព្រមទាំងការគាំទ្រ និងលើកកម្ពស់តួនាទីស្ត្រីក្នុងភាពជាអ្នកដឹកនាំ វិស័យធុរកិច្ច និងការអភិវឌ្ឍសង្គមជាតិ។\n\nគូព្រេងព្រឹទ្ធ តែងតែផ្តល់តម្លៃដល់ការចូលរួមរបស់សមាជិកគ្រប់រូប ក្នុងការរួមចំណែកដល់សកម្មភាពសង្គម និងការកសាងបណ្តាញសហការគ្នា ដោយជឿជាក់ថា កម្លាំងសាមគ្គីភាព ការគាំទ្រគ្នាទៅវិញទៅមក និងការចែករំលែកសមត្ថភាពរបស់ស្ត្រី គឺជាកត្តាសំខាន់ក្នុងការពង្រឹងភាពរឹងមាំរបស់ស្ត្រីកម្ពុជា និងជំរុញការអភិវឌ្ឍសង្គមឱ្យកាន់តែប្រសើរឡើង។\n\nKouPrenGPret – Harmony in Life\nគូព្រេងព្រឹទ្ធ  សុខដុមរមនាក្នុងជីវិត`
      : `On the morning of Monday, December 21, 2026, Mrs. Chan Davy, Co-Founder and President of KouPrenGPret – Harmony Development Center, along with board members and numerous KouPrenGPret members, attended a gathering with female business leaders and women entrepreneurs of Cambodia. The event was held under the high presidency of Samdech Akka Moha Sena Padei Techo Hun Sen, President of the Senate of the Kingdom of Cambodia, at the Solidarity Palace in Phnom Penh.\n\nThis participation reflects KouPrenGPret’s spirit of solidarity and active engagement in social affairs, as well as its commitment to supporting and promoting the role of women in leadership, business, and national social development.\n\nKouPrenGPret always values the participation of every member in contributing to social activities and building collaborative networks. We firmly believe that the power of solidarity, mutual support, and the sharing of women's capabilities are key factors in strengthening Cambodian women and driving greater social development.\n\nKouPrenGPret – Harmony in Life`,
    photos: dec21RawUrls.map((src, index) => ({
      id: index,
      src,
      isDrone: false,
      originalIndex: index,
      alt: `21 Dec 2026 Gathering with Female Business Leaders & Women Entrepreneurs Photo ${index + 1}`
    })),
    hasCategories: false,
    hasVideo: false
  },
  {
    id: '17-dec-2026',
    dateLabel: lang.value === 'km' ? '១៧ ធ្នូ ២០២៦' : '17 December 2026',
    tabLabel: lang.value === 'km' ? '១៧ ធ្នូ ២០២៦' : '17 Dec 2026',
    tabBadge: lang.value === 'km' ? 'អាពាហ៍ពិពាហ៍គូព្រេងព្រឹទ្ធ' : 'KouPrenGPret Wedding',
    title: lang.value === 'km'
      ? '💍 អាពាហ៍ពិពាហ៍គូព្រេងព្រឹទ្ធ — អាពាហ៍ពិពាហ៍ខ្មែរ ថែសុភមង្គលគ្រួសារអស់មួយជីវិត!'
      : '💍 KouPrenGPret Wedding Services — A Timeless Khmer Wedding. A Lifetime of Family Happiness.',
    desc: lang.value === 'km'
      ? `💍 អាពាហ៍ពិពាហ៍គូព្រេងព្រឹទ្ធ\n\nអាពាហ៍ពិពាហ៍ខ្មែរ ថែសុភមង្គលគ្រួសារអស់មួយជីវិត!\n\nធូរចិត្ត សន្សំថវិកា តែទទួលបានសេវារៀបចំពិធីអាពាហ៍ពិពាហ៍ខ្មែរ ដ៏ពេញលេញ និងប្រកបដោយវិជ្ជាជីវៈ ចាប់ពីការត្រៀមរៀបចំរហូតដល់បញ្ចប់កម្មវិធី។\n\nរួមជាមួយទីតាំងដ៏វិសេសនៅ កោះស្លាកែត ស្ទូឌីយោ រមណីយដ្ឋានវប្បធម៌ និងធម្មជាតិដ៏ស្រស់ស្អាត មានបរិយាកាសបៃតង ស្រស់ស្រាយ និងផាសុកភាព ជាទីតាំងរៀបចំពិធីអាពាហ៍ពិពាហ៍ខ្មែរឈានមុខគេប្រចាំប្រទេសកម្ពុជា។\n\nលើសពីការផ្តល់សេវាកម្មក្នុងថ្ងៃមង្គលការ អ្នកក៏នឹងក្លាយជាសមាជិកដ៏មានតម្លៃនៃសហគមន៍គូព្រេងព្រឹទ្ធ ដែលបន្តបង្កើតទំនាក់ទំនងល្អ និងចំណងមិត្តភាពយូរអង្វែង។\n\n✨ កញ្ចប់រៀបចំពិធីអាពាហ៍ពិពាហ៍គ្រប់ជ្រុងជ្រោយ តម្លៃចាប់ពី $9,999 ឡើងទៅ។\n\n📞 099 656 566\n📩 ផ្ញើសារឥឡូវនេះ សម្រាប់ព័ត៌មានលម្អិត និងការកក់កញ្ចប់។`
      : `💍 KouPrenGPret Wedding Services\n\nA Timeless Khmer Wedding. A Lifetime of Family Happiness.\n\nEnjoy a seamless and stress-free wedding experience with our comprehensive and professional traditional Khmer wedding planning and coordination services, from the initial preparations through to the successful completion of your celebration.\n\nCelebrate your special day at Koh Slaket Studios, a leading cultural and nature resort in Cambodia, where traditional charm meets natural beauty, elegance, and comfort.\n\nBeyond your wedding day, you will become a valued member of the KouPrenGPret community, where meaningful connections and lasting relationships continue to grow.\n\n✨ Comprehensive Traditional Khmer Wedding Packages starting from USD 9,999.\n\n📞 099 656 566\n📩 Contact us today for package details and reservations.`,
    photos: dec17RawUrls.map((src, index) => ({
      id: index,
      src,
      isDrone: false,
      originalIndex: index,
      alt: `17 Dec 2026 KouPrenGPret Wedding Services Photo ${index + 1}`
    })),
    hasCategories: false,
    hasVideo: false
  },
  {
    id: '05-dec-2026',
    dateLabel: lang.value === 'km' ? '០៥ ធ្នូ ២០២៦' : '05 December 2026',
    tabLabel: lang.value === 'km' ? '០៥ ធ្នូ ២០២៦' : '05 Dec 2026',
    tabBadge: lang.value === 'km' ? 'ក្បួនដង្ហែផែនមេបា UNESCO' : 'UNESCO Meba Procession',
    title: lang.value === 'km'
      ? 'មោទនភាពជាតិខ្មែរ កិត្តិយសនៃការចូលរួម និងស្មារតីអភិរក្សមរតកវប្បធម៌ជាតិ។'
      : 'Khmer National Pride, the Honor of Participation, and a Commitment to Preserving Our Cultural Heritage.',
    desc: lang.value === 'km'
      ? `មោទនភាពជាតិខ្មែរ កិត្តិយសនៃការចូលរួម និងស្មារតីអភិរក្សមរតកវប្បធម៌ជាតិ។\n\nនាថ្ងៃទី៥ ខែធ្នូ ឆ្នាំ២០២៦ គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា មានកិត្តិយសចូលរួមក្នុងមហាព្រឹត្តិការណ៍អបអរសាទរ «អាពាហ៍ពិពាហ៍ខ្មែរ» ដែលត្រូវបានចុះក្នុងបញ្ជីបេតិកភណ្ឌវប្បធម៌អរូបីនៃមនុស្សជាតិរបស់ UNESCO តាមរយៈការអញ្ជើញដ៏ខ្ពង់ខ្ពស់ពីក្រសួងវប្បធម៌ និងវិចិត្រសិល្បៈ ដើម្បីចូលរួមក្នុងក្បួនដង្ហែផែនមេបា។\n\nការចូលរួមនេះ ស្របនឹងបេសកកម្ម និងសកម្មភាពរបស់គូព្រេងព្រឹទ្ធ ដែលបានផ្តួចផ្តើមរៀបចំកញ្ចប់អាពាហ៍ពិពាហ៍ខ្មែរបែបប្រពៃណី ដោយផ្តោតលើការលើកតម្កើង អភិរក្ស និងបន្តនូវទំនៀមទម្លាប់ ប្រពៃណី និងគុណតម្លៃដ៏ល្អផូរផង់នៃអាពាហ៍ពិពាហ៍ខ្មែរ ដែលបានបន្សល់ទុកពីបុរាណកាល រហូតដល់បច្ចុប្បន្ន និងបន្តជាកេរដំណែលដ៏មានតម្លៃសម្រាប់មនុស្សជំនាន់ក្រោយ។\n\nជាមួយគ្នានេះ គូព្រេងព្រឹទ្ធប្តេជ្ញាចិត្តក្នុងការភ្ជាប់តម្លៃប្រពៃណីខ្មែរទៅនឹងការកសាងជីវិតគូ និងគ្រួសារប្រកបដោយសេចក្តីស្រឡាញ់ ការយោគយល់ និងសុខដុមរមនា។\n\nថែរក្សាមរតកដូនតា លើកតម្កើងតម្លៃប្រពៃណី និងបន្តកេរដំណែលវប្បធម៌ខ្មែរទៅអនាគត។\n\nគូព្រេងព្រឹទ្ធ\nសុខដុមរមនាក្នុងជីវិត`
      : `Khmer National Pride, the Honor of Participation, and a Commitment to Preserving Our Cultural Heritage.\n\nOn 5 December 2026, KouPrenGPret Harmony Development Center was honored to participate in the grand celebration of the “Khmer Wedding,” recognized on UNESCO’s Representative List of the Intangible Cultural Heritage of Humanity, following a distinguished invitation from the Ministry of Culture and Fine Arts to take part in the Meba ceremonial procession.\n\nThis participation reflects KouPrenGPret’s mission and ongoing commitment through its traditional Khmer wedding packages, initiated to promote, preserve, and carry forward the beautiful customs, traditions, and cultural values of Khmer weddings. These treasured traditions have been passed down from ancient times to the present and deserve to remain a valuable legacy for generations to come.\n\nFurthermore, KouPrenGPret is committed to connecting the richness of Khmer traditions with the development of loving, understanding, and harmonious relationships and families.\n\nPreserving Our Ancestral Heritage. Honoring Our Traditions. Passing Our Cultural Legacy to Future Generations.\n\nKouPrenGPret\nHarmony in Life`,
    photos: dec05RawUrls.map((src, index) => ({
      id: index,
      src,
      isDrone: false,
      originalIndex: index,
      alt: `05 Dec 2026 UNESCO Khmer Wedding Meba Procession Photo ${index + 1}`
    })),
    hasCategories: false,
    hasVideo: true,
    isShort: true,
    videoType: 'facebook',
    videoUrl: 'https://www.facebook.com/share/v/1ELm5Y4qUu/',
    videoIframeUrl: 'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1702846801473643%2F&show_text=false&t=0',
    facebookUrl: 'https://www.facebook.com/share/v/1ELm5Y4qUu/',
    tiktokUrl: 'https://vt.tiktok.com/ZSs3GHJPf/',
    tiktokIframeUrl: 'https://www.tiktok.com/embed/v2/7716471756378082581'
  },
  {
    id: '03-dec-2026',
    dateLabel: lang.value === 'km' ? '០៣ ធ្នូ ២០២៦' : '03 December 2026',
    tabLabel: lang.value === 'km' ? '០៣ ធ្នូ ២០២៦' : '03 Dec 2026',
    tabBadge: lang.value === 'km' ? 'ប្តូរប្រូហ្វាល់ UNESCO' : 'Profile Frame UNESCO',
    title: lang.value === 'km'
      ? 'តស់ៗ! នាំគ្នាប្តូរប្រូហ្វាល់ទាំងអស់គ្នាដើម្បីអបអរសាទរ ការដាក់បញ្ចូល “អាពាហ៍ពិពាហ៍ខ្មែរ” ជាសម្បត្តិបេតិកភណ្ឌវប្បធម៌អរូបីនៃមនុស្សជាតិ របស់អង្គការយូណេស្កូ នៅទីក្រុងXiamen សាធារណរដ្ឋប្រជាមានិតចិន នៅថ្ងៃទី២ ខែធ្នូ ឆ្នាំ២០២៦'
      : 'Let’s all join together in changing our profile pictures to celebrate the inscription of “Khmer Traditional Wedding” on UNESCO’s Representative List of the Intangible Cultural Heritage of Humanity, announced in Xiamen, People’s Republic of China, on December 2, 2026.',
    desc: lang.value === 'km'
      ? `តស់ៗ! នាំគ្នាប្តូរប្រូហ្វាល់ទាំងអស់គ្នាដើម្បីអបអរសាទរ ការដាក់បញ្ចូល “អាពាហ៍ពិពាហ៍ខ្មែរ” ជាសម្បត្តិបេតិកភណ្ឌវប្បធម៌អរូបីនៃមនុស្សជាតិ របស់អង្គការយូណេស្កូ នៅទីក្រុង Xiamen សាធារណរដ្ឋប្រជាមានិតចិន នៅថ្ងៃទី២ ខែធ្នូ ឆ្នាំ២០២៦។\n\nសូមចូលរួមបង្ហោះរូបភាពរបស់អ្នកតាមរយៈតំណភ្ជាប់ខាងក្រោម ដើម្បីបង្កើតស៊ុមប្រូហ្វាល់អបអរសាទរ និងគាំទ្រ “អាពាហ៍ពិពាហ៍ខ្មែរ” ទាំងអស់គ្នា!`
      : `Let’s all join together in changing our profile pictures to celebrate the inscription of “Khmer Traditional Wedding” on UNESCO’s Representative List of the Intangible Cultural Heritage of Humanity, announced in Xiamen, People’s Republic of China, on December 2, 2026.\n\nUpload your photo via the link below to generate your commemorative profile frame and show your support for Khmer Traditional Wedding!`,
    photos: dec03RawUrls.map((src, index) => ({
      id: index,
      src,
      isDrone: false,
      originalIndex: index,
      alt: `03 Dec 2026 Khmer Traditional Wedding UNESCO Profile Frame Photo ${index + 1}`
    })),
    hasCategories: false,
    hasVideo: false,
    hideGallery: true,
    externalLink: 'https://twb.nz/twb-1w91',
    externalPreview: dec03RawUrls[0] || '/images/events/khmer-wedding-profile-frame-03-dec-2026.webp?v=2',
    externalBadge: lang.value === 'km' ? 'គាំទ្រ «អាពាហ៍ពិពាហ៍ខ្មែរ» UNESCO' : 'Support Khmer Wedding • UNESCO',
    externalCardTitle: lang.value === 'km'
      ? 'បង្ហោះរូបភាពរបស់អ្នក ដើម្បីបន្ថែមស៊ុមប្រូហ្វាល់'
      : 'Upload Your Photo to Add the Profile Frame',
    externalCardDesc: lang.value === 'km'
      ? 'ជ្រើសរើសរូបភាពរបស់អ្នក រួចទាញយកមកប្តូរប្រូហ្វាល់ដើម្បីគាំទ្រ «អាពាហ៍ពិពាហ៍ខ្មែរ» ចុះបញ្ជី UNESCO'
      : 'Upload a portrait on Twibbonize, preview it with the official golden UNESCO Khmer Wedding frame, and download.',
    externalLinkLabel: lang.value === 'km' ? 'បង្ហោះរូបភាព (Upload Photo)' : 'Upload Photo & Add Frame'
  },
  {
    id: '02-dec-2026',
    dateLabel: lang.value === 'km' ? '០២ ធ្នូ ២០២៦' : '02 December 2026',
    tabLabel: lang.value === 'km' ? '០២ ធ្នូ ២០២៦' : '02 Dec 2026',
    tabBadge: lang.value === 'km' ? 'UNESCO អាពាហ៍ពិពាហ៍ខ្មែរ' : 'UNESCO Khmer Wedding',
    title: lang.value === 'km'
      ? 'អបអរសាទរ «អាពាហ៍ពិពាហ៍ខ្មែរ» ដែលត្រូវបានចុះក្នុងបញ្ជីសម្បត្តិបេតិកភណ្ឌវប្បធម៌អរូបីនៃមនុស្សជាតិរបស់អង្គការយូណេស្កូ (UNESCO)✨'
      : 'Congratulations on the Recognition of “Khmer Wedding” as an Intangible Cultural Heritage of Humanity by UNESCO!',
    desc: lang.value === 'km'
      ? `មជ្ឈមណ្ឌលសុខដុមរមនា គូព្រេងព្រឹទ្ធ សូមចូលរួមអបអរសាទរយ៉ាងក្លៀវក្លាចំពោះសមិទ្ធផលដ៏មានតម្លៃនេះ ដែលជាមោទនភាពដ៏ធំធេងរបស់ប្រជាជនកម្ពុជា និងជាការទទួលស្គាល់នូវតម្លៃដ៏វិសេសវិសាលនៃប្រពៃណី ទំនៀមទម្លាប់ ពិធីការដ៏ល្អផូរផង់ ព្រមទាំងអត្តសញ្ញាណវប្បធម៌ខ្មែរដែលបានបន្សល់ទុកពីដូនតា។\n\nក្នុងនាមជាមជ្ឈមណ្ឌលដែលលើកកម្ពស់សុខដុមរមនាក្នុងជីវិតគូ និងគ្រួសារ យើងខ្ញុំមានមោទនភាព និងប្តេជ្ញាចូលរួមថែរក្សា លើកតម្កើង និងបន្តផ្សព្វផ្សាយតម្លៃនៃអាពាហ៍ពិពាហ៍ខ្មែរ ដើម្បីឱ្យប្រពៃណីដ៏ផូរផង់នេះបន្តស្ថិតស្ថេរ និងត្រូវបានបន្តពីមួយជំនាន់ទៅមួយជំនាន់។\n\nអាពាហ៍ពិពាហ៍ខ្មែរ មិនត្រឹមតែជាពិធីបង្កើតគ្រួសារថ្មីប៉ុណ្ណោះទេ ប៉ុន្តែជាការបង្ហាញពីសេចក្តីស្រឡាញ់ ការគោរព ការផ្សារភ្ជាប់រវាងគ្រួសារ និងតម្លៃវប្បធម៌ជាតិខ្មែរ។\n\n❤️ គូព្រេងព្រឹទ្ធ – រួមគ្នាថែរក្សាតម្លៃស្នេហា គ្រួសារ និងវប្បធម៌ខ្មែរ។`
      : `KouPrenGPret – Harmony Development Center proudly joins the Cambodian people in celebrating this remarkable achievement, which represents a great source of national pride and international recognition of Cambodia’s rich cultural heritage, beautiful traditions, customs, and unique national identity.\n\nAs a center dedicated to promoting harmony in couples and family life, we take great pride in supporting the preservation, promotion, and continuation of the beautiful values of Khmer marriage traditions, ensuring that this precious cultural heritage will be passed down from generation to generation.\n\nKhmer Wedding is more than just a ceremony marking the beginning of a new family; it symbolizes love, respect, family unity, commitment, and the precious cultural identity of the Khmer people.\n\n❤️ KouPrenGPret promoting Love, Family Harmony, and Khmer Cultural Heritage.`,
    photos: dec02RawUrls.map((src, index) => ({
      id: index,
      src,
      isDrone: false,
      originalIndex: index,
      alt: `02 Dec 2026 UNESCO Khmer Wedding Heritage Photo ${index + 1}`
    })),
    hasCategories: false,
    hasVideo: true,
    videoType: 'facebook',
    videoUrl: 'https://www.facebook.com/share/v/1A5MP1Nm5x/',
    facebookUrl: 'https://www.facebook.com/share/v/1A5MP1Nm5x/'
  },
  {
    id: '28-nov-2026',
    dateLabel: lang.value === 'km' ? '២៨ វិច្ឆិកា ២០២៦' : '28 November 2026',
    tabLabel: lang.value === 'km' ? '២៨ វិច្ឆិកា ២០២៦' : '28 Nov 2026',
    tabBadge: lang.value === 'km' ? 'មង្គលការធំ' : 'Grand Wedding',
    title: lang.value === 'km'
      ? 'អបអរសាទរ និងចូលរួមក្នុងពិធីមង្គលការដ៏មហោឡារិក នៅគូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា កោះស្លាកែតស្ទូឌីយោ'
      : 'Congratulations and Participation in the Grand Wedding Ceremony at KouPrenGPret Harmony Development Center – Koh Slaket Studios',
    desc: lang.value === 'km'
      ? `នាថ្ងៃទី២៨ ខែវិច្ឆិកា ឆ្នាំ២០២៦ លោកស្រី ច័ន្ទ ដាវី សហស្ថាបនិក និងអគ្គនាយិកា នៃមជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា គូព្រេងព្រឹទ្ធ (KouPrenGPret Harmony Development Center) រួមជាមួយក្រុមប្រឹក្សាភិបាល (BOD) ក្រុមការងារ និងសមាជិកជាទីស្រឡាញ់នៃគូព្រេងព្រឹទ្ធ បានអញ្ជើញចូលរួមអបអរសាទរក្នុងពិធីមង្គលការដ៏មហោឡារិក ក្រោមអធិបតីភាពដ៏ខ្ពង់ខ្ពស់របស់ ឯកឧត្តមកិត្តិសេដ្ឋាបណ្ឌិត ចម ប្រសិទ្ធ ឧត្តមប្រឹក្សាផ្ទាល់ព្រះមហាក្សត្រ ព្រមទាំងគ្រប់ពិធីប្រពៃណីខ្មែរដ៏មានអត្ថន័យ រួមមាន៖ ពិធីសូត្រមន្ត ពិធីប្រុងពាលី ពិធីបើករបងមាសរបងដំរី ពិធីកាត់ផ្កាស្លា ពិធីសម្អាងកេសា និងប្រពៃណី «ព្រះថោងតោងស្បៃ» ដែលបានប្រារព្ធឡើងនៅកោះស្លាកែតស្ទូឌីយោ ក្នុងបរិយាកាសប្រកបដោយភាពស្និទ្ធស្នាល កក់ក្តៅ និងពោរពេញដោយក្តីសោមនស្សរីករាយ។\n\n«ព្រះថោងតោងស្បៃ» គឺជានិមិត្តរូបដ៏មានអត្ថន័យជ្រាលជ្រៅ ដែលផ្សារភ្ជាប់ទៅនឹងដំណាលរឿងព្រេងអំពីដើមកំណើតនគរខ្មែរ តំណាងឱ្យសេចក្តីស្រឡាញ់ ភាពស្មោះត្រង់ ការរួមរស់ជាធ្លុងមួយ និងចំណងអាពាហ៍ពិពាហ៍។ ពិធីដ៏មានអត្ថន័យនេះ ក៏ជាការរួមចំណែកថែរក្សា លើកតម្កើង និងបន្តផ្សព្វផ្សាយមរតកវប្បធម៌ និងអត្តសញ្ញាណជាតិខ្មែរ ដល់កូនចៅជំនាន់ក្រោយ។\n\nក្នុងឱកាសដ៏វិសេសវិសាលនេះ យើងខ្ញុំសូមចូលរួមអបអរសាទរ និងប្រសិទ្ធពរជ័យជូនដល់គូស្វាមីភរិយាថ្មី សូមឱ្យមានសេចក្តីស្រឡាញ់ដ៏ជ្រាលជ្រៅ ភាពស្មោះត្រង់ ការគោរព និងការយោគយល់គ្នាទៅវិញទៅមក ព្រមទាំងទទួលបានសុភមង្គល សុខភាពល្អ ភាពរុងរឿង និងសុខដុមរមនាក្នុងជីវិតគូជារៀងរហូត។`
      : `On November 28, 2026, Mrs. Chan Davy, Co-Founder and Executive Director of KouPrenGPret Harmony Development Center, together with the Board of Directors (BOD), working team, and beloved members of KouPrenGPret, had the honor of attending and celebrating the grand Cambodian wedding under the high presidency of H.E. Kittisethabandit Cham Prasidh, Supreme Privy Counselor to His Majesty the King, encompassing all sacred Khmer traditions: Buddhist Blessing (Soat Mon), Kroung Pealy, Golden & Elephant Gate Opening, Phka Sla, Hair-Styling ceremonies, and the symbolic tradition of “Preah Thong Holding Neang Neak’s Sbai” held at Koh Slaket Studios in an atmosphere of warmth and joyful celebration.\n\n“Preah Thong Holding Neang Neak’s Sbai” symbolizes love, loyalty, unity, mutual respect, and the sacred bond of marriage rooted in ancient Khmer origin legend—reflecting KouPrenGPret’s enduring commitment to preserving and passing down Khmer cultural heritage and national identity to future generations.\n\nOn this special and memorable occasion, we extend our heartfelt congratulations and best wishes to the newlyweds for everlasting love, faithfulness, mutual respect, happiness, prosperity, and lifelong harmony.`,
    photos: allNov28Photos.value,
    hasCategories: true,
    categories: [
      { id: 'all', label: lang.value === 'km' ? 'ទាំងអស់' : 'All' },
      { id: 'preah-thong', label: lang.value === 'km' ? 'ព្រះថោងតោងស្បៃ' : 'Preah Thong' },
      { id: 'wedding', label: lang.value === 'km' ? 'មង្គលការ' : 'Wedding' },
      { id: 'soat-mon', label: lang.value === 'km' ? 'សូត្រមន្ត' : 'Soat Mon' },
      { id: 'kroung-pealy', label: lang.value === 'km' ? 'ប្រុងពាលី' : 'Kroung Pealy' },
      { id: 'gate-opening', label: lang.value === 'km' ? 'បើករបងមាស' : 'Gate Opening' },
      { id: 'phka-sla', label: lang.value === 'km' ? 'កាត់ផ្កាស្លា' : 'Phka Sla' },
      { id: 'hair-styling', label: lang.value === 'km' ? 'សម្អាងកេសា' : 'Hair-Styling' }
    ],
    hasVideo: true,
    videoType: 'youtube',
    videoUrl: 'https://youtu.be/Eg1giVRpr0U?si=hITmZy-G2wcB0kUk',
    youtubeUrl: 'https://youtu.be/Eg1giVRpr0U?si=hITmZy-G2wcB0kUk',
    facebookUrl: 'https://www.facebook.com/share/v/19wCUns8yi/',
    facebookLinks: [
      { title: lang.value === 'km' ? 'ពិធីមង្គលការ (វីដេអូពេញ)' : 'Grand Wedding (Full Video)', url: 'https://www.facebook.com/share/v/19wCUns8yi/' },
      { title: lang.value === 'km' ? 'ពិធីប្រុងពាលី (Reel)' : 'Kroung Pealy Ceremony (Reel)', url: 'https://www.facebook.com/share/r/1CgoSFeCwe/' },
      { title: lang.value === 'km' ? 'ពិធីសូត្រមន្ត (វីដេអូ)' : 'Buddhist Blessing Ceremony (Video)', url: 'https://www.facebook.com/share/v/1JsRCdj6Ao/' },
      { title: lang.value === 'km' ? 'ពិធីបើករបងមាស (Reel)' : 'Golden Gate Opening (Reel)', url: 'https://www.facebook.com/share/r/1F9um9uwif/' },
      { title: lang.value === 'km' ? 'ពិធីកាត់ផ្កាស្លា វគ្គ១ (Reel)' : 'Phka Sla Ceremony Part 1 (Reel)', url: 'https://www.facebook.com/share/r/19cyeodshg/?mibextid=wwXIfr' },
      { title: lang.value === 'km' ? 'ពិធីកាត់ផ្កាស្លា វគ្គ២ (Reel)' : 'Phka Sla Ceremony Part 2 (Reel)', url: 'https://www.facebook.com/share/r/1MsnK4xt6D/' },
      { title: lang.value === 'km' ? 'ពិធីកាត់ផ្កាស្លា វគ្គ៣ (Reel)' : 'Phka Sla Ceremony Part 3 (Reel)', url: 'https://www.facebook.com/share/r/1HZAs237oL/' },
      { title: lang.value === 'km' ? 'ពិធីសម្អាង ទី១ (Reel)' : 'Hair-Styling Part 1 (Reel)', url: 'https://www.facebook.com/share/r/1D3rhC4X6a/' },
      { title: lang.value === 'km' ? 'ពិធីសម្អាង ទី២ (Reel)' : 'Hair-Styling Part 2 (Reel)', url: 'https://www.facebook.com/share/r/1KtHgUr2pZ/' },
      { title: lang.value === 'km' ? 'ពិធីសម្អាង ទី៣ (Reel)' : 'Hair-Styling Part 3 (Reel)', url: 'https://www.facebook.com/share/r/1EGUY3EE9U/' },
      { title: lang.value === 'km' ? 'ពិធីសម្អាង ទី៤ (Reel)' : 'Hair-Styling Part 4 (Reel)', url: 'https://www.facebook.com/share/r/1EHkE5NWWp/' },
      { title: lang.value === 'km' ? 'អាហារប៊ូហ្វេទទួលភ្ញៀវពេលព្រឹក (Reel)' : 'Morning Welcome Buffet (Reel)', url: 'https://www.facebook.com/share/r/1A5sXdTB3t/' },
      { title: lang.value === 'km' ? 'រូបថតអនុស្សាវរិយ៍ (Reel)' : 'Memorial Photo Keepsake (Reel)', url: 'https://www.facebook.com/share/r/1ECb3q1gvU/' },
      { title: lang.value === 'km' ? 'ការចូលរួមរបស់ស្ថាបនិកកោះស្លាកែត ស្ទូឌីយោ' : 'Founder of Koh Slaket Studios Attendance', url: 'https://www.facebook.com/share/r/1A1g3CBt6L/' },
      { title: lang.value === 'km' ? 'ពិធីក្រុងពលី (វគ្គបន្ថែម)' : 'Kroung Pealy Ceremony (Extended Clip)', url: 'https://www.facebook.com/share/r/1CYnejiAYW/' },
      { title: lang.value === 'km' ? 'ពិធីសម្អាងកេសា (វីដេអូពិសេស)' : 'Hair-Styling Ceremony (Highlight Video)', url: 'https://www.facebook.com/share/v/1KEuiqr6kk/' },
      { title: lang.value === 'km' ? 'ពិធីព្រះពុទ្ធមន្ត (វគ្គទី១)' : 'Preah Puth Mon Blessing (Part 1)', url: 'https://www.facebook.com/share/r/1DjhJyw99j/' },
      { title: lang.value === 'km' ? 'ពិធីព្រេនជីដូន-ជីតា (Reel)' : 'Ancestors Offering Ceremony (Reel)', url: 'https://www.facebook.com/share/r/1EQVo5dwis/' },
      { title: lang.value === 'km' ? 'ពិធីហែផ្កាស្លាចូលរោងជ័យ (Reel)' : 'Phka Sla Procession (Reel)', url: 'https://www.facebook.com/share/r/1E874v6ETf/' },
      { title: lang.value === 'km' ? 'ពិធីព្រះពុទ្ធមន្ត (វគ្គទី២)' : 'Preah Puth Mon Blessing (Part 2)', url: 'https://www.facebook.com/share/r/1DnwQmHwxG/' },
      { title: lang.value === 'km' ? 'ពិធីកួចចំណងដៃតូច (Reel)' : 'Wrist-Tying Blessing Ceremony (Reel)', url: 'https://www.facebook.com/share/r/18Rvcw94Jx/' },
      { title: lang.value === 'km' ? 'ពិធីបុកល័ក្ត (វីដេអូ)' : 'Traditional Bok Leak Ceremony (Video)', url: 'https://www.facebook.com/share/v/18T5KKzLoy/' },
      { title: lang.value === 'km' ? 'អាពាហ៍ពិពាហ៍ខ្មែរ (វីដេអូ)' : 'Khmer Wedding Ceremony (Video)', url: 'https://www.facebook.com/share/v/1A5MP1Nm5x/' },
      { title: lang.value === 'km' ? 'ព្រះថោងតោងស្បៃ (វីដេអូ)' : 'Preah Thong Holding Neang Neak’s Sbai (Video)', url: 'https://www.facebook.com/share/v/1LR4ZdoC2A/' }
    ],
    videoIframeUrl: 'https://www.youtube.com/embed/Eg1giVRpr0U?rel=0&modestbranding=1&playsinline=1'
  },
  {
    id: '24-nov-2026',
    dateLabel: lang.value === 'km' ? '២៤ វិច្ឆិកា ២០២៦' : '24 November 2026',
    tabLabel: lang.value === 'km' ? '២៤ វិច្ឆិកា ២០២៦' : '24 Nov 2026',
    tabBadge: lang.value === 'km' ? 'ព្រះវិស្ណុ' : 'Lord Vishnu',
    title: lang.value === 'km'
      ? 'ការចូលរួមអបអរសាទរ ក្នុងពិធីបញ្ចុះបឋមសិលា សាងសង់រូបសំណាកព្រះបរមរូបព្រះវិស្ណុ'
      : 'Participation in the Groundbreaking Ceremony for the Construction of the Monumental Statue of Lord Vishnu',
    desc: lang.value === 'km'
      ? `នាព្រឹកថ្ងៃអង្គារ ទី២៤ ខែវិច្ឆិកា ឆ្នាំ២០២៦ លោកស្រី ច័ន្ទ ដាវី សហស្ថាបនិក និងអគ្គនាយិកាគូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា រួមជាមួយសមាជិកក្រុមប្រឹក្សាភិបាល និងសមាជិកគូព្រេងព្រឹទ្ធប្រមាណ ២០ រូប បានអញ្ជើញចូលរួមក្នុងពិធីបញ្ចុះបឋមសិលា សាងសង់រូបសំណាកព្រះបរមរូបព្រះវិស្ណុ ក្រោមអធិបតីភាពដ៏ខ្ពង់ខ្ពស់របស់ សម្ដេចកិត្តិសង្គហបណ្ឌិត ម៉ែន សំអន ឧត្តមប្រឹក្សាផ្ទាល់ព្រះមហាក្សត្រ។\n\nពិធីដ៏មានអត្ថន័យនេះ បានប្រារព្ធឡើងនៅវត្តតេជោសម្មាទិដ្ឋិ ហៅវត្តឳសុច ស្ថិតក្នុងតំបន់អភិវឌ្ឍន៍ ៩អិនជី ភូមិវិហារសួគ៌ជើង ឃុំវិហារសួគ៌ ស្រុកខ្សាច់កណ្តាល ខេត្តកណ្តាល ដោយមានការអញ្ជើញចូលរួមពីសំណាក់ថ្នាក់ដឹកនាំជាន់ខ្ពស់ មន្ត្រីរាជការ ឧកញ៉ា លោកជំទាវ ព្រមទាំងភ្ញៀវកិត្តិយសជាតិ និងអន្តរជាតិជាច្រើនរូប។\n\nព្រះវិស្ណុ៖ និមិត្តរូបនៃការថែរក្សា ការការពារ និងសុខដុមរមនានៃលោក\n\nក្នុងជំនឿព្រហ្មញ្ញសាសនា ព្រះវិស្ណុ ឬព្រះនារាយណ៍ គឺជាទេពសំខាន់មួយអង្គក្នុងចំណោមព្រះត្រៃមូរតិ ដែលត្រូវបានគោរពក្នុងនាមជាទេពថែរក្សា និងការពារលោក ព្រមទាំងជានិមិត្តរូបនៃការរក្សាលំនឹង សណ្តាប់ធ្នាប់ និងសុខដុមរមនានៃចក្រវាល។\n\nជំនឿលើព្រះវិស្ណុមានឫសគល់យ៉ាងជ្រាលជ្រៅក្នុងប្រវត្តិសាស្ត្រ និងអរិយធម៌ខ្មែរ។ ចាប់តាំងពីសម័យមុនអង្គរ រហូតដល់សម័យអង្គរ ព្រះវិស្ណុត្រូវបានបង្ហាញតាមរយៈចម្លាក់បុរាណ សិល្បៈសាសនា និងស្ថាបត្យកម្មប្រាសាទខ្មែរ។ ជាពិសេស ប្រាសាទអង្គរវត្ត ដែលត្រូវបានកសាងឡើងក្នុងរាជ្យព្រះបាទសូរ្យវរ្ម័នទី២ ក៏មានទំនាក់ទំនងយ៉ាងសំខាន់ជាមួយជំនឿលើព្រះវិស្ណុផងដែរ។\n\nមរតកទាំងនេះមិនត្រឹមតែបង្ហាញពីជំនឿសាសនារបស់បុព្វបុរសខ្មែរប៉ុណ្ណោះទេ ប៉ុន្តែថែមទាំងឆ្លុះបញ្ចាំងពីប្រាជ្ញា សិល្បៈ ស្នាដៃស្ថាបត្យកម្ម និងអត្តសញ្ញាណអរិយធម៌ជាតិ ដែលបានបន្តបន្សល់ទុកពីមួយជំនាន់ទៅមួយជំនាន់។ ទោះបីជាកម្ពុជាបច្ចុប្បន្នជាប្រទេសដែលប្រជាជនភាគច្រើនកាន់ព្រះពុទ្ធសាសនាក៏ដោយ ក៏ស្រទាប់ជំនឿព្រហ្មញ្ញសាសនាបានបន្សល់នូវឥទ្ធិពលយ៉ាងសំខាន់ក្នុងវប្បធម៌ ប្រពៃណី និងស្មារតីអរិយធម៌ខ្មែរ។\n\nរូបសំណាកព្រះបរមរូបព្រះវិស្ណុ ដែលសាងសង់ឡើងពីស្ពាន់ មានកម្ពស់ ១៥ ម៉ែត្រ គឺជាសមិទ្ធផលដ៏មានអត្ថន័យនៃកិច្ចសហប្រតិបត្តិការកម្ពុជា-ឥណ្ឌា ដែលមានគោលបំណងលើកតម្កើងតម្លៃជំនឿសាសនា ថែរក្សាអត្តសញ្ញាណជាតិ និងរួមចំណែកអភិរក្សបេតិកភណ្ឌវប្បធម៌ខ្មែរ ឱ្យបន្តរស់រវើក និងមានតម្លៃសម្រាប់កូនចៅជំនាន់ក្រោយ។\n\nសម្រាប់គូព្រេងព្រឹទ្ធ ការចូលរួមក្នុងពិធីដ៏មានអត្ថន័យនេះ មិនត្រឹមតែជាការបង្ហាញនូវការគោរព និងការគាំទ្រចំពោះសកម្មភាពអភិរក្សបេតិកភណ្ឌវប្បធម៌ជាតិប៉ុណ្ណោះទេ ប៉ុន្តែថែមទាំងជាការបង្ហាញពីការយល់ដឹង និងការឱ្យតម្លៃចំពោះឫសគល់ប្រវត្តិសាស្ត្រ ជំនឿ ប្រពៃណី និងមរតកអរិយធម៌របស់ដូនតាខ្មែរ។\n\nយើងជឿជាក់ថា ការថែរក្សាមរតកអតីតកាល គឺជាការរក្សាអត្តសញ្ញាណបច្ចុប្បន្ន និងជាការបណ្តុះគ្រឹះដ៏រឹងមាំសម្រាប់អនាគត។ ការគោរពជំនឿ ការផ្តល់តម្លៃដល់វប្បធម៌ និងការរស់នៅដោយសាមគ្គីភាព និងការយោគយល់គ្នា គឺជាកម្លាំងសំខាន់ក្នុងការរួមចំណែកកសាងសង្គមមួយប្រកបដោយសុខដុមរមនា សន្តិភាព និងការគោរពតម្លៃមនុស្សជាតិ។\n\nកសាងភាពសុខដុមរមនា ថែរក្សាមរតកវប្បធម៌ និងរួមចំណែកផ្លាស់ប្តូរជីវិត និងសង្គមឱ្យកាន់តែប្រសើរ។\n\nសុខដុមរមនាក្នុងជីវិត\nHarmony in Life`
      : `Participation in the Groundbreaking Ceremony for the Construction of the Monumental Statue of Lord Vishnu\n\nOn the morning of Tuesday, 24 November 2026, Mrs. Chan Davy, Co-Founder and President of KouPrenGPret Harmony Development Center, together with members of the Board of Directors and approximately 20 KouPrenGPret members, attended the groundbreaking ceremony for the construction of the monumental statue of Lord Vishnu, held under the distinguished presidency of Samdech Kittisangahabandit Men Sam An, Supreme Advisor to His Majesty the King.\n\nThe meaningful ceremony took place at Techo Samadhi Ditthi Pagoda, also known as Wat Ou Soche, located in the 9NG Development Zone, Vihear Suork Cheung Village, Vihear Suork Commune, Ksach Kandal District, Kandal Province. The event was attended by senior leaders, government officials, Oknhas, Lok Chumteavs, and numerous distinguished guests from Cambodia and abroad.\n\nLord Vishnu: A Symbol of Preservation, Protection, and Cosmic Harmony\n\nIn Hinduism, Lord Vishnu, also known as Narayana, is one of the principal deities of the Trimurti. He is revered as the preserver and protector of the universe, symbolizing the maintenance of cosmic balance, order, and harmony.\n\nThe worship of Lord Vishnu is deeply rooted in Cambodia's history and civilization. From the pre-Angkorian period through the Angkorian era, Vishnu has been represented in ancient sculptures, religious art, and Khmer temple architecture. Most notably, Angkor Wat, constructed during the reign of King Suryavarman II, has a significant historical and religious association with the worship of Lord Vishnu.\n\nThese cultural and religious legacies reflect not only the spiritual beliefs of our Khmer ancestors but also their wisdom, artistic excellence, architectural achievements, and national civilizational identity, passed down through generations. Although Buddhism is the predominant religion in present-day Cambodia, the influence of Hindu traditions remains deeply embedded in Khmer culture, customs, and civilizational heritage.\n\nThe 15-metre-tall bronze statue of Lord Vishnu represents a meaningful achievement of Cambodia–India cooperation. The initiative aims to promote religious values, preserve national identity, and contribute to the conservation of Khmer cultural heritage, ensuring that this legacy remains vibrant and meaningful for future generations.\n\nFor KouPrenGPret, participation in this significant ceremony represents more than an expression of respect and support for the preservation of national cultural heritage. It also reflects our appreciation of the historical roots, beliefs, traditions, and civilizational legacy of our Khmer ancestors.\n\nWe firmly believe that preserving the heritage of the past is essential to safeguarding our identity in the present and laying a strong foundation for the future. Respect for beliefs, appreciation of cultural values, solidarity, and mutual understanding are vital forces in contributing to a society founded on harmony, peace, and respect for human dignity.\n\nBuilding Harmony. Preserving Cultural Heritage. Contributing to Better Lives and a Better Society.\n\nHarmony in Life`,
    photos: nov24RawUrls.map((src, index) => ({
      id: index,
      src,
      isDrone: false,
      originalIndex: index,
      alt: `24 Nov 2026 Lord Vishnu Statue Ceremony Photo ${index + 1}`
    })),
    hasCategories: false,
    hasVideo: true,
    isShort: true,
    videoType: 'facebook',
    videoUrl: 'https://www.facebook.com/share/v/1ELm5Y4qUu/',
    videoIframeUrl: 'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1702846801473643%2F&show_text=false&t=0',
    facebookUrl: 'https://www.facebook.com/share/v/1ELm5Y4qUu/',
    tiktokUrl: 'https://vt.tiktok.com/ZSs3GHJPf/',
    tiktokIframeUrl: 'https://www.tiktok.com/embed/v2/7716471756378082581'
  },
  {
    id: '23-nov-2026',
    dateLabel: lang.value === 'km' ? '២៣ វិច្ឆិកា ២០២៦' : '23 November 2026',
    tabLabel: lang.value === 'km' ? '២៣ វិច្ឆិកា ២០២៦' : '23 Nov 2026',
    tabBadge: lang.value === 'km' ? 'LerTeuk' : 'LerTeuk',
    title: lang.value === 'km'
      ? 'អបអរសាទរ ពិធីបើកសម្ពោធជាផ្លូវការភោជនីយដ្ឋាន លឺទឹក (LerTeuk Restaurant)'
      : 'Official Grand Opening of LerTeuk Restaurant',
    desc: lang.value === 'km'
      ? `អបអរសាទរ ពិធីបើកសម្ពោធជាផ្លូវការភោជនីយដ្ឋាន លឺទឹក (LerTeuk Restaurant)\n\nថ្ងៃទី២៣ ខែវិច្ឆិកា ឆ្នាំ២០២៦\n\nថ្ងៃនេះ គឺជាព្រឹត្តិការណ៍ដ៏មានអត្ថន័យមួយទៀតរបស់ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍ គូព្រេងព្រឹទ្ធ (KouPrenGPret Harmony Development Center) ក្នុងការបង្កើតទីតាំងមួយដែលផ្តល់ជូននូវរសជាតិអាហារ បរិយាកាសកក់ក្តៅ និងឱកាសនៃការជួបជុំប្រកបដោយភាពសុខដុមរមនា។\n\nLerTeuk Restaurant មិនត្រឹមតែជាកន្លែងទទួលទានអាហារប៉ុណ្ណោះទេ ប៉ុន្តែជាកន្លែងសម្រាប់៖\n\n- ជួបជុំគ្រួសារ និងមនុស្សជាទីស្រឡាញ់។\n- បង្កើតមិត្តភាព និងពង្រឹងទំនាក់ទំនង។\n- ចែករំលែកគំនិត បទពិសោធន៍ និងឱកាសអាជីវកម្ម។\n\nរីករាយជាមួយម្ហូបអាហារ និងសេវាកម្មប្រកបដោយភាពកក់ក្តៅ។\n\nយើងជឿជាក់ថា ការបង្កើតកន្លែងជួបជុំដ៏ល្អមួយ គឺជាផ្នែកមួយនៃការកសាងគ្រួសារ សហគមន៍ និងសង្គមប្រកបដោយសុខដុមរមនា។\n\nសូមថ្លែងអំណរគុណយ៉ាងជ្រាលជ្រៅចំពោះថ្នាក់ដឹកនាំ ក្រុមការងារ ដៃគូសហការ និងភ្ញៀវកិត្តិយសទាំងអស់ ដែលបានចូលរួមគាំទ្រ និងធ្វើឱ្យព្រឹត្តិការណ៍នេះប្រព្រឹត្តទៅដោយជោគជ័យ。\n\nសូមស្វាគមន៍មកកាន់ LerTeuk Restaurant!\nLerTeuk — ទីកន្លែងដែលរសជាតិ ភាពកក់ក្តៅ និងមិត្តភាព ជួបគ្នាក្នុងភាពសុខដុមរមនា។`
      : `Congratulations on the Official Grand Opening of LerTeuk Restaurant\n\nNovember 23, 2026\n\nToday marks another meaningful milestone for the KouPrenGPret Harmony Development Center in creating a space that offers delicious flavors, a warm atmosphere, and opportunities for harmonious gatherings.\n\nLerTeuk Restaurant is not only a place to dine, but also a space to:\n\n- Gather with family and loved ones.\n- Build friendships and strengthen relationships.\n- Share ideas, experiences, and business opportunities.\n- Enjoy delicious food and warm, welcoming service.\n\nWe believe that creating a great gathering place is part of building harmonious families, communities, and society.\n\nWe extend our deepest gratitude to the leadership, team members, partners, and all distinguished guests who participated, supported, and made this event a great success.\n\nWelcome to LerTeuk Restaurant!\n\nLerTeuk — Where flavor, warmth, and friendship come together in harmony.`,
    photos: nov23RawUrls.map((src, index) => ({
      id: index,
      src,
      isDrone: false,
      originalIndex: index,
      alt: `23 Nov 2026 LerTeuk Restaurant Grand Opening Photo ${index + 1}`
    })),
    hasCategories: false,
    hasVideo: true,
    isShort: true,
    videoType: 'facebook',
    videoUrl: 'https://www.facebook.com/share/v/1ELm5Y4qUu/',
    videoIframeUrl: 'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1702846801473643%2F&show_text=false&t=0',
    facebookUrl: 'https://www.facebook.com/share/v/1ELm5Y4qUu/',
    tiktokUrl: 'https://vt.tiktok.com/ZSs3GHJPf/',
    tiktokIframeUrl: 'https://www.tiktok.com/embed/v2/7716471756378082581'
  },
  {
    id: '22-nov-2026',
    dateLabel: lang.value === 'km' ? '២២ វិច្ឆិកា ២០២៦' : '22 November 2026',
    tabLabel: lang.value === 'km' ? '២២ វិច្ឆិកា ២០២៦' : '22 Nov 2026',
    tabBadge: lang.value === 'km' ? 'CEO Visit' : 'CEO Visit',
    title: lang.value === 'km'
      ? 'ដំណើរទស្សនកិច្ច និងការផ្លាស់ប្តូរចំណេះដឹងនៅ គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា'
      : 'A Visit and Knowledge Exchange at KouPrenGPret Harmony Development Center',
    desc: lang.value === 'km'
      ? `ថ្ងៃទី២២ ខែវិច្ឆិកា ឆ្នាំ២០២៦\n\nដំណើរទស្សនកិច្ច និងការផ្លាស់ប្តូរចំណេះដឹងនៅ គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា\n\nគូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា មានកិត្តិយស និងសេចក្តីសោមនស្សរីករាយ ដែលបានទទួលស្វាគមន៍ដំណើរទស្សនកិច្ចរបស់ថ្នាក់ដឹកនាំ នៃវិទ្យាស្ថានស៊ីអ៊ីអូ។\n\nដំណើរទស្សនកិច្ចនេះ គឺជាឱកាសដ៏មានតម្លៃសម្រាប់ការផ្លាស់ប្តូរចំណេះដឹង បទពិសោធន៍ និងទស្សនវិស័យ ព្រមទាំងការពិភាក្សាស្វែងរកលទ្ធភាពនៃកិច្ចសហប្រតិបត្តិការនាពេលអនាគត ក្នុងវិស័យអភិវឌ្ឍភាពជាអ្នកដឹកនាំ ការគ្រប់គ្រងស្ថាប័ន ការអភិវឌ្ឍធនធានមនុស្ស និងការរួមចំណែកបង្កើតតម្លៃជាវិជ្ជមានសម្រាប់សង្គម។\n\nយើងខ្ញុំជឿជាក់ថា ការចែករំលែកចំណេះដឹង ការផ្លាស់ប្តូរបទពិសោធន៍ និងការកសាងភាពជាដៃគូប្រកបដោយទំនុកចិត្ត គឺជាមូលដ្ឋានដ៏សំខាន់ក្នុងការជំរុញការអភិវឌ្ឍ និងបង្កើតភាពរីកចម្រើនប្រកបដោយចីរភាព។\n\nគូព្រេងព្រឹទ្ធ សូមសម្តែងនូវការថ្លែងអំណរគុណយ៉ាងជ្រាលជ្រៅចំពោះថ្នាក់ដឹកនាំ នៃវិទ្យាស្ថានស៊ីអ៊ីអូ ដែលបានចំណាយពេលវេលាដ៏មានតម្លៃ និងផ្តល់កិត្តិយសមកកាន់មជ្ឈមណ្ឌលរបស់យើង។ យើងខ្ញុំសង្ឃឹមថា ជំនួបដ៏មានអត្ថន័យនេះ នឹងក្លាយជាចំណុចចាប់ផ្តើមនៃទំនាក់ទំនងល្អ និងកិច្ចសហប្រតិបត្តិការប្រកបដោយផ្លែផ្កានាពេលអនាគត។\n\nHarmony in Life\nសុខដុមរមនាក្នុងជីវិត`
      : `On the 22nd November 2026\n\nA Visit and Knowledge Exchange at KouPrenGPret Harmony Development Center\n\nKouPrenGPret Harmony Development Center is honored and delighted to have welcomed the leadership team of CEO Institute for a visit to our Center.\n\nThis visit provided a valuable opportunity to exchange knowledge, experiences, and perspectives, while exploring potential areas of future collaboration in leadership development, institutional management, human resource development, and creating shared value for society.\n\nWe firmly believe that knowledge sharing, the exchange of experiences, and building partnerships based on mutual trust are essential foundations for fostering development and achieving sustainable growth.\n\nKouPrenGPret would like to express its sincere appreciation to the leadership team of CEO Institute for their valuable time and for honoring our Center with their visit. We hope that this meaningful engagement will mark the beginning of a positive relationship and fruitful collaboration in the future.\n\nHarmony in Life\nសុខដុមរមនាក្នុងជីវិត`,
    photos: nov22RawUrls.map((src, index) => ({
      id: index,
      src,
      isDrone: false,
      originalIndex: index,
      alt: `22 Nov 2026 CEO Institute Visit Photo ${index + 1}`
    })),
    hasCategories: false,
    hasVideo: true,
    videoType: 'youtube',
    isShort: true,
    youtubeUrl: 'https://youtube.com/shorts/1462ImxCE7A',
    facebookUrl: 'https://www.facebook.com/share/r/1FUSR4VBsr/',
    videoIframeUrl: 'https://www.youtube.com/embed/1462ImxCE7A?rel=0&modestbranding=1&playsinline=1'
  },
  {
    id: '17-nov-2026',
    dateLabel: lang.value === 'km' ? '១៧ វិច្ឆិកា ២០២៦ (ថ្មី)' : '17 November 2026 (Latest)',
    tabLabel: lang.value === 'km' ? '១៧ វិច្ឆិកា ២០២៦' : '17 Nov 2026',
    tabBadge: lang.value === 'km' ? 'ថ្មី' : 'Latest',
    title: lang.value === 'km'
      ? 'ការចូលរួមក្នុងព្រឹត្តិការណ៍ Francophonie នៅកម្ពុជា'
      : 'Participation in the Francophonie Event in Cambodia',
    desc: lang.value === 'km'
      ? `លោកស្រី ឌុច លីនដា អគ្គលេខា និងជាអ្នកនាំពាក្យ គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា បានអញ្ជើញចូលរួមទាំងក្នុងពិធីបើក និងពិធីបិទព្រឹត្តិការណ៍ Francophonie ក្នុងនាមជាតំណាងលោកស្រី ច័ន្ទ ដាវី សហស្ថាបនិក និងអគ្គនាយិកា គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា។\n\nព្រឹត្តិការណ៍ Francophonie នេះ គឺជាព្រឹត្តិការណ៍ដ៏មានសារៈសំខាន់ជាប្រវត្តិសាស្ត្រមួយសម្រាប់កម្ពុជា ក្នុងនាមជាប្រទេសម្ចាស់ផ្ទះ ដែលបានទទួលស្វាគមន៍បណ្តាប្រទេសនិយាយភាសាបារាំងជាច្រើនមកចូលរួម។ ក្នុងឱកាសដ៏វិសេសវិសាលនេះ កម្ពុជាបានបង្ហាញជូនភ្ញៀវជាតិ និងអន្តរជាតិនូវភាពសម្បូរបែបនៃប្រពៃណី វប្បធម៌ អរិយធម៌ និងអត្តសញ្ញាណជាតិខ្មែរ ព្រមទាំងសក្តានុពលនៃការរួមរស់ និងកិច្ចសហប្រតិបត្តិការជាមួយសហគមន៍អន្តរជាតិ។\n\nជាមួយគ្នានេះ កោះស្លាកែតស្ទូឌីយោ ក៏បានចូលរួមចំណែកក្នុងការផ្សព្វផ្សាយអត្តសញ្ញាណម្ហូបអាហារខ្មែរ ដោយបាននាំយកមុខម្ហូបខ្មែរជាច្រើនមុខ រួមមាននំបញ្ចុកដ៏មានឱជារសឈ្ងុយឆ្ងាញ់ ទៅដាក់តាំងបង្ហាញ និងដាក់លក់ជូនភ្ញៀវជាតិ និងអន្តរជាតិ ដែលជាឱកាសមួយក្នុងការបង្ហាញពីរសជាតិ និងវប្បធម៌ម្ហូបអាហារខ្មែរទៅកាន់ភ្ញៀវមកពីបណ្តាប្រទេសនានា។\n\nលើសពីនេះ ព្រឹត្តិការណ៍នេះក៏បានក្លាយជាវេទិកាដ៏មានតម្លៃសម្រាប់ការផ្លាស់ប្តូរបទពិសោធន៍ ចំណេះដឹង និងទស្សនៈរវាងប្រទេសនានា ការពង្រឹងចំណងមិត្តភាព ការយោគយល់គ្នាទៅវិញទៅមក និងការពង្រីកកិច្ចសហប្រតិបត្តិការអន្តរជាតិ។\n\nគូព្រេងព្រឹទ្ធ\nសុខដុមរមនាក្នុងជីវិត`
      : `Mrs. Duch Linda, Secretary General and Spokesperson of KouPrenGPret – Harmony Development Center, attended both the Opening and Closing Ceremonies of the Francophonie event, representing Mrs. Chan Davy, Co-Founder and President of KouPrenGPret – Harmony Development Center.\n\nThe Francophonie event marked a historically significant occasion for Cambodia as the host country, welcoming numerous French-speaking nations to participate. This distinguished event provided Cambodia with a valuable opportunity to showcase its rich traditions, culture, civilization, and national identity to both local and international guests, while highlighting the country's potential for peaceful coexistence and international cooperation.\n\nIn addition, Koh Slaket Studios contributed to promoting Cambodia's culinary heritage by presenting and offering a variety of traditional Khmer dishes, including the delicious and distinctive Cambodian rice noodle dish, Nom Banh Chok, to local and international guests. This participation provided an opportunity to share the authentic flavors of Cambodian cuisine and introduce the richness of Khmer culinary culture to visitors from different countries.\n\nFurthermore, the event served as a valuable platform for countries to exchange experiences, knowledge, and perspectives, while strengthening friendship, mutual understanding, and international cooperation.\n\nKouPrenGPret\nHarmony in Life`,
    photos: nov17RawUrls.map((src, index) => ({
      id: index,
      src,
      isDrone: false,
      originalIndex: index,
      alt: `17 Nov 2026 Francophonie in Cambodia Photo ${index + 1}`
    })),
    hasCategories: false,
    hasVideo: true,
    isShort: true,
    videoType: 'facebook',
    videoUrl: 'https://www.facebook.com/share/v/1ELm5Y4qUu/',
    videoIframeUrl: 'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1702846801473643%2F&show_text=false&t=0',
    facebookUrl: 'https://www.facebook.com/share/v/1ELm5Y4qUu/',
    tiktokUrl: 'https://vt.tiktok.com/ZSs3GHJPf/',
    tiktokIframeUrl: 'https://www.tiktok.com/embed/v2/7716471756378082581'
  },
  {
    id: '16-nov-2026',
    dateLabel: lang.value === 'km' ? '១៦ វិច្ឆិកា ២០២៦' : '16 November 2026',
    tabLabel: lang.value === 'km' ? '១៦ វិច្ឆិកា ២០២៦' : '16 Nov 2026',
    tabBadge: lang.value === 'km' ? 'FrancoTech' : 'FrancoTech',
    title: lang.value === 'km'
      ? 'ការចូលរួមក្នុងព្រឹត្តិការណ៍ FrancoTech 2026'
      : 'Participation in FrancoTech 2026',
    desc: lang.value === 'km'
      ? `នាថ្ងៃទី១៦ ខែវិច្ឆិកា ឆ្នាំ២០២៦ លោកស្រី ឌុច លីនដា អគ្គលេខាធិការ និងជាអ្នកនាំពាក្យ គូព្រេងព្រឹទ្ធមជ្ឈមណ្ឌលសុខដុមរមនា តំណាងលោកស្រី ច័ន្ទ ដាវី អគ្គនាយិកា បានដឹកនាំសមាជិកក្រុមប្រឹក្សាភិបាល និងសមាជិកគូព្រេងព្រឹទ្ធជាច្រើនរូប ចូលរួមក្នុងព្រឹត្តិការណ៍ FrancoTech 2026 ដែលប្រារព្ធឡើងនៅមជ្ឈមណ្ឌលពិព័រណ៍ និងសន្និបាតកោះពេជ្រ រាជធានីភ្នំពេញ។\n\nការចូលរួមនេះ គឺជាឱកាសដ៏មានតម្លៃក្នុងការស្វែងយល់ពីបច្ចេកវិទ្យា នវានុវត្តន៍ និងនិន្នាការអភិវឌ្ឍថ្មីៗ ព្រមទាំងបង្កើតទំនាក់ទំនង និងពង្រីកបណ្តាញកិច្ចសហប្រតិបត្តិការជាមួយស្ថាប័ន អង្គភាព និងដៃគូពាក់ព័ន្ធ។\n\nគូព្រេងព្រឹទ្ធ បន្តប្តេជ្ញាចិត្តលើកកម្ពស់ការសិក្សាស្វែងយល់ ការតភ្ជាប់ និងការអភិវឌ្ឍសមត្ថភាព ដើម្បីរួមចំណែកកសាងសុខដុមរមនាក្នុងជីវិត និងសង្គម។\n\nសុខដុមរមនាក្នុងជីវិត`
      : `On November 16, 2026, several members of the Board of Directors and members of KouPrenGPret attended FrancoTech 2026, held at the Koh Pich Exhibition and Convention Centre in Phnom Penh, Cambodia.\n\nThe event provided a valuable opportunity to explore technological advancements, innovation, and emerging development trends, while fostering meaningful connections and expanding networks for potential collaboration with relevant institutions, organizations, and partners.\n\nKouPrenGPret remains committed to promoting continuous learning, meaningful connections, and capacity development, contributing to the advancement of harmony in life and society.\n\nHarmony in Life.`,
    photos: nov16RawUrls.map((src, index) => ({
      id: index,
      src,
      isDrone: false,
      originalIndex: index,
      alt: `16 Nov 2026 FrancoTech 2026 Photo ${index + 1}`
    })),
    hasCategories: false,
    hasVideo: true,
    isShort: true,
    videoType: 'facebook',
    videoUrl: 'https://www.facebook.com/share/v/1ELm5Y4qUu/',
    videoIframeUrl: 'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1702846801473643%2F&show_text=false&t=0',
    facebookUrl: 'https://www.facebook.com/share/v/1ELm5Y4qUu/',
    tiktokUrl: 'https://vt.tiktok.com/ZSs3GHJPf/',
    tiktokIframeUrl: 'https://www.tiktok.com/embed/v2/7716471756378082581'
  },
  {
    id: '15-nov-2026',
    dateLabel: lang.value === 'km' ? '១៥ វិច្ឆិកា ២០២៦' : '15 November 2026',
    tabLabel: lang.value === 'km' ? '១៥ វិច្ឆិកា ២០២៦' : '15 Nov 2026',
    tabBadge: lang.value === 'km' ? 'កិច្ចប្រជុំ' : 'Meeting',
    title: lang.value === 'km'
      ? 'កិច្ចប្រជុំក្រុមប្រឹក្សាភិបាល៖ ការតម្រង់ទិសផែនការយុទ្ធសាស្ត្រ ៩ កម្រិត ផែនការឆ្នាំ២០២៧ និងគម្រោងប្រចាំត្រីមាស'
      : 'Board of Directors Meeting: Strategic Alignment of the Nine-Level Strategic Plan, 2027 Annual Plan, and Quarterly Projects',
    desc: lang.value === 'km'
      ? `នៅថ្ងៃទី១៥ ខែវិច្ឆិកា ឆ្នាំ២០២៦ គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា បានរៀបចំកិច្ចប្រជុំក្រុមប្រឹក្សាភិបាល ក្រោមការដឹកនាំកិច្ចប្រជុំដោយ លោកស្រី ច័ន្ទ ដាវី សហស្ថាបនិក និងជាអគ្គនាយិកាមជ្ឈមណ្ឌល ដោយមានការចូលរួមពិភាក្សាយ៉ាងស៊ីជម្រៅពីសំណាក់សមាជិកក្រុមប្រឹក្សាភិបាល។\n\nកិច្ចប្រជុំនេះបានផ្តោតសំខាន់លើការត្រួសត្រាយ និងអនុម័តលើចំណុចយុទ្ធសាស្ត្រស្នូលចំនួន ៣៖\n\n១. ពង្រឹងផែនការយុទ្ធសាស្ត្រ ៩ កម្រិត៖ ចាក់គ្រឹះប្រព័ន្ធដឹកនាំ និងគ្រប់គ្រងប្រកបដោយវិជ្ជាជីវៈ ដើម្បីធានាបាននូវប្រសិទ្ធភាពការងារ គុណភាព និងនិរន្តរភាពយូរអង្វែង។\n\n២. តម្រង់ទិសផែនការឆ្នាំ២០២៧៖ កំណត់ចក្ខុវិស័យ និងគោលដៅអាទិភាព ដើម្បីពង្រីកវិសាលភាពនៃការអភិវឌ្ឍសុខដុមរមនាឱ្យកាន់តែទូលំទូលាយ និងឆ្លើយតបទៅនឹងតម្រូវការសង្គម។\n\n៣. រៀបចំគម្រោងប្រចាំត្រីមាស៖ បំបែកផែនការមេឱ្យទៅជាសកម្មភាពជាក់ស្តែង មានសូចនាករវាស់វែងច្បាស់លាស់ ដើម្បីងាយស្រួលតាមដាន និងវាយតម្លៃលទ្ធផល។\n\nតាមរយៈកិច្ចប្រជុំនេះ ក្រុមប្រឹក្សាភិបាលបានបង្ហាញពីឆន្ទៈរួមគ្នា ក្នុងការជំរុញឱ្យមជ្ឈមណ្ឌលក្លាយជាស្ថាប័នគំរូ ដែលរួមចំណែកយ៉ាងសកម្មក្នុងការកសាងសុខុមាលភាពផ្លូវចិត្ត និងភាពសុខដុមរមនាក្នុងសង្គម。\n\nសុខដុមរមនាក្នុងជីវិត\nHarmony in life.`
      : `On November 15, 2026, KouPrenGPret – Harmony Development Center convened a Board of Directors Meeting, led & chaired by Mrs. Chan Davy, Co-Founder and President of the Kou PrenGPret Development Center, with in-depth discussions and active participation from the Board members.\n\nThe meeting focused on reviewing, aligning, and approving three key strategic priorities:\n\n1. Strengthening the Nine-Level Strategic Plan\nEstablishing a solid foundation for professional leadership and management systems to ensure operational effectiveness, quality, and long-term sustainability.\n\n2. Aligning the 2027 Annual Plan\nDefining the vision and strategic priorities to expand the reach of harmony development initiatives and respond effectively to the evolving needs of society.\n\n3. Developing Quarterly Projects\nTranslating the master plan into concrete, actionable projects with clear and measurable performance indicators to facilitate effective monitoring and evaluation of outcomes.\n\nThrough this meeting, the Board of Directors reaffirmed its shared commitment to advancing KouPrenGPret as a model center, making meaningful contributions to psychological well-being and the promotion of harmony within society.\n\nHarmony in life.`,
    photos: nov15RawUrls.map((src, index) => ({
      id: index,
      src,
      isDrone: false,
      originalIndex: index,
      alt: `15 Nov 2026 Board of Directors Meeting Photo ${index + 1}`
    })),
    hasCategories: false,
    hasVideo: true,
    isShort: true,
    videoType: 'facebook',
    videoUrl: 'https://www.facebook.com/share/v/1ELm5Y4qUu/',
    videoIframeUrl: 'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1702846801473643%2F&show_text=false&t=0',
    facebookUrl: 'https://www.facebook.com/share/v/1ELm5Y4qUu/',
    tiktokUrl: 'https://vt.tiktok.com/ZSs3GHJPf/',
    tiktokIframeUrl: 'https://www.tiktok.com/embed/v2/7716471756378082581'
  },
  {
    id: '14-nov-2026',
    dateLabel: lang.value === 'km' ? '១៤ វិច្ឆិកា ២០២៦' : '14 November 2026',
    tabLabel: lang.value === 'km' ? '១៤ វិច្ឆិកា ២០២៦' : '14 Nov 2026',
    tabBadge: lang.value === 'km' ? 'មហោស្រព' : 'Festival',
    title: lang.value === 'km'
      ? 'ការចូលរួមក្នុងពិធីបើក «មហោស្រពសិល្បៈដំណើរខ្មែរ»'
      : 'Participation in the Opening Ceremony of the “Khmer Journey Arts Festival”',
    desc: lang.value === 'km'
      ? `ដោយមានការគាំទ្រពី លោកស្រី ច័ន្ទ ដាវី សហស្ថាបនិក និងជាអគ្គនាយិកានៃ គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា សមាជិកក្រុមប្រឹក្សាភិបាល មានសេចក្តីសោមនស្សរីករាយ និងមោទនភាពយ៉ាងក្រៃលែង ដែលបានចូលរួមជាកិត្តិយសក្នុងពិធីបើក «មហោស្រពសិល្បៈដំណើរខ្មែរ» ដែលបានប្រព្រឹត្តទៅនៅអគារខេមរវិទូ នៃរាជបណ្ឌិត្យសភាកម្ពុជា រាជធានីភ្នំពេញ កាលពីថ្ងៃទី១៤ ខែវិច្ឆិកា ឆ្នាំ២០២៦។\n\nវត្តមានក្នុងកម្មវិធីដ៏មានសារៈសំខាន់នេះ បានឆ្លុះបញ្ចាំងយ៉ាងច្បាស់ពីការយកចិត្តទុកដាក់ខ្ពស់ និងការគាំទ្រយ៉ាងពេញទំហឹងចំពោះបេសកកម្មអភិរក្ស លើកតម្កើង និងផ្សព្វផ្សាយនូវសិល្បៈ វប្បធម៌ អរិយធម៌ និងអត្តសញ្ញាណជាតិខ្មែរ ព្រមទាំងជាការរួមចំណែកលើកកម្ពស់តម្លៃមរតកវប្បធម៌ជាតិឱ្យកាន់តែរីកចម្រើន និងមាននិរន្តរភាពតទៅអនាគត។\n\nគូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា ប្រកាន់ខ្ជាប់នូវទស្សនវិស័យថា ការអភិវឌ្ឍសង្គមប្រកបដោយចីរភាព គឺត្រូវដើរទន្ទឹមគ្នាជាមួយនឹងការអភិរក្សតម្លៃវប្បធម៌ ប្រពៃណី និងអត្តសញ្ញាណជាតិ។\n\nសូមចូលរួមអបអរសាទរ និងជូនពរឱ្យមហោស្រពសិល្បៈដ៏មានអត្ថន័យនេះ ទទួលបានជោគជ័យយ៉ាងត្រចះត្រចង់!`
      : `With the support of Mrs. Chan Davy, Co-Founder and President of Kou Pren Gpret Harmony Development Center, members of the Board of Directors were deeply honored and delighted to attend the opening ceremony of the “Khmer Journey Arts Festival,” held at the Khemara Vitou Building of the Royal Academy of Cambodia in Phnom Penh on November 14, 2026.\n\nThis participation reflects our strong commitment and support toward preserving, promoting, and showcasing Khmer arts, culture, civilization, and national identity, while contributing to the sustainable growth and enduring value of Cambodia’s cultural heritage.\n\nKou Pren Gpret Harmony Development Center firmly believes that sustainable social development must go hand in hand with the preservation of cultural values, traditions, and national identity.\n\nWe extend our warmest congratulations and best wishes for the resounding success of this meaningful arts festival!`,
    photos: nov14RawUrls.map((src, index) => ({
      id: index,
      src,
      isDrone: false,
      originalIndex: index,
      alt: `14 Nov 2026 Khmer Journey Arts Festival Photo ${index + 1}`
    })),
    hasCategories: false,
    hasVideo: true,
    isShort: true,
    videoType: 'facebook',
    videoUrl: 'https://www.facebook.com/share/v/1ELm5Y4qUu/',
    videoIframeUrl: 'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1702846801473643%2F&show_text=false&t=0',
    facebookUrl: 'https://www.facebook.com/share/v/1ELm5Y4qUu/',
    tiktokUrl: 'https://vt.tiktok.com/ZSs3GHJPf/',
    tiktokIframeUrl: 'https://www.tiktok.com/embed/v2/7716471756378082581'
  },
  {
    id: '12-nov-2026',
    dateLabel: lang.value === 'km' ? '១២ វិច្ឆិកា ២០២៦' : '12 November 2026',
    tabLabel: lang.value === 'km' ? '១២ វិច្ឆិកា ២០២៦' : '12 Nov 2026',
    tabBadge: lang.value === 'km' ? 'ទស្សនកិច្ច' : 'Visit',
    title: lang.value === 'km'
      ? 'ដំណើរទស្សនកិច្ចរបស់ ឧកញ៉ា ស្រី ចាន់ថន និងសហការី នៅគូព្រេងព្រិទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខុមរមនា'
      : 'Official Visit of Oknha Srey Chanthorn & Delegation to KouPrenGPret HDC',
    desc: lang.value === 'km'
      ? `គូព្រេងព្រិទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខុមរមនា មានសេចក្តីសោមនស្សរីករាយ និងកិត្តិយសយ៉ាងក្រៃលែង ដែលបានទទួលស្វាគមន៍ដំណើរទស្សនកិច្ចរបស់ ឧកញ៉ា ស្រី ចាន់ថន និងសហការី ដោយមានការទទួលបដិសណ្ឋារកិច្ចផ្ទាល់ពី លោក ពេជ្រ ចិត្រា ស្ថាបនិក និងប្រធានក្រុមប្រឹក្សាភិបាល «គូព្រេងព្រិទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខុមរមនា ” កាលពីថ្ងៃទី១២ ខែវិច្ឆិកា ឆ្នាំ២០២៦។\n\nក្នុងឱកាសដ៏មានអត្ថន័យនេះ ឧកញ៉ា ស្រី ចាន់ថន បានសម្តែងនូវការពេញចិត្តចំពោះទិដ្ឋភាព សោភ័ណភាព ការរៀបចំ និងសក្តានុពលរបស់គូព្រេងព្រិទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខុមរមនា។ ជាមួយគ្នានេះ លោកឧកញ៉ា និងលោក ពេជ្រ ចិត្រា ក៏បានជួបពិភាក្សាគ្នាប្រកបដោយភាពស្និទ្ធស្នាល និងផ្លែផ្កា ដោយផ្តោតលើឱកាសនៃកិច្ចសហប្រតិបត្តិការនាពេលអនាគត ក្នុងគោលបំណងរួមចំណែកលើកកម្ពស់វិស័យសិល្បៈ និងភាពយន្ត ការអភិរក្ស និងផ្សព្វផ្សាយវប្បធម៌ជាតិ ព្រមទាំងជំរុញការអភិវឌ្ឍលើវិស័យពាក់ព័ន្ធផ្សេងៗទៀត។\n\nស្នាមញញឹម ការពេញចិត្ត និងការចែករំលែកទស្សនៈដ៏មានតម្លៃក្នុងដំណើរទស្សនកិច្ចនេះ គឺជាកម្លាំងចិត្ត និងជាការលើកទឹកចិត្តដ៏មានអត្ថន័យសម្រាប់ក្រុមការងាររបស់យើងខ្ញុំ ក្នុងការបន្តអភិវឌ្ឍន៍ គូព្រេងព្រិទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខុមរមនា ឱ្យកាន់តែមានសក្តានុពល និងក្លាយជាទីកន្លែងដ៏មានតម្លៃសម្រាប់សិល្បៈ វប្បធម៌ និងការច្នៃប្រឌិត។\n\nសូមថ្លែងអំណរគុណយ៉ាងជ្រាលជ្រៅចំពោះឧកញ៉ា និងសហការី ដែលបានចំណាយពេលវេលាដ៏មានតម្លៃក្នុងការអញ្ជើញមកទស្សនា និងចែករំលែកនូវគំនិត ទស្សនៈ និងចក្ខុវិស័យល្អៗ។\n\nយើងខ្ញុំសង្ឃឹមយ៉ាងមុតមាំថា ដំណើរទស្សនកិច្ចនេះនឹងក្លាយជាចំណុចចាប់ផ្តើមនៃកិច្ចសហប្រតិបត្តិការដ៏ល្អប្រសើរ និងប្រកបដោយផ្លែផ្កានាពេលអនាគត។`
      : `KouPrenGPret Harmony Development Center was delighted and deeply honored to welcome Oknha Srey Chanthorn and his delegation on an official visit, graciously hosted by Mr. Pich Cheatra, Founder & Chairman of the Board of Directors of “KouPrenGPret Harmony Development Center,” on November 12, 2026.\n\nOn this meaningful occasion, Oknha Srey Chanthorn expressed his appreciation for the scenery, aesthetic appeal, overall arrangements, and development potential of KouPrenGPret Harmony Development Center.\n\nDuring the visit, Oknha Srey Chanthorn and Mr. Pich Cheatra also held a warm and productive discussion, exploring potential opportunities for future collaboration. The discussions focused on contributing to the advancement of the arts and film industry, preserving and promoting Cambodian national culture, and supporting development in other related sectors.\n\nThe smiles, positive impressions, and valuable exchange of ideas and perspectives during this visit have provided great encouragement and motivation to our Team. They inspire us to continue developing KouPrenGPret Harmony Development Center into an increasingly dynamic and meaningful destination for arts, culture, and creativity.\n\nWe would like to express our sincere gratitude to Oknha Srey Chanthorn and his delegation for taking the time to visit KouPrenGPret Harmony Development Center and for sharing their valuable ideas, perspectives, and inspiring vision.\n\nWe sincerely hope that this visit will mark the beginning of a strong, meaningful, and fruitful partnership in the near future.`,
    photos: nov12RawUrls.map((src, index) => ({
      id: index,
      src,
      isDrone: false,
      originalIndex: index,
      alt: `12 Nov 2026 Oknha Srey Chanthorn Visit Photo ${index + 1}`
    })),
    hasCategories: false,
    hasVideo: false
  },
  {
    id: '07-nov-2026',
    dateLabel: lang.value === 'km' ? '០៧ វិច្ឆិកា ២០២៦' : '07 November 2026',
    tabLabel: lang.value === 'km' ? '០៧ វិច្ឆិកា ២០២៦' : '07 Nov 2026',
    tabBadge: lang.value === 'km' ? 'កម្មវិធីមនុស្សធម៌' : 'Charity',
    title: lang.value === 'km'
      ? 'ព្រឹត្តិការណ៍ «Run for the Future» ដើម្បីកុមារកម្ពុជា'
      : 'Participation in "Run for the Future" for Cambodian Children',
    desc: lang.value === 'km'
      ? `គូព្រេងព្រឹទ្ធ – មជ្ឈមណ្ឌលអភិវឌ្ឍសុខដុមរមនា (KouPrenGPret – HDC) មានកិត្តិយស និងសេចក្តីសោមនស្សរីករាយ ដែលបានចូលរួមក្នុងព្រឹត្តិការណ៍ «Run for the Future» ដើម្បីរួមចំណែកជួយដល់កុមារកម្ពុជាឱ្យមានអនាគតកាន់តែប្រសើរ។\n\nការចូលរួមរត់នៅថ្ងៃនេះ មិនមែនគ្រាន់តែជាសកម្មភាពកីឡាដើម្បីសុខភាពប៉ុណ្ណោះទេ ប៉ុន្តែជាការបង្ហាញពីស្មារតីសាមគ្គីភាព មនុស្សធម៌ សេចក្តីស្រឡាញ់ និងការចែករំលែកក្តីសង្ឃឹមដល់កុមារកម្ពុជា។\n\nយើងជឿជាក់ថា ការវិនិយោគលើកុមារនៅថ្ងៃនេះ គឺជាការកសាងអនាគតដ៏ភ្លឺស្វាងសម្រាប់សង្គមជាតិនៅថ្ងៃស្អែក។ គូព្រេងព្រឹទ្ធ – មជ្ឈមណ្ឌលអភិវឌ្ឍសុខដុមរមនា ប្តេជ្ញាចិត្តបន្តចូលរួមក្នុងសកម្មភាពសង្គម និងការងារមនុស្សធម៌ ដើម្បីរួមគ្នាកសាងសហគមន៍មួយដែលពោរពេញដោយសុខដុមរមនា ឱកាស និងសេចក្តីស្រឡាញ់។\n\nរត់ដើម្បីសុខភាព រត់ដើម្បីក្តីសង្ឃឹម រត់ដើម្បីអនាគតកុមារកម្ពុជា! ០៧-១១-២០២៦`
      : `KouPrenGPret Harmony Development Center (HDC) is honored and delighted to participate in the "Run for the Future" event, contributing to a brighter future for Cambodian children.\n\nRunning today is not merely a sporting activity for health, but a demonstration of solidarity, humanity, love, and sharing hope with the children of Cambodia.\n\nWe firmly believe that investing in children today builds a bright future for our society tomorrow. KouPrenGPret Harmony Development Center is committed to continuing our involvement in social activities and humanitarian work to jointly build a community filled with harmony, opportunity, and love.\n\nRun for health, run for hope, run for the future of Cambodian children! 07-11-2026`,
    photos: nov07RawUrls.map((src, index) => ({
      id: index,
      src,
      isDrone: false,
      originalIndex: index,
      alt: `07 Nov 2026 Run for the Future Photo ${index + 1}`
    })),
    hasCategories: false,
    hasVideo: false
  },
  {
    id: '03-nov-2026',
    dateLabel: lang.value === 'km' ? '០៣ វិច្ឆិកា ២០២៦' : '03 November 2026',
    tabLabel: lang.value === 'km' ? '០៣ វិច្ឆិកា ២០២៦' : '03 Nov 2026',
    tabBadge: lang.value === 'km' ? 'កិច្ចប្រជុំ' : 'Summit',
    title: lang.value === 'km'
      ? 'កិច្ចប្រជុំក្រុមប្រឹក្សា និងនាយកផ្នែកទទួលបន្ទុក នៃគូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា'
      : 'Board of Directors & Department Heads Meeting of KouPrenGPret Harmony Development Center',
    desc: lang.value === 'km'
      ? `ថ្ងៃទី៣ ខែវិច្ឆិកា ឆ្នាំ២០២៦ លោកស្រី ច័ន្ទ ដាវី សហស្ថាបនិក និងអគ្គនាយិកា គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា បានអញ្ជើញដឹកនាំកិច្ចប្រជុំជាមួយសមាជិកក្រុមប្រឹក្សា ដែលជានាយកផ្នែកទទួលបន្ទុកនីមួយៗ។\n\nរួមគ្នាពង្រឹងភាពជាដៃគូ ការទទួលខុសត្រូវ និងកិច្ចសហការ ដើម្បីជំរុញបេសកកម្មលើសសរស្តម្ភទាំងបី៖ គូស្វាមីភរិយា • អាជីព • គ្រួសារ ឆ្ពោះទៅកាន់សហគមន៍ប្រកបដោយសុខដុមរមនា។`
      : `On November 3, 2026, Mrs. Chan Davy, Co-Founder and President of KouPrenGPret Harmony Development Center, led a strategic meeting with the members of the Board and respective department directors.\n\nTogether strengthening partnership, accountability, and collaboration to advance the mission across three key pillars: Couples • Career • Family towards a harmonious community.`,
    photos: nov03RawUrls.map((src, index) => ({
      id: index,
      src,
      isDrone: false,
      originalIndex: index,
      alt: `03 Nov 2026 Leadership Meeting Photo ${index + 1}`
    })),
    hasCategories: false,
    hasVideo: true,
    isShort: true,
    videoType: 'facebook',
    videoUrl: 'https://www.facebook.com/share/v/1ELm5Y4qUu/',
    videoIframeUrl: 'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1702846801473643%2F&show_text=false&t=0',
    facebookUrl: 'https://www.facebook.com/share/v/1ELm5Y4qUu/',
    tiktokUrl: 'https://vt.tiktok.com/ZSs3GHJPf/',
    tiktokIframeUrl: 'https://www.tiktok.com/embed/v2/7716471756378082581'
  },
  {
    id: '01-nov-2026',
    dateLabel: lang.value === 'km' ? '០១ វិច្ឆិកា ២០២៦' : '01 November 2026',
    tabLabel: lang.value === 'km' ? '០១ វិច្ឆិកា ២០២៦' : '01 Nov 2026',
    tabBadge: lang.value === 'km' ? 'ជំនួបវិនិយោគិន' : 'Investors',
    title: lang.value === 'km'
      ? 'ជំនួបពិភាក្សាការងារជាមួយវិនិយោគិនមកពីសហរដ្ឋអាមេរិក និងជប៉ុន'
      : 'US & Japan Investors Business Partnership Meeting',
    desc: lang.value === 'km'
      ? 'កាលពីថ្ងៃទី០១ ខែវិច្ឆិកា ឆ្នាំ២០២៦ លោកស្រី ច័ន្ទ ដាវី សហស្ថាបនិក និងជាអគ្គនាយិកា នៃគូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា បានទទួលស្វាគមន៍ និងជួបពិភាក្សាការងារជាមួយវិនិយោគិនមកពីសហរដ្ឋអាមេរិក និងជប៉ុន គឺលោក AKINORI DONO (នាយកគ្រប់គ្រងក្រុមហ៊ុន LONGEVITY JAPAN FOOD Co., Ltd) និងលោក JUN KURODA (មន្ត្រីផ្នែកលក់នៃក្រុមហ៊ុន VOLONTE Real Estate CO., LTD)។ ជំនួបនេះបានផ្តោតសំខាន់លើកិច្ចសហប្រតិបត្តិការផលិតបទចម្រៀង និងខ្សែភាពយន្តនៅកោះស្លាកែតស្ទូឌីយោ ព្រមទាំងការពង្រីកវិស័យសិល្បៈ វប្បធម៌ និងអាជីវកម្មផ្សេងៗ ដើម្បីលើកកម្ពស់គុណភាពផលិតកម្ម និងពង្រីកវិសាលភាពការងារកម្រិតអន្តរជាតិ។'
      : "On November 1, 2026, Mrs. Chan Davy, Co-Founder and President of KouPrenGPret Harmony Development Center, welcomed US and Japanese investors Mr. Akinori Dono (Managing Director of LONGEVITY JAPAN FOOD Co., Ltd.) and Mr. Jun Kuroda (Sales at VOLONTE Real Estate Co., Ltd.). The productive meeting focused on future partnerships in music video and film production at Cambodia's Koh Slaket Studios, alongside broader collaborations in arts, culture, and business, marking a key milestone for international growth and elevated production quality.",
    photos: nov01RawUrls.map((src, index) => {
      const isDrone = [8, 9, 10].includes(index);
      return {
        id: index,
        src,
        isDrone,
        originalIndex: index,
        alt: isDrone 
          ? `Main Event Aerial Drone Shot ${index + 1}` 
          : `Main Event Ceremony Photo ${index + 1}`
      };
    }),
    hasCategories: true,
    hasVideo: true,
    videoUrl: 'https://www.facebook.com/kouprengpret/videos/2375841119822345/',
    videoIframeUrl: 'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Fkouprengpret%2Fvideos%2F2375841119822345%2F&show_text=false&t=0'
  },
  {
    id: '25-sep-2026',
    dateLabel: lang.value === 'km' ? '២៥ កញ្ញា ២០២៦' : '25 September 2026',
    tabLabel: lang.value === 'km' ? '២៥ កញ្ញា ២០២៦' : '25 Sep 2026',
    tabBadge: lang.value === 'km' ? 'ជំនួបសម្តែងការគួរសម' : 'Courtesy Visit',
    title: lang.value === 'km'
      ? 'ជំនួបសម្តែងការគួរសមជាមួយ អភិបាលខេត្តមណ្ឌលគិរី (២៥ កញ្ញា ២០២៦)'
      : 'Courtesy Visit Governor of Mondulkiri (September 25, 2026)',
    desc: lang.value === 'km'
      ? 'ជំនួបសម្តែងការគួរសមរវាងគណៈប្រតិភូ គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (HDC) ជាមួយឯកឧត្តមអភិបាលនៃគណៈអភិបាលខេត្តមណ្ឌលគិរី នាថ្ងៃទី ២៥ ខែ កញ្ញា ឆ្នាំ ២០២៦។'
      : 'Official courtesy visit by the delegation of KouPrenGPret Harmony Development Center (HDC) with the Governor of Mondulkiri Province on September 25, 2026.',
    photos: sep25RawUrls.map((src, index) => ({
      id: index,
      src,
      isDrone: false,
      originalIndex: index,
      alt: `25 Sep 2026 Courtesy Visit Governor of Mondulkiri Photo ${index + 1}`
    })),
    hasCategories: false,
    hasVideo: false
  }
]);

const activeEvent = computed(() => {
  return eventsList.value.find(e => e.id === currentEventId.value) || eventsList.value[0];
});

const activeEventDescSegments = computed(() => {
  const desc = String(activeEvent.value?.desc || '');
  const regex = /📅\s*([^\n]+)/g;
  const segments = [];
  let lastIndex = 0;
  let m;
  while ((m = regex.exec(desc)) !== null) {
    if (m.index > lastIndex) {
      segments.push({ isDate: false, text: desc.slice(lastIndex, m.index) });
    }
    segments.push({ isDate: true, text: m[1].trim() });
    lastIndex = m.index + m[0].length;
  }
  if (lastIndex < desc.length) {
    segments.push({ isDate: false, text: desc.slice(lastIndex) });
  }
  return segments;
});

const activeEventCalendarParts = computed(() => {
  const match = String(activeEvent.value?.id || '').match(/^(\d{1,2})-([a-z]{3})-(\d{4})/i);
  if (match) {
    return {
      day: String(parseInt(match[1], 10)),
      month: match[2].toUpperCase()
    };
  }
  return { month: 'DEC', day: '24' };
});

const currentEventIndex = computed(() => {
  const idx = eventsList.value.findIndex(e => e.id === currentEventId.value);
  return idx >= 0 ? idx : 0;
});

const isDropdownOpen = ref(false);
const dropdownRef = ref(null);

const featuredIds = new Set(['01-jan-2027', '31-dec-2026', '27-dec-2026', '24-dec-2026', '21-dec-2026', '17-dec-2026', '05-dec-2026', '03-dec-2026', '02-dec-2026', '28-nov-2026', '24-nov-2026', '23-nov-2026', '22-nov-2026', '17-nov-2026', '16-nov-2026', '15-nov-2026', '14-nov-2026', '12-nov-2026', '07-nov-2026']);
const recentIds = new Set(['01-jan-2027', '31-dec-2026', '27-dec-2026', '24-dec-2026', '21-dec-2026', '17-dec-2026', '05-dec-2026', '03-dec-2026', '02-dec-2026', '28-nov-2026', '24-nov-2026', '23-nov-2026', '22-nov-2026', '17-nov-2026', '16-nov-2026']);

const isFeaturedEvent = (id) => featuredIds.has(id);
const isRecentEvent = (id) => recentIds.has(id);

const selectedCategory = ref('all');

const switchEvent = (eventId) => {
  currentEventId.value = eventId;
  selectedCategory.value = 'all';
  if (route.query.event !== eventId) {
    router.replace({ query: { ...route.query, event: eventId } });
  }
};

// Shareable domain URL & platform sharing helpers
const isShareOpen = ref(false);
const shareRef = ref(null);
const copiedState = ref('');
let copyTimer = null;

const shareableEventUrl = computed(() => {
  const base = getPublicShareOrigin();
  return `${base}/events/main-events?event=${encodeURIComponent(activeEvent.value.id)}`;
});

const shareSummaryText = computed(() => {
  const parts = String(activeEvent.value.desc || '')
    .split(/\n+/)
    .map(p => p.replace(/\s+/g, ' ').trim())
    .filter(Boolean);
  const normTitle = String(activeEvent.value.title || '').replace(/[។.\s]+/g, '').toLowerCase();
  const body = parts.find((p, i) => !(i === 0 && p.replace(/[។.\s]+/g, '').toLowerCase() === normTitle)) || parts[0] || '';
  const paragraph = body.length > 320 ? `${body.slice(0, 317)}...` : body;
  return paragraph ? `${activeEvent.value.title}\n\n${paragraph}` : activeEvent.value.title;
});

const facebookShareHref = computed(() =>
  buildFacebookShareUrl(shareableEventUrl.value, buildReadMoreCaption(activeEvent.value.title, shareSummaryText.value))
);

const onFacebookEventShare = () => {
  copyCaptionForFacebook(buildReadMoreCaption(activeEvent.value.title, shareSummaryText.value, shareableEventUrl.value));
};

const telegramShareHref = computed(() =>
  `https://t.me/share/url?url=${encodeURIComponent(shareableEventUrl.value)}&text=${encodeURIComponent(shareSummaryText.value)}`
);

const setCopiedFeedback = (mode) => {
  copiedState.value = mode;
  if (copyTimer) clearTimeout(copyTimer);
  copyTimer = setTimeout(() => {
    copiedState.value = '';
  }, 3000);
};

const copyShareLink = async (mode = 'copied') => {
  const url = shareableEventUrl.value;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(url);
    } else {
      const ta = document.createElement('textarea');
      ta.value = url;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedFeedback(mode);
  } catch {
    setCopiedFeedback(mode);
  }
};

const shareToInstagramOrMore = async () => {
  if (typeof navigator !== 'undefined' && navigator.share) {
    try {
      await navigator.share({
        title: activeEvent.value.title,
        text: shareSummaryText.value,
        url: shareableEventUrl.value
      });
      return;
    } catch {
      // Fallback to copy link if user cancels or browser rejects
    }
  }
  await copyShareLink('instagram');
};

watch(
  () => route.query.event,
  (evId) => {
    const resolvedId = evId === 'brand-leadership-2027' ? '31-dec-2026' : evId;
    if (resolvedId && eventsList.value.some(e => e.id === resolvedId)) {
      currentEventId.value = resolvedId;
      selectedCategory.value = 'all';
    }
  },
  { immediate: true }
);

const selectEvent = (eventId) => {
  switchEvent(eventId);
  isDropdownOpen.value = false;
};

const goToPrevEvent = () => {
  if (currentEventIndex.value > 0) {
    selectEvent(eventsList.value[currentEventIndex.value - 1].id);
  }
};

const goToNextEvent = () => {
  if (currentEventIndex.value < eventsList.value.length - 1) {
    selectEvent(eventsList.value[currentEventIndex.value + 1].id);
  }
};

const handleOutsideClick = (e) => {
  if (dropdownRef.value && !dropdownRef.value.contains(e.target)) {
    isDropdownOpen.value = false;
  }
  if (shareRef.value && !shareRef.value.contains(e.target)) {
    isShareOpen.value = false;
  }
};

const handleKeydown = (e) => {
  if (e.key === 'Escape' && isDropdownOpen.value) {
    isDropdownOpen.value = false;
  }
};

onMounted(() => {
  document.addEventListener('click', handleOutsideClick);
  document.addEventListener('keydown', handleKeydown);
});

onBeforeUnmount(() => {
  document.removeEventListener('click', handleOutsideClick);
  document.removeEventListener('keydown', handleKeydown);
  document.body.style.overflow = '';
});

const droneCount = computed(() => activeEvent.value.photos.filter(p => p.isDrone).length);
const groundCount = computed(() => activeEvent.value.photos.filter(p => !p.isDrone).length);

const getCategoryPhotoCount = (categoryId) => {
  if (categoryId === 'all') return activeEvent.value.photos.length;
  return activeEvent.value.photos.filter(p => p.category === categoryId).length;
};

const filteredPhotos = computed(() => {
  if (!activeEvent.value.hasCategories || selectedCategory.value === 'all') {
    return activeEvent.value.photos;
  }
  // Support custom ceremony categories for Nov 28
  if (activeEvent.value.categories && activeEvent.value.categories.length > 0) {
    return activeEvent.value.photos.filter(p => p.category === selectedCategory.value);
  }
  // Fallback for drone / ground events
  if (selectedCategory.value === 'drone') {
    return activeEvent.value.photos.filter(p => p.isDrone);
  }
  if (selectedCategory.value === 'ground') {
    return activeEvent.value.photos.filter(p => !p.isDrone);
  }
  return activeEvent.value.photos;
});

// Modal state
const isModalOpen = ref(false);
const currentPhotoIndex = ref(0);
const openModalWithShare = ref(false);

const openGalleryModal = (index, withShare = false) => {
  currentPhotoIndex.value = index;
  openModalWithShare.value = !!withShare;
  isModalOpen.value = true;
};

const closeGalleryModal = () => {
  isModalOpen.value = false;
  openModalWithShare.value = false;
  if (route.query.photo) {
    const { photo: _removed, ...rest } = route.query;
    router.replace({ query: rest });
  }
};

watch(
  () => route.query.photo,
  (rawPhoto) => {
    const num = parseInt(String(rawPhoto || ''), 10);
    if (Number.isFinite(num) && num >= 1 && num <= activeEvent.value.photos.length) {
      openGalleryModal(num - 1, false);
    }
  },
  { immediate: true }
);

// TikTok Vertical Reels Modal state
const isReelsModalOpen = ref(false);
const activeReelIndex = ref(0);

const nov28ReelsData = computed(() => getNov28ReelsList(lang.value));

const activeReelsList = computed(() => {
  if (activeEvent.value.id.startsWith('28-nov-2026')) {
    return nov28ReelsData.value;
  }
  if (activeEvent.value.id === '02-dec-2026') {
    return nov28ReelsData.value.slice(22);
  }
  return activeEvent.value.facebookLinks || [];
});

const openReelsModal = (index = 0) => {
  activeReelIndex.value = index;
  isReelsModalOpen.value = true;
};

const closeReelsModal = () => {
  isReelsModalOpen.value = false;
};
</script>

<style scoped>
.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.82rem;
  color: #64748b;
}

.breadcrumb-trail a {
  color: var(--primary-blue);
  font-weight: 600;
  text-decoration: none;
}

.active-crumb {
  color: var(--accent-red);
  font-weight: 600;
}

/* Event Switcher Bar (Dropdown + Prev/Next) */
.event-switcher-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 18px 0 22px;
  position: relative;
}

.event-dropdown-container {
  position: relative;
  flex: 1;
  min-width: 0;
}

.event-dropdown-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 16px;
  background: var(--primary-blue);
  color: #ffffff;
  border: 1.5px solid var(--primary-blue);
  border-radius: 12px;
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
  box-shadow: 0 4px 12px rgba(0, 45, 92, 0.14);
}

.event-dropdown-trigger:hover,
.event-dropdown-trigger.open {
  background: #003a75;
  border-color: #003a75;
}

.trigger-main {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex-wrap: wrap;
}

.trigger-ico {
  color: #fde68a;
  flex-shrink: 0;
}

.trigger-date {
  white-space: nowrap;
}

.trigger-count {
  font-size: 0.78rem;
  opacity: 0.85;
}

.trigger-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.event-position-tag {
  font-size: 0.74rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.16);
  color: #e2e8f0;
}

.chevron-ico {
  transition: transform 0.2s ease;
  color: #cbd5e1;
}

.chevron-ico.rotated {
  transform: rotate(180deg);
}

.event-dropdown-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  z-index: 40;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.14);
  max-height: 360px;
  overflow-y: auto;
  padding: 6px;
}

.event-dropdown-item {
  width: 100%;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px 12px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: #334155;
  cursor: pointer;
  transition: background 0.15s ease;
}

.event-dropdown-item:hover {
  background: #f1f5f9;
}

.event-dropdown-item.active {
  background: #eff6ff;
  color: var(--primary-blue);
}

.dropdown-item-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
}

.dropdown-item-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.82rem;
  font-weight: 700;
}

.item-ico {
  color: var(--accent-gold);
  flex-shrink: 0;
}

.dropdown-item-right {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.item-photo-count {
  font-size: 0.75rem;
  color: #64748b;
  font-weight: 600;
}

.item-check-ico {
  color: var(--primary-blue);
}

.dropdown-item-title {
  font-size: 0.8rem;
  color: #64748b;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  padding-left: 19px;
}

.event-dropdown-item.active .dropdown-item-title {
  color: #1e40af;
  font-weight: 500;
}

.event-nav-arrows {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.nav-arrow-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 10px 12px;
  background: #f8fafc;
  border: 1.5px solid #e2e8f0;
  border-radius: 10px;
  color: #334155;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.nav-arrow-btn:hover:not(:disabled) {
  background: #f1f5f9;
  color: var(--primary-blue);
  border-color: #cbd5e1;
}

.nav-arrow-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.dropdown-fade-enter-active,
.dropdown-fade-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.dropdown-fade-enter-from,
.dropdown-fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

.tab-badge-pill {
  font-size: 0.72rem;
  padding: 2px 8px;
  border-radius: 10px;
  background: #e2e8f0;
  color: #475569;
  font-weight: 700;
}

.event-dropdown-trigger .tab-badge-pill {
  background: rgba(255, 255, 255, 0.22);
  color: #ffffff;
}

.tab-badge-pill.badge-today {
  background: #fef3c7;
  color: #92400e;
}

.event-dropdown-trigger .tab-badge-pill.badge-today {
  background: #fde68a;
  color: #78350f;
}

@media (max-width: 640px) {
  .event-switcher-bar {
    flex-direction: column;
    align-items: stretch;
  }

  .event-nav-arrows {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }

  .nav-arrow-btn {
    justify-content: center;
  }
}

/* Gallery Section */
.gallery-main-card {
  padding: 24px 28px 32px;
  background: #ffffff;
  border-radius: var(--radius-md);
  box-shadow: 0 4px 18px rgba(0, 45, 92, 0.05);
}

.gallery-controls-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  padding-bottom: 14px;
  border-bottom: 1px solid #edf1f5;
  flex-wrap: wrap;
  gap: 12px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.gold-ico {
  color: var(--accent-gold);
}

.gallery-heading {
  font-size: 1.12rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
}

.count-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.75rem;
  font-weight: 700;
  color: #996515;
  background: #fff8e7;
  border: 1px solid #f0d58a;
  padding: 3px 10px;
  border-radius: 12px;
}

.filter-tab-pills {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.tab-pill {
  background: #f1f5f9;
  color: #475569;
  border: 1px solid #e2e8f0;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.tab-pill:hover {
  background: #e2e8f0;
  color: var(--primary-blue);
}

.tab-pill.active {
  background: var(--primary-blue);
  color: #ffffff;
  border-color: var(--primary-blue);
}

/* Photos Grid */
.photos-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.photo-card {
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: 10px;
  overflow: hidden;
  background: #0f172a;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  border: 1px solid #e2e8f0;
}

.photo-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 18px rgba(0, 45, 92, 0.16);
}

.img-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
}

.gallery-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;
}

.photo-card:hover .gallery-img {
  transform: scale(1.05);
}

/* Single-photo full-width showcase frame (no cropping, crisp presentation) */
.photos-grid.is-single-photo {
  grid-template-columns: 1fr !important;
  max-width: 620px;
  margin: 0 auto;
}

.photos-grid.is-single-photo .photo-card {
  aspect-ratio: auto;
  border-radius: 16px;
  background: #f8fafc;
  border: 1.5px solid rgba(197, 155, 39, 0.45);
  box-shadow: 0 10px 30px rgba(0, 45, 92, 0.1);
}

.photos-grid.is-single-photo .img-wrapper {
  height: auto;
}

.photos-grid.is-single-photo .gallery-img {
  width: 100%;
  height: auto;
  object-fit: contain;
}

.photos-grid.is-single-photo .photo-card:hover .gallery-img {
  transform: scale(1.015);
}

.photo-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.6) 0%, transparent 60%);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.25s ease;
}

.photo-card:hover .photo-overlay {
  opacity: 1;
}

.zoom-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  background: rgba(255, 255, 255, 0.95);
  color: var(--primary-blue);
  font-size: 0.78rem;
  font-weight: 700;
  border-radius: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.drone-tag {
  position: absolute;
  top: 8px;
  left: 8px;
  background: var(--accent-red);
  color: #ffffff;
  font-size: 0.68rem;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 4px;
}

.photo-idx-tag {
  position: absolute;
  bottom: 8px;
  right: 8px;
  font-size: 0.72rem;
  font-weight: 700;
  color: #ffffff;
  background: rgba(0, 0, 0, 0.6);
  padding: 2px 6px;
  border-radius: 4px;
}

/* Video Highlight Section */
.video-section-card {
  margin-top: 24px;
  padding: 24px 28px 32px;
  background: #ffffff;
  border-radius: var(--radius-md);
  box-shadow: 0 4px 18px rgba(0, 45, 92, 0.05);
}

.video-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  padding-bottom: 14px;
  border-bottom: 1px solid #edf1f5;
  flex-wrap: wrap;
  gap: 12px;
}

.video-heading {
  font-size: 1.12rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
}

.video-badge-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.75rem;
  font-weight: 700;
  color: #1877f2;
  background: #edf5ff;
  border: 1px solid #cce1ff;
  padding: 3px 10px;
  border-radius: 12px;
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
  gap: 6px;
  padding: 6px 14px;
  background: #ff0000;
  color: #ffffff;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s ease;
  box-shadow: 0 2px 6px rgba(255, 0, 0, 0.25);
}

.yt-watch-btn:hover {
  background: #cc0000;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(255, 0, 0, 0.35);
  color: #ffffff;
}

.youtube-badge {
  background: #fee2e2 !important;
  color: #dc2626 !important;
  border-color: #fca5a5 !important;
}

.video-short-wrapper {
  max-width: 420px !important;
  aspect-ratio: 9 / 16 !important;
  margin: 0 auto;
}

.video-iframe-player {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: none;
}

.dual-video-players-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
  max-width: 780px;
  margin: 0 auto;
}

.dual-video-card {
  display: flex;
  flex-direction: column;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.08);
}

.dual-video-card-label {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 9px 12px;
  font-size: 0.82rem;
  font-weight: 700;
  color: #ffffff;
}

.dual-video-card-label.fb-label {
  background: linear-gradient(135deg, #1877f2 0%, #0d5bd9 100%);
}

.dual-video-card-label.tiktok-label {
  background: linear-gradient(135deg, #111827 0%, #1f2937 100%);
}

.dual-video-frame-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 9 / 16;
  min-height: 540px;
  background: #000000;
}

@media (max-width: 768px) {
  .dual-video-players-grid {
    grid-template-columns: 1fr;
    max-width: 360px;
  }
}

.fb-watch-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #1877f2;
  color: #ffffff;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  text-decoration: none;
  transition: all var(--transition-fast);
  box-shadow: 0 2px 8px rgba(24, 119, 242, 0.25);
}

.fb-watch-btn:hover {
  background: #1464cc;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(24, 119, 242, 0.35);
  color: #ffffff;
}

.tiktok-watch-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: linear-gradient(135deg, #111827 0%, #1f2937 100%);
  color: #ffffff;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid rgba(37, 244, 238, 0.45);
  transition: all var(--transition-fast);
  box-shadow: 0 2px 8px rgba(17, 24, 39, 0.25);
}

.tiktok-watch-btn:hover {
  background: #000000;
  border-color: rgba(254, 44, 85, 0.75);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(254, 44, 85, 0.28);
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

/* Facebook Multiple Reels Section */
.fb-links-container {
  max-width: 860px;
  margin: 0 auto 18px;
  padding: 14px 18px;
  background: linear-gradient(135deg, #f8fbff 0%, #eef5ff 100%);
  border: 1px solid #bfdbfe;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(37, 99, 235, 0.05);
}

.fb-links-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid #e0edff;
  flex-wrap: wrap;
  gap: 10px;
}

.fb-links-title-wrap {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.fb-title-icon {
  color: #1d4ed8;
  flex-shrink: 0;
}

.fb-links-title {
  font-size: 0.88rem;
  font-weight: 700;
  color: #1d4ed8;
  font-family: var(--font-khmer-title);
}

.fb-reels-count-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  background: #dbeafe;
  color: #1e40af;
  font-size: 0.72rem;
  font-weight: 700;
  border-radius: 10px;
}

/* TikTok Play Mode Button */
.tiktok-play-mode-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 14px;
  background: linear-gradient(135deg, #000000 0%, #1e1e24 100%);
  border: 1px solid #334155;
  border-radius: 999px;
  color: #ffffff;
  font-size: 0.82rem;
  font-weight: 700;
  font-family: var(--font-khmer-title);
  cursor: pointer;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.18);
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.tiktok-play-mode-btn:hover {
  background: linear-gradient(135deg, #fe2c55 0%, #25f4ee 100%);
  color: #ffffff;
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(254, 44, 85, 0.35);
  border-color: transparent;
}

.tiktok-btn-icon-wrap {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.tiktok-btn-play-ico {
  fill: currentColor;
  stroke: none;
  margin-left: 1px;
}

/* Modern Video Cards Grid for Reels */
.fb-reels-cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
  margin-top: 6px;
}

.reel-video-card {
  position: relative;
  background: #ffffff;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid #dbeafe;
  box-shadow: 0 4px 14px rgba(37, 99, 235, 0.08);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1);
}

.reel-video-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 26px rgba(37, 99, 235, 0.2);
  border-color: #3b82f6;
}

.reel-card-thumb-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 9 / 14;
  background: #0f172a;
  overflow: hidden;
}

.reel-card-thumb-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.reel-video-card:hover .reel-card-thumb-img {
  transform: scale(1.06);
}

.reel-card-thumb-fallback {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #64748b;
  background: #1e293b;
}

.reel-card-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0.7) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.reel-play-circle {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(24, 119, 242, 0.9);
  border: 2px solid rgba(255, 255, 255, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  box-shadow: 0 0 20px rgba(24, 119, 242, 0.7);
  transition: all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.reel-video-card:hover .reel-play-circle {
  transform: scale(1.18);
  background: #1877f2;
  box-shadow: 0 0 28px rgba(24, 119, 242, 1);
}

.reel-play-svg {
  fill: #ffffff;
  stroke: none;
  margin-left: 2px;
}

.reel-duration-tag {
  position: absolute;
  bottom: 8px;
  right: 8px;
  padding: 2px 7px;
  background: rgba(0, 0, 0, 0.75);
  border-radius: 6px;
  font-size: 0.68rem;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: 0.5px;
}

.reel-top-badges {
  position: absolute;
  top: 8px;
  left: 8px;
  right: 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  pointer-events: none;
}

.reel-num-badge {
  padding: 2px 8px;
  background: rgba(0, 0, 0, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 6px;
  color: #ffffff;
  font-size: 0.7rem;
  font-weight: 800;
}

.reel-custom-tag {
  padding: 2px 8px;
  background: rgba(37, 99, 235, 0.9);
  border-radius: 6px;
  color: #ffffff;
  font-size: 0.68rem;
  font-weight: 700;
  font-family: var(--font-khmer-title);
}

.reel-card-content {
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  flex: 1;
  justify-content: space-between;
  background: #ffffff;
}

.reel-card-title {
  margin: 0 0 8px;
  font-size: 0.85rem;
  font-weight: 700;
  color: #1e3a8a;
  font-family: var(--font-khmer-title);
  line-height: 1.35;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.reel-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 6px;
  border-top: 1px solid #f1f5f9;
}

.reel-watch-hint {
  font-size: 0.72rem;
  font-weight: 700;
  color: #2563eb;
  font-family: var(--font-khmer-title);
}

.reel-card-fb-link {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 2px 7px;
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  color: #1d4ed8;
  font-size: 0.68rem;
  font-weight: 800;
  border-radius: 6px;
  text-decoration: none;
  transition: all 0.2s;
}

.reel-card-fb-link:hover {
  background: #1877f2;
  border-color: #1877f2;
  color: #ffffff;
}

/* Fallback Grid pills */
.fb-reels-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 10px;
}

.fb-reel-pill {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  background: #ffffff;
  border: 1px solid #cfe2ff;
  border-radius: 10px;
  color: #1e3a8a;
  font-size: 0.82rem;
  font-weight: 600;
  font-family: var(--font-khmer-title);
  cursor: pointer;
  text-align: left;
  transition: all 0.22s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
}

.fb-reel-pill:hover {
  background: linear-gradient(135deg, #1877f2 0%, #0d65d9 100%);
  border-color: #1877f2;
  color: #ffffff;
  transform: translateY(-2px);
  box-shadow: 0 4px 14px rgba(24, 119, 242, 0.28);
}

.fb-reel-pill:hover .reel-dot {
  background: #ffffff;
  box-shadow: 0 0 6px rgba(255, 255, 255, 0.8);
}

.fb-reel-pill:hover .reel-order-badge {
  background: rgba(255, 255, 255, 0.2);
  color: #ffffff;
}

.fb-reel-pill:hover .reel-view-tag {
  background: rgba(255, 255, 255, 0.2);
  color: #ffffff;
}

.fb-reel-pill:hover .reel-external-icon-btn {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.25);
}

.reel-pill-left {
  display: flex;
  align-items: center;
  gap: 8px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
}

.reel-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #2563eb;
  flex-shrink: 0;
  transition: all 0.2s;
}

.reel-order-badge {
  font-size: 0.7rem;
  font-weight: 700;
  padding: 1px 5px;
  background: #eff6ff;
  color: #3b82f6;
  border-radius: 4px;
  flex-shrink: 0;
  transition: all 0.2s;
}

.reel-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.reel-pill-right {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  margin-left: 8px;
}

.reel-view-tag {
  font-size: 0.7rem;
  font-weight: 700;
  padding: 2px 7px;
  background: #f1f5f9;
  color: #475569;
  border-radius: 6px;
  transition: all 0.2s;
}

.reel-external-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  color: #64748b;
  background: #f8fafc;
  text-decoration: none;
  transition: all 0.2s;
}

.reel-external-icon-btn:hover {
  background: #ffffff;
  color: #1877f2;
  transform: scale(1.15);
}

/* Responsive */
@media (max-width: 992px) {
  .photos-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .photos-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
  }
  .gallery-main-card,
  .video-section-card {
    padding: 20px 16px;
  }
}

@media (max-width: 600px) {
  .gallery-main-card,
  .video-section-card {
    padding: 16px 12px 20px;
  }

  .event-nav-tabs-wrapper {
    flex-direction: column;
    gap: 8px;
  }

  .event-nav-tab {
    width: 100%;
    justify-content: space-between;
  }

  .video-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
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
  gap: 6px;
  padding: 6px 14px;
  background: #ff0000;
  color: #ffffff;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s ease;
  box-shadow: 0 2px 6px rgba(255, 0, 0, 0.25);
}

.yt-watch-btn:hover {
  background: #cc0000;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(255, 0, 0, 0.35);
  color: #ffffff;
}

.youtube-badge {
  background: #fee2e2 !important;
  color: #dc2626 !important;
  border-color: #fca5a5 !important;
}

.video-short-wrapper {
  max-width: 420px !important;
  aspect-ratio: 9 / 16 !important;
  margin: 0 auto;
}

.video-iframe-player {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: none;
}

.dual-video-players-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
  max-width: 780px;
  margin: 0 auto;
}

.dual-video-card {
  display: flex;
  flex-direction: column;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.08);
}

.dual-video-card-label {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 9px 12px;
  font-size: 0.82rem;
  font-weight: 700;
  color: #ffffff;
}

.dual-video-card-label.fb-label {
  background: linear-gradient(135deg, #1877f2 0%, #0d5bd9 100%);
}

.dual-video-card-label.tiktok-label {
  background: linear-gradient(135deg, #111827 0%, #1f2937 100%);
}

.dual-video-frame-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 9 / 16;
  min-height: 540px;
  background: #000000;
}

@media (max-width: 768px) {
  .dual-video-players-grid {
    grid-template-columns: 1fr;
    max-width: 360px;
  }
}

.fb-watch-btn,
.tiktok-watch-btn {
    width: 100%;
    justify-content: center;
  }

  .gallery-controls-header {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }

  .filter-tab-pills {
    display: flex;
    overflow-x: auto;
    width: 100%;
    padding-bottom: 4px;
    gap: 6px;
    flex-wrap: nowrap;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }

  .tab-pill {
    flex-shrink: 0;
    white-space: nowrap;
  }
}

/* Empty State Card for Pending Event Photos */
.event-photos-pending-card {
  padding: 48px 24px;
  text-align: center;
  background: #f8fafc;
  border: 1px dashed #cbd5e1;
  border-radius: 12px;
  margin: 10px 0;
}

.pending-icon-circle {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
}

.pending-ico {
  color: #1d4ed8;
}

.pending-title {
  font-family: var(--font-khmer-title, var(--font-eng-title));
  font-size: 1.15rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 8px;
}

.pending-desc {
  font-family: var(--font-khmer-body, sans-serif);
  font-size: 0.92rem;
  color: #64748b;
  max-width: 620px;
  margin: 0 auto;
  line-height: 1.7;
}

/* Twibbonize Profile Frame Upload Card */
.twibbon-campaign-card {
  margin-top: 18px;
  padding: 24px 20px;
  border-radius: 16px;
  background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%);
  border: 2px solid #d4af37;
  box-shadow: 0 8px 24px rgba(180, 130, 30, 0.14);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 16px;
}

.twibbon-preview-thumb {
  width: 100%;
  max-width: 340px;
  aspect-ratio: 1 / 1;
  border-radius: 16px;
  overflow: hidden;
  border: 3px solid #d4af37;
  box-shadow: 0 12px 28px rgba(129, 24, 47, 0.18);
  flex-shrink: 0;
  background: #ffffff;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.twibbon-preview-thumb:hover {
  transform: scale(1.02);
  box-shadow: 0 16px 34px rgba(129, 24, 47, 0.24);
}

.twibbon-preview-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.twibbon-card-info {
  min-width: 0;
  max-width: 560px;
  text-align: center;
}

.twibbon-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 12px;
  border-radius: 999px;
  background: #81182f;
  color: #fde68a;
  font-family: var(--font-khmer-title, sans-serif);
  font-size: 0.74rem;
  font-weight: 700;
  margin-bottom: 8px;
}

.twibbon-card-title {
  margin: 0 0 6px;
  font-family: var(--font-khmer-title, sans-serif);
  font-size: 1.05rem;
  font-weight: 800;
  color: #002d5c;
  line-height: 1.45;
}

.twibbon-campaign-card .twibbon-card-desc {
  margin: 0;
  font-size: 0.88rem;
  color: #334155 !important;
  opacity: 1 !important;
  line-height: 1.6;
}

.section-title-box .twibbon-upload-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 13px 30px;
  border-radius: 999px;
  background: linear-gradient(135deg, #9a1d39 0%, #c81e42 55%, #d97706 100%) !important;
  color: #ffffff !important;
  font-family: var(--font-khmer-title, sans-serif);
  font-size: 0.94rem;
  font-weight: 700;
  text-decoration: none !important;
  white-space: nowrap;
  flex-shrink: 0;
  border: 2px solid #fde68a !important;
  box-shadow: 0 6px 18px rgba(154, 29, 57, 0.34), 0 0 0 3px rgba(245, 158, 11, 0.25);
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
}

.section-title-box .twibbon-upload-btn:hover {
  transform: translateY(-2px);
  filter: brightness(1.08);
  box-shadow: 0 10px 24px rgba(154, 29, 57, 0.42), 0 0 0 4px rgba(245, 158, 11, 0.35);
}

@media (max-width: 768px) {
  .twibbon-campaign-card {
    padding: 18px 14px !important;
  }

  .twibbon-preview-thumb {
    max-width: 280px !important;
  }

  .section-title-box .twibbon-upload-btn {
    width: 100% !important;
    max-width: 340px;
    box-sizing: border-box;
  }
}

.photo-share-pill-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 32px;
  height: 32px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: rgba(11, 28, 60, 0.78);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.18s ease, background 0.18s ease;
}

.photo-share-pill-btn:hover {
  background: #1d4ed8;
  transform: scale(1.08);
}

/* ── Event Share Link Bar ── */
.event-share-bar {
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px dashed #e2e8f0;
}

.event-share-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.share-main-btn,
.share-platform-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 36px;
  padding: 0 14px;
  border-radius: 999px;
  font-family: var(--font-khmer-title, sans-serif);
  font-size: 0.82rem;
  font-weight: 700;
  text-decoration: none !important;
  cursor: pointer;
  border: 1px solid transparent;
  transition: transform 0.18s ease, box-shadow 0.18s ease, filter 0.18s ease;
  white-space: nowrap;
}

.share-main-btn {
  background: linear-gradient(135deg, #0b1c3c 0%, #1e3a8a 100%);
  color: #ffffff;
  box-shadow: 0 3px 10px rgba(11, 28, 60, 0.2);
}

.share-main-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 5px 14px rgba(11, 28, 60, 0.28);
}

.share-platform-btn.share-fb {
  background: #1877f2;
  color: #ffffff !important;
}

.share-platform-btn.share-tg {
  background: #0088cc;
  color: #ffffff !important;
}

.share-platform-btn.share-ig {
  background: linear-gradient(135deg, #f58529 0%, #dd2a7b 55%, #8134af 100%);
  color: #ffffff !important;
}

.share-platform-btn.share-copy {
  background: #f8fafc;
  color: #1e293b;
  border-color: #cbd5e1;
}

.share-platform-btn:hover {
  transform: translateY(-1px);
  filter: brightness(1.06);
}

.share-link-drawer {
  margin-top: 12px;
  padding: 12px 14px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
}

.share-url-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.share-url-input {
  flex: 1;
  min-width: 0;
  height: 36px;
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #334155;
  font-size: 0.82rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}

.share-drawer-copy-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 36px;
  padding: 0 14px;
  border-radius: 8px;
  border: none;
  background: #81182f;
  color: #ffffff;
  font-family: var(--font-khmer-title, sans-serif);
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
}

.share-drawer-copy-btn:hover {
  background: #9a1d39;
}

.share-hint-msg {
  margin: 8px 0 0;
  font-size: 0.82rem;
  color: #0f766e;
  font-weight: 600;
}

.inline-cal-row {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  vertical-align: middle;
}

.inline-cal-icon {
  display: inline-flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-start;
  flex-shrink: 0;
  width: 26px;
  height: 27px;
  box-sizing: border-box;
  border-radius: 5px;
  border: 1.5px solid #cbd5e1;
  background: #ffffff;
  overflow: hidden;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.12);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  line-height: 1;
}

.inline-cal-month {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  background: #dc2626;
  color: #ffffff;
  font-size: 7px;
  font-weight: 800;
  letter-spacing: 0.4px;
  padding: 2px 0 1.5px;
  text-transform: uppercase;
}

.inline-cal-day {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #0f172a;
  font-size: 11.5px;
  font-weight: 800;
}

/* ═══════════════════════════════════════════════════════════════
   ROYAL NEW YEAR 2027 BLESSING GALLERY SHOWCASE
   ═══════════════════════════════════════════════════════════════ */
.ny2027-showcase-section {
  background: linear-gradient(180deg, #071734 0%, #0b2248 45%, #071630 100%) !important;
  border: 1.5px solid rgba(212, 175, 55, 0.55) !important;
  box-shadow: 0 20px 50px rgba(5, 16, 40, 0.35), inset 0 1px 0 rgba(254, 240, 138, 0.22) !important;
}

.ny2027-showcase-section .gallery-controls-header {
  border-bottom-color: rgba(212, 175, 55, 0.25);
}

.ny2027-showcase-section .gallery-heading {
  color: #fef3c7;
}

.ny2027-showcase-section .count-pill {
  background: rgba(212, 175, 55, 0.2);
  color: #fde68a;
  border-color: rgba(253, 230, 138, 0.45);
}

.ny2027-royal-hero {
  position: relative;
  overflow: hidden;
  border-radius: 16px;
  padding: 28px 20px 26px;
  margin-bottom: 22px;
  background: radial-gradient(circle at 50% 25%, rgba(28, 74, 145, 0.85) 0%, rgba(7, 23, 52, 0.96) 75%);
  border: 1.5px solid rgba(243, 208, 138, 0.48);
  box-shadow: inset 0 0 40px rgba(212, 175, 55, 0.14), 0 12px 30px rgba(0, 0, 0, 0.28);
  text-align: center;
}

.ny2027-sparkles {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.ny-star {
  position: absolute;
  color: #fde68a;
  animation: nyStarTwinkle 3.2s ease-in-out infinite;
  text-shadow: 0 0 12px rgba(253, 224, 71, 0.85);
}

.ny-star.s1 { top: 14%; left: 10%; font-size: 16px; animation-delay: 0s; }
.ny-star.s2 { top: 22%; right: 12%; font-size: 20px; animation-delay: 0.7s; }
.ny-star.s3 { bottom: 20%; left: 16%; font-size: 14px; animation-delay: 1.4s; }
.ny-star.s4 { top: 45%; left: 5%; font-size: 12px; animation-delay: 2.1s; }
.ny-star.s5 { bottom: 18%; right: 14%; font-size: 16px; animation-delay: 1.1s; }
.ny-star.s6 { top: 52%; right: 6%; font-size: 13px; animation-delay: 2.5s; }

@keyframes nyStarTwinkle {
  0%, 100% { opacity: 0.35; transform: scale(0.88) rotate(0deg); }
  50% { opacity: 1; transform: scale(1.22) rotate(18deg); }
}

.ny2027-hero-inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.ny2027-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 14px;
  border-radius: 999px;
  background: rgba(212, 175, 55, 0.16);
  border: 1px solid rgba(253, 230, 138, 0.45);
  color: #fde68a;
  font-family: var(--font-khmer-title, sans-serif);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.8px;
}

.ny2027-year-display {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(2.6rem, 6vw, 4rem);
  font-weight: 900;
  line-height: 1;
  letter-spacing: 6px;
  background: linear-gradient(180deg, #fffbeb 0%, #fde68a 40%, #d4af37 85%, #a16207 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 4px 18px rgba(212, 175, 55, 0.45));
  margin-top: 2px;
}

.ny2027-hero-title {
  margin: 0;
  font-family: var(--font-khmer-title, sans-serif);
  font-size: clamp(1.25rem, 2.6vw, 1.75rem);
  font-weight: 800;
  color: #ffffff;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.35);
}

.ny2027-hero-sub {
  margin: 0;
  font-family: var(--font-khmer-title, sans-serif);
  font-size: 0.88rem;
  font-weight: 600;
  color: #fef3c7 !important;
  opacity: 0.94;
}

.ny2027-blessing-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
}

.ny2027-blessing-card {
  border-radius: 16px;
  overflow: hidden;
  background: linear-gradient(180deg, rgba(16, 44, 92, 0.9) 0%, rgba(7, 22, 49, 0.98) 100%);
  border: 2px solid rgba(212, 175, 55, 0.65);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
  cursor: pointer;
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.28s ease, border-color 0.28s ease;
  display: flex;
  flex-direction: column;
}

.ny2027-blessing-card:hover {
  transform: translateY(-5px);
  border-color: #fde68a;
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.45), 0 0 24px rgba(212, 175, 55, 0.32);
}

.ny2027-card-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background: #071630;
}

.ny2027-poster-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease;
}

.ny2027-blessing-card:hover .ny2027-poster-img {
  transform: scale(1.025);
}

.ny2027-order-ribbon {
  position: absolute;
  top: 12px;
  left: 12px;
  min-width: 34px;
  height: 28px;
  padding: 0 10px;
  border-radius: 999px;
  background: linear-gradient(135deg, #fde68a 0%, #d4af37 60%, #a16207 100%);
  color: #0b1c3c;
  font-size: 0.78rem;
  font-weight: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
  border: 1px solid rgba(255, 255, 255, 0.65);
  z-index: 2;
}

.ny2027-share-fab {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid rgba(253, 230, 138, 0.6);
  background: rgba(7, 23, 52, 0.78);
  color: #fde68a;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 3;
  backdrop-filter: blur(6px);
  transition: background 0.2s ease, transform 0.2s ease;
}

.ny2027-share-fab:hover {
  background: #d4af37;
  color: #071734;
  transform: scale(1.08);
}

.ny2027-hover-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 62%, rgba(5, 16, 38, 0.78) 100%);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 16px;
  opacity: 0;
  transition: opacity 0.25s ease;
}

.ny2027-blessing-card:hover .ny2027-hover-veil {
  opacity: 1;
}

.ny2027-zoom-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  border-radius: 999px;
  background: rgba(212, 175, 55, 0.94);
  color: #071734;
  font-family: var(--font-khmer-title, sans-serif);
  font-size: 0.78rem;
  font-weight: 800;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
}

.ny2027-card-footer {
  padding: 13px 14px 14px;
  text-align: center;
  border-top: 1px solid rgba(212, 175, 55, 0.35);
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.ny2027-honoree-name {
  font-family: var(--font-khmer-title, sans-serif);
  font-size: 0.92rem;
  font-weight: 800;
  color: #fde68a;
  line-height: 1.45;
}

.ny2027-honoree-role {
  font-family: var(--font-khmer-title, sans-serif);
  font-size: 0.75rem;
  color: rgba(226, 232, 240, 0.85);
  line-height: 1.4;
}

@media (max-width: 680px) {
  .ny2027-blessing-grid {
    grid-template-columns: 1fr;
    gap: 18px;
  }
}

@media (max-width: 600px) {
  .share-url-row {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>

<template>
  <Teleport v-if="slotReady" to="#hdc-inline-share-slot">
    <div class="content-share-bar" ref="rootRef">
      <div class="content-share-actions">
        <button
          type="button"
          class="cs-main-btn"
          @click="isDrawerOpen = !isDrawerOpen"
          :aria-expanded="isDrawerOpen"
        >
          <Share2 :size="15" />
          <span>{{ lang === 'km' ? 'ចែករំលែក (Share)' : 'Share' }}</span>
        </button>

        <a :href="fbHref" target="_blank" rel="noopener noreferrer" class="cs-pill fb" @click="onFacebookShare">Facebook</a>

        <a :href="tgHref" target="_blank" rel="noopener noreferrer" class="cs-pill tg">
          <Send :size="13" />
          <span>Telegram</span>
        </a>

        <button type="button" class="cs-pill ig" @click="shareInstagramOrMore">Instagram</button>

        <button type="button" class="cs-pill cp" @click="copyLink">
          <Check v-if="copied === 'link'" :size="13" />
          <Copy v-else :size="13" />
          <span>{{ copied === 'link' ? (lang === 'km' ? 'បានចម្លង!' : 'Copied!') : (lang === 'km' ? 'ចម្លង Link' : 'Copy Link') }}</span>
        </button>
      </div>

      <Transition name="share-slide">
        <div v-if="isDrawerOpen || copied === 'instagram' || copied === 'facebook'" class="cs-drawer">
          <div class="cs-url-row">
            <input
              type="text"
              readonly
              :value="shareUrl"
              class="cs-url-input"
              @focus="$event.target.select()"
              aria-label="Shareable content URL"
            />
            <button type="button" class="cs-copy-caption-btn" @click="copyCaptionAndLink()">
              <Check v-if="copied === 'caption'" :size="13" />
              <Copy v-else :size="13" />
              <span>{{ copied === 'caption' ? (lang === 'km' ? 'បានចម្លងអត្ថបទ!' : 'Copied!') : (lang === 'km' ? 'ចម្លងអត្ថបទ & Link' : 'Copy Caption + Link') }}</span>
            </button>
          </div>
          <p v-if="copied === 'instagram'" class="cs-hint">
            {{ lang === 'km'
              ? 'បានចម្លងអត្ថបទ និងតំណភ្ជាប់រួចរាល់! សូមបើក Instagram ហើយបិទភ្ជាប់ (Paste) ដើម្បីចែករំលែក។'
              : 'Caption & link copied! Open Instagram and paste to share.' }}
          </p>
          <p v-if="copied === 'facebook'" class="cs-hint">
            {{ lang === 'km'
              ? 'បានចម្លងចំណងជើង ខ្លឹមសារខ្លី និង (Read more) រួចរាល់! ចុច Paste (Ctrl+V) នៅខាងលើរូបក្នុង Facebook ដើម្បីបង្ហាញ។'
              : 'Title, summary & Read more copied! Press Ctrl+V (Paste) above the photo in Facebook.' }}
          </p>
        </div>
      </Transition>
    </div>
  </Teleport>

  <!-- Single-Photo Share Lightbox Popup (triggered by per-photo Share icon on any gallery) -->
  <Teleport to="body">
    <Transition name="share-slide">
      <div
        v-if="activePhotoShare"
        class="photo-share-modal-backdrop"
        @click.self="closePhotoShareModal"
        role="dialog"
        aria-modal="true"
      >
        <div class="photo-share-modal-card">
          <div class="psm-header">
            <div class="psm-title-wrap">
              <span class="psm-badge">{{ lang === 'km' ? `រូបភាពទី ${activePhotoShare.num}` : `Photo #${activePhotoShare.num}` }}</span>
              <h3 class="psm-title">{{ pageMeta.title }}</h3>
            </div>
            <button type="button" class="psm-close-btn" @click="closePhotoShareModal" aria-label="Close">
              <X :size="16" />
            </button>
          </div>

          <div class="psm-preview-wrap">
            <img :src="activePhotoShare.src" :alt="pageMeta.title" class="psm-preview-img" />
          </div>

          <p v-if="pageMeta.desc" class="psm-desc">{{ pageMeta.desc }}</p>

          <div class="psm-actions">
            <a :href="photoFbHref" target="_blank" rel="noopener noreferrer" class="cs-pill fb" @click="onPhotoFacebookShare">Facebook</a>
            <a :href="photoTgHref" target="_blank" rel="noopener noreferrer" class="cs-pill tg">
              <Send :size="13" />
              <span>Telegram</span>
            </a>
            <button type="button" class="cs-pill ig" @click="sharePhotoInstagramOrMore">Instagram</button>
            <button type="button" class="cs-pill psm-cp-full" @click="copyPhotoCaptionAndLink()">
              <Check v-if="photoCopied === 'caption'" :size="13" />
              <Copy v-else :size="13" />
              <span>{{ photoCopied === 'caption' ? (lang === 'km' ? 'បានចម្លងអត្ថបទ!' : 'Copied!') : (lang === 'km' ? 'អត្ថបទ & Link' : 'Caption + Link') }}</span>
            </button>
            <button type="button" class="cs-pill cp" @click="copyPhotoLink">
              <Check v-if="photoCopied === 'link'" :size="13" />
              <Copy v-else :size="13" />
              <span>{{ photoCopied === 'link' ? (lang === 'km' ? 'បានចម្លង!' : 'Copied!') : (lang === 'km' ? 'ចម្លង Link' : 'Copy Link') }}</span>
            </button>
          </div>

          <p v-if="photoCopied === 'instagram'" class="cs-hint" style="text-align: center;">
            {{ lang === 'km'
              ? 'បានចម្លងរូបភាព ខ្លឹមសារពាក់ព័ន្ធ និង Link រួចរាល់! សូមបិទភ្ជាប់ក្នុង Instagram។'
              : 'Caption & photo link copied! Open Instagram and paste to share.' }}
          </p>
          <p v-if="photoCopied === 'facebook'" class="cs-hint" style="text-align: center;">
            {{ lang === 'km'
              ? 'បានចម្លងចំណងជើង ខ្លឹមសារខ្លី និង (Read more) រួចរាល់! ចុច Paste (Ctrl+V) នៅខាងលើរូបក្នុង Facebook។'
              : 'Title, summary & Read more copied! Press Ctrl+V (Paste) above the photo in Facebook.' }}
          </p>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';
import { Share2, Send, Copy, Check, X } from 'lucide-vue-next';
import { useLanguage } from '../../composables/useLanguage.js';
import { getPublicShareOrigin, appendShareImgParam, buildFacebookShareUrl, buildReadMoreCaption, copyCaptionForFacebook } from '../../utils/shareUrl.js';

const { lang } = useLanguage();
const route = useRoute();

const slotReady = ref(false);
const isDrawerOpen = ref(false);
const rootRef = ref(null);
const copied = ref('');
let copyTimer = null;
let mountTimers = [];

const activePhotoShare = ref(null);
const photoCopied = ref('');
let photoCopyTimer = null;

const pageMeta = ref({
  title: 'KouPrenGPret - Harmony Development Center',
  desc: '',
  img: ''
});

const clearMountTimers = () => {
  mountTimers.forEach(t => clearTimeout(t));
  mountTimers = [];
};

const removeExistingSlot = () => {
  const existing = document.getElementById('hdc-inline-share-slot');
  if (existing && existing.parentNode) {
    existing.parentNode.removeChild(existing);
  }
};

const SHARE_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>`;

const GALLERY_CARD_SELECTOR = [
  '.gallery-thumb-btn',
  '.gallery-item',
  '.gallery-card',
  '.photo-card',
  '.photo-item',
  '.house-gallery-item',
  '.facility-photo-card',
  '.stacked-photo-card'
].join(', ');

const attachPerPhotoShareButtons = (main) => {
  if (!main) return;
  const imgs = main.querySelectorAll('img[src]');
  let photoCounter = 0;

  imgs.forEach((img) => {
    // Skip tiny icons, logos, avatars, or modal previews
    if (
      img.closest('.photo-share-modal-card') ||
      img.closest('.hdc-auto-photo-share-btn') ||
      img.closest('.breadcrumb-trail') ||
      img.closest('.event-switcher-bar') ||
      img.closest('.couple-card-footer') ||
      img.closest('.hero-icon-box')
    ) {
      return;
    }

    const rect = img.getBoundingClientRect();
    const w = rect.width || img.naturalWidth || 0;
    const h = rect.height || img.naturalHeight || 0;
    // Skip small decorative icons/thumbnails under 110px
    if ((w > 0 && w < 110) || (h > 0 && h < 80)) return;

    // Anchor on the nearest card/image wrapper, or wrap standalone img's parent safely
    const container =
      img.closest(GALLERY_CARD_SELECTOR) ||
      img.closest('.couple-photo-container') ||
      img.closest('.leader-photo-wrap') ||
      img.closest('.img-wrapper') ||
      img.closest('.image-wrap') ||
      img.closest('.photo-wrap') ||
      img.closest('figure') ||
      img.parentElement;

    if (!container || container === main || container === document.body) return;
    if (container.querySelector('.photo-share-pill-btn') || container.querySelector('.hdc-auto-photo-share-btn')) {
      return;
    }

    photoCounter += 1;
    const num = photoCounter;
    container.setAttribute('data-hdc-photo-num', String(num));

    const computedPos = window.getComputedStyle(container).position;
    if (computedPos === 'static') {
      container.style.position = 'relative';
    }

    const btn = document.createElement('span');
    btn.className = 'hdc-auto-photo-share-btn';
    btn.setAttribute('role', 'button');
    btn.setAttribute('tabindex', '0');
    btn.setAttribute('title', lang.value === 'km' ? 'ចែករំលែករូបនេះ' : 'Share this photo');
    btn.setAttribute('aria-label', lang.value === 'km' ? 'ចែករំលែករូបនេះ' : 'Share this photo');
    btn.innerHTML = SHARE_ICON_SVG;

    const triggerShare = (e) => {
      e.preventDefault();
      e.stopPropagation();
      capturePageMeta(main);
      const rawSrc = img.getAttribute('src') || '';
      const altText = (img.getAttribute('alt') || '').trim();
      activePhotoShare.value = { src: rawSrc, alt: altText, num };
      photoCopied.value = '';
    };

    btn.addEventListener('click', triggerShare);
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') triggerShare(e);
    });

    container.appendChild(btn);
  });
};

const capturePageMeta = (main) => {
  const h1 = main.querySelector('h1');
  const title = (h1?.textContent || document.title || 'KouPrenGPret HDC').replace(/\s+/g, ' ').trim();

  const pEl = main.querySelector('.facility-subtitle, .section-sub-title, .page-sub-title, p');
  const rawDesc = (pEl?.textContent || '').replace(/\s+/g, ' ').trim();
  const desc = rawDesc.length > 320 ? `${rawDesc.slice(0, 317)}...` : rawDesc;

  const imgEl = main.querySelector('img[src]');
  let img = '';
  if (imgEl) {
    const rawSrc = imgEl.getAttribute('src') || '';
    if (rawSrc.startsWith('http')) {
      try { img = new URL(rawSrc).pathname; } catch { img = ''; }
    } else if (rawSrc.startsWith('/')) {
      img = rawSrc;
    }
  }
  pageMeta.value = { title, desc, img };
};

const mountInlineShareSlot = () => {
  if (typeof document === 'undefined') return;
  const main = document.querySelector('main.main-content-pane') || document.querySelector('main');
  if (!main) return;

  capturePageMeta(main);
  attachPerPhotoShareButtons(main);

  // Auto-open or scroll to ?photo=N on pages that don't handle ?photo natively
  const rawPhotoQuery = parseInt(String(route.query?.photo || ''), 10);
  if (
    Number.isFinite(rawPhotoQuery) &&
    rawPhotoQuery >= 1 &&
    route.path !== '/events/main-events' &&
    route.path !== '/facilities/harmony-hall' &&
    !main.dataset.hdcPhotoOpened
  ) {
    const targetCard = main.querySelector(`[data-hdc-photo-num="${rawPhotoQuery}"]`);
    if (targetCard) {
      main.dataset.hdcPhotoOpened = String(rawPhotoQuery);
      targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (targetCard.matches('button, [role="button"], .gallery-thumb-btn, .gallery-item, .gallery-card, .photo-card')) {
        setTimeout(() => targetCard.click(), 220);
      }
    }
  }

  // Skip homepage and pages that already render their own inline event share bar
  if (route.path === '/' || document.querySelector('.event-share-bar')) {
    slotReady.value = false;
    removeExistingSlot();
    return;
  }

  // Find the primary header/title block inside main content
  const explicitAnchor = main.querySelector('[data-hdc-share-anchor]');
  const headerAnchor =
    explicitAnchor ||
    main.querySelector('header.facility-header-section') ||
    main.querySelector('header.page-header-section') ||
    main.querySelector('.section-title-box') ||
    main.querySelector('header') ||
    main.querySelector('h1')?.parentElement;

  if (!headerAnchor) return;

  // Avoid injecting as a 3rd flex column inside horizontal flex headers
  const anchorStyle = !explicitAnchor ? window.getComputedStyle(headerAnchor) : null;
  const insertAfter = Boolean(
    anchorStyle &&
    (anchorStyle.display === 'flex' || anchorStyle.display === 'inline-flex' || anchorStyle.display === 'grid') &&
    anchorStyle.flexDirection !== 'column'
  );

  let slot = document.getElementById('hdc-inline-share-slot');
  if (!slot) {
    slot = document.createElement('div');
    slot.id = 'hdc-inline-share-slot';
  }

  if (insertAfter) {
    if (headerAnchor.nextElementSibling !== slot) {
      headerAnchor.insertAdjacentElement('afterend', slot);
    }
  } else if (!headerAnchor.contains(slot)) {
    headerAnchor.appendChild(slot);
  }

  slotReady.value = true;
};

const scheduleMount = () => {
  clearMountTimers();
  slotReady.value = false;
  isDrawerOpen.value = false;
  activePhotoShare.value = null;
  copied.value = '';
  photoCopied.value = '';
  removeExistingSlot();

  nextTick(() => {
    mountTimers.push(setTimeout(mountInlineShareSlot, 120));
    mountTimers.push(setTimeout(mountInlineShareSlot, 450));
  });
};

watch(() => route.fullPath, scheduleMount);
watch(lang, () => {
  nextTick(() => {
    const main = document.querySelector('main.main-content-pane') || document.querySelector('main');
    if (main) capturePageMeta(main);
  });
});

// Clean, human-readable page URL (uses public HTTPS origin so Facebook sharer always attaches the preview)
const shareUrl = computed(() => {
  const base = getPublicShareOrigin();
  return `${base}${route.fullPath || '/'}`;
});

const shareText = computed(() =>
  pageMeta.value.desc ? `${pageMeta.value.title}\n\n${pageMeta.value.desc}` : pageMeta.value.title
);

const fbQuoteText = computed(() => buildReadMoreCaption(pageMeta.value.title, pageMeta.value.desc));
const fbHref = computed(() => buildFacebookShareUrl(shareUrl.value, fbQuoteText.value));

const onFacebookShare = () => {
  copyCaptionForFacebook(buildReadMoreCaption(pageMeta.value.title, pageMeta.value.desc, shareUrl.value));
  flashCopied('facebook');
};

const tgHref = computed(() =>
  `https://t.me/share/url?url=${encodeURIComponent(shareUrl.value)}&text=${encodeURIComponent(shareText.value)}`
);

const flashCopied = (mode) => {
  copied.value = mode;
  if (copyTimer) clearTimeout(copyTimer);
  copyTimer = setTimeout(() => { copied.value = ''; }, 2800);
};

const copyLink = async () => {
  try { await navigator.clipboard?.writeText(shareUrl.value); } catch { /* ignore */ }
  flashCopied('link');
};

const copyCaptionAndLink = async (mode = 'caption') => {
  try { await navigator.clipboard?.writeText(`${shareText.value}\n\n${shareUrl.value}`); } catch { /* ignore */ }
  flashCopied(mode);
};

const shareInstagramOrMore = async () => {
  if (typeof navigator !== 'undefined' && navigator.share) {
    try {
      await navigator.share({ title: pageMeta.value.title, text: shareText.value, url: shareUrl.value });
      return;
    } catch { /* fallback */ }
  }
  await copyCaptionAndLink('instagram');
};

// Exact photo share URL (includes the clicked photo's path so Facebook always previews the exact photo selected)
const photoShareUrl = computed(() => {
  const base = getPublicShareOrigin();
  const num = activePhotoShare.value?.num;
  const rawSrc = activePhotoShare.value?.src || '';
  const pathname = route.path || '/';
  let url;
  if (num && pathname !== '/' && pathname !== '/events/main-events') {
    url = `${base}${pathname}?photo=${num}`;
  } else {
    url = `${base}${route.fullPath || '/'}`;
  }
  return appendShareImgParam(url, rawSrc, pathname);
});

const photoShareText = computed(() => {
  const num = activePhotoShare.value?.num || 1;
  const label = lang.value === 'km' ? `រូបភាពទី ${num}` : `Photo #${num}`;
  const head = `${pageMeta.value.title} (${label})`;
  return pageMeta.value.desc ? `${head}\n\n${pageMeta.value.desc}` : head;
});

const photoFbQuoteText = computed(() => buildReadMoreCaption(pageMeta.value.title, pageMeta.value.desc));
const photoFbHref = computed(() => buildFacebookShareUrl(photoShareUrl.value, photoFbQuoteText.value));

const onPhotoFacebookShare = () => {
  copyCaptionForFacebook(buildReadMoreCaption(pageMeta.value.title, pageMeta.value.desc, photoShareUrl.value));
  flashPhotoCopied('facebook');
};

const photoTgHref = computed(() =>
  `https://t.me/share/url?url=${encodeURIComponent(photoShareUrl.value)}&text=${encodeURIComponent(photoShareText.value)}`
);

const flashPhotoCopied = (mode) => {
  photoCopied.value = mode;
  if (photoCopyTimer) clearTimeout(photoCopyTimer);
  photoCopyTimer = setTimeout(() => { photoCopied.value = ''; }, 2800);
};

const copyPhotoLink = async () => {
  try { await navigator.clipboard?.writeText(photoShareUrl.value); } catch { /* ignore */ }
  flashPhotoCopied('link');
};

const copyPhotoCaptionAndLink = async (mode = 'caption') => {
  try { await navigator.clipboard?.writeText(`${photoShareText.value}\n\n${photoShareUrl.value}`); } catch { /* ignore */ }
  flashPhotoCopied(mode);
};

const sharePhotoInstagramOrMore = async () => {
  if (typeof navigator !== 'undefined' && navigator.share) {
    try {
      await navigator.share({ title: pageMeta.value.title, text: photoShareText.value, url: photoShareUrl.value });
      return;
    } catch { /* fallback */ }
  }
  await copyPhotoCaptionAndLink('instagram');
};

const closePhotoShareModal = () => {
  activePhotoShare.value = null;
  photoCopied.value = '';
};

onMounted(scheduleMount);
onBeforeUnmount(() => {
  clearMountTimers();
  removeExistingSlot();
});
</script>

<style>
/* Global style for auto-injected per-photo Share icon button (matches MainEventsView) */
.hdc-auto-photo-share-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 6;
  width: 34px;
  height: 34px;
  border-radius: 999px;
  border: 1.5px solid rgba(255, 255, 255, 0.55);
  background: rgba(11, 28, 60, 0.82);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(11, 28, 60, 0.32);
  transition: transform 0.18s ease, background 0.18s ease, box-shadow 0.18s ease;
}

.hdc-auto-photo-share-btn:hover {
  background: #1d4ed8;
  transform: scale(1.08);
  box-shadow: 0 6px 16px rgba(29, 78, 216, 0.45);
}
</style>

<style scoped>
.content-share-bar {
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px dashed #e2e8f0;
}

.content-share-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.cs-main-btn,
.cs-pill {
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

.cs-main-btn {
  background: linear-gradient(135deg, #0b1c3c 0%, #1e3a8a 100%);
  color: #ffffff;
  box-shadow: 0 3px 10px rgba(11, 28, 60, 0.2);
}

.cs-main-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 5px 14px rgba(11, 28, 60, 0.28);
}

.cs-pill.fb {
  background: #1877f2;
  color: #ffffff !important;
}

.cs-pill.tg {
  background: #0088cc;
  color: #ffffff !important;
}

.cs-pill.ig {
  background: linear-gradient(135deg, #f58529 0%, #dd2a7b 55%, #8134af 100%);
  color: #ffffff !important;
}

.cs-pill.cp {
  background: #f8fafc;
  color: #1e293b;
  border-color: #cbd5e1;
}

.cs-pill.psm-cp-full {
  background: #0f766e;
  color: #ffffff !important;
}

.cs-pill:hover {
  transform: translateY(-1px);
  filter: brightness(1.06);
}

.cs-drawer {
  margin-top: 12px;
  padding: 12px 14px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
}

.cs-url-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.cs-url-input {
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

.cs-copy-caption-btn {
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

.cs-copy-caption-btn:hover {
  background: #9a1d39;
}

.cs-hint {
  margin: 8px 0 0;
  font-size: 0.82rem;
  color: #0f766e;
  font-weight: 600;
}

/* Single-Photo Share Modal */
.photo-share-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 2200;
  background: rgba(15, 23, 42, 0.72);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.photo-share-modal-card {
  width: min(480px, 100%);
  background: #ffffff;
  border-radius: 16px;
  padding: 18px 20px 20px;
  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.35);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.psm-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.psm-badge {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 700;
  color: #9a1d39;
  background: #fef2f2;
  border: 1px solid #fecdd3;
  padding: 2px 9px;
  border-radius: 999px;
  margin-bottom: 4px;
}

.psm-title {
  margin: 0;
  font-family: var(--font-khmer-title, sans-serif);
  font-size: 1rem;
  font-weight: 800;
  color: #0b1c3c;
  line-height: 1.4;
}

.psm-close-btn {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  border: 1px solid #e2e8f0;
  background: #f8fafc;
  color: #475569;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
}

.psm-preview-wrap {
  width: 100%;
  max-height: 260px;
  border-radius: 12px;
  overflow: hidden;
  background: #0f172a;
  display: flex;
  align-items: center;
  justify-content: center;
}

.psm-preview-img {
  width: 100%;
  max-height: 260px;
  object-fit: contain;
  display: block;
}

.psm-desc {
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.6;
  color: #475569;
}

.psm-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.share-slide-enter-active,
.share-slide-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.share-slide-enter-from,
.share-slide-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

@media (max-width: 600px) {
  .cs-url-row {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>

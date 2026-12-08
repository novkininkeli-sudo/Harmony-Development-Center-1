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

        <a :href="fbHref" target="_blank" rel="noopener noreferrer" class="cs-pill fb">Facebook</a>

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
        <div v-if="isDrawerOpen || copied === 'instagram'" class="cs-drawer">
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
        </div>
      </Transition>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';
import { Share2, Send, Copy, Check } from 'lucide-vue-next';
import { useLanguage } from '../../composables/useLanguage.js';

const { lang } = useLanguage();
const route = useRoute();

const slotReady = ref(false);
const isDrawerOpen = ref(false);
const rootRef = ref(null);
const copied = ref('');
let copyTimer = null;
let mountTimers = [];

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

const capturePageMeta = (main) => {
  const h1 = main.querySelector('h1');
  const title = (h1?.textContent || document.title || 'KouPrenGPret HDC').replace(/\s+/g, ' ').trim();

  const pEl = main.querySelector('.facility-subtitle, .section-sub-title, .page-sub-title, p');
  const rawDesc = (pEl?.textContent || '').replace(/\s+/g, ' ').trim();
  const desc = rawDesc.length > 180 ? `${rawDesc.slice(0, 177)}...` : rawDesc;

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
  // Skip homepage and pages that already render their own inline event share bar
  if (route.path === '/' || document.querySelector('.event-share-bar')) {
    slotReady.value = false;
    removeExistingSlot();
    return;
  }

  const main = document.querySelector('main.main-content-pane') || document.querySelector('main');
  if (!main) return;

  capturePageMeta(main);

  // Find the primary header/title block inside main content
  const headerAnchor =
    main.querySelector('header.facility-header-section') ||
    main.querySelector('header.page-header-section') ||
    main.querySelector('.section-title-box') ||
    main.querySelector('header') ||
    main.querySelector('h1')?.parentElement;

  if (!headerAnchor) return;

  let slot = document.getElementById('hdc-inline-share-slot');
  if (!slot) {
    slot = document.createElement('div');
    slot.id = 'hdc-inline-share-slot';
    headerAnchor.appendChild(slot);
  } else if (!headerAnchor.contains(slot)) {
    headerAnchor.appendChild(slot);
  }

  slotReady.value = true;
};

const scheduleMount = () => {
  clearMountTimers();
  slotReady.value = false;
  isDrawerOpen.value = false;
  copied.value = '';
  removeExistingSlot();

  nextTick(() => {
    mountTimers.push(setTimeout(mountInlineShareSlot, 120));
    mountTimers.push(setTimeout(mountInlineShareSlot, 400));
  });
};

watch(() => route.fullPath, scheduleMount);
watch(lang, () => {
  nextTick(() => {
    const main = document.querySelector('main.main-content-pane') || document.querySelector('main');
    if (main) capturePageMeta(main);
  });
});

const shareUrl = computed(() => {
  const base = typeof window !== 'undefined' ? window.location.origin : 'https://www.kouprengpret.com';
  const params = new URLSearchParams({
    path: route.fullPath || '/',
    lang: lang.value === 'en' ? 'en' : 'km',
    title: pageMeta.value.title
  });
  if (pageMeta.value.desc) params.set('desc', pageMeta.value.desc);
  if (pageMeta.value.img) params.set('img', pageMeta.value.img);
  return `${base}/p?${params.toString()}`;
});

const shareText = computed(() =>
  pageMeta.value.desc ? `${pageMeta.value.title}\n\n${pageMeta.value.desc}` : pageMeta.value.title
);

const fbHref = computed(() =>
  `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl.value)}`
);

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

onMounted(scheduleMount);
onBeforeUnmount(() => {
  clearMountTimers();
  removeExistingSlot();
});
</script>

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

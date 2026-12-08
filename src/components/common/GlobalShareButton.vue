<template>
  <div class="global-share-root" ref="rootRef">
    <Transition name="share-pop">
      <div v-if="isOpen" class="global-share-popover" role="dialog" aria-label="Share this page">
        <div class="gs-header">
          <div class="gs-header-text">
            <span class="gs-kicker">{{ lang === 'km' ? 'ចែករំលែកមាតិកានេះ' : 'Share This Content' }}</span>
            <p class="gs-title">{{ pageMeta.title }}</p>
            <p v-if="pageMeta.desc" class="gs-desc">{{ pageMeta.desc }}</p>
          </div>
          <button type="button" class="gs-close" @click="isOpen = false" aria-label="Close">
            <X :size="15" />
          </button>
        </div>

        <div class="gs-platforms">
          <a :href="fbHref" target="_blank" rel="noopener noreferrer" class="gs-pill fb">Facebook</a>
          <a :href="tgHref" target="_blank" rel="noopener noreferrer" class="gs-pill tg">
            <Send :size="12" />
            <span>Telegram</span>
          </a>
          <button type="button" class="gs-pill ig" @click="shareInstagramOrMore">Instagram</button>
          <button type="button" class="gs-pill cp-full" @click="copyCaptionAndLink">
            <Check v-if="copied === 'caption'" :size="12" />
            <Copy v-else :size="12" />
            <span>{{ copied === 'caption' ? (lang === 'km' ? 'បានចម្លងអត្ថបទ!' : 'Copied!') : (lang === 'km' ? 'អត្ថបទ & Link' : 'Caption + Link') }}</span>
          </button>
          <button type="button" class="gs-pill cp" @click="copyLink">
            <Check v-if="copied === 'link'" :size="12" />
            <Copy v-else :size="12" />
            <span>{{ copied === 'link' ? (lang === 'km' ? 'បានចម្លង!' : 'Copied!') : (lang === 'km' ? 'ចម្លង Link' : 'Copy Link') }}</span>
          </button>
        </div>

        <p v-if="copied === 'instagram'" class="gs-hint">
          {{ lang === 'km'
            ? 'បានចម្លងអត្ថបទ & Link រួចរាល់! សូមបើក Instagram ហើយបិទភ្ជាប់ (Paste)។'
            : 'Caption & link copied! Open Instagram and paste to share.' }}
        </p>
      </div>
    </Transition>

    <button
      type="button"
      class="global-share-fab"
      @click="toggleOpen"
      :title="lang === 'km' ? 'ចែករំលែកទំព័រនេះ' : 'Share this page'"
      aria-label="Share this page"
    >
      <Share2 :size="17" />
      <span class="fab-label">{{ lang === 'km' ? 'ចែករំលែក' : 'Share' }}</span>
    </button>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';
import { Share2, Send, Copy, Check, X } from 'lucide-vue-next';
import { useLanguage } from '../../composables/useLanguage.js';

const { lang } = useLanguage();
const route = useRoute();

const isOpen = ref(false);
const rootRef = ref(null);
const copied = ref('');
let copyTimer = null;

const pageMeta = ref({
  title: 'KouPrenGPret - Harmony Development Center',
  desc: '',
  img: ''
});

const capturePageMeta = () => {
  if (typeof document === 'undefined') return;
  const main = document.querySelector('main') || document.body;
  const h1 = main?.querySelector('h1');
  const title = (h1?.textContent || document.title || 'KouPrenGPret HDC').replace(/\s+/g, ' ').trim();

  const pEl = main?.querySelector('.facility-subtitle, .section-sub-title, .page-sub-title, p');
  const rawDesc = (pEl?.textContent || '').replace(/\s+/g, ' ').trim();
  const desc = rawDesc.length > 180 ? `${rawDesc.slice(0, 177)}...` : rawDesc;

  const imgEl = main?.querySelector('img[src]');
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

const toggleOpen = () => {
  if (!isOpen.value) capturePageMeta();
  isOpen.value = !isOpen.value;
};

watch(() => route.fullPath, () => {
  isOpen.value = false;
  copied.value = '';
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

const onOutsideClick = (e) => {
  if (isOpen.value && rootRef.value && !rootRef.value.contains(e.target)) {
    isOpen.value = false;
  }
};

onMounted(() => document.addEventListener('click', onOutsideClick));
onBeforeUnmount(() => document.removeEventListener('click', onOutsideClick));
</script>

<style scoped>
.global-share-root {
  position: fixed;
  right: 20px;
  bottom: 78px;
  z-index: 980;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
}

.global-share-fab {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 42px;
  padding: 0 16px;
  border-radius: 999px;
  border: 1px solid rgba(253, 230, 138, 0.5);
  background: linear-gradient(135deg, #0b1c3c 0%, #1d4ed8 100%);
  color: #ffffff;
  font-family: var(--font-khmer-title, sans-serif);
  font-size: 0.84rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 6px 20px rgba(11, 28, 60, 0.35);
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.global-share-fab:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 24px rgba(29, 78, 216, 0.42);
}

.global-share-popover {
  width: min(330px, calc(100vw - 32px));
  background: #0f172a;
  color: #ffffff;
  border: 1px solid rgba(253, 230, 138, 0.28);
  border-radius: 16px;
  padding: 14px;
  box-shadow: 0 16px 38px rgba(15, 23, 42, 0.45);
}

.gs-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 10px;
  margin-bottom: 10px;
  border-bottom: 1px dashed rgba(255, 255, 255, 0.16);
}

.gs-kicker {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 700;
  color: #fde68a;
  margin-bottom: 3px;
}

.gs-title {
  margin: 0 0 4px;
  font-size: 0.84rem;
  font-weight: 700;
  line-height: 1.4;
  color: #ffffff;
}

.gs-desc {
  margin: 0;
  font-size: 0.74rem;
  line-height: 1.4;
  color: #cbd5e1;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.gs-close {
  background: rgba(255, 255, 255, 0.1);
  border: none;
  color: #e2e8f0;
  width: 26px;
  height: 26px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
}

.gs-platforms {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.gs-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 31px;
  padding: 0 11px;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 700;
  color: #ffffff;
  text-decoration: none;
  border: 1px solid rgba(255, 255, 255, 0.18);
  cursor: pointer;
}

.gs-pill.fb { background: #1877f2; }
.gs-pill.tg { background: #0088cc; }
.gs-pill.ig { background: linear-gradient(135deg, #f58529 0%, #dd2a7b 55%, #8134af 100%); }
.gs-pill.cp-full { background: #0f766e; }
.gs-pill.cp { background: #334155; }

.gs-hint {
  margin: 8px 0 0;
  font-size: 0.74rem;
  color: #fde68a;
  line-height: 1.4;
}

.share-pop-enter-active,
.share-pop-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.share-pop-enter-from,
.share-pop-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

@media (max-width: 640px) {
  .global-share-root {
    right: 14px;
    bottom: 72px;
  }
  .global-share-fab {
    height: 38px;
    padding: 0 13px;
    font-size: 0.8rem;
  }
}
</style>

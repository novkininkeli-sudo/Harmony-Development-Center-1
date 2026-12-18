import fs from 'node:fs';
import { eventsData } from '../src/data/events.js';
import { kouPrengpretData } from '../src/data/kouPrengpret.js';

let ogManifest = { seniorCouples: {}, juniorCouples: {}, events: {}, routes: {}, srcMap: {} };
try {
  const manifestUrl = new URL('./og-manifest.json', import.meta.url);
  if (fs.existsSync(manifestUrl)) {
    ogManifest = JSON.parse(fs.readFileSync(manifestUrl, 'utf8'));
  }
} catch {
  // Fallback to empty manifest if not generated yet
}

const SLUG_MATCHERS = [
  { slug: '17-dec-2026', match: e => e.id === 110 },
  { slug: '05-dec-2026', match: e => e.id === 109 },
  { slug: '03-dec-2026', match: e => e.id === 108 },
  { slug: '02-dec-2026', match: e => e.id === 107 },
  { slug: '28-nov-2026', match: e => e.id === 101 },
  { slug: '24-nov-2026', match: e => e.image && e.image.includes('24-nov-2026') },
  { slug: '23-nov-2026', match: e => e.image && e.image.includes('23-nov-2026') },
  { slug: '22-nov-2026', match: e => e.image && e.image.includes('22-nov-2026') },
  { slug: '17-nov-2026', match: e => e.image && e.image.includes('17-nov-2026') },
  { slug: '16-nov-2026', match: e => e.image && e.image.includes('16-nov-2026') },
  { slug: '15-nov-2026', match: e => e.image && e.image.includes('15-nov-2026') },
  { slug: '14-nov-2026', match: e => e.image && e.image.includes('14-nov-2026') },
  { slug: '12-nov-2026', match: e => e.image && e.image.includes('12-nov-2026') },
  { slug: '07-nov-2026', match: e => e.title && (e.title.includes('Run for the Future') || e.desc?.includes('Run for the Future')) },
  { slug: '03-nov-2026', match: e => e.time === '០៣ វិច្ឆិកា ២០២៦' || e.time === 'November 03, 2026' },
  { slug: '01-nov-2026', match: e => e.time === '០១ វិច្ឆិកា ២០២៦' || e.time === 'November 01, 2026' }
];

const NOV28_CAT_IDS = {
  'preah-thong': 106,
  'soat-mon': 1,
  'kroung-pealy': 105,
  'gate-opening': 104,
  'phka-sla': 103,
  'hair-styling': 102,
  'wedding': 101
};

// Dedicated full-bleed 1920x1008 landscape OG banners for poster events (zero blurred sidebars on Facebook)
const EVENT_OG_BANNERS = {
  '17-dec-2026': '/images/og/events-17-dec-2026.jpg'
};

const ROUTE_META = {
  '/facilities/harmony-hall': {
    title: 'សាលសុខដុមរមនា (Harmony Hall) | KouPrenGPret HDC',
    desc: 'សាលសុខដុមរមនាចំណុះពី ៥០ ដល់ ៣០០ នាក់ បំពាក់ប្រព័ន្ធបច្ចេកវិទ្យាទំនើប — សាលមហោស្រព និងសន្និសីទពហុបំណងនៅកោះស្លាកែត ស្ទូឌីយោ។',
    img: '/images/harmony-hall/hall-01.jpg'
  },
  '/facilities/lertek': {
    title: 'ភោជនីយដ្ឋាន លើទឹក (LERTEK) | KouPrenGPret HDC',
    desc: 'ភោជនីយដ្ឋាន លើទឹក (LERTEK) នៅកោះស្លាកែត ស្ទូឌីយោ — បរិយាកាសស្រស់ស្អាតលើផ្ទៃទឹក និងម្ហូបអាហារឈ្ងុយឆ្ងាញ់។',
    img: '/images/events/ler-teuk-restaurant-23-nov-2026.webp'
  },
  '/restaurant-cafe/lertek': {
    title: 'ភោជនីយដ្ឋាន លើទឹក (LERTEK) | KouPrenGPret HDC',
    desc: 'ភោជនីយដ្ឋាន លើទឹក (LERTEK) នៅកោះស្លាកែត ស្ទូឌីយោ — បរិយាកាសស្រស់ស្អាតលើផ្ទៃទឹក និងម្ហូបអាហារឈ្ងុយឆ្ងាញ់។',
    img: '/images/events/ler-teuk-restaurant-23-nov-2026.webp'
  },
  '/overview': {
    title: 'អំពីគូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (HDC)',
    desc: 'គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា ជួយដល់បុគ្គល គូស្វាមីភរិយា និងក្រុមគ្រួសារ ឱ្យរីកចម្រើនដោយការយល់ដឹង និងសុខដុមរមនា។',
    img: '/images/og/leaders/member-1.jpg'
  },
  '/overview/president': {
    title: 'សារស្វាគមន៍អគ្គនាយិកា — លោកស្រី ច័ន្ទ ដាវី (Mrs. Chan Davy) | HDC',
    desc: 'សូមគោរព និងស្វាគមន៍សមាជិក សមាជិកា ដៃគូសហការ និងអ្នកទស្សនាគេហទំព័រទាំងអស់ជាទីមេត្រី! ស្វាមីភរិយារឹងមាំ អាជីពរីកចម្រើន គ្រួសាររុងរឿង និងសហគមន៍មានសុខដុមរមនា។',
    img: '/images/og/leaders/member-1.jpg'
  },
  '/overview/structure': {
    title: 'រចនាសម្ព័ន្ធស្ថាប័ន (Organizational Structure) | KouPrenGPret HDC',
    desc: 'រចនាសម្ព័ន្ធដឹកនាំ និងក្រុមប្រឹក្សាភិបាលនៃគូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (HDC)។'
  },
  '/overview/biography': {
    title: 'ជីវប្រវត្តិស្ថាបនិក (Founders Biography) | KouPrenGPret HDC',
    desc: 'ជីវប្រវត្តិ និងស្នាដៃរបស់ស្ថាបនិក គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា។'
  },
  '/facilities/restaurant-cafe/cc-mart': {
    title: 'C&C Mart ម៉ាត C&C | KouPrenGPret HDC',
    desc: 'រីករាយជាមួយការសម្រាកដ៏រីករាយនៅ ម៉ាត C&C ដែលជាកន្លែងផ្តល់ជូននូវអាហារសម្រន់ ភេសជ្ជៈស្រស់ស្រាយ និងសម្ភារៈចាំបាច់ប្រចាំថ្ងៃ។'
  },
  '/kou-prengpret/activities': {
    title: 'គូព្រេងព្រឹទ្ធ Senior (៣៨ គូ) | KouPrenGPret HDC',
    desc: 'បណ្តាញគូស្វាមីភរិយាគំរូរៀមច្បងទាំង ៣៨ គូ និងគូស្ថាបនិក នៃគូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា។'
  },
  '/kou-prengpret/junior-couples': {
    title: 'គូព្រេងព្រឹទ្ធ Junior (១០ គូ) | KouPrenGPret HDC',
    desc: 'បណ្តាញគូស្វាមីភរិយាគំរូជំនាន់ក្រោយទាំង ១០ គូ នៃគូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា។'
  },
  '/pillars': {
    title: 'សសរស្តម្ភទាំង ៣ និងគំរូគ្រឹះទាំង ៥ | KouPrenGPret HDC',
    desc: 'គូជីវិត • អាជីព • គ្រួសារ — គំរូគ្រឹះ និងសសរស្តម្ភទាំង ៥ សម្រាប់ការកសាងភាពសុខដុមរមនាគ្រួសារ។'
  }
};

const esc = (s) => String(s || '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;');

const sanitizeImgPath = (raw) => {
  if (!raw || typeof raw !== 'string') return '';
  let trimmed = raw.trim();
  try { trimmed = decodeURIComponent(trimmed); } catch { /* ignore */ }
  trimmed = trimmed.split('?')[0].split('#')[0];
  if (trimmed.includes('..') || trimmed.includes('//')) return '';
  if (trimmed.startsWith('/assets/') || trimmed.startsWith('/images/')) {
    return trimmed;
  }
  // Map Vite dev-server /src/assets/... paths to their built /assets/... paths
  if (trimmed.startsWith('/src/assets/')) {
    const key = trimmed.slice(1);
    if (ogManifest.srcMap?.[key]) return ogManifest.srcMap[key];
  }
  return '';
};

const toAbsoluteImageUrl = (origin, imgPath) => {
  if (!imgPath) return `${origin}/images/og-image.png`;
  if (imgPath.startsWith('http')) return imgPath.replace(/ /g, '%20');
  // Pre-generated 1200x630 OG cards can be served directly
  if (imgPath.startsWith('/images/og/') || imgPath === '/images/og-image.png') {
    const encodedDirect = imgPath
      .split('/')
      .map(seg => encodeURIComponent(seg))
      .join('/');
    return `${origin}${encodedDirect}`;
  }
  // Wrap every other image through /api/og-image so Facebook ALWAYS gets a crisp HiDPI 1920x1008 JPEG card
  return `${origin}/api/og-image?src=${encodeURIComponent(imgPath)}&v=2`;
};

const withReadMore = (text, maxLen = 220) => {
  const suffix = ' (Read more)';
  const base = cleanExcerpt(text, maxLen - suffix.length);
  if (!base) return 'KouPrenGPret Harmony Development Center (Read more)';
  if (/\(read more\)/i.test(base)) return base;
  return `${base}${suffix}`;
};

const sanitizePath = (raw) => {
  if (!raw || typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.includes('..')) return '';
  return trimmed;
};

const cleanExcerpt = (text, maxLen = 300) => {
  const normalized = String(text || '').replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLen) return normalized;
  const slice = normalized.slice(0, maxLen - 3);
  const lastSpace = slice.lastIndexOf(' ');
  return (lastSpace > maxLen * 0.6 ? slice.slice(0, lastSpace) : slice) + '...';
};

const firstMeaningfulParagraph = (text, titleToStrip = '', maxLen = 320) => {
  const parts = String(text || '')
    .split(/\n+/)
    .map(p => p.replace(/\s+/g, ' ').trim())
    .filter(Boolean);
  const normTitle = String(titleToStrip || '').replace(/[។.\s]+/g, '').toLowerCase();
  const filtered = parts.filter((p, idx) => {
    if (idx === 0 && normTitle) {
      const normP = p.replace(/[។.\s]+/g, '').toLowerCase();
      if (normP === normTitle || normTitle.startsWith(normP)) return false;
    }
    return true;
  });
  const chosen = filtered[0] || parts[0] || '';
  return cleanExcerpt(chosen, maxLen);
};

export default function handler(req, res) {
  const host = req.headers['x-forwarded-host'] || req.headers.host || 'www.kouprengpret.com';
  const proto = req.headers['x-forwarded-proto'] || 'https';
  const origin = `${proto}://${host}`;

  const rawLang = req.query?.lang === 'en' ? 'en' : 'km';
  const safeImg = sanitizeImgPath(String(req.query?.img || ''));
  const rawPathParam = sanitizePath(String(req.query?.path || ''));
  const cleanPathname = rawPathParam.split('?')[0];

  const rawPhoto = parseInt(String(req.query?.photo || ''), 10);
  const photoNum = Number.isFinite(rawPhoto) && rawPhoto > 0 ? rawPhoto : null;
  const rawCoupleStr = req.query?.couple !== undefined ? String(req.query.couple).replace(/[^0-9]/g, '') : '';
  const hasCoupleParam = rawCoupleStr !== '';
  const coupleNum = hasCoupleParam ? parseInt(rawCoupleStr, 10) : null;

  let title = '';
  let desc = '';
  let imgUrl = '';
  let targetUrl = rawPathParam || '/';

  const isMainEvents = cleanPathname === '/events/main-events' || (!rawPathParam && req.query?.event);
  const isSeniorCouples = cleanPathname === '/kou-prengpret/activities' && hasCoupleParam;
  const isJuniorCouples = cleanPathname === '/kou-prengpret/junior-couples' && hasCoupleParam;

  if (isMainEvents) {
    const rawEvent = String(req.query?.event || '17-dec-2026').replace(/[^a-z0-9-]/gi, '');
    const rawCat = String(req.query?.cat || '').replace(/[^a-z0-9-]/gi, '');
    const isDrone = req.query?.drone === '1';

    const langEvents = eventsData?.[rawLang]?.mainEvents || eventsData?.km?.mainEvents || [];
    let ev = null;
    if (rawEvent === '28-nov-2026' && rawCat && NOV28_CAT_IDS[rawCat]) {
      ev = langEvents.find(e => e.id === NOV28_CAT_IDS[rawCat]);
    }
    if (!ev) {
      const matcher = SLUG_MATCHERS.find(m => m.slug === rawEvent);
      ev = (matcher ? langEvents.find(matcher.match) : null) || langEvents[0];
    }

    const baseTitle = ev?.title || 'គូព្រេងព្រឹទ្ធ | KouPrenGPret - Harmony Development Center';
    const photoLabel = photoNum
      ? (rawLang === 'en'
        ? `Photo #${photoNum}${isDrone ? ' (Aerial View)' : ''}`
        : `រូបភាពទី ${photoNum}${isDrone ? ' (ទិដ្ឋភាពពីលើអាកាស)' : ''}`)
      : '';
    title = esc(photoLabel ? `${baseTitle} — ${photoLabel}` : baseTitle);
    desc = esc(withReadMore(firstMeaningfulParagraph(ev?.desc || ev?.subtitle || '', baseTitle, 220), 220));

    const customEventBanner = EVENT_OG_BANNERS[rawEvent] || '';
    const eventPhotos = ogManifest.events?.[rawEvent] || [];
    const exactEventPhoto = photoNum && eventPhotos[photoNum - 1] ? eventPhotos[photoNum - 1] : '';
    const fallbackImg = exactEventPhoto || ev?.image || eventPhotos[0] || '/images/og-image.png';
    const finalImgPath = customEventBanner || safeImg || fallbackImg;
    imgUrl = toAbsoluteImageUrl(origin, finalImgPath);

    targetUrl = photoNum
      ? `/events/main-events?event=${encodeURIComponent(rawEvent)}&photo=${photoNum}`
      : `/events/main-events?event=${encodeURIComponent(rawEvent)}`;
  } else if (isSeniorCouples || isJuniorCouples) {
    const listKey = isSeniorCouples ? 'senior' : 'junior';
    const manifestKey = isSeniorCouples ? 'seniorCouples' : 'juniorCouples';
    const langList = kouPrengpretData?.[rawLang]?.[listKey] || kouPrengpretData?.km?.[listKey] || [];
    const couple = langList.find(c => c.number === coupleNum || c.id === coupleNum) || langList[0];

    const names = couple ? `${couple.husband || ''} ♥ ${couple.wife || ''}`.trim() : '';
    const roleLabel = couple?.isFounder
      ? (rawLang === 'en' ? 'President & Founder' : 'ប្រធាន និងស្ថាបនិក គូព្រេងព្រឹទ្ធ')
      : (couple?.orderLabel || (isSeniorCouples ? 'គូព្រេងព្រឹទ្ធ Senior' : 'គូព្រេងព្រឹទ្ធ Junior'));

    const resolvedTitle = names ? `${names} — ${roleLabel}` : (ROUTE_META[cleanPathname]?.title || 'គូព្រេងព្រឹទ្ធ | KouPrenGPret HDC');
    const dateInfo = couple?.date
      ? (rawLang === 'en' ? `Joined KouPrenGPret: ${couple.date}. ` : `ក្លាយជាគូព្រេងព្រឹទ្ធគំរូ៖ ${couple.date}។ `)
      : '';
    const resolvedDesc = `${dateInfo}${ROUTE_META[cleanPathname]?.desc || 'គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (HDC)'}`;

    title = esc(resolvedTitle);
    desc = esc(withReadMore(resolvedDesc, 220));

    const couplePhotos = ogManifest[manifestKey]?.[String(couple?.number ?? coupleNum)] || [];
    const photoIdx = photoNum && photoNum >= 1 && photoNum <= couplePhotos.length ? photoNum - 1 : 0;
    const finalImgPath = safeImg || couplePhotos[photoIdx] || couplePhotos[0] || '/images/og-image.png';
    imgUrl = toAbsoluteImageUrl(origin, finalImgPath);

    targetUrl = photoNum
      ? `${cleanPathname}?couple=${coupleNum}&photo=${photoNum}`
      : `${cleanPathname}?couple=${coupleNum}`;
  } else {
    const routeInfo = ROUTE_META[cleanPathname] || {};
    const manifestRoute = ogManifest.routes?.[cleanPathname];
    const routePhotos = Array.isArray(manifestRoute)
      ? manifestRoute
      : (rawLang === 'en' && Array.isArray(manifestRoute?.imagesEn) && manifestRoute.imagesEn.length
        ? manifestRoute.imagesEn
        : (Array.isArray(manifestRoute?.images) ? manifestRoute.images : []));
    const manifestTitle = !Array.isArray(manifestRoute) ? (manifestRoute?.title || '') : '';
    const manifestDesc = !Array.isArray(manifestRoute) ? (manifestRoute?.desc || '') : '';

    const customTitle = String(req.query?.title || '').trim();
    const customDesc = String(req.query?.desc || '').trim();

    const isSingleLeaderRoute =
      cleanPathname === '/overview/president' ||
      cleanPathname === '/overview' ||
      cleanPathname.startsWith('/overview/biography');
    let resolvedTitle = customTitle || routeInfo.title || manifestTitle || 'គូព្រេងព្រឹទ្ធ | KouPrenGPret - Harmony Development Center (HDC)';
    if (photoNum && !customTitle && !isSingleLeaderRoute) {
      resolvedTitle = `${resolvedTitle} — ${rawLang === 'en' ? `Photo #${photoNum}` : `រូបភាពទី ${photoNum}`}`;
    }
    title = esc(resolvedTitle);
    desc = esc(withReadMore(customDesc || routeInfo.desc || manifestDesc || 'គូព្រេងព្រឹទ្ធ KouPrenGPret - មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (HDC)', 220));

    const exactRoutePhoto = photoNum && routePhotos[photoNum - 1] ? routePhotos[photoNum - 1] : '';
    const finalImg = safeImg || exactRoutePhoto || routePhotos[0] || routeInfo.img || '/images/og-image.png';
    imgUrl = toAbsoluteImageUrl(origin, finalImg);

    targetUrl = photoNum && cleanPathname
      ? `${cleanPathname}?photo=${photoNum}`
      : (rawPathParam || '/');
  }

  // Keep exact image / version query in og:url so Facebook fetches fresh full-bleed cards without stale cache collision
  const rawImgQuery = String(req.query?.img || '').trim();
  const rawVerQuery = String(req.query?.v || '').replace(/[^a-z0-9._-]/gi, '');
  let canonicalTargetUrl = targetUrl;
  if (safeImg && rawImgQuery) {
    canonicalTargetUrl += `${canonicalTargetUrl.includes('?') ? '&' : '?'}img=${encodeURIComponent(rawImgQuery)}`;
  }
  if (rawVerQuery) {
    canonicalTargetUrl += `${canonicalTargetUrl.includes('?') ? '&' : '?'}v=${encodeURIComponent(rawVerQuery)}`;
  }
  const canonicalUrl = `${origin}${canonicalTargetUrl}`;
  const safeTargetAttr = esc(targetUrl);
  const safeTargetJs = JSON.stringify(targetUrl);

  const userAgent = String(req.headers['user-agent'] || '');
  const isCrawler = /facebookexternalhit|facebot|meta-externalagent|meta-externalfetcher|telegrambot|twitterbot|whatsapp|linkedinbot|slackbot|discordbot|pinterest|zalo/i.test(userAgent);
  const reqUrl = String(req.url || '');
  // Only redirect human visitors hitting the /p shortlink; never emit self-redirecting meta-refresh for crawlers
  const shouldRedirect = !isCrawler && reqUrl.startsWith('/p');
  const redirectTags = shouldRedirect
    ? `\n  <meta http-equiv="refresh" content="0;url=${safeTargetAttr}" />\n  <script>window.location.replace(${safeTargetJs});</script>`
    : '';

  const imgPathOnly = imgUrl.split('?')[0];
  const imgExt = imgPathOnly.split('.').pop()?.toLowerCase();
  const isDynamicOgCard = imgUrl.includes('/api/og-image');
  const isHiDpiBanner = imgUrl.includes('/images/og/events-');
  const imgMime = isDynamicOgCard
    ? 'image/jpeg'
    : (imgExt === 'png' ? 'image/png' : imgExt === 'webp' ? 'image/webp' : 'image/jpeg');
  const isStaticOgCard = imgUrl.includes('/images/og/') || imgUrl.endsWith('/images/og-image.png');
  const imgDimTags = (isDynamicOgCard || isHiDpiBanner)
    ? `\n  <meta property="og:image:width" content="1920" />\n  <meta property="og:image:height" content="1008" />`
    : (isStaticOgCard
      ? `\n  <meta property="og:image:width" content="1200" />\n  <meta property="og:image:height" content="630" />`
      : '');

  const html = `<!doctype html>
<html lang="${rawLang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <meta name="description" content="${desc}" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="KouPrenGPret - Harmony Development Center" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${desc}" />
  <meta property="og:url" content="${esc(canonicalUrl)}" />
  <meta property="og:image" content="${esc(imgUrl)}" />
  <meta property="og:image:secure_url" content="${esc(imgUrl)}" />
  <meta property="og:image:type" content="${imgMime}" />${imgDimTags}
  <meta property="og:image:alt" content="${title}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${desc}" />
  <meta name="twitter:image" content="${esc(imgUrl)}" />
  <link rel="canonical" href="${esc(canonicalUrl)}" />${redirectTags}
</head>
<body style="font-family:sans-serif;max-width:680px;margin:40px auto;padding:20px;text-align:center;color:#0b1c3c;">
  <img src="${esc(imgUrl)}" alt="${title}" style="max-width:100%;max-height:360px;border-radius:12px;margin-bottom:16px;" />
  <h1 style="font-size:1.15rem;margin:0 0 10px;">${title}</h1>
  <p style="font-size:0.95rem;color:#475569;line-height:1.6;">${desc}</p>
  <p style="margin-top:20px;"><a href="${safeTargetAttr}" style="color:#1d4ed8;font-weight:700;">${rawLang === 'en' ? 'Open full content' : 'បើកមើលមាតិកាពេញលេញ'}</a></p>
</body>
</html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Vary', 'User-Agent');
  res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=300');
  res.status(200).send(html);
}

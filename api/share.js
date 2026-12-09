import { eventsData } from '../src/data/events.js';

const SLUG_MATCHERS = [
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

const ROUTE_META = {
  '/facilities/harmony-hall': {
    title: 'សាលសុខដុមរមនា (Harmony Hall) | KouPrenGPret HDC',
    desc: 'សាលសុខដុមរមនាចំណុះពី ៥០ ដល់ ៣០០ នាក់ បំពាក់ប្រព័ន្ធបច្ចេកវិទ្យាទំនើប — សាលមហោស្រព និងសន្និសីទពហុបំណងនៅកោះស្លាកែត ស្ទូឌីយោ។',
    img: '/images/harmony-hall/hall-01.jpg'
  },
  '/overview/structure': {
    title: 'រចនាសម្ព័ន្ធស្ថាប័ន (Organizational Structure) | KouPrenGPret HDC',
    desc: 'រចនាសម្ព័ន្ធដឹកនាំ និងក្រុមប្រឹក្សាភិបាលនៃគូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (HDC)។',
    img: '/images/og-image.png'
  },
  '/overview/biography': {
    title: 'ជីវប្រវត្តិស្ថាបនិក (Founders Biography) | KouPrenGPret HDC',
    desc: 'ជីវប្រវត្តិ និងស្នាដៃរបស់ស្ថាបនិក គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា។',
    img: '/images/og-image.png'
  },
  '/kou-prengpret/activities': {
    title: 'គូព្រេងព្រឹទ្ធ Senior (៣៨ គូ) | KouPrenGPret HDC',
    desc: 'បណ្តាញគូស្វាមីភរិយាគំរូរៀមច្បងទាំង ៣៨ គូ និងគូស្ថាបនិក នៃគូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា។',
    img: '/images/og-image.png'
  },
  '/kou-prengpret/junior-couples': {
    title: 'គូព្រេងព្រឹទ្ធ Junior (១០ គូ) | KouPrenGPret HDC',
    desc: 'បណ្តាញគូស្វាមីភរិយាគំរូជំនាន់ក្រោយទាំង ១០ គូ នៃគូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា។',
    img: '/images/og-image.png'
  },
  '/pillars': {
    title: 'សសរស្តម្ភទាំង ៣ និងគំរូគ្រឹះទាំង ៥ | KouPrenGPret HDC',
    desc: 'គូជីវិត • អាជីព • គ្រួសារ — គំរូគ្រឹះ និងសសរស្តម្ភទាំង ៥ សម្រាប់ការកសាងភាពសុខដុមរមនាគ្រួសារ។',
    img: '/images/og-image.png'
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
  const trimmed = raw.trim();
  if (!(trimmed.startsWith('/assets/') || trimmed.startsWith('/images/'))) return '';
  if (trimmed.includes('..') || trimmed.includes('//')) return '';
  return trimmed;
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

  let title = '';
  let desc = '';
  let imgUrl = '';
  let targetUrl = rawPathParam || '/';

  const isMainEvents = cleanPathname === '/events/main-events' || (!rawPathParam && req.query?.event);

  if (isMainEvents) {
    const rawEvent = String(req.query?.event || '05-dec-2026').replace(/[^a-z0-9-]/gi, '');
    const rawCat = String(req.query?.cat || '').replace(/[^a-z0-9-]/gi, '');
    const isDrone = req.query?.drone === '1';
    const rawPhoto = parseInt(String(req.query?.photo || ''), 10);
    const photoNum = Number.isFinite(rawPhoto) && rawPhoto > 0 ? rawPhoto : null;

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
    desc = esc(firstMeaningfulParagraph(ev?.desc || ev?.subtitle || '', baseTitle, 320));

    const fallbackImg = ev?.image || '/images/og-image.png';
    const finalImgPath = safeImg || fallbackImg;
    imgUrl = finalImgPath.startsWith('http') ? finalImgPath : `${origin}${finalImgPath}`;

    targetUrl = photoNum
      ? `/events/main-events?event=${encodeURIComponent(rawEvent)}&photo=${photoNum}`
      : `/events/main-events?event=${encodeURIComponent(rawEvent)}`;
  } else {
    const routeInfo = ROUTE_META[cleanPathname] || {};
    const coupleNum = req.query?.couple ? String(req.query.couple).replace(/[^0-9]/g, '') : '';
    const rawPhoto = parseInt(String(req.query?.photo || ''), 10);
    const photoNum = Number.isFinite(rawPhoto) && rawPhoto > 0 ? rawPhoto : null;
    const customTitle = String(req.query?.title || '').trim();
    const customDesc = String(req.query?.desc || '').trim();

    let resolvedTitle = customTitle || routeInfo.title || 'គូព្រេងព្រឹទ្ធ | KouPrenGPret - Harmony Development Center (HDC)';
    if (coupleNum && !customTitle) {
      resolvedTitle = `${resolvedTitle} — គូទី ${coupleNum}`;
    } else if (photoNum && !customTitle) {
      resolvedTitle = `${resolvedTitle} — ${rawLang === 'en' ? `Photo #${photoNum}` : `រូបភាពទី ${photoNum}`}`;
    }
    title = esc(resolvedTitle);
    desc = esc(cleanExcerpt(customDesc || routeInfo.desc || 'គូព្រេងព្រឹទ្ធ KouPrenGPret - មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា (HDC)', 300));

    let dynamicRouteImg = routeInfo.img || '/images/og-image.png';
    if (cleanPathname === '/facilities/harmony-hall' && photoNum && photoNum >= 1 && photoNum <= 9) {
      dynamicRouteImg = `/images/harmony-hall/hall-${String(photoNum).padStart(2, '0')}.jpg`;
    }
    const finalImg = safeImg || dynamicRouteImg;
    imgUrl = finalImg.startsWith('http') ? finalImg : `${origin}${finalImg}`;

    if (coupleNum && cleanPathname) {
      targetUrl = `${cleanPathname}?couple=${coupleNum}`;
    } else if (photoNum && cleanPathname) {
      targetUrl = `${cleanPathname}?photo=${photoNum}`;
    } else {
      targetUrl = rawPathParam || '/';
    }
  }

  const canonicalUrl = `${origin}${targetUrl}`;
  const safeTargetAttr = esc(targetUrl);
  const safeTargetJs = JSON.stringify(targetUrl);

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
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${desc}" />
  <meta name="twitter:image" content="${esc(imgUrl)}" />
  <link rel="canonical" href="${esc(canonicalUrl)}" />
  <meta http-equiv="refresh" content="0;url=${safeTargetAttr}" />
  <script>window.location.replace(${safeTargetJs});</script>
</head>
<body style="font-family:sans-serif;max-width:680px;margin:40px auto;padding:20px;text-align:center;color:#0b1c3c;">
  <img src="${esc(imgUrl)}" alt="${title}" style="max-width:100%;max-height:360px;border-radius:12px;margin-bottom:16px;" />
  <h1 style="font-size:1.15rem;margin:0 0 10px;">${title}</h1>
  <p style="font-size:0.95rem;color:#475569;line-height:1.6;">${desc}</p>
  <p style="margin-top:20px;"><a href="${safeTargetAttr}" style="color:#1d4ed8;font-weight:700;">${rawLang === 'en' ? 'Open full content' : 'បើកមើលមាតិកាពេញលេញ'}</a></p>
</body>
</html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=300');
  res.status(200).send(html);
}

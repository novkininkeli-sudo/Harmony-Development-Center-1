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
  { slug: '07-nov-2026', match: e => e.title && e.title.includes('Run for the Future') },
  { slug: '03-nov-2026', match: e => e.time === '០៣ វិច្ឆិកា ២០២៦' },
  { slug: '01-nov-2026', match: e => e.time === '០១ វិច្ឆិកា ២០២៦' }
];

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

export default function handler(req, res) {
  const host = req.headers['x-forwarded-host'] || req.headers.host || 'www.kouprengpret.com';
  const proto = req.headers['x-forwarded-proto'] || 'https';
  const origin = `${proto}://${host}`;

  const rawEvent = String(req.query?.event || '05-dec-2026').replace(/[^a-z0-9-]/gi, '');
  const rawPhoto = parseInt(String(req.query?.photo || ''), 10);
  const photoNum = Number.isFinite(rawPhoto) && rawPhoto > 0 ? rawPhoto : null;
  const safeImg = sanitizeImgPath(String(req.query?.img || ''));

  const kmEvents = eventsData?.km?.mainEvents || [];
  const matcher = SLUG_MATCHERS.find(m => m.slug === rawEvent);
  const ev = (matcher ? kmEvents.find(matcher.match) : null) || kmEvents[0];

  const baseTitle = ev?.title || 'គូព្រេងព្រឹទ្ធ | KouPrenGPret - Harmony Development Center';
  const title = esc(photoNum ? `${baseTitle} — រូបភាពទី ${photoNum}` : baseTitle);

  const rawDesc = String(ev?.desc || ev?.subtitle || '').replace(/\s+/g, ' ').trim();
  const desc = esc(rawDesc.length > 220 ? `${rawDesc.slice(0, 217)}...` : rawDesc);

  const fallbackImg = ev?.image || '/images/og-image.png';
  const finalImgPath = safeImg || fallbackImg;
  const imgUrl = finalImgPath.startsWith('http') ? finalImgPath : `${origin}${finalImgPath}`;

  const targetUrl = photoNum
    ? `/events/main-events?event=${encodeURIComponent(rawEvent)}&photo=${photoNum}`
    : `/events/main-events?event=${encodeURIComponent(rawEvent)}`;

  const ogUrl = esc(`${origin}${req.url || `/p?event=${rawEvent}`}`);
  const safeTargetAttr = esc(targetUrl);
  const safeTargetJs = JSON.stringify(targetUrl);

  const html = `<!doctype html>
<html lang="km">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} | KouPrenGPret HDC</title>
  <meta name="description" content="${desc}" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="KouPrenGPret - Harmony Development Center" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${desc}" />
  <meta property="og:url" content="${ogUrl}" />
  <meta property="og:image" content="${esc(imgUrl)}" />
  <meta property="og:image:secure_url" content="${esc(imgUrl)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${desc}" />
  <meta name="twitter:image" content="${esc(imgUrl)}" />
  <link rel="canonical" href="${esc(origin + targetUrl)}" />
  <meta http-equiv="refresh" content="0;url=${safeTargetAttr}" />
  <script>window.location.replace(${safeTargetJs});</script>
</head>
<body style="font-family:sans-serif;text-align:center;padding:40px;color:#0b1c3c;">
  <p>កំពុងបើករូបភាព និងមាតិកាពាក់ព័ន្ធ... <a href="${safeTargetAttr}">ចុចទីនេះប្រសិនបើមិនដំណើរការដោយស្វ័យប្រវត្តិ</a></p>
</body>
</html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=300');
  res.status(200).send(html);
}

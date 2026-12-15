import sharp from 'sharp';

const OG_WIDTH = 1200;
const OG_HEIGHT = 630;

const sanitizeSrcPath = (raw) => {
  if (!raw || typeof raw !== 'string') return '';
  let trimmed = raw.trim();
  if (trimmed.length > 500) return '';
  try {
    trimmed = decodeURIComponent(trimmed);
  } catch { /* ignore */ }
  trimmed = trimmed.split('?')[0].split('#')[0];
  if (trimmed.includes('..') || trimmed.includes('//')) return '';
  if (!(trimmed.startsWith('/assets/') || trimmed.startsWith('/images/'))) return '';
  if (!/\.(webp|jpe?g|png)$/i.test(trimmed)) return '';
  return trimmed;
};

const encodePathSegments = (imgPath) =>
  imgPath
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/');

/**
 * Render any source image buffer into a crisp 1200x630 landscape JPEG so Facebook
 * ALWAYS displays a full-width large share card without cropping portraits/squares.
 */
export async function renderOgCardBuffer(inputBuffer) {
  const meta = await sharp(inputBuffer).rotate().metadata();
  const srcW = meta.width || OG_WIDTH;
  const srcH = meta.height || OG_HEIGHT;
  const ratio = srcW / srcH;

  // Landscape photos close to Facebook's 1.91:1 card ratio fill edge-to-edge cleanly
  if (ratio >= 1.45 && ratio <= 2.15) {
    return sharp(inputBuffer)
      .rotate()
      .resize(OG_WIDTH, OG_HEIGHT, { fit: 'cover', position: 'centre' })
      .jpeg({ quality: 86, mozjpeg: true })
      .toBuffer();
  }

  // Portrait, square, or ultra-wide images: place full uncropped image over a soft blurred ambient backdrop
  const backdrop = await sharp(inputBuffer)
    .rotate()
    .resize(OG_WIDTH, OG_HEIGHT, { fit: 'cover', position: 'centre' })
    .blur(26)
    .modulate({ brightness: 0.82, saturation: 0.85 })
    .toBuffer();

  const innerPadX = 24;
  const innerPadY = 18;
  const foreground = await sharp(inputBuffer)
    .rotate()
    .resize(OG_WIDTH - innerPadX * 2, OG_HEIGHT - innerPadY * 2, {
      fit: 'inside',
      kernel: sharp.kernel.lanczos3
    })
    .toBuffer();

  const accentSvg = Buffer.from(
    `<svg width="${OG_WIDTH}" height="${OG_HEIGHT}" xmlns="http://www.w3.org/2000/svg">` +
      `<rect x="0" y="0" width="${OG_WIDTH}" height="6" fill="#c59b27" />` +
      `<rect x="0" y="${OG_HEIGHT - 6}" width="${OG_WIDTH}" height="6" fill="#0b2545" />` +
    `</svg>`
  );

  return sharp(backdrop)
    .composite([
      { input: foreground, gravity: 'centre' },
      { input: accentSvg, top: 0, left: 0 }
    ])
    .jpeg({ quality: 86, mozjpeg: true })
    .toBuffer();
}

export default async function handler(req, res) {
  const srcPath = sanitizeSrcPath(String(req.query?.src || ''));
  if (!srcPath) {
    res.status(400).send('Invalid src parameter');
    return;
  }

  const host = req.headers['x-forwarded-host'] || req.headers.host || 'www.kouprengpret.com';
  const proto = req.headers['x-forwarded-proto'] || 'https';
  const origin = `${proto}://${host}`;
  const targetUrl = `${origin}${encodePathSegments(srcPath)}`;

  try {
    const upstream = await fetch(targetUrl, {
      headers: { Accept: 'image/webp,image/jpeg,image/png,*/*' }
    });
    if (!upstream.ok) {
      res.redirect(302, targetUrl);
      return;
    }

    const arrayBuf = await upstream.arrayBuffer();
    const outBuffer = await renderOgCardBuffer(Buffer.from(arrayBuf));

    res.setHeader('Content-Type', 'image/jpeg');
    res.setHeader('Cache-Control', 'public, max-age=31536000, s-maxage=31536000, immutable');
    res.status(200).send(outBuffer);
  } catch {
    res.redirect(302, targetUrl);
  }
}

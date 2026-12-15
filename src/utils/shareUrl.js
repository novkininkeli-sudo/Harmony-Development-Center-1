const PUBLIC_SITE_ORIGIN = 'https://www.kouprengpret.com';

/**
 * Return a publicly reachable HTTPS origin for social sharing URLs.
 * Facebook's sharer.php drops the link attachment completely if given localhost/LAN/HTTP URLs.
 */
export function getPublicShareOrigin() {
  if (typeof window === 'undefined') return PUBLIC_SITE_ORIGIN;
  const { protocol, hostname, origin } = window.location;
  const isLocal =
    !hostname ||
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === '::1' ||
    hostname.endsWith('.local') ||
    /^192\.168\.|^10\.|^172\.(1[6-9]|2\d|3[01])\./.test(hostname);

  if (isLocal || protocol !== 'https:') {
    return PUBLIC_SITE_ORIGIN;
  }
  return origin;
}

/**
 * Extract a clean relative image path (/assets/..., /images/..., or /src/assets/...)
 * so api/share.js always serves the exact photo the user clicked Share on.
 * Skips leader portrait routes that intentionally use pre-designed 1200x630 landscape OG cards.
 */
export function extractShareImgParam(rawSrc, pathname = '') {
  if (!rawSrc || typeof rawSrc !== 'string') return '';
  if (
    pathname === '/overview' ||
    pathname === '/overview/president' ||
    pathname.startsWith('/overview/biography') ||
    pathname === '/overview/structure'
  ) {
    return '';
  }
  let pathOnly = rawSrc.trim();
  if (pathOnly.startsWith('data:') || pathOnly.startsWith('blob:')) return '';
  if (pathOnly.startsWith('http://') || pathOnly.startsWith('https://')) {
    try {
      pathOnly = new URL(pathOnly).pathname;
    } catch {
      return '';
    }
  }
  pathOnly = pathOnly.split('?')[0].split('#')[0];
  try {
    pathOnly = decodeURIComponent(pathOnly);
  } catch { /* ignore */ }
  if (
    pathOnly.startsWith('/assets/') ||
    pathOnly.startsWith('/images/') ||
    pathOnly.startsWith('/src/assets/')
  ) {
    return pathOnly;
  }
  return '';
}

/**
 * Append the exact clicked image path to a share URL when available.
 */
export function appendShareImgParam(url, rawSrc, pathname = '') {
  const imgParam = extractShareImgParam(rawSrc, pathname);
  if (!imgParam) return url;
  const sep = url.includes('?') ? '&' : '?';
  return `${url}${sep}img=${encodeURIComponent(imgParam)}`;
}

/**
 * Build a concise, share-ready caption with title, short summary, and "(Read more)" call-to-action.
 */
export function buildReadMoreCaption(title, desc = '', url = '') {
  const cleanTitle = String(title || '').replace(/\s+/g, ' ').trim();
  let cleanDesc = String(desc || '').replace(/\s+/g, ' ').trim();
  if (cleanDesc.length > 150) {
    const slice = cleanDesc.slice(0, 147);
    const lastSpace = slice.lastIndexOf(' ');
    cleanDesc = `${lastSpace > 90 ? slice.slice(0, lastSpace) : slice}...`;
  }
  const lines = [];
  if (cleanTitle) lines.push(cleanTitle);
  if (cleanDesc && cleanDesc !== cleanTitle) lines.push(cleanDesc);
  if (url) {
    lines.push(`👉 Read more: ${url}`);
  } else {
    lines.push('(Read more)');
  }
  return lines.join('\n');
}

/**
 * Copy the Read-More caption to clipboard silently when the user clicks Facebook Share,
 * so they can press Ctrl+V / Paste in Facebook's "What's on your mind?" box above the preview card.
 */
export function copyCaptionForFacebook(caption) {
  if (typeof navigator === 'undefined' || !caption) return;
  try {
    navigator.clipboard?.writeText(caption)?.catch?.(() => {});
  } catch { /* ignore */ }
}

/**
 * Build a Facebook Sharer URL with the canonical `u` parameter and a concise `quote` with "(Read more)".
 */
export function buildFacebookShareUrl(url, quote = '') {
  const cleanQuote = String(quote || '').replace(/\s+/g, ' ').trim();
  const shortQuote = cleanQuote.length > 180 ? `${cleanQuote.slice(0, 177)}...` : cleanQuote;
  const base = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
  return shortQuote ? `${base}&quote=${encodeURIComponent(shortQuote)}` : base;
}

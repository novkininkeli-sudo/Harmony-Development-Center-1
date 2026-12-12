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
 * Skips leader portrait routes that intentionally use 1200x630 landscape OG cards.
 */
export function extractShareImgParam(rawSrc, pathname = '') {
  if (!rawSrc || typeof rawSrc !== 'string') return '';
  if (pathname.startsWith('/overview/biography') || pathname === '/overview/structure') {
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
 * Build a clean Facebook Sharer URL.
 * Uses only the canonical `u` parameter so Facebook's modern Create Post dialog reliably attaches the link card.
 */
export function buildFacebookShareUrl(url) {
  return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
}

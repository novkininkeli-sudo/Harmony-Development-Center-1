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
 * Build a clean Facebook Sharer URL.
 * Uses only the canonical `u` parameter so Facebook's modern Create Post dialog reliably attaches the link card.
 */
export function buildFacebookShareUrl(url) {
  return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
}

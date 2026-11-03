// Dynamic image loader for Main Events photo gallery
const nov01EventImages = import.meta.glob('./01.11.2026/*.webp', { eager: true, import: 'default' });
const nov03EventImages = import.meta.glob('./03.11.2026/*.webp', { eager: true, import: 'default' });

/**
 * Get all compressed WebP photos for Main Events (01.11.2026)
 * @returns {string[]} Array of image URLs
 */
export function getMainEventPhotos() {
  return Object.keys(nov01EventImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => nov01EventImages[k]);
}

/**
 * Get all compressed WebP photos for Today's Event (03.11.2026)
 * @returns {string[]} Array of image URLs
 */
export function getTodayEventPhotos() {
  return Object.keys(nov03EventImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => nov03EventImages[k]);
}

/**
 * Get primary cover photo for Main Events
 * @returns {string} Cover image URL
 */
export function getMainEventCover() {
  const list = getMainEventPhotos();
  return list[0] || '';
}

/**
 * Get count of photos for Main Events
 * @returns {number}
 */
export function getMainEventPhotoCount() {
  return getMainEventPhotos().length;
}

export default {
  getMainEventPhotos,
  getTodayEventPhotos,
  getMainEventCover,
  getMainEventPhotoCount
};

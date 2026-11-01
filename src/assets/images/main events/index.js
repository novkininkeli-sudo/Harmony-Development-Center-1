// Dynamic image loader for Main Events photo gallery
const mainEventImages = import.meta.glob('./*.webp', { eager: true, import: 'default' });

/**
 * Get all compressed WebP photos for Main Events
 * @returns {string[]} Array of image URLs
 */
export function getMainEventPhotos() {
  return Object.keys(mainEventImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => mainEventImages[k]);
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
  getMainEventCover,
  getMainEventPhotoCount
};


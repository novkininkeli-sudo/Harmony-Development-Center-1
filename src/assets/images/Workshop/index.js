// Dynamic image loader for Workshop & Training photo albums
const workshopImages = import.meta.glob('./**/*.webp', { eager: true, import: 'default' });

/**
 * Get all compressed WebP photos for a specific workshop folder
 * @param {string} folderName - Folder name matching the event directory
 * @returns {string[]} Array of image URLs
 */
export function getWorkshopPhotos(folderName) {
  if (!folderName) return [];
  const prefix = `./${folderName}/`;
  const matching = Object.keys(workshopImages)
    .filter(k => k.startsWith(prefix))
    .sort((a, b) => {
      return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
    });
  return matching.map(k => workshopImages[k]);
}

/**
 * Get primary cover photo for a workshop
 * @param {string} folderName
 * @returns {string} Cover image URL
 */
export function getWorkshopCover(folderName) {
  const list = getWorkshopPhotos(folderName);
  return list[0] || '';
}

/**
 * Get count of photos for a workshop
 * @param {string} folderName
 * @returns {number}
 */
export function getWorkshopPhotoCount(folderName) {
  return getWorkshopPhotos(folderName).length;
}

export default {
  getWorkshopPhotos,
  getWorkshopCover,
  getWorkshopPhotoCount
};

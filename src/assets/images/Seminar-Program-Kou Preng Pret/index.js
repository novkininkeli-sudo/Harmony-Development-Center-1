// Dynamic image loader for Seminar-Program-Kou Preng Pret photo albums
const seminarImages = import.meta.glob('./**/*.webp', { eager: true, import: 'default' });

/**
 * Get all compressed WebP photos for a specific seminar folder
 * @param {string} folderName - Folder name matching the event directory
 * @returns {string[]} Array of image URLs
 */
export function getSeminarPhotos(folderName) {
  if (!folderName) return [];
  const prefix = `./${folderName}/`;
  const matching = Object.keys(seminarImages)
    .filter(k => k.startsWith(prefix))
    .sort((a, b) => {
      return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
    });
  return matching.map(k => seminarImages[k]);
}

/**
 * Get primary cover photo for a seminar event
 * @param {string} folderName
 * @returns {string} Cover image URL
 */
export function getSeminarCover(folderName) {
  const list = getSeminarPhotos(folderName);
  return list[0] || '';
}

/**
 * Get count of photos for a seminar event
 * @param {string} folderName
 * @returns {number}
 */
export function getSeminarPhotoCount(folderName) {
  return getSeminarPhotos(folderName).length;
}

export default {
  getSeminarPhotos,
  getSeminarCover,
  getSeminarPhotoCount
};

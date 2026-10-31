// Dynamic image loader for MOU gallery photos
// Subfolders:
// - Min of Art-18-Feb-2025 (Ministry of Culture & Fine Arts)
// - Min of Info-15-Mar-2025 (Ministry of Information - 2025)
// - Min of Info-March-2022 (Ministry of Information - 2022)
// - Mondulkiri-25-Sep-2026 (Courtesy Visit Governor of Mondulkiri)

const mouImages = import.meta.glob('./**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true, import: 'default' });

/**
 * Get all photos for a specific MOU key or subfolder
 * @param {string} mouKey e.g. 'art-2025', 'info-2025', 'info-2022', 'mondulkiri-2026' or folder name
 * @returns {string[]} Array of image URLs
 */
export function getMouPhotosByKey(mouKey) {
  let folder = '';
  switch (mouKey) {
    case 'art-2025':
    case 'art':
      folder = 'Min of Art-18-Feb-2025';
      break;
    case 'info-2025':
    case 'info':
      folder = 'Min of Info-15-Mar-2025';
      break;
    case 'info-2022':
      folder = 'Min of Info-March-2022';
      break;
    case 'mondulkiri-2026':
    case 'mondulkiri':
      folder = 'Mondulkiri-25-Sep-2026';
      break;
    default:
      folder = mouKey;
  }

  const prefix = `./${folder}/`;
  const matching = Object.keys(mouImages)
    .filter(k => k.startsWith(prefix))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

  return matching.map(k => mouImages[k]);
}

/**
 * Get photo count for a specific MOU key
 * @param {string} mouKey
 * @returns {number}
 */
export function getMouPhotoCount(mouKey) {
  return getMouPhotosByKey(mouKey).length;
}

/**
 * Get all MOU photos grouped by key
 */
export function getAllMouPhotos() {
  return {
    'art-2025': getMouPhotosByKey('art-2025'),
    'info-2025': getMouPhotosByKey('info-2025'),
    'info-2022': getMouPhotosByKey('info-2022'),
    'mondulkiri-2026': getMouPhotosByKey('mondulkiri-2026'),
  };
}

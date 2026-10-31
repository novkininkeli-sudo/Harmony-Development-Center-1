// Dynamic image loader for Event gallery photos (01-July-2026, 02-July-2026, 03-July-2026)
const eventImages = import.meta.glob('./**/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' });

/**
 * Get all photos for a specific day key (e.g. '01-July-2026', '02-July-2026', '03-July-2026' or 1, 2, 3)
 * @param {string|number} dayIdentifier
 * @returns {string[]} Array of image URLs
 */
export function getEventPhotosByDay(dayIdentifier) {
  let folder = '';
  if (typeof dayIdentifier === 'number') {
    folder = `0${dayIdentifier}-July-2026`;
  } else {
    folder = String(dayIdentifier);
    if (folder === '1' || folder === '01') folder = '01-July-2026';
    if (folder === '2' || folder === '02') folder = '02-July-2026';
    if (folder === '3' || folder === '03') folder = '03-July-2026';
  }

  const prefix = `./${folder}/`;
  const matching = Object.keys(eventImages)
    .filter(k => k.startsWith(prefix) || (folder === '01-July-2026' && k.startsWith('./O1-July-2026/')))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

  return matching.map(k => eventImages[k]);
}

/**
 * Get all photos across all days
 * @returns {Array<{ day: number, url: string }>}
 */
export function getAllEventPhotos() {
  const result = [];
  [1, 2, 3].forEach(day => {
    const list = getEventPhotosByDay(day);
    list.forEach(url => {
      result.push({ day, url });
    });
  });
  return result;
}

/**
 * Get photo count for a specific day
 * @param {string|number} dayIdentifier
 * @returns {number}
 */
export function getEventPhotoCount(dayIdentifier) {
  return getEventPhotosByDay(dayIdentifier).length;
}

export default {
  getEventPhotosByDay,
  getAllEventPhotos,
  getEventPhotoCount
};


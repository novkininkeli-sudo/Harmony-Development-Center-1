// Dynamic image helper for KouPrenGPret Senior Couples
const coupleImages = import.meta.glob('./*.webp', { eager: true, import: 'default' });
const quoteImages = import.meta.glob('./quotes/*.webp', { eager: true, import: 'default' });

export function getCouplePrimaryImage(number) {
  const numStr = String(number).padStart(2, '0');
  const path = `./couple-${numStr}.webp`;
  return coupleImages[path] || '';
}

/**
 * Get compressed dictionary quote cards for this couple
 * @param {number|string} number
 * @returns {string[]} Array of quote image URLs
 */
export function getCoupleQuoteImages(number) {
  const numStr = String(number).padStart(2, '0');
  const quotes = [];
  for (let i = 1; i <= 5; i++) {
    const path = `./quotes/quote-${numStr}-${i}.webp`;
    if (quoteImages[path]) {
      quotes.push(quoteImages[path]);
    }
  }
  return quotes;
}

/**
 * Check if couple has official dictionary quote card(s)
 * @param {number|string} number
 * @returns {boolean}
 */
export function hasCoupleQuote(number) {
  const numStr = String(number).padStart(2, '0');
  return !!quoteImages[`./quotes/quote-${numStr}-1.webp`];
}

/**
 * Get gallery images for modal & showcase:
 * 1. Primary couple portrait photo is strictly FIRST ("រូបគូមុន")
 * 2. Dictionary quote card(s) (compressed & crisp)
 * 3. Keeps total count focused and clean ("កុំដាក់ច្រើនពេក", max 3-4 photos per couple)
 */
export function getCoupleGalleryImages(number) {
  const numStr = String(number).padStart(2, '0');
  const list = [];

  // 1. Primary Couple Photo ALWAYS FIRST ("រូបគូមុន")
  const primary = coupleImages[`./couple-${numStr}.webp`];
  if (primary) list.push(primary);

  // 2. Official Dictionary Quotes for this couple
  const quotes = getCoupleQuoteImages(number);
  for (const q of quotes) {
    list.push(q);
  }

  // 3. Sub-photos of couple (capped so no couple has too many photos)
  const subPhotos = [];
  for (let i = 2; i <= 15; i++) {
    const sub = coupleImages[`./couple-${numStr}-${i}.webp`];
    if (sub) subPhotos.push(sub);
  }

  // If couple already has quotes, add at most 1 additional couple candid photo if total < 4
  if (quotes.length > 0) {
    if (subPhotos.length > 0 && list.length < 4) {
      list.push(subPhotos[0]);
    }
  } else {
    // For couples without quotes (e.g., couples 24-38), cap sub-photos to at most 2 (max 3 photos total)
    for (const sub of subPhotos.slice(0, 2)) {
      list.push(sub);
    }
  }

  return list;
}

export default coupleImages;


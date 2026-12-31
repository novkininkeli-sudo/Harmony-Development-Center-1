// Dynamic image loader for Main Events photo gallery
const jan012027EventImages = import.meta.glob('./01.01.2027/*.webp', { eager: true, import: 'default' });
const dec31EventImages = import.meta.glob('./31.12.2026/*.webp', { eager: true, import: 'default' });
const dec27EventImages = import.meta.glob('./27.12.2026/*.webp', { eager: true, import: 'default' });
const dec24EventImages = import.meta.glob('./24.12.2026/*.webp', { eager: true, import: 'default' });
const dec21EventImages = import.meta.glob('./21.12.2026/*.webp', { eager: true, import: 'default' });
const dec17EventImages = import.meta.glob('./17.12.2026/*.webp', { eager: true, import: 'default' });
const dec05EventImages = import.meta.glob('./05.12.2026/*.webp', { eager: true, import: 'default' });
const dec03EventImages = import.meta.glob('./03.12.2026/*.webp', { eager: true, import: 'default' });
const dec02EventImages = import.meta.glob('./02.12.2026/*.webp', { eager: true, import: 'default' });
const nov28PreahThongImages = import.meta.glob('./28.11.2026-preah-thong/*.webp', { eager: true, import: 'default' });
const nov28SoatMonImages = import.meta.glob('./28.11.2026-soat-mon/*.webp', { eager: true, import: 'default' });
const nov28KroungPealyImages = import.meta.glob('./28.11.2026-kroung-pealy/*.webp', { eager: true, import: 'default' });
const nov28GateOpeningImages = import.meta.glob('./28.11.2026-gate-opening/*.webp', { eager: true, import: 'default' });
const nov28PhkaSlaImages = import.meta.glob('./28.11.2026-phka-sla/*.webp', { eager: true, import: 'default' });
const nov28HairStylingImages = import.meta.glob('./28.11.2026-hair-styling/*.webp', { eager: true, import: 'default' });
const nov28EventImages = import.meta.glob('./28.11.2026/*.webp', { eager: true, import: 'default' });
const nov24EventImages = import.meta.glob('./24.11.2026/*.webp', { eager: true, import: 'default' });
const nov23EventImages = import.meta.glob('./23.11.2026/*.webp', { eager: true, import: 'default' });
const nov22EventImages = import.meta.glob('./22.11.2026/*.webp', { eager: true, import: 'default' });
const nov17EventImages = import.meta.glob('./17.11.2026/*.webp', { eager: true, import: 'default' });
const nov16EventImages = import.meta.glob('./16.11.2026/*.webp', { eager: true, import: 'default' });
const nov15EventImages = import.meta.glob('./15.11.2026/*.webp', { eager: true, import: 'default' });
const nov14EventImages = import.meta.glob('./14.11.2026/*.webp', { eager: true, import: 'default' });
const nov12EventImages = import.meta.glob('./12.11.2026/*.webp', { eager: true, import: 'default' });
const nov01EventImages = import.meta.glob('./01.11.2026/*.webp', { eager: true, import: 'default' });
const nov03EventImages = import.meta.glob('./03.11.2026/*.webp', { eager: true, import: 'default' });
const nov07EventImages = import.meta.glob('./07.11.2026/*.webp', { eager: true, import: 'default' });
const sep25EventImages = import.meta.glob('./25.09.2026/*.webp', { eager: true, import: 'default' });

/**
 * Get all compressed WebP blessing posters for 01.01.2027 (Happy New Year 2027!)
 * @returns {string[]} Array of image URLs in exact blessing order
 */
export function getJan012027EventPhotos() {
  return Object.keys(jan012027EventImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => jan012027EventImages[k]);
}

/**
 * Get all compressed WebP photos for 31.12.2026 (BRAND LEADERSHIP 2027 — From Khmer Products to Global Brands)
 * @returns {string[]} Array of image URLs
 */
export function getDec31EventPhotos() {
  return Object.keys(dec31EventImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => dec31EventImages[k]);
}

/**
 * Get all compressed WebP photos for 27.12.2026 (KouPrenGPret Board of Directors Meeting - 2026 Progress Review & 2027 Strategic Direction)
 * @returns {string[]} Array of image URLs
 */
export function getDec27EventPhotos() {
  return Object.keys(dec27EventImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => dec27EventImages[k]);
}

/**
 * Get all compressed WebP photos for 24.12.2026 (CWEA and KouPrenGPret Strategic Partnership MOU)
 * @returns {string[]} Array of image URLs
 */
export function getDec24EventPhotos() {
  return Object.keys(dec24EventImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => dec24EventImages[k]);
}

/**
 * Get all compressed WebP photos for 21.12.2026 (Gathering with Female Business Leaders & Women Entrepreneurs of Cambodia)
 * @returns {string[]} Array of image URLs
 */
export function getDec21EventPhotos() {
  return Object.keys(dec21EventImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => dec21EventImages[k]);
}

/**
 * Get all compressed WebP photos for 17.12.2026 (KouPrenGPret Wedding Services)
 * @returns {string[]} Array of image URLs
 */
export function getDec17EventPhotos() {
  return Object.keys(dec17EventImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => dec17EventImages[k]);
}

/**
 * Get all compressed WebP photos for 05.12.2026 (UNESCO Khmer Wedding Meba Procession)
 * @returns {string[]} Array of image URLs
 */
export function getDec05EventPhotos() {
  return Object.keys(dec05EventImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => dec05EventImages[k]);
}

/**
 * Get all compressed WebP photos for 03.12.2026 (UNESCO Khmer Traditional Wedding Profile Frame Campaign)
 * @returns {string[]} Array of image URLs
 */
export function getDec03EventPhotos() {
  return Object.keys(dec03EventImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => dec03EventImages[k]);
}

/**
 * Get all compressed WebP photos for 02.12.2026 (UNESCO Khmer Wedding Heritage Celebration)
 * @returns {string[]} Array of image URLs
 */
export function getDec02EventPhotos() {
  return Object.keys(dec02EventImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => dec02EventImages[k]);
}

/**
 * Get all compressed WebP photos for 28.11.2026 (Preah Thong Holding Neang Neak's Sbai - ព្រះថោងតោងស្បៃ)
 * @returns {string[]} Array of image URLs
 */
export function getNov28PreahThongPhotos() {
  return Object.keys(nov28PreahThongImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => nov28PreahThongImages[k]);
}

/**
 * Get all compressed WebP photos for 28.11.2026 (Buddhist Blessing Ceremony - ពិធីសូត្រមន្ត)
 * @returns {string[]} Array of image URLs
 */
export function getNov28SoatMonPhotos() {
  return Object.keys(nov28SoatMonImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => nov28SoatMonImages[k]);
}

/**
 * Get all compressed WebP photos for 28.11.2026 (Kroung Pealy Ceremony - ពិធីប្រុងពាលី)
 * @returns {string[]} Array of image URLs
 */
export function getNov28KroungPealyPhotos() {
  return Object.keys(nov28KroungPealyImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => nov28KroungPealyImages[k]);
}

/**
 * Get all compressed WebP photos for 28.11.2026 (Gate-Opening Ceremony - ពិធីបើករបងមាស របងដំរី)
 * @returns {string[]} Array of image URLs
 */
export function getNov28GateOpeningPhotos() {
  return Object.keys(nov28GateOpeningImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => nov28GateOpeningImages[k]);
}

/**
 * Get all compressed WebP photos for 28.11.2026 (Phka Sla Ceremony - ពិធីកាត់ផ្កាស្លា)
 * @returns {string[]} Array of image URLs
 */
export function getNov28PhkaSlaPhotos() {
  return Object.keys(nov28PhkaSlaImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => nov28PhkaSlaImages[k]);
}

/**
 * Get all compressed WebP photos for 28.11.2026 (Hair-Styling Ceremony - ពិធីសម្អាងកេសា)
 * @returns {string[]} Array of image URLs
 */
export function getNov28HairStylingPhotos() {
  return Object.keys(nov28HairStylingImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => nov28HairStylingImages[k]);
}

/**
 * Get all compressed WebP photos for 28.11.2026 (Grand Wedding Ceremony)
 * @returns {string[]} Array of image URLs
 */
export function getNov28EventPhotos() {
  return Object.keys(nov28EventImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => nov28EventImages[k]);
}

/**
 * Get all compressed WebP photos for 24.11.2026 (Groundbreaking Ceremony of Lord Vishnu Statue)
 * @returns {string[]} Array of image URLs
 */
export function getNov24EventPhotos() {
  return Object.keys(nov24EventImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => nov24EventImages[k]);
}

/**
 * Get all compressed WebP photos for 23.11.2026 (LerTeuk Restaurant Grand Opening)
 * @returns {string[]} Array of image URLs
 */
export function getNov23EventPhotos() {
  return Object.keys(nov23EventImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => nov23EventImages[k]);
}

/**
 * Get all compressed WebP photos for 22.11.2026 (CEO Institute Visit)
 * @returns {string[]} Array of image URLs
 */
export function getNov22EventPhotos() {
  return Object.keys(nov22EventImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => nov22EventImages[k]);
}

/**
 * Get all compressed WebP photos for 17.11.2026 (Francophonie Event in Cambodia)
 * @returns {string[]} Array of image URLs
 */
export function getNov17EventPhotos() {
  return Object.keys(nov17EventImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => nov17EventImages[k]);
}

/**
 * Get all compressed WebP photos for 16.11.2026 (FrancoTech 2026)
 * @returns {string[]} Array of image URLs
 */
export function getNov16EventPhotos() {
  return Object.keys(nov16EventImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => nov16EventImages[k]);
}

/**
 * Get all compressed WebP photos for 15.11.2026 (Board of Directors Meeting)
 * @returns {string[]} Array of image URLs
 */
export function getNov15EventPhotos() {
  return Object.keys(nov15EventImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => nov15EventImages[k]);
}

/**
 * Get all compressed WebP photos for 14.11.2026 (Khmer Journey Arts Festival)
 * @returns {string[]} Array of image URLs
 */
export function getNov14EventPhotos() {
  return Object.keys(nov14EventImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => nov14EventImages[k]);
}

/**
 * Get all compressed WebP photos for 12.11.2026 (Oknha Srey Chanthorn Visit)
 * @returns {string[]} Array of image URLs
 */
export function getNov12EventPhotos() {
  return Object.keys(nov12EventImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => nov12EventImages[k]);
}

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
 * Get all compressed WebP photos for 03.11.2026
 * @returns {string[]} Array of image URLs
 */
export function getNov03EventPhotos() {
  return Object.keys(nov03EventImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => nov03EventImages[k]);
}

/**
 * Legacy alias for 03.11.2026
 */
export const getTodayEventPhotos = getNov03EventPhotos;

/**
 * Get all compressed WebP photos for 07.11.2026 (Run for the Future)
 * @returns {string[]} Array of image URLs
 */
export function getNov07EventPhotos() {
  return Object.keys(nov07EventImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => nov07EventImages[k]);
}

/**
 * Get all compressed WebP photos for 25.09.2026 (Courtesy Visit Governor of Mondulkiri)
 * @returns {string[]} Array of image URLs
 */
export function getSep25EventPhotos() {
  return Object.keys(sep25EventImages)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map(k => sep25EventImages[k]);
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
  getNov16EventPhotos,
  getNov15EventPhotos,
  getNov14EventPhotos,
  getNov12EventPhotos,
  getMainEventPhotos,
  getNov03EventPhotos,
  getTodayEventPhotos,
  getNov07EventPhotos,
  getMainEventCover,
  getMainEventPhotoCount
};

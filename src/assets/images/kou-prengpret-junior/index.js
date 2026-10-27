// Dynamic image helper for KouPrenGPret Junior / New Couples
const images = import.meta.glob('./*.webp', { eager: true, import: 'default' });

export function getJuniorCouplePrimaryImage(number) {
  const numStr = String(number).padStart(2, '0');
  const path = `./couple-${numStr}.webp`;
  return images[path] || '';
}

export function getJuniorCoupleGalleryImages(number) {
  const numStr = String(number).padStart(2, '0');
  const list = [];
  const primary = images[`./couple-${numStr}.webp`];
  if (primary) list.push(primary);

  for (let i = 2; i <= 6; i++) {
    const sub = images[`./couple-${numStr}-${i}.webp`];
    if (sub) list.push(sub);
  }
  return list;
}

export default images;

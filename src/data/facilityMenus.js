// Dynamic menu image loaders for HDC Facilities
const shoreMenuGlob = import.meta.glob('../assets/images/restaurant-cafe/shore-cafe/menu/*.webp', { eager: true, import: 'default' });
const lotusMenuGlob = import.meta.glob('../assets/images/restaurant-cafe/lotus-pond/menu/*.webp', { eager: true, import: 'default' });
const kompingMenuGlob = import.meta.glob('../assets/images/restaurant-cafe/komping-pouy/menu/*.webp', { eager: true, import: 'default' });
const lertekMenuGlob = import.meta.glob('../assets/images/restaurant-cafe/lertek/menu/*.webp', { eager: true, import: 'default' });

function sortMenuPages(globObj) {
  return Object.keys(globObj)
    .sort((a, b) => {
      const matchA = a.match(/menu-page-(\d+)/);
      const matchB = b.match(/menu-page-(\d+)/);
      const numA = matchA ? parseInt(matchA[1], 10) : 0;
      const numB = matchB ? parseInt(matchB[1], 10) : 0;
      return numA - numB;
    })
    .map((k, idx) => ({
      page: idx + 1,
      src: globObj[k]
    }));
}

export const shoreCafeMenu = sortMenuPages(shoreMenuGlob);
export const lotusPondMenu = sortMenuPages(lotusMenuGlob);
export const kompingPouyMenu = sortMenuPages(kompingMenuGlob);
export const lertekMenu = sortMenuPages(lertekMenuGlob);

export function getFacilityMenu(facilityKey) {
  switch (facilityKey) {
    case 'shore-cafe':
      return shoreCafeMenu;
    case 'lotus-pond':
      return lotusPondMenu;
    case 'komping-pouy':
    case 'komping-pouy-ler':
    case 'komping-pouy-krom':
      return kompingPouyMenu;
    case 'lertek':
      return lertekMenu;
    default:
      return [];
  }
}

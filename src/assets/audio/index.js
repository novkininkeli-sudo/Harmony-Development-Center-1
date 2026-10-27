// Audio helper for KouPrenGPret Couples
const audioFiles = import.meta.glob('./*.{m4a,mp3,wav,ogg,aac}', { eager: true, import: 'default' });

// Default shared theme song (e.g. 1.m4a or first available track in assets/audio)
const defaultCoupleAudio = audioFiles['./1.m4a'] || Object.values(audioFiles)[0] || null;

/**
 * Get audio URL for a specific couple
 * Returns couple-specific audio if uploaded (e.g. 2.m4a, founder.m4a),
 * otherwise falls back to the shared couple theme song (1.m4a).
 */
export function getCoupleAudio(coupleNumber) {
  if (coupleNumber !== undefined && coupleNumber !== null) {
    const numStr = String(coupleNumber);
    const padStr = !isNaN(coupleNumber) ? String(coupleNumber).padStart(2, '0') : numStr;

    const extensions = ['m4a', 'mp3', 'wav', 'ogg', 'aac'];
    for (const ext of extensions) {
      const candidates = [
        `./${numStr}.${ext}`,
        `./${padStr}.${ext}`,
        `./couple-${numStr}.${ext}`,
        `./couple-${padStr}.${ext}`,
        `./couple_${numStr}.${ext}`,
        `./couple_${padStr}.${ext}`
      ];
      if (coupleNumber === 0 || coupleNumber === '0' || coupleNumber === 'founder') {
        candidates.push(`./founder.${ext}`, `./president.${ext}`);
      }

      for (const path of candidates) {
        if (audioFiles[path]) {
          return audioFiles[path];
        }
      }
    }
  }

  // All couples share the theme song by default
  return defaultCoupleAudio;
}

/**
 * Check if a couple has an audio file (always true when default theme song exists)
 */
export function hasCoupleAudio(coupleNumber) {
  return !!getCoupleAudio(coupleNumber);
}

export default audioFiles;

/**
 * Universal Modal & Lightbox Vertical Scroll Handler
 * Ensures that EVERY modal and lightbox on EVERY page in the application
 * supports smooth vertical scrolling via mouse wheel, touch gestures, and keyboard navigation.
 */

let isInitialized = false;
let wheelDebounceTimer = null;
let touchStartY = 0;
let touchStartX = 0;
let touchStartTime = 0;

export function initModalVerticalScroll() {
  if (isInitialized || typeof window === 'undefined') return;
  isInitialized = true;

  // 1. Mouse Wheel Handler for Lightbox Modals
  window.addEventListener(
    'wheel',
    (e) => {
      // Find open lightboxes or modals
      const baseModalBackdrop = document.querySelector('.base-modal-backdrop');
      const lightboxBackdrop = document.querySelector('.lightbox-backdrop');
      const menuBackdrop = document.querySelector('.menu-lightbox-backdrop');
      const coreValuesBackdrop = document.querySelector('.image-modal-backdrop');
      const bioBackdrop = document.querySelector('.photo-lightbox-overlay');

      const activeBackdrop = baseModalBackdrop || lightboxBackdrop || menuBackdrop || coreValuesBackdrop || bioBackdrop;
      if (!activeBackdrop) return;

      // If user is inside a scrollable zoomed image or form, allow natural scroll
      const isZoomed = activeBackdrop.querySelector('.is-zoomed');
      if (isZoomed) return;

      const targetEl = e.target;
      if (targetEl && (targetEl.tagName === 'TEXTAREA' || targetEl.tagName === 'INPUT' || targetEl.tagName === 'SELECT')) {
        return;
      }

      // If target is inside a form modal body (e.g. InquiryModal), allow natural form scrolling
      const isFormModal = targetEl?.closest?.('.inquiry-form, .inquiry-body-padding');
      if (isFormModal) {
        return;
      }

      // Debounce rapid wheel events to navigate slides cleanly
      if (Math.abs(e.deltaY) > 15) {
        if (wheelDebounceTimer) return;
        wheelDebounceTimer = setTimeout(() => {
          wheelDebounceTimer = null;
        }, 260);

        if (e.deltaY > 0) {
          // Scroll Down -> Next Item
          triggerNext(activeBackdrop);
        } else {
          // Scroll Up -> Previous Item
          triggerPrev(activeBackdrop);
        }
      }
    },
    { passive: true }
  );

  // 2. Touch Gestures (Vertical Swipe) for Lightbox Modals
  window.addEventListener(
    'touchstart',
    (e) => {
      if (!e.touches || e.touches.length === 0) return;
      touchStartY = e.touches[0].clientY;
      touchStartX = e.touches[0].clientX;
      touchStartTime = Date.now();
    },
    { passive: true }
  );

  window.addEventListener(
    'touchend',
    (e) => {
      if (!e.changedTouches || e.changedTouches.length === 0) return;
      const baseModalBackdrop = document.querySelector('.base-modal-backdrop');
      const lightboxBackdrop = document.querySelector('.lightbox-backdrop');
      const menuBackdrop = document.querySelector('.menu-lightbox-backdrop');
      const activeBackdrop = baseModalBackdrop || lightboxBackdrop || menuBackdrop;
      if (!activeBackdrop) return;

      const isZoomed = activeBackdrop.querySelector('.is-zoomed');
      if (isZoomed) return;

      const touchEndY = e.changedTouches[0].clientY;
      const touchEndX = e.changedTouches[0].clientX;
      const diffY = touchEndY - touchStartY;
      const diffX = touchEndX - touchStartX;
      const elapsed = Date.now() - touchStartTime;

      // Vertical swipe detection (minimum 30px vertical travel within 800ms)
      if (elapsed < 800 && Math.abs(diffY) > 30 && Math.abs(diffY) > Math.abs(diffX) * 0.75) {
        if (diffY < 0) {
          // Swiped Up -> Next Item
          triggerNext(activeBackdrop);
        } else {
          // Swiped Down -> Previous Item
          triggerPrev(activeBackdrop);
        }
      }
    },
    { passive: true }
  );

  // 3. Global Keyboard Vertical Navigation (ArrowUp / ArrowDown)
  window.addEventListener('keydown', (e) => {
    const baseModalBackdrop = document.querySelector('.base-modal-backdrop');
    const lightboxBackdrop = document.querySelector('.lightbox-backdrop');
    const menuBackdrop = document.querySelector('.menu-lightbox-backdrop');
    const activeBackdrop = baseModalBackdrop || lightboxBackdrop || menuBackdrop;
    if (!activeBackdrop) return;

    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      e.preventDefault();
      triggerNext(activeBackdrop);
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      triggerPrev(activeBackdrop);
    }
  });
}

function triggerNext(backdrop) {
  // TikTok floating chevron or footer next button
  const tiktokNext = backdrop.querySelector('.tiktok-chevron-btn:last-of-type, .footer-nav-btn:last-of-type, .menu-float-ctrl-btn:last-of-type, .menu-modal-nav-btn:last-of-type');
  if (tiktokNext && !tiktokNext.disabled && typeof tiktokNext.click === 'function') {
    tiktokNext.click();
    return;
  }

  // Standard venue/accommodation lightboxes
  const nextBtn = backdrop.querySelector('.lightbox-btn.nav-btn.next-btn');
  if (nextBtn && typeof nextBtn.click === 'function') {
    nextBtn.click();
    return;
  }

  // FacilityMenuSection
  const menuNext = backdrop.querySelector('.lightbox-arrow.arrow-right');
  if (menuNext && !menuNext.disabled && typeof menuNext.click === 'function') {
    menuNext.click();
    return;
  }

  // Generic next buttons
  const genericNext = backdrop.querySelector('.stage-chevron-next, [aria-label*="Next" i], [aria-label*="បន្ទាប់" i]');
  if (genericNext && typeof genericNext.click === 'function') {
    genericNext.click();
  }
}

function triggerPrev(backdrop) {
  // TikTok floating chevron or footer prev button
  const tiktokPrev = backdrop.querySelector('.tiktok-chevron-btn:first-of-type, .footer-nav-btn:first-of-type, .menu-float-ctrl-btn:first-of-type, .menu-modal-nav-btn:first-of-type');
  if (tiktokPrev && !tiktokPrev.disabled && typeof tiktokPrev.click === 'function') {
    tiktokPrev.click();
    return;
  }

  // Standard venue/accommodation lightboxes
  const prevBtn = backdrop.querySelector('.lightbox-btn.nav-btn.prev-btn');
  if (prevBtn && typeof prevBtn.click === 'function') {
    prevBtn.click();
    return;
  }

  // FacilityMenuSection
  const menuPrev = backdrop.querySelector('.lightbox-arrow.arrow-left');
  if (menuPrev && !menuPrev.disabled && typeof menuPrev.click === 'function') {
    menuPrev.click();
    return;
  }

  // Generic prev buttons
  const genericPrev = backdrop.querySelector('.stage-chevron-prev, [aria-label*="Previous" i], [aria-label*="មុន" i], [aria-label*="ថយក្រោយ" i]');
  if (genericPrev && typeof genericPrev.click === 'function') {
    genericPrev.click();
  }
}

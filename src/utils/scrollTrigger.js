import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Initialize GSAP ScrollTrigger animations for images, cards, and content blocks.
 * Designed specifically for smooth, performant reveal effects in Vue 3 SPA.
 */
export function initPageScrollTrigger() {
  if (typeof window === 'undefined') return;

  // Clean up existing ScrollTrigger instances to prevent memory leaks across page transitions
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

  // Wait for DOM to stabilize
  requestAnimationFrame(() => {
    // Strictly find the main content pane (never sidebars)
    const contentArea = document.querySelector(
      '.main-content-pane, .main-center-content, main:not(.sidebar-panel), #hdc-standalone-root'
    );
    if (!contentArea) return;

    // 1. Grid Cards (Couples, Venues, Services, Galleries, Packages, Menus)
    const cardSelectors = [
      '.couple-profile-card',
      '.venue-card',
      '.gallery-photo-card',
      '.core-image-wrapper',
      '.package-card',
      '.service-card',
      '.highlight-item',
      '.feature-card',
      '.facility-menu-section',
      '.large-campus-card',
      '.founder-showcase-wrapper',
      '.booking-inquiry-box',
      '.gsap-reveal'
    ];

    const cards = contentArea.querySelectorAll(cardSelectors.join(', '));

    cards.forEach((el) => {
      // Safety guard: strictly never animate anything inside sidebars
      if (el.closest('.sidebar-panel, .left-sidebar, .right-sidebar, .sidebar-card')) return;
      if (el.dataset.scrollTriggered) return;
      el.dataset.scrollTriggered = 'true';

      gsap.fromTo(
        el,
        {
          opacity: 0,
          y: 32,
          scale: 0.97
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none',
            once: true
          }
        }
      );
    });

    // 2. Article / Content Standalone Images (avoiding header banners, icons, modals, and any sidebar elements)
    const standaloneImages = contentArea.querySelectorAll(
      '.content-box img:not(.full-graphic-banner-img):not(.drawer-logo):not(.modal-full-img):not(.couple-img):not(.gallery-photo-img):not(.venue-img):not(.core-showcase-img):not(.no-animate)'
    );

    standaloneImages.forEach((img) => {
      if (img.closest('.sidebar-panel, .left-sidebar, .right-sidebar, .sidebar-card')) return;
      if (img.dataset.scrollTriggered) return;
      img.dataset.scrollTriggered = 'true';

      gsap.fromTo(
        img,
        {
          opacity: 0,
          y: 24,
          scale: 0.98
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: img,
            start: 'top 86%',
            toggleActions: 'play none none none',
            once: true
          }
        }
      );
    });

    // Refresh ScrollTrigger calculations after images load
    ScrollTrigger.refresh();
  });
}

/**
 * Vue 3 Directive for custom element scroll reveal: v-scroll-reveal
 */
export const vScrollReveal = {
  mounted(el, binding) {
    if (typeof window === 'undefined') return;

    // Safety guard: do not animate if placed in sidebar
    if (el.closest('.sidebar-panel, .left-sidebar, .right-sidebar, .sidebar-card')) return;

    const delay = binding.value?.delay || 0;
    const yOffset = binding.value?.y ?? 30;
    const duration = binding.value?.duration ?? 0.75;

    gsap.fromTo(
      el,
      {
        opacity: 0,
        y: yOffset,
        scale: 0.96
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: duration,
        delay: delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true
        }
      }
    );
  },
  unmounted(el) {
    const trigger = ScrollTrigger.getById(el);
    if (trigger) trigger.kill();
  }
};

export { gsap, ScrollTrigger };

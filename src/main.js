import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import './styles/main.css';
import { vScrollReveal } from './utils/scrollTrigger';

const app = createApp(App);
app.directive('scroll-reveal', vScrollReveal);
app.use(router);
app.mount('#app');

// Register PWA Service Worker (only in production; unregister in development to prevent stale caches)
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  if (import.meta.env.PROD) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    });
  } else {
    navigator.serviceWorker.getRegistrations().then((registrations) => {
      for (const registration of registrations) {
        registration.unregister();
      }
    });
    if ('caches' in window) {
      caches.keys().then((names) => {
        for (const name of names) {
          caches.delete(name);
        }
      });
    }
  }
}


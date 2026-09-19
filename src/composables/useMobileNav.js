import { ref } from 'vue';

const isDrawerOpen = ref(false);

export function useMobileNav() {
  const openDrawer = () => {
    isDrawerOpen.value = true;
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }
  };

  const closeDrawer = () => {
    isDrawerOpen.value = false;
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  };

  const toggleDrawer = () => {
    if (isDrawerOpen.value) {
      closeDrawer();
    } else {
      openDrawer();
    }
  };

  return {
    isDrawerOpen,
    openDrawer,
    closeDrawer,
    toggleDrawer
  };
}

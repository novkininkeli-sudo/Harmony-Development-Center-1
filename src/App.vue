<template>
  <!-- Standalone Mode (e.g. 404 Page Not Found) -->
  <div v-if="isStandalone" id="hdc-standalone-root">
    <router-view />
  </div>

  <!-- Standard Institutional Full Layout Mode -->
  <div v-else id="hdc-app-root">
    <!-- Mobile Sticky Top Bar (Accessible Navigation & Quick Language Switcher) -->
    <MobileTopBar />

    <!-- BELTEI Institutional Header Banner & Campus Strip -->
    <Header />

    <!-- Breaking News Ticker -->
    <NewsTicker />

    <!-- Dynamic Router Content (Sidebars stay 100% static, only center content animates) -->
    <router-view />

    <!-- Institutional Footer -->
    <Footer />

    <!-- Mobile Slide-out Drawer Navigation (Categorized A-J Directory + Search) -->
    <MobileNavDrawer />

    <!-- Floating Global Share Button -->
    <GlobalShareButton />

    <!-- Floating Back To Top Button -->
    <BackToTop />

    <!-- Global Application / Booking Modal -->
    <InquiryModal />
  </div>
</template>

<script setup>
import { computed, onMounted, nextTick, watch } from 'vue';
import { useRoute } from 'vue-router';
import Header from './components/layout/Header.vue';
import MobileTopBar from './components/layout/MobileTopBar.vue';
import MobileNavDrawer from './components/layout/MobileNavDrawer.vue';
import BackToTop from './components/common/BackToTop.vue';
import GlobalShareButton from './components/common/GlobalShareButton.vue';
import NewsTicker from './components/common/NewsTicker.vue';
import Footer from './components/layout/Footer.vue';
import InquiryModal from './components/common/InquiryModal.vue';
import { initPageScrollTrigger } from './utils/scrollTrigger';
import { initModalVerticalScroll } from './utils/modalVerticalScroll';

const route = useRoute();
const isStandalone = computed(() => !!route.meta.standalone);

watch(
  () => route.path,
  () => {
    nextTick(() => {
      setTimeout(() => {
        initPageScrollTrigger();
      }, 50);
    });
  }
);

onMounted(() => {
  initModalVerticalScroll();
  nextTick(() => {
    setTimeout(() => {
      initPageScrollTrigger();
    }, 50);
  });
});
</script>

<style>
#hdc-standalone-root {
  min-height: 100vh;
  width: 100%;
  display: flex;
  flex-direction: column;
}

#hdc-app-root {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  max-width: 1280px;
  margin: 0 auto;
  background-color: #ffffff;
  box-shadow: 0 0 30px rgba(0, 0, 0, 0.25);
  border-left: 1px solid rgba(0, 0, 0, 0.08);
  border-right: 1px solid rgba(0, 0, 0, 0.08);
  position: relative;
}

main {
  flex: 1;
}

@media (max-width: 991px) {
  #hdc-app-root {
    padding-top: 0;
  }
}
</style>

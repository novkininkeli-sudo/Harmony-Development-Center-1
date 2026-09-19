<template>
  <div id="hdc-app-root">
    <!-- Mobile Sticky Top Bar (Accessible Navigation & Quick Language Switcher) -->
    <MobileTopBar />

    <!-- BELTEI Institutional Header Banner & Campus Strip -->
    <Header />

    <!-- Breaking News Ticker -->
    <NewsTicker />

    <!-- Dynamic Router Content -->
    <router-view />

    <!-- Institutional Footer -->
    <Footer />

    <!-- Mobile Slide-out Drawer Navigation (Categorized A-J Directory + Search) -->
    <MobileNavDrawer />

    <!-- Floating Back To Top Button -->
    <BackToTop />

    <!-- Global Application / Booking Modal -->
    <InquiryModal />
  </div>
</template>

<script setup>
import Header from './components/layout/Header.vue';
import MobileTopBar from './components/layout/MobileTopBar.vue';
import MobileNavDrawer from './components/layout/MobileNavDrawer.vue';
import BackToTop from './components/common/BackToTop.vue';
import NewsTicker from './components/common/NewsTicker.vue';
import Footer from './components/layout/Footer.vue';
import InquiryModal from './components/common/InquiryModal.vue';
</script>

<style>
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

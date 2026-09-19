<template>
  <div id="hdc-app-root">
    <!-- BELTEI Institutional Header Banner & Campus Strip -->
    <Header />

    <!-- Breaking News Ticker -->
    <NewsTicker />

    <!-- Dynamic Router Content -->
    <router-view />

    <!-- Institutional Footer -->
    <Footer />

    <!-- Global Application / Booking Modal -->
    <InquiryModal />
  </div>
</template>

<script setup>
import Header from './components/layout/Header.vue';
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
</style>

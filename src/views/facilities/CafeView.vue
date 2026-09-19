<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <div class="content-box">
        <div class="breadcrumb-trail">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span>/</span>
          <router-link to="/facilities">{{ t.facilities.title }}</router-link>
          <span>/</span>
          <span class="active-crumb">5. Café</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">5. ហាងកាហ្វេ HDC Lounge (Café)</h1>
          <p class="section-sub-title">{{ lang === 'km' ? 'ទីកន្លែងជួបជជែក កម្សាន្ត ពិសាកាហ្វេ និងអានសៀវភៅក្នុងបរិយាកាសស្រស់ស្រាយ' : 'Relaxing Coffee Lounge, Networking Space & Reading Corner' }}</p>
        </div>
      </div>

      <section class="content-box">
        <div class="facility-hero">
          <img :src="facility.image" :alt="facility.name" class="fhero-img" />
          <div class="fhero-overlay">
            <span class="fhero-badge">Facility 05</span>
            <h2>{{ facility.nameKh }} ({{ facility.name }})</h2>
          </div>
        </div>

        <div class="facility-content-body">
          <p class="fac-lead-text">{{ facility.desc }}</p>
          
          <div class="amenities-box">
            <h4>{{ lang === 'km' ? 'លក្ខណៈពិសេស និងសេវាកម្ម៖' : 'Café Highlights & Amenities:' }}</h4>
            <ul class="amenities-list">
              <li>☕ {{ lang === 'km' ? 'កាហ្វេ Specialty ឆ្ងាញ់ឈ្ងុយ និងភេសជ្ជៈស្រស់ៗ' : 'Specialty espresso blends & fresh fruit juices' }}</li>
              <li>📚 {{ lang === 'km' ? 'បណ្ណាល័យសៀវភៅអភិវឌ្ឍន៍ខ្លួន និងគ្រួសារ' : 'Book corner with curated psychology & self-growth books' }}</li>
              <li>🔌 {{ lang === 'km' ? 'កន្លែងធ្វើការ Co-working Space មានព្រីភ្លើង និង Wi-Fi' : 'Comfortable seating with power outlets & high-speed Wi-Fi' }}</li>
              <li>🌿 {{ lang === 'km' ? 'សួនបៃតងខ្យល់អាកាសធម្មជាតិខាងក្រៅ' : 'Outdoor garden seating area' }}</li>
            </ul>
          </div>

          <div class="fac-booking-card">
            <div>
              <h4>{{ lang === 'km' ? 'កក់កន្លែងសម្រាប់ជួបជុំពិភាក្សាការងារ?' : 'Book Private Meeting Corner or Group Gathering?' }}</h4>
              <p>{{ lang === 'km' ? 'សូមទំនាក់ទំនងមកកាន់បុគ្គលិកផ្នែកកាហ្វេ ដើម្បីរៀបចំកន្លែង' : 'Contact our café team to reserve private booth tables' }}</p>
            </div>
            <button @click="openInquiryModal({ title: 'HDC Café Lounge', type: 'facility' })" class="book-now-btn">
              <Send size="16" />
              <span>{{ lang === 'km' ? 'កក់កន្លែងអង្គុយ' : 'Reserve Spot' }}</span>
            </button>
          </div>
        </div>
      </section>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { Send } from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const facility = computed(() => {
  return t.value.facilities.list.find(f => f.id === 5) || t.value.facilities.list[4];
});
</script>

<style scoped>
.breadcrumb-trail {
  display: flex;
  gap: 8px;
  font-size: 0.8rem;
  color: var(--text-muted);
}
.breadcrumb-trail a {
  color: var(--primary-blue);
  font-weight: 600;
}
.active-crumb {
  color: var(--accent-red);
  font-weight: 600;
}
.facility-hero {
  position: relative;
  height: 280px;
  border-radius: var(--radius-sm);
  overflow: hidden;
  margin-bottom: 20px;
}
.fhero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.fhero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, rgba(10, 25, 47, 0.85) 0%, transparent 60%);
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  color: #fff;
}
.fhero-badge {
  background: var(--accent-gold);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 800;
  padding: 4px 10px;
  border-radius: 4px;
  align-self: flex-start;
  margin-bottom: 8px;
}
.fhero-overlay h2 {
  font-size: 1.4rem;
  margin: 0;
}
.fac-lead-text {
  font-size: 0.95rem;
  line-height: 1.8;
  color: var(--text-secondary);
}
.amenities-box {
  margin: 20px 0;
  padding: 20px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-color);
}
.amenities-box h4 {
  font-size: 0.95rem;
  color: var(--primary-blue);
  margin-bottom: 12px;
}
.amenities-list {
  list-style: none;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}
.amenities-list li {
  font-size: 0.88rem;
  color: var(--text-secondary);
}
.fac-booking-card {
  padding: 20px 24px;
  background: #eff6ff;
  border-radius: var(--radius-sm);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}
.fac-booking-card h4 {
  font-size: 1rem;
  color: var(--primary-blue);
  margin-bottom: 4px;
}
.fac-booking-card p {
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin: 0;
}
.book-now-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: var(--accent-red);
  color: #fff;
  border: none;
  border-radius: var(--radius-sm);
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
}

@media (max-width: 768px) {
  .amenities-list {
    grid-template-columns: 1fr;
  }
}
</style>

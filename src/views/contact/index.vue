<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <div class="content-box">
        <div class="breadcrumb-trail">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span>/</span>
          <span class="active-crumb">{{ t.nav.contact }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">{{ t.nav.contact }}</h1>
          <p class="section-sub-title">{{ lang === 'km' ? 'ទីស្នាក់ការកណ្តាល សាខា និងព័ត៌មានទំនាក់ទំនង HDC' : 'Campuses, Head Office & Official Inquiries' }}</p>
        </div>
      </div>

      <div class="contact-grid-layout">
        <!-- Contact Information Cards -->
        <div class="content-box contact-info-panel">
          <div class="contact-detail-row">
            <div class="contact-icon"><MapPin size="20" /></div>
            <div class="contact-text">
              <h5>{{ lang === 'km' ? 'ទីស្នាក់ការកណ្តាល' : 'Headquarters' }}</h5>
              <p>{{ t.brand.address }}</p>
            </div>
          </div>

          <div class="contact-detail-row">
            <div class="contact-icon"><Phone size="20" /></div>
            <div class="contact-text">
              <h5>{{ lang === 'km' ? 'ទូរស័ព្ទទាន់ហេតុការណ៍' : 'Hotline & Telephone' }}</h5>
              <p>{{ t.brand.hotline }}</p>
            </div>
          </div>

          <div class="contact-detail-row">
            <div class="contact-icon"><Mail size="20" /></div>
            <div class="contact-text">
              <h5>{{ lang === 'km' ? 'សារអេឡិចត្រូនិច' : 'Email Address' }}</h5>
              <p>{{ t.brand.email }}</p>
            </div>
          </div>

          <div class="contact-detail-row">
            <div class="contact-icon"><Clock size="20" /></div>
            <div class="contact-text">
              <h5>{{ lang === 'km' ? 'ម៉ោងធ្វើការ' : 'Working Hours' }}</h5>
              <p>{{ lang === 'km' ? 'ច័ន្ទ - អាទិត្យ ៖ 08:00 AM - 07:00 PM' : 'Monday - Sunday: 08:00 AM - 07:00 PM' }}</p>
            </div>
          </div>
        </div>

        <!-- Interactive Direct Message Form -->
        <div class="content-box">
          <div class="detail-header">
            <Send size="20" class="header-icon" />
            <h3>{{ lang === 'km' ? 'ផ្ញើសារមកកាន់យើងខ្ញុំ' : 'Send us a Direct Message' }}</h3>
          </div>

          <form @submit.prevent="handleSubmitMessage" class="contact-form-grid">
            <div class="form-group">
              <label>{{ lang === 'km' ? 'គោត្តនាម និងនាម' : 'Full Name' }} *</label>
              <input v-model="formData.name" type="text" required :placeholder="lang === 'km' ? 'សូមបញ្ចូលឈ្មោះ...' : 'Your Name...'" class="form-input" />
            </div>

            <div class="form-group">
              <label>{{ lang === 'km' ? 'លេខទូរស័ព្ទ / Telegram' : 'Phone / Telegram' }} *</label>
              <input v-model="formData.phone" type="tel" required placeholder="(+855) ..." class="form-input" />
            </div>

            <div class="form-group">
              <label>{{ lang === 'km' ? 'ប្រធានបទ ឬសេវាកម្មដែលចាប់អារម្មណ៍' : 'Topic / Inquiry Interest' }}</label>
              <select v-model="formData.topic" class="form-input">
                <option value="counselling">{{ lang === 'km' ? 'ការប្រឹក្សាយោបល់ (Counselling)' : 'Counselling' }}</option>
                <option value="matchmaking">{{ lang === 'km' ? 'ការផ្គូផ្គងដៃគូ (Matchmaking)' : 'Matchmaking' }}</option>
                <option value="wedding">{{ lang === 'km' ? 'កញ្ចប់ Micro Wedding' : 'Micro Wedding Package' }}</option>
                <option value="facility">{{ lang === 'km' ? 'ការកក់បរិក្ខារ និងសាលប្រជុំ' : 'Facility & Hall Booking' }}</option>
                <option value="other">{{ lang === 'km' ? 'ផ្សេងៗ' : 'Other' }}</option>
              </select>
            </div>

            <div class="form-group">
              <label>{{ lang === 'km' ? 'សារ ឬសំណួរ' : 'Message' }} *</label>
              <textarea v-model="formData.message" rows="4" required :placeholder="lang === 'km' ? 'សរសេរសារនៅទីនេះ...' : 'Your message...'" class="form-input"></textarea>
            </div>

            <button type="submit" class="form-submit-btn">
              <Send size="16" />
              <span>{{ lang === 'km' ? 'ផ្ញើសារឥឡូវនេះ' : 'Send Message' }}</span>
            </button>
          </form>
        </div>
      </div>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { reactive } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-vue-next';

const { t, lang } = useLanguage();

const formData = reactive({
  name: '',
  phone: '',
  topic: 'counselling',
  message: '',
});

const handleSubmitMessage = () => {
  alert(lang.value === 'km' ? 'សាររបស់អ្នកត្រូវបានផ្ញើដោយជោគជ័យ! ក្រុមការងារ HDC នឹងទាក់ទងត្រឡប់ទៅវិញឆាប់ៗ។' : 'Your message has been sent successfully! Our team will contact you shortly.');
  formData.name = '';
  formData.phone = '';
  formData.message = '';
};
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
.contact-grid-layout {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 20px;
}
.contact-info-panel {
  display: flex;
  flex-direction: column;
  gap: 16px;
  background: #f8fafc;
}
.contact-detail-row {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}
.contact-icon {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: #eff6ff;
  color: var(--primary-blue);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.contact-text h5 {
  font-size: 0.9rem;
  color: var(--primary-blue);
  margin-bottom: 2px;
}
.contact-text p {
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin: 0;
  line-height: 1.5;
}
.contact-form-grid {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.form-group label {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--text-primary);
}
.form-input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  font-family: inherit;
  font-size: 0.88rem;
  outline: none;
  background: #f8fafc;
}
.form-input:focus {
  border-color: var(--primary-blue);
  background: #ffffff;
}
.form-submit-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px;
  background: var(--primary-blue);
  color: #fff;
  border: none;
  border-radius: var(--radius-sm);
  font-size: 0.88rem;
  font-weight: 700;
  cursor: pointer;
  transition: all var(--transition-fast);
}
.form-submit-btn:hover {
  background: var(--accent-red);
}

@media (max-width: 900px) {
  .contact-grid-layout {
    grid-template-columns: 1fr;
  }
}
</style>

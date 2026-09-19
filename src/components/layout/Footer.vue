<template>
  <footer class="institutional-footer">
    <div class="container">
      <div class="footer-grid">
        <!-- Col 1: About HDC -->
        <div class="footer-col">
          <h4>{{ lang === 'km' ? t.brand.nameKhmer : t.brand.nameEng }}</h4>
          <p>{{ t.footer.aboutText }}</p>
          <div class="footer-contact-summary" style="margin-top: 14px;">
            <div class="f-contact-item"><Phone size="14" /> <span>{{ t.brand.hotline }}</span></div>
            <div class="f-contact-item"><Mail size="14" /> <span>{{ t.brand.email }}</span></div>
            <div class="f-contact-item"><MapPin size="14" /> <span>{{ t.brand.address }}</span></div>
          </div>
        </div>

        <!-- Col 2: Quick Links (Sections A-J) -->
        <div class="footer-col">
          <h4>{{ t.footer.quickLinks }}</h4>
          <ul class="footer-links">
            <li><router-link to="/overview">A. {{ lang === 'km' ? 'អំពី HDC' : 'Overview' }}</router-link></li>
            <li><router-link to="/pillars">B. {{ lang === 'km' ? 'សសរស្តម្ភទាំង ៣' : '3 Main Pillars' }}</router-link></li>
            <li><router-link to="/revenue-streams">C. {{ lang === 'km' ? 'ប្រភពចំណូលទាំង ៥' : '5 Revenue Streams' }}</router-link></li>
            <li><router-link to="/merchandise">D. {{ lang === 'km' ? 'ទំនិញ HDC' : 'Merchandise' }}</router-link></li>
            <li><router-link to="/recognition">E. {{ lang === 'km' ? 'ការទទួលស្គាល់' : 'Recognition' }}</router-link></li>
            <li><router-link to="/facilities">F. {{ lang === 'km' ? 'ហេដ្ឋារចនាសម្ព័ន្ធ' : 'Facilities' }}</router-link></li>
          </ul>
        </div>

        <!-- Col 3: Programs & Membership -->
        <div class="footer-col">
          <h4>{{ lang === 'km' ? 'កម្មវិធី និងសមាជិកភាព' : 'Programs & Members' }}</h4>
          <ul class="footer-links">
            <li><router-link to="/packages">G. {{ lang === 'km' ? 'កញ្ចប់សេវាកម្ម' : 'Package Product' }}</router-link></li>
            <li><router-link to="/kou-prengpret/activities">H. {{ lang === 'km' ? 'សកម្មភាពគូព្រេងព្រឹទ្ធ' : 'Kou PrenGPret Activities' }}</router-link></li>
            <li><router-link to="/kou-prengpret/members">I. {{ lang === 'km' ? 'បញ្ជីគូព្រេងព្រឹទ្ធ' : 'List of Members' }}</router-link></li>
            <li><router-link to="/events">J. {{ lang === 'km' ? 'កម្មវិធីធំៗ និងដំណឹង' : 'Main Events & News' }}</router-link></li>
            <li><router-link to="/contact">{{ lang === 'km' ? 'ទំនាក់ទំនង' : 'Contact Us' }}</router-link></li>
          </ul>
        </div>

        <!-- Col 4: Campuses & Affiliations -->
        <div class="footer-col">
          <h4>{{ t.footer.locationsTitle }}</h4>
          <ul class="footer-links" style="margin-bottom: 14px;">
            <li v-for="(loc, idx) in t.footer.locations" :key="idx" class="f-loc-item">
              <Building size="13" /> <span>{{ loc }}</span>
            </li>
          </ul>
          
          <div class="social-box">
            <span class="social-title">{{ lang === 'km' ? 'បណ្តាញសង្គមផ្លូវការ' : 'Connect with Us' }}</span>
            <div class="social-icons">
              <a href="#" class="social-btn"><Facebook size="16" /></a>
              <a href="#" class="social-btn"><Youtube size="16" /></a>
              <a href="#" class="social-btn"><Send size="16" /></a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Copyright -->
    <div class="footer-bottom">
      <div class="container">
        <p>{{ t.footer.copyright }}</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { useLanguage } from '../../composables/useLanguage';
import { Phone, Mail, MapPin, Building, Facebook, Youtube, Send } from 'lucide-vue-next';

const { t, lang } = useLanguage();
</script>

<style scoped>
.footer-contact-summary {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.f-contact-item,
.f-loc-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.8rem;
  color: #cbd5e1;
}

.f-contact-item svg,
.f-loc-item svg {
  color: var(--accent-gold);
  flex-shrink: 0;
  margin-top: 3px;
}

.social-box {
  margin-top: 12px;
}

.social-title {
  font-size: 0.78rem;
  color: var(--text-gold);
  font-weight: 600;
  display: block;
  margin-bottom: 6px;
}

.social-icons {
  display: flex;
  gap: 8px;
}

.social-btn {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  border: 1px solid rgba(255, 255, 255, 0.15);
}

.social-btn:hover {
  background: var(--accent-gold);
  color: var(--primary-dark);
  border-color: var(--accent-gold);
  transform: translateY(-2px);
}
</style>

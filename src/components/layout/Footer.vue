<template>
  <footer class="institutional-footer">
    <div class="container">
      <!-- ========================================================= -->
      <!-- SECTION 1: OFFICIAL SOCIAL MEDIA & CONTACT CHANNELS       -->
      <!-- ========================================================= -->
      <section class="social-channels-section">
        <div class="social-section-header">
          <div class="social-badge">
            <Sparkles size="14" class="social-badge-icon" />
            <span>{{ lang === 'km' ? 'បណ្តាញសង្គមផ្លូវការ' : 'Official Social Media' }}</span>
          </div>
          <h3 class="social-section-title">
            {{ lang === 'km' ? 'ភ្ជាប់ទំនាក់ទំនងជាមួយយើងតាមបណ្តាញសង្គមផ្លូវការ' : 'Connect with Us on Official Channels' }}
          </h3>
        </div>

        <!-- Official Social Media & Channel Grid -->
        <div class="social-buttons-grid">
          <!-- 1. Facebook -->
          <a 
            href="https://www.facebook.com/kouprengpret" 
            target="_blank" 
            rel="noopener noreferrer" 
            class="social-channel-btn btn-facebook"
          >
            <div class="btn-icon-box fb-box">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </div>
            <div class="btn-text-content">
              <span class="btn-label">Harmony Development Center</span>
              <span class="btn-sub">{{ lang === 'km' ? 'ទំព័រ Facebook ផ្លូវការ' : 'Official Facebook Page' }}</span>
            </div>
            <ExternalLink size="14" class="btn-ext" />
          </a>

          <!-- 2. TikTok -->
          <a 
            href="https://www.tiktok.com/@kouprengpret?_r=1&_t=ZS-99DsnD83INb" 
            target="_blank" 
            rel="noopener noreferrer" 
            class="social-channel-btn btn-tiktok"
          >
            <div class="btn-icon-box tiktok-box">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3 15.28 6.34 6.34 0 0 0 9.34 21.6c3.5 0 6.34-2.84 6.34-6.32V8.92a8.28 8.28 0 0 0 4.91 1.6V7.07c-.34 0-.67-.14-1-.38z"/>
              </svg>
            </div>
            <div class="btn-text-content">
              <span class="btn-label">Harmony Development Center</span>
              <span class="btn-sub">{{ lang === 'km' ? 'ឆានែល TikTok ផ្លូវការ' : 'Official TikTok Channel' }}</span>
            </div>
            <ExternalLink size="14" class="btn-ext" />
          </a>

          <!-- 3. Telegram / Contact Number -->
          <a 
            href="https://t.me/+85512406896" 
            target="_blank" 
            rel="noopener noreferrer" 
            class="social-channel-btn btn-telegram"
          >
            <div class="btn-icon-box tg-box">
              <Send size="18" />
            </div>
            <div class="btn-text-content">
              <span class="btn-label">Contact Number</span>
              <span class="btn-sub">{{ lang === 'km' ? 'Telegram & ទូរស័ព្ទ៖ 012 406 896 / 015 516 365' : 'Telegram: +855 12 406 896 / 015 516 365' }}</span>
            </div>
            <ExternalLink size="14" class="btn-ext" />
          </a>

          <!-- 4. Contact Email -->
          <a 
            href="mailto:ceo@kouprengpret.com" 
            class="social-channel-btn btn-email"
          >
            <div class="btn-icon-box mail-box">
              <Mail size="18" />
            </div>
            <div class="btn-text-content">
              <span class="btn-label">Contact Email</span>
              <span class="btn-sub">ceo@kouprengpret.com</span>
            </div>
            <ExternalLink size="14" class="btn-ext" />
          </a>

          <!-- 5. Google Maps -->
          <a 
            href="https://maps.app.goo.gl/Nv2jKNinWBT5aRUD6?g_st=atm" 
            target="_blank" 
            rel="noopener noreferrer" 
            class="social-channel-btn btn-maps"
          >
            <div class="btn-icon-box map-box">
              <MapPin size="18" />
            </div>
            <div class="btn-text-content">
              <span class="btn-label">Google Maps</span>
              <span class="btn-sub">{{ lang === 'km' ? 'ទីតាំងភូមិដីឥដ្ឋកោះផុស ខេត្តកណ្តាល' : 'Dei Eth Koh Phos, Kandal' }}</span>
            </div>
            <ExternalLink size="14" class="btn-ext" />
          </a>

          <!-- 6. General Feedback Form -->
          <a 
            href="https://docs.google.com/forms/d/e/1FAIpQLSf6LS26teBr0Ity0dPNgVlBY0ebiVgukH4VlRnWDOHM5EIXAw/viewform" 
            target="_blank" 
            rel="noopener noreferrer" 
            class="social-channel-btn btn-feedback"
          >
            <div class="btn-icon-box fb-form-box">
              <FileText size="18" />
            </div>
            <div class="btn-text-content">
              <span class="btn-label">{{ lang === 'km' ? 'ទម្រង់មតិកែលម្អ' : 'General Feedback Form' }}</span>
              <span class="btn-sub">{{ lang === 'km' ? 'ផ្តល់មតិយោបល់ ឬស្នើសុំព័ត៌មាន' : 'Submit feedback or questions' }}</span>
            </div>
            <ExternalLink size="14" class="btn-ext" />
          </a>
        </div>
      </section>

      <!-- ========================================================= -->
      <!-- SECTION 2: INSTITUTIONAL DIRECTORY & QUICK LINKS          -->
      <!-- ========================================================= -->
      <section class="footer-directory-section">
        <div class="footer-grid">
          <!-- Col 1: About HDC -->
          <div class="footer-col">
            <h4>{{ lang === 'km' ? t.brand.nameKhmer : t.brand.nameEng }}</h4>
            <div class="footer-brand-tagline-wrap">
              <strong class="footer-brand-title">KouPrenGPret</strong>
              <span class="footer-brand-dot">•</span>
              <span class="footer-brand-tagline">Couple • Career • Family</span>
            </div>
            <p class="footer-impact-motto">
              “Strong Couples, Thriving Careers, Prosperous Families, and Harmonious Communities.”
            </p>
            <p>{{ t.footer.aboutText }}</p>
            <div class="footer-contact-summary">
              <div class="f-contact-item">
                <Phone size="14" /> 
                <a href="tel:+85512406896">{{ t.brand.hotline }}</a>
              </div>
              <div class="f-contact-item">
                <Mail size="14" /> 
                <a href="mailto:ceo@kouprengpret.com">{{ t.brand.email }}</a>
              </div>
              <div class="f-contact-item">
                <MapPin size="14" /> 
                <span>{{ t.brand.address }}</span>
              </div>
            </div>
          </div>

          <!-- Col 2: Quick Links (Sections A-F) -->
          <div class="footer-col">
            <h4>{{ t.footer.quickLinks }}</h4>
            <ul class="footer-links">
              <li><router-link to="/overview">A. {{ lang === 'km' ? 'ទិដ្ឋភាពទូទៅ' : 'Overview' }}</router-link></li>
              <li><router-link to="/pillars">B. {{ lang === 'km' ? 'សរសរស្ដម្ភទាំង ៣' : '3 Main Pillars' }}</router-link></li>
              <li><router-link to="/services">C. {{ lang === 'km' ? 'សសរស្តម្ភសេវាកម្មសំខាន់ៗទាំង ៥' : '5 Core Service Areas' }}</router-link></li>
              <li><router-link to="/recognition">D. {{ lang === 'km' ? 'ការទទួលស្គាល់ និងកិច្ចសហប្រតិបត្តិការ' : 'Recognition and Collaboration' }}</router-link></li>
              <li><router-link to="/facilities">E. {{ lang === 'km' ? 'ហេដ្ឋារចនាសម្ព័ន្ធ' : 'Facilities' }}</router-link></li>
              <li><router-link to="/facilities/restaurant-cafe/cc-mart">F. {{ lang === 'km' ? 'ការលក់រាយ' : 'Retail' }}</router-link></li>
            </ul>
          </div>

          <!-- Col 3: Programs & Membership -->
          <div class="footer-col">
            <h4>{{ lang === 'km' ? 'កម្មវិធី និងសមាជិកភាព' : 'Programs & Members' }}</h4>
            <ul class="footer-links">
              <li><router-link to="/accommodation">G. {{ lang === 'km' ? 'ការស្នាក់នៅ' : 'Accommodation' }}</router-link></li>
              <li><router-link to="/packages">H. {{ lang === 'km' ? 'កញ្ចប់ផលិតផល' : 'Package Products' }}</router-link></li>
              <li><router-link to="/kou-prengpret">I. {{ lang === 'km' ? 'សកម្មភាពគូព្រេងព្រឹទ្ធ' : 'KouPrenGPret Activities' }}</router-link></li>
              <li><router-link to="/products">J. {{ lang === 'km' ? 'ទំនិញអនុស្សាវរីយ៍ HDC' : 'HDC Merchandise' }}</router-link></li>
              <li><router-link to="/events">K. {{ lang === 'km' ? 'កម្មវិធីធំៗ' : 'Main Events' }}</router-link></li>
              <li><router-link to="/resource-center">L. {{ lang === 'km' ? 'បណ្តុះបណ្តាលសាធារណជន' : 'Public Training & Resources' }}</router-link></li>
              <li><router-link to="/contact">{{ lang === 'km' ? 'ទំនាក់ទំនង' : 'Contact Us' }}</router-link></li>
            </ul>
          </div>

          <!-- Col 4: Campuses & Affiliations -->
          <div class="footer-col">
            <h4>{{ t.footer.locationsTitle }}</h4>
            <ul class="footer-links" style="margin-bottom: 16px;">
              <li 
                v-for="(loc, idx) in t.footer.locations" 
                :key="idx" 
                class="f-loc-item"
                :class="{ 'f-loc-quote': isLocationQuote(loc) }"
              >
                <Building v-if="!isLocationQuote(loc)" size="13" />
                <Sparkles v-else size="13" />
                <span>{{ loc }}</span>
              </li>
            </ul>
            
            <div class="social-box">
              <span class="social-title">{{ lang === 'km' ? 'បណ្តាញសង្គមផ្លូវការ' : 'Connect with Us' }}</span>
              <div class="social-icons">
                <a href="https://www.facebook.com/kouprengpret" target="_blank" rel="noopener noreferrer" class="social-btn" title="Facebook">
                  <Facebook size="16" />
                </a>
                <a href="https://www.tiktok.com/@kouprengpret?_r=1&_t=ZS-99DsnD83INb" target="_blank" rel="noopener noreferrer" class="social-btn" title="TikTok">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3 15.28 6.34 6.34 0 0 0 9.34 21.6c3.5 0 6.34-2.84 6.34-6.32V8.92a8.28 8.28 0 0 0 4.91 1.6V7.07c-.34 0-.67-.14-1-.38z"/>
                  </svg>
                </a>
                <a href="https://t.me/+85512406896" target="_blank" rel="noopener noreferrer" class="social-btn" title="Telegram">
                  <Send size="16" />
                </a>
                <a href="mailto:ceo@kouprengpret.com" class="social-btn" title="Email">
                  <Mail size="16" />
                </a>
                <a href="https://maps.app.goo.gl/Nv2jKNinWBT5aRUD6?g_st=atm" target="_blank" rel="noopener noreferrer" class="social-btn" title="Google Maps">
                  <MapPin size="16" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>

    <!-- ========================================================= -->
    <!-- SECTION 3: BOTTOM COPYRIGHT BAR                           -->
    <!-- ========================================================= -->
    <div class="footer-bottom">
      <div class="container footer-bottom-inner">
        <p>{{ t.footer.copyright }}</p>
        <p class="footer-sites-ref">
          <a href="https://sites.google.com/view/dyratha2/home" target="_blank" rel="noopener noreferrer">
            {{ lang === 'km' ? 'ទំព័រទំនាក់ទំនងឌីជីថល' : 'Digital Contact Page' }} &rarr;
          </a>
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { useLanguage } from '../../composables/useLanguage';
import { 
  Phone, Mail, MapPin, Building, Facebook, Send, 
  ExternalLink, FileText, Sparkles 
} from 'lucide-vue-next';

const { t, lang } = useLanguage();

const isLocationQuote = (text) => {
  if (typeof text !== 'string') return false;
  return text.startsWith('“') || text.startsWith('«') || text.startsWith('"');
};
</script>

<style scoped>
/* ========================================================= */
/* OFFICIAL SOCIAL MEDIA & CHANNELS SECTION                  */
/* ========================================================= */
.social-channels-section {
  background: linear-gradient(180deg, rgba(8, 59, 102, 0.4) 0%, rgba(3, 28, 51, 0.85) 100%);
  border: 1px solid rgba(229, 169, 27, 0.22);
  border-radius: 14px;
  padding: 24px 22px 24px 22px;
  margin-bottom: 36px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
  position: relative;
  overflow: hidden;
}

.social-channels-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, #0d5696 0%, #e5a91b 50%, #0d5696 100%);
}

.social-section-header {
  text-align: center;
  margin-bottom: 20px;
}

.social-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(229, 169, 27, 0.16);
  border: 1px solid rgba(229, 169, 27, 0.4);
  color: #fce990 !important;
  font-size: 0.78rem;
  font-weight: 700;
  padding: 3px 12px;
  border-radius: 9999px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}

.social-badge-icon {
  color: #fce990 !important;
}

.social-section-title {
  color: #ffffff !important;
  font-size: 1.25rem;
  font-weight: 700;
  font-family: var(--font-khmer-title);
  letter-spacing: 0.3px;
  margin: 0;
}

/* Social Buttons Grid */
.social-buttons-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 12px;
}

.social-channel-btn {
  background: #1b2a44;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  color: #ffffff;
  text-decoration: none;
  transition: all 0.22s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
  position: relative;
}

.social-channel-btn:hover {
  background: #253b5e;
  border-color: var(--accent-gold);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
}

.btn-icon-box {
  width: 38px;
  height: 38px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: transform 0.2s ease;
}

.social-channel-btn:hover .btn-icon-box {
  transform: scale(1.05);
}

.fb-box {
  background: #1877f2;
  color: #ffffff;
}

.tiktok-box {
  background: #000000;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.tg-box {
  background: #229ed9;
  color: #ffffff;
}

.mail-box {
  background: #d97706;
  color: #ffffff;
}

.map-box {
  background: #16a34a;
  color: #ffffff;
}

.fb-form-box {
  background: #0284c7;
  color: #ffffff;
}

.btn-text-content {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  flex: 1;
}

.btn-label {
  font-size: 0.92rem;
  font-weight: 700;
  color: #ffffff;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}

.btn-sub {
  font-size: 0.76rem;
  color: #cbd5e1 !important;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  margin-top: 1px;
}

.social-channel-btn:hover .btn-sub {
  color: #ffffff !important;
}

.btn-ext {
  color: #64748b;
  flex-shrink: 0;
  transition: color 0.2s ease;
}

.social-channel-btn:hover .btn-ext {
  color: var(--accent-gold);
}

/* Hover Accent Borders */
.btn-facebook:hover {
  border-color: #60a5fa;
}
.btn-tiktok:hover {
  border-color: #f43f5e;
}
.btn-telegram:hover {
  border-color: #38bdf8;
}
.btn-email:hover {
  border-color: #fbbf24;
}
.btn-maps:hover {
  border-color: #4ade80;
}
.btn-feedback:hover {
  border-color: #38bdf8;
}

/* ========================================================= */
/* DIRECTORY & QUICK NAVIGATION SECTION                      */
/* ========================================================= */
.footer-directory-section {
  padding-top: 6px;
}

.footer-contact-summary {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 14px;
}

.f-contact-item,
.f-loc-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 0.85rem;
  color: #cbd5e1;
}

.f-contact-item a {
  color: #cbd5e1;
  text-decoration: none;
  transition: color 0.2s ease;
}

.f-contact-item a:hover {
  color: var(--accent-gold);
}

.f-contact-item svg,
.f-loc-item svg {
  color: var(--accent-gold);
  flex-shrink: 0;
  margin-top: 3px;
}

.f-loc-quote {
  font-style: italic;
  color: #f6d365;
  line-height: 1.5;
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px dashed rgba(212, 175, 55, 0.3);
}

.f-loc-quote svg {
  color: #f6d365;
}

.social-box {
  margin-top: 14px;
}

.social-title {
  font-size: 0.82rem;
  color: var(--text-gold);
  font-weight: 600;
  display: block;
  margin-bottom: 8px;
}

.social-icons {
  display: flex;
  gap: 10px;
}

.social-btn {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  border: 1px solid rgba(255, 255, 255, 0.18);
  text-decoration: none;
}

.social-btn:hover {
  background: var(--accent-gold);
  color: var(--primary-dark);
  border-color: var(--accent-gold);
  transform: translateY(-2px);
}

/* ========================================================= */
/* FOOTER BOTTOM BAR                                         */
/* ========================================================= */
.footer-bottom-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.footer-sites-ref a {
  color: var(--accent-gold);
  font-size: 0.82rem;
  font-weight: 600;
  text-decoration: none;
  transition: opacity 0.2s ease;
}

.footer-sites-ref a:hover {
  text-decoration: underline;
  opacity: 0.9;
}

/* ========================================================= */
/* RESPONSIVE DESIGN                                         */
/* ========================================================= */
@media (max-width: 991px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr;
    gap: 24px;
  }
}

@media (max-width: 640px) {
  .social-channels-section {
    padding: 18px 12px;
  }

  .social-section-title {
    font-size: 1.1rem;
    color: #ffffff !important;
  }

  .social-buttons-grid {
    grid-template-columns: 1fr;
  }

  .footer-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .footer-bottom-inner {
    flex-direction: column;
    text-align: center;
  }
}
</style>

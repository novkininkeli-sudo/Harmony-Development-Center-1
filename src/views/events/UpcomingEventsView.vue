<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <!-- Breadcrumb and Page Header -->
      <div class="content-box">
        <div class="breadcrumb-trail">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span>/</span>
          <router-link to="/events">{{ t.events.title }}</router-link>
          <span>/</span>
          <span class="active-crumb">{{ lang === 'km' ? '១. កម្មវិធីខាងមុខ' : '1. Upcoming Events' }}</span>
        </div>
        <div class="section-title-box" style="margin-top: 10px;">
          <h1 class="section-main-title">{{ lang === 'km' ? '១. កម្មវិធីខាងមុខ (Upcoming Events)' : '1. Upcoming Events' }}</h1>
          <p class="section-sub-title">
            {{ lang === 'km' 
              ? 'កម្មវិធីគូព្រេងព្រឹទ្ធ The priceless memories — កាលវិភាគលម្អិត ៣ ថ្ងៃ ២ យប់ នៅកោះស្លាកែត ស្ទូឌីយោ និងរីសត' 
              : 'Kou PrenGPret: The Priceless Memories — Detailed 3-Day 2-Night Schedule at Koh Slaket Studios & Resort' 
            }}
          </p>
        </div>
      </div>

      <!-- Hero Event Showcase Card -->
      <section class="content-box event-hero-box">
        <div class="hero-top-badges">
          <span class="badge-tag-primary">
            <Sparkles size="13" />
            <span>{{ lang === 'km' ? 'កម្មវិធីធំខាងមុខ' : 'Featured Upcoming Event' }}</span>
          </span>
          <span class="badge-tag-duration">
            <Clock size="13" />
            <span>{{ agenda.duration }}</span>
          </span>
        </div>

        <div class="hero-event-grid">
          <!-- Left: Event Cover Photography -->
          <div class="hero-media-wrapper">
            <div class="hero-cover-card">
              <img 
                :src="agenda.coverImage" 
                :alt="agenda.eventTitle" 
                class="event-cover-img" 
              />
              <div class="cover-gradient-overlay"></div>
              <div class="cover-caption">
                <MapPin size="13" />
                <span>{{ agenda.venue }}</span>
              </div>
            </div>
          </div>

          <!-- Right: Event Overview Details -->
          <div class="hero-info-wrapper">
            <div class="studio-sub-header">
              <span class="studio-name">{{ agenda.studioName }}</span>
              <span class="studio-tagline">{{ agenda.eventTheme }}</span>
            </div>

            <h2 class="hero-event-title">{{ agenda.eventTitle }}</h2>

            <!-- Official Recognition Bar -->
            <div class="endorsements-bar">
              <div class="endorse-item">
                <CheckCircle2 size="15" class="endorse-ico" />
                <span>{{ agenda.recognizedBy }}</span>
              </div>
              <div class="endorse-divider">•</div>
              <div class="endorse-item">
                <CheckCircle2 size="15" class="endorse-ico" />
                <span>{{ agenda.supportedBy }}</span>
              </div>
            </div>

            <p class="hero-event-desc">
              {{ lang === 'km' 
                ? 'កម្មវិធីជួបជុំគូព្រេងព្រឹទ្ធ រយៈពេល ៣ថ្ងៃ ២យប់ នៅកោះស្លាកែត ស្ទូឌីយោ និងរីសត៖ ថតចម្រៀងឆ្លងឆ្លើយ ថតកាយវិការ ផាត់មុខតុបតែងឈុតបុរាណសម័យលង្វែក កិច្ចសម្ភាសន៍គូព្រេងព្រឹទ្ធ និងរាត្រីសមោលសរដ៏ឱឡារិក។' 
                : 'A prestigious 3-day 2-night retreat for Kou PrenGPret couples at Koh Slaket Studios & Resort: duet music video recording, traditional Longvek era attired interviews, keepsake photo/video production, and an elegant grand gala evening.' 
              }}
            </p>

            <div class="event-meta-grid">
              <div class="meta-item">
                <div class="meta-icon-box"><Calendar size="16" /></div>
                <div class="meta-content">
                  <small>{{ lang === 'km' ? 'កាលបរិច្ឆេទ' : 'Dates' }}</small>
                  <strong>{{ agenda.dates }}</strong>
                </div>
              </div>

              <div class="meta-item">
                <div class="meta-icon-box"><MapPin size="16" /></div>
                <div class="meta-content">
                  <small>{{ lang === 'km' ? 'ទីតាំងប្រារព្ធ' : 'Venue' }}</small>
                  <strong>{{ agenda.venue }}</strong>
                </div>
              </div>

              <div class="meta-item full-span">
                <div class="meta-icon-box"><Building size="16" /></div>
                <div class="meta-content">
                  <small>{{ lang === 'km' ? 'អាសយដ្ឋាន' : 'Address' }}</small>
                  <span>{{ agenda.address }}</span>
                </div>
              </div>

              <div class="meta-item full-span">
                <div class="meta-icon-box"><Phone size="16" /></div>
                <div class="meta-content">
                  <small>{{ lang === 'km' ? 'លេខទូរស័ព្ទទាក់ទង' : 'Contact Hotline' }}</small>
                  <span class="phone-numbers">
                    <a v-for="phone in agenda.phones" :key="phone" :href="'tel:' + phone.replace(/\s+/g, '')" class="phone-link">
                      {{ phone }}
                    </a>
                  </span>
                </div>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="hero-actions-row">
              <button @click="openInquiryModal({ title: agenda.eventTitle, type: 'event' })" class="btn-register-primary">
                <Send size="16" />
                <span>{{ lang === 'km' ? 'ចុះឈ្មោះចូលរួមកម្មវិធី' : 'Book / Register for Event' }}</span>
              </button>
              <button @click="openInquiryModal({ title: agenda.eventTitle, type: 'inquiry' })" class="btn-inquire-secondary">
                <Phone size="15" />
                <span>{{ lang === 'km' ? 'សាកសួរព័ត៌មានបន្ថែម' : 'Inquire More Info' }}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- Detailed 3-Day Agenda Section (Modern Readable Timeline Layout) -->
      <section class="content-box agenda-timeline-section">
        <div class="agenda-section-header">
          <div class="header-title-group">
            <Calendar size="20" class="header-icon" />
            <div>
              <h3>{{ lang === 'km' ? 'កាលវិភាគកម្មវិធីលម្អិតទាំង ៣ ថ្ងៃ (3-Day Program Agenda)' : 'Detailed 3-Day Program Agenda' }}</h3>
              <p class="header-note">
                {{ lang === 'km' 
                  ? 'កម្មវិធីគូព្រេងព្រឹទ្ធ The priceless memories — ថ្ងៃទី០១, ០២, ០៣ ខែកក្កដា ឆ្នាំ២០២៦' 
                  : 'Kou PrenGPret Retreat: The Priceless Memories — July 01, 02, 03, 2026' 
                }}
              </p>
            </div>
          </div>

          <!-- Day Filter Tabs -->
          <div class="day-filter-tabs">
            <button 
              :class="['day-tab-btn', { active: selectedDayTab === 0 }]"
              @click="selectedDayTab = 0"
            >
              {{ lang === 'km' ? 'កម្មវិធីទាំង ៣ ថ្ងៃ' : 'All 3 Days' }}
            </button>
            <button 
              v-for="dayObj in agenda.days" 
              :key="dayObj.day"
              :class="['day-tab-btn', { active: selectedDayTab === dayObj.day }]"
              @click="selectedDayTab = dayObj.day"
            >
              <span>{{ lang === 'km' ? `ថ្ងៃទី ០${dayObj.day}` : `Day ${dayObj.day}` }}</span>
              <small class="tab-sub-date">{{ dayObj.shortDate }}</small>
            </button>
          </div>
        </div>

        <!-- Agenda Day Timeline Blocks (No Overflow / Squeeze) -->
        <div class="agenda-days-container">
          <div 
            v-for="dayObj in filteredDays" 
            :key="dayObj.day" 
            class="agenda-day-block"
          >
            <!-- Day Banner Title -->
            <div class="day-banner-bar">
              <div class="day-badge-chip">
                {{ lang === 'km' ? `ថ្ងៃទី ០${dayObj.day}` : `Day ${dayObj.day}` }}
              </div>
              <h4 class="day-title-text">{{ dayObj.dayTitle }}</h4>
            </div>

            <!-- Clean Timeline Items List -->
            <div class="timeline-items-list">
              <div 
                v-for="(item, idx) in dayObj.items" 
                :key="idx" 
                class="timeline-item-card"
              >
                <!-- Left: Time Pill -->
                <div class="timeline-time-col">
                  <div class="time-pill">
                    <Clock size="13" class="time-ico" />
                    <span>{{ item.time }}</span>
                  </div>
                </div>

                <!-- Right: Content & Chips -->
                <div class="timeline-content-col">
                  <h5 class="timeline-act-title">{{ item.activity }}</h5>
                  <p v-if="item.note" class="timeline-act-note">{{ item.note }}</p>

                  <div class="timeline-meta-chips">
                    <!-- Location Chip -->
                    <span class="chip-item chip-loc">
                      <MapPin size="12" />
                      <span>{{ item.location }}</span>
                    </span>

                    <!-- Dress Code Chip (if applicable) -->
                    <span 
                      v-if="item.attire && item.attire !== '-'" 
                      :class="['chip-item', 'chip-dress', getDressBadgeClass(item.attire)]"
                    >
                      <Shirt size="12" />
                      <span><strong>{{ lang === 'km' ? 'សម្លៀកបំពាក់៖' : 'Attire:' }}</strong> {{ item.attire }}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Day Photo Gallery Section -->
            <div class="day-gallery-card">
              <div class="day-gallery-header">
                <div class="gallery-title-group">
                  <Camera size="16" class="gallery-icon" />
                  <span class="gallery-title-text">
                    {{ lang === 'km' ? `កម្រងរូបភាពសកម្មភាព ថ្ងៃទី ០${dayObj.day}` : `Day ${dayObj.day} Photo Highlights` }}
                  </span>
                  <span class="gallery-count-badge">
                    {{ getPhotosForDay(dayObj.day).length }} {{ lang === 'km' ? 'សន្លឹក' : 'photos' }}
                  </span>
                </div>
                <button 
                  v-if="getPhotosForDay(dayObj.day).length > 8" 
                  class="btn-view-all-photos"
                  @click="openGalleryModal(dayObj.day, 0)"
                >
                  <Eye size="13" />
                  <span>{{ lang === 'km' ? 'មើលទាំងអស់' : 'View All' }}</span>
                </button>
              </div>

              <!-- Thumbnails Grid -->
              <div class="day-gallery-grid">
                <div 
                  v-for="(photoUrl, pIdx) in getPhotosForDay(dayObj.day).slice(0, 8)" 
                  :key="pIdx"
                  class="gallery-thumb-item"
                  @click="openGalleryModal(dayObj.day, pIdx)"
                >
                  <img :src="photoUrl" :alt="`Day ${dayObj.day} Photo ${pIdx + 1}`" loading="lazy" class="gallery-thumb-img" />
                  <div class="thumb-hover-overlay">
                    <Eye size="16" />
                  </div>
                  <!-- +More Badge on 8th item if more photos exist -->
                  <div 
                    v-if="pIdx === 7 && getPhotosForDay(dayObj.day).length > 8" 
                    class="thumb-more-overlay"
                  >
                    <span>+{{ getPhotosForDay(dayObj.day).length - 8 }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Participant Guidelines & Information Section -->
      <section class="content-box guidelines-section">
        <div class="guidelines-header">
          <Sparkles size="18" class="guide-header-icon" />
          <h3>{{ lang === 'km' ? 'សេចក្តីណែនាំ និងការត្រៀមខ្លួនសម្រាប់អ្នកចូលរួម' : 'Participant Guidelines & Important Information' }}</h3>
        </div>

        <div class="guidelines-grid">
          <!-- Card 1: Accommodation & Check-in -->
          <div class="guide-card">
            <div class="guide-card-icon accommodation-ico">
              <Building size="20" />
            </div>
            <div class="guide-card-body">
              <h4>{{ lang === 'km' ? 'ការស្នាក់នៅ និង Check-in' : 'Accommodation & Check-in' }}</h4>
              <ul>
                <li>
                  {{ lang === 'km' 
                    ? 'Check-in: ម៉ោង ២៖០០ រសៀល ថ្ងៃពុធ ទី០១ ខែកក្កដា ឆ្នាំ២០២៦ នៅកោះស្លាកែតស្ទូឌីយោវីឡា' 
                    : 'Check-in: 02:00 PM on Wednesday, July 01, 2026 at Koh Slaket Studio Villa' 
                  }}
                </li>
                <li>
                  {{ lang === 'km' 
                    ? 'Check-out: ម៉ោង ០៩៖០០ ព្រឹក ថ្ងៃសុក្រ ទី០៣ ខែកក្កដា ឆ្នាំ២០២៦' 
                    : 'Check-out: 09:00 AM on Friday, July 03, 2026' 
                  }}
                </li>
                <li>
                  {{ lang === 'km' 
                    ? 'រីករាយជាមួយបន្ទប់ស្នាក់នៅប្រណីតបែបធម្មជាតិ និងបរិក្ខារទំនើបៗ' 
                    : 'Enjoy luxury villa suites with natural atmosphere and modern amenities' 
                  }}
                </li>
              </ul>
            </div>
          </div>

          <!-- Card 2: Dress Code Guide -->
          <div class="guide-card">
            <div class="guide-card-icon dress-ico">
              <Shirt size="20" />
            </div>
            <div class="guide-card-body">
              <h4>{{ lang === 'km' ? 'ការរៀបចំសម្លៀកបំពាក់ (Dress Code)' : 'Dress Code Guidelines' }}</h4>
              <ul>
                <li>
                  <strong>{{ lang === 'km' ? 'សម័យទំនើប (ផ្ទាល់ខ្លួន):' : 'Modern Casual (Personal):' }}</strong>
                  {{ lang === 'km' ? ' សម្រាប់ថ្ងៃទី ០១ (Check-in & ថតចម្រៀងឆ្លងឆ្លើយ)' : ' For Day 1 (Check-in & duet song recording)' }}
                </li>
                <li>
                  <strong>{{ lang === 'km' ? 'ឈុតបុរាណសម័យលង្វែក:' : 'Traditional Longvek Costumes:' }}</strong>
                  {{ lang === 'km' ? ' រៀបចំជូនដោយគណៈកម្មការគូព្រេងព្រឹទ្ធ សម្រាប់កិច្ចសម្ភាសន៍នៅភូមិគ្រឹះលែងច័ន្ទ' : ' Arranged by Kou PrenGPret Committee for Leng Chan Villa interviews' }}
                </li>
                <li>
                  <strong>{{ lang === 'km' ? 'ឈុតរាត្រីសមោលសរ:' : 'Evening Gala Attire:' }}</strong>
                  {{ lang === 'km' ? ' សម្រាប់ពិសារអាហារពេលល្ងាចថ្ងៃទី ០១ និងរាត្រីសមោលសរថ្ងៃទី ០២' : ' For Day 1 Welcome Dinner and Day 2 Gala Night' }}
                </li>
                <li>
                  <strong>{{ lang === 'km' ? 'សម្លៀកបំពាក់កីឡា:' : 'Sportswear:' }}</strong>
                  {{ lang === 'km' ? ' សម្រាប់កម្មវិធីកីឡានៅ The Playhouse និងអាហារព្រឹកទីលានបុកល័ក (ថ្ងៃទី ០៣)' : ' For Day 3 morning sports & courtyard breakfast' }}
                </li>
              </ul>
            </div>
          </div>

          <!-- Card 3: Media & Studios -->
          <div class="guide-card">
            <div class="guide-card-icon studio-ico">
              <Sparkles size="20" />
            </div>
            <div class="guide-card-body">
              <h4>{{ lang === 'km' ? 'ស្ទូឌីយោ និងការថតចងក្រងអនុស្សាវរីយ៍' : 'Recording Studio & Memorial Media' }}</h4>
              <ul>
                <li>
                  {{ lang === 'km' 
                    ? 'ស្ទូឌីយោថតសំឡេង និងវីដេអូបំពាក់បច្ចេកវិទ្យា 4K ទំនើបចុងក្រោយ' 
                    : 'Acoustic sound studio and 4K video recording equipment' 
                  }}
                </li>
                <li>
                  {{ lang === 'km' 
                    ? 'ការថតចម្រៀងឆ្លងឆ្លើយ និងកាយវិការជាអនុស្សាវរីយ៍គូស្នេហ៍' 
                    : 'Duet song recordings and couple music video keepsakes' 
                  }}
                </li>
                <li>
                  {{ lang === 'km' 
                    ? 'កិច្ចសម្ភាសន៍ និងការចងក្រងកម្រងអនុស្សាវរីយ៍គូព្រេងព្រឹទ្ធជាប្រវត្តិសាស្ត្រ' 
                    : 'Exclusive interviews and historical couple documentary archives' 
                  }}
                </li>
              </ul>
            </div>
          </div>

          <!-- Card 4: Location & Contact -->
          <div class="guide-card">
            <div class="guide-card-icon contact-ico">
              <Phone size="20" />
            </div>
            <div class="guide-card-body">
              <h4>{{ lang === 'km' ? 'ទំនាក់ទំនង និងព័ត៌មានបន្ថែម' : 'Inquiries & Official Contact' }}</h4>
              <ul>
                <li>
                  <strong>{{ lang === 'km' ? 'ទូរស័ព្ទ:' : 'Tel:' }}</strong>
                  <span> +855 16 818 424 | +855 10 266 325 | +855 10 269 663</span>
                </li>
                <li>
                  <strong>{{ lang === 'km' ? 'អ៊ីមែល:' : 'Email:' }}</strong>
                  <span> inquiry@kohslaketstudios.com</span>
                </li>
                <li>
                  <strong>{{ lang === 'km' ? 'គេហទំព័រ:' : 'Website:' }}</strong>
                  <a href="https://www.kohslaketstudios.com" target="_blank" rel="noopener noreferrer" class="link-external">
                    www.kohslaketstudios.com
                  </a>
                </li>
                <li>
                  <strong>{{ lang === 'km' ? 'អាសយដ្ឋាន:' : 'Location:' }}</strong>
                  <span> ផ្លូវជាតិលេខ១ ភូមិដីឥដ្ឋកោះផុស ឃុំដីឥដ្ឋ ស្រុកកៀនស្វាយ ខេត្តកណ្តាល</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- Bottom Registration Call to Action Banner -->
      <section class="content-box cta-register-banner">
        <div class="cta-banner-content">
          <div class="cta-text-group">
            <h3>{{ lang === 'km' ? 'ចាប់អារម្មណ៍ចុះឈ្មោះចូលរួមកម្មវិធីគូព្រេងព្រឹទ្ធ?' : 'Ready to Join Kou PrenGPret Retreat?' }}</h3>
            <p>
              {{ lang === 'km' 
                ? 'សូមទាក់ទងមកកាន់មជ្ឈមណ្ឌល HDC ដើម្បីទទួលបានព័ត៌មានលម្អិត និងកក់ទីកន្លែងសម្រាប់គូជីវិតរបស់អ្នក។' 
                : 'Contact HDC Center today to reserve your couple suite and participate in The Priceless Memories.' 
              }}
            </p>
          </div>
          <div class="cta-actions-group">
            <button @click="openInquiryModal({ title: agenda.eventTitle, type: 'event' })" class="btn-cta-primary">
              <Send size="16" />
              <span>{{ lang === 'km' ? 'ចុះឈ្មោះឥឡូវនេះ' : 'Register Now' }}</span>
            </button>
            <button @click="openInquiryModal({ title: agenda.eventTitle, type: 'inquiry' })" class="btn-cta-secondary">
              <Phone size="15" />
              <span>{{ lang === 'km' ? 'ទំនាក់ទំនងសាកសួរ' : 'Contact Us' }}</span>
            </button>
          </div>
        </div>
      </section>

      <!-- Standard GalleryPhotoModal for Event Day Photos (Consistent with Facilities & Accommodation) -->
      <GalleryPhotoModal
        :is-open="isModalOpen"
        :photos="modalPhotos"
        v-model:current-index="currentPhotoIndex"
        :title="modalTitle"
        :subtitle="agenda.eventTitle"
        @close="closeGalleryModal"
      />
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage.js';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import GalleryPhotoModal from '../../components/common/GalleryPhotoModal.vue';
import { pricelessMemoriesAgenda } from '../../data/events.js';
import { getEventPhotosByDay } from '../../assets/images/even/index.js';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Building, 
  Phone, 
  Send, 
  Sparkles, 
  Shirt, 
  CheckCircle2,
  Camera,
  Eye
} from 'lucide-vue-next';

const { t, lang, openInquiryModal } = useLanguage();

const selectedDayTab = ref(0); // 0 means all days, 1, 2, 3

// Photo caching for each day
const dayPhotosCache = {
  1: getEventPhotosByDay(1),
  2: getEventPhotosByDay(2),
  3: getEventPhotosByDay(3)
};

const getPhotosForDay = (day) => {
  return dayPhotosCache[day] || [];
};

// GalleryPhotoModal state
const isModalOpen = ref(false);
const activeModalDay = ref(1);
const currentPhotoIndex = ref(0);

const modalPhotos = computed(() => {
  const list = getPhotosForDay(activeModalDay.value);
  return list.map((src, idx) => ({
    src,
    alt: `Day 0${activeModalDay.value} Photo ${idx + 1}`
  }));
});

const modalTitle = computed(() => {
  return lang.value === 'km' 
    ? `កម្រងរូបភាពសកម្មភាព ថ្ងៃទី ០${activeModalDay.value}` 
    : `Day 0${activeModalDay.value} Photo Highlights`;
});

const openGalleryModal = (day, startIndex = 0) => {
  activeModalDay.value = day;
  currentPhotoIndex.value = startIndex;
  isModalOpen.value = true;
};

const closeGalleryModal = () => {
  isModalOpen.value = false;
};

const agenda = computed(() => {
  return pricelessMemoriesAgenda[lang.value] || pricelessMemoriesAgenda.km;
});

const filteredDays = computed(() => {
  if (selectedDayTab.value === 0) {
    return agenda.value.days;
  }
  return agenda.value.days.filter(d => d.day === selectedDayTab.value);
});

const getDressBadgeClass = (attire) => {
  if (!attire) return '';
  const str = attire.toLowerCase();
  if (str.includes('លង្វែក') || str.includes('longvek') || str.includes('បុរាណ') || str.includes('traditional')) {
    return 'badge-dress-traditional';
  }
  if (str.includes('រាត្រី') || str.includes('gala') || str.includes('evening') || str.includes('black-tie')) {
    return 'badge-dress-gala';
  }
  if (str.includes('កីឡា') || str.includes('sport')) {
    return 'badge-dress-sport';
  }
  return 'badge-dress-modern';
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

/* Event Hero Showcase */
.event-hero-box {
  position: relative;
  overflow: hidden;
  border-top: 3px solid var(--accent-gold);
}

.hero-top-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 16px;
}

.badge-tag-primary {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--accent-red);
  color: #fff;
  font-size: 0.76rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 4px;
}

.badge-tag-duration {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--accent-gold-light);
  color: var(--accent-gold-dark);
  font-size: 0.76rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 4px;
}

.hero-event-grid {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 26px;
  align-items: stretch;
}

/* Cover Image Card */
.hero-media-wrapper {
  display: flex;
  flex-direction: column;
}

.hero-cover-card {
  position: relative;
  border-radius: var(--radius-sm);
  overflow: hidden;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
  border: 1px solid var(--border-color);
  background: #f8fafc;
  height: 100%;
  min-height: 280px;
}

.event-cover-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.cover-gradient-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(14, 25, 47, 0) 50%, rgba(14, 25, 47, 0.75) 100%);
  pointer-events: none;
}

.cover-caption {
  position: absolute;
  bottom: 12px;
  left: 12px;
  right: 12px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(14, 25, 47, 0.75);
  backdrop-filter: blur(4px);
  color: #fff;
  font-size: 0.78rem;
  font-weight: 600;
  padding: 6px 10px;
  border-radius: 4px;
}

/* Hero Info Column */
.hero-info-wrapper {
  display: flex;
  flex-direction: column;
}

.studio-sub-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
  flex-wrap: wrap;
}

.studio-name {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--accent-gold-dark);
}

.studio-tagline {
  font-size: 0.82rem;
  color: var(--text-muted);
}

.hero-event-title {
  font-size: 1.45rem;
  font-weight: 800;
  color: var(--primary-blue);
  line-height: 1.35;
  margin-bottom: 10px;
}

.endorsements-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  background: #f8fafc;
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  border-left: 3px solid var(--accent-gold);
  margin-bottom: 14px;
}

.endorse-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--primary-light);
}

.endorse-ico {
  color: var(--accent-green);
  flex-shrink: 0;
}

.endorse-divider {
  color: var(--text-muted);
  font-size: 0.8rem;
}

.hero-event-desc {
  font-size: 0.9rem;
  line-height: 1.65;
  color: var(--text-secondary);
  margin-bottom: 18px;
}

/* Event Meta Grid */
.event-meta-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 20px;
  background: #fdfcfb;
  border: 1px solid var(--border-color);
  padding: 14px;
  border-radius: var(--radius-sm);
}

.meta-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.meta-item.full-span {
  grid-column: span 2;
}

.meta-icon-box {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  background: #fff;
  border: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent-gold);
  flex-shrink: 0;
}

.meta-content {
  display: flex;
  flex-direction: column;
}

.meta-content small {
  font-size: 0.72rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.meta-content strong {
  font-size: 0.88rem;
  color: var(--primary-blue);
  font-weight: 700;
}

.meta-content span {
  font-size: 0.84rem;
  color: var(--text-primary);
  line-height: 1.4;
}

.phone-numbers {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.phone-link {
  color: var(--primary-blue);
  font-weight: 600;
  text-decoration: none;
}

.phone-link:hover {
  color: var(--accent-red);
  text-decoration: underline;
}

/* Hero Actions */
.hero-actions-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.btn-register-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--primary-blue);
  color: #fff;
  padding: 10px 22px;
  border-radius: var(--radius-sm);
  font-size: 0.88rem;
  font-weight: 700;
  border: none;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.btn-register-primary:hover {
  background: var(--accent-red);
  transform: translateY(-1px);
  box-shadow: var(--shadow-sm);
}

.btn-inquire-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #fff;
  color: var(--primary-blue);
  padding: 10px 20px;
  border-radius: var(--radius-sm);
  font-size: 0.88rem;
  font-weight: 600;
  border: 1px solid var(--border-color);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.btn-inquire-secondary:hover {
  background: var(--accent-gold-light);
  border-color: var(--accent-gold);
  color: var(--primary-dark);
}

/* Agenda Timeline Section */
.agenda-timeline-section {
  padding-top: 24px;
}

.agenda-section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 20px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--border-color);
}

.header-title-group {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.header-title-group .header-icon {
  color: var(--accent-gold);
  margin-top: 3px;
  flex-shrink: 0;
}

.header-title-group h3 {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin-bottom: 4px;
}

.header-note {
  font-size: 0.82rem;
  color: var(--text-muted);
}

/* Day Filter Tabs */
.day-filter-tabs {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.day-tab-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 6px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-color);
  background: #f8fafc;
  color: var(--text-secondary);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.day-tab-btn:hover {
  background: #fff;
  border-color: var(--accent-gold);
  color: var(--primary-blue);
}

.day-tab-btn.active {
  background: var(--primary-blue);
  color: #fff;
  border-color: var(--primary-blue);
}

.tab-sub-date {
  font-size: 0.68rem;
  opacity: 0.85;
}

/* Agenda Days Blocks */
.agenda-days-container {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.agenda-day-block {
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  overflow: hidden;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.03);
}

.day-banner-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 18px;
  background: linear-gradient(90deg, #f8fafc 0%, #f1f5f9 100%);
  border-bottom: 2px solid var(--accent-gold);
}

.day-badge-chip {
  background: var(--primary-blue);
  color: #fff;
  font-size: 0.74rem;
  font-weight: 800;
  padding: 3px 10px;
  border-radius: 4px;
  text-transform: uppercase;
  flex-shrink: 0;
}

.day-title-text {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
}

/* Timeline Items List */
.timeline-items-list {
  display: flex;
  flex-direction: column;
}

.timeline-item-card {
  display: grid;
  grid-template-columns: 190px 1fr;
  gap: 18px;
  padding: 16px 20px;
  border-bottom: 1px solid #f1f5f9;
  align-items: start;
  transition: background var(--transition-fast);
}

.timeline-item-card:last-child {
  border-bottom: none;
}

.timeline-item-card:hover {
  background: #faf8f5;
}

.timeline-time-col {
  display: flex;
  align-items: flex-start;
}

.time-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f1f5f9;
  color: var(--primary-blue);
  font-weight: 700;
  font-size: 0.8rem;
  padding: 6px 12px;
  border-radius: 20px;
  border: 1px solid #e2e8f0;
  line-height: 1.2;
}

.time-ico {
  color: var(--accent-gold);
  flex-shrink: 0;
}

.timeline-content-col {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.timeline-act-title {
  font-size: 0.96rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
  line-height: 1.45;
}

.timeline-act-note {
  font-size: 0.82rem;
  color: var(--text-muted);
  line-height: 1.5;
  margin: 0;
}

.timeline-meta-chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
}

.chip-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.78rem;
  padding: 4px 10px;
  border-radius: 4px;
  line-height: 1.35;
}

.chip-loc {
  background: #f8fafc;
  color: var(--text-secondary);
  border: 1px solid #e2e8f0;
}

.chip-loc svg {
  color: var(--accent-red);
  flex-shrink: 0;
}

.chip-dress svg {
  flex-shrink: 0;
}

.badge-dress-traditional {
  background: #fef3c7;
  color: #92400e;
  border: 1px solid #fde68a;
  font-weight: 700;
}

.badge-dress-gala {
  background: #ede9fe;
  color: #5b21b6;
  border: 1px solid #ddd6fe;
}

.badge-dress-sport {
  background: #dcfce7;
  color: #166534;
  border: 1px solid #bbf7d0;
}

.badge-dress-modern {
  background: #e0f2fe;
  color: #0369a1;
  border: 1px solid #bae6fd;
}

/* Guidelines Section */
.guidelines-section {
  padding-top: 24px;
}

.guidelines-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border-color);
}

.guide-header-icon {
  color: var(--accent-gold);
}

.guidelines-header h3 {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0;
}

.guidelines-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.guide-card {
  display: flex;
  gap: 14px;
  padding: 16px;
  background: #f8fafc;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-color);
  transition: all var(--transition-fast);
}

.guide-card:hover {
  background: #ffffff;
  border-color: var(--accent-gold);
  box-shadow: var(--shadow-sm);
}

.guide-card-icon {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.accommodation-ico {
  background: #e0f2fe;
  color: #0369a1;
}

.dress-ico {
  background: #fef3c7;
  color: #b45309;
}

.studio-ico {
  background: #ede9fe;
  color: #6d28d9;
}

.contact-ico {
  background: #dcfce7;
  color: #15803d;
}

.guide-card-body {
  flex: 1;
}

.guide-card-body h4 {
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin-bottom: 8px;
}

.guide-card-body ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.guide-card-body li {
  font-size: 0.82rem;
  line-height: 1.5;
  color: var(--text-secondary);
  position: relative;
  padding-left: 14px;
}

.guide-card-body li::before {
  content: "•";
  position: absolute;
  left: 0;
  color: var(--accent-gold);
  font-weight: 900;
}

.link-external {
  color: var(--primary-blue);
  text-decoration: underline;
  word-break: break-all;
}

/* CTA Bottom Banner */
.cta-register-banner {
  background: linear-gradient(135deg, var(--hdc-navy) 0%, #0e192f 100%);
  color: #fff;
  border-radius: var(--radius-sm);
  padding: 26px 30px;
  margin-top: 10px;
}

.cta-banner-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}

.cta-text-group h3 {
  font-size: 1.25rem;
  color: var(--accent-gold);
  margin-bottom: 6px;
}

.cta-text-group p {
  font-size: 0.88rem;
  color: #cbd5e1;
  max-width: 580px;
  line-height: 1.5;
  margin: 0;
}

.cta-actions-group {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.btn-cta-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--accent-red);
  color: #fff;
  padding: 10px 22px;
  border-radius: var(--radius-sm);
  font-size: 0.88rem;
  font-weight: 700;
  border: none;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.btn-cta-primary:hover {
  background: #b91c1c;
  transform: translateY(-2px);
}

.btn-cta-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  padding: 10px 20px;
  border-radius: var(--radius-sm);
  font-size: 0.88rem;
  font-weight: 600;
  border: 1px solid rgba(255, 255, 255, 0.25);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.btn-cta-secondary:hover {
  background: rgba(255, 255, 255, 0.22);
}

/* Responsive Breakpoints */
@media (max-width: 900px) {
  .hero-event-grid {
    grid-template-columns: 1fr;
  }
  .hero-media-wrapper {
    max-width: 100%;
    height: 240px;
  }
  .hero-cover-card {
    min-height: 240px;
  }
  .event-meta-grid {
    grid-template-columns: 1fr;
  }
  .meta-item.full-span {
    grid-column: span 1;
  }
  .guidelines-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .timeline-item-card {
    grid-template-columns: 1fr;
    gap: 10px;
    padding: 14px 16px;
  }
  .cta-banner-content {
    flex-direction: column;
    align-items: flex-start;
  }
}

/* ====================================================
   Day Event Photo Gallery Styling
   ==================================================== */
.day-gallery-card {
  margin-top: 18px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 16px;
  box-shadow: var(--shadow-sm);
}

.day-gallery-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  flex-wrap: wrap;
  gap: 8px;
}

.gallery-title-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.gallery-icon {
  color: var(--primary);
}

.gallery-title-text {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--text-color);
}

.gallery-count-badge {
  background: rgba(220, 38, 38, 0.1);
  color: var(--primary);
  font-size: 0.75rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid rgba(220, 38, 38, 0.2);
}

.btn-view-all-photos {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: transparent;
  color: var(--primary);
  border: 1px solid var(--primary);
  padding: 4px 10px;
  border-radius: var(--radius-sm);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.btn-view-all-photos:hover {
  background: var(--primary);
  color: #fff;
}

/* Grid of Thumbnails */
.day-gallery-grid {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 8px;
}

@media (max-width: 1100px) {
  .day-gallery-grid {
    grid-template-columns: repeat(6, 1fr);
  }
}

@media (max-width: 768px) {
  .day-gallery-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 6px;
  }
}

@media (max-width: 480px) {
  .day-gallery-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.gallery-thumb-item {
  position: relative;
  aspect-ratio: 1 / 1;
  border-radius: var(--radius-sm);
  overflow: hidden;
  background: #111827;
  cursor: pointer;
  border: 1px solid var(--border-color);
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
}

.gallery-thumb-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.gallery-thumb-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.3s ease;
}

.gallery-thumb-item:hover .gallery-thumb-img {
  transform: scale(1.08);
}

.thumb-hover-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  opacity: 0;
  transition: opacity var(--transition-fast);
}

.gallery-thumb-item:hover .thumb-hover-overlay {
  opacity: 1;
}

.thumb-more-overlay {
  position: absolute;
  inset: 0;
  background: rgba(15, 23, 42, 0.82);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 1rem;
  font-weight: 700;
  pointer-events: none;
}
</style>

<template>
  <div class="container page-layout-grid">
    <LeftSidebar />

    <main class="main-content-pane">
      <article class="content-box core-main-card">
        <!-- 1. Breadcrumb Trail -->
        <nav class="breadcrumb-trail" aria-label="Breadcrumb">
          <router-link to="/">{{ t.nav.home }}</router-link>
          <span class="crumb-sep">/</span>
          <router-link to="/overview">{{ t.overview.title }}</router-link>
          <span class="crumb-sep">/</span>
          <span class="active-crumb">{{ lang === 'km' ? '០៦. ' : '06. ' }}{{ t.overview.coreValues.title }}</span>
        </nav>

        <!-- 2. Header Section -->
        <header class="core-header-section">
          <div class="header-badge">
            <HeartHandshake size="14" />
            <span>{{ lang === 'km' ? 'គុណតម្លៃគ្រឹះស្ថាប័ន' : 'CORE INSTITUTIONAL VALUES' }}</span>
          </div>
          <h1 class="core-title">{{ lang === 'km' ? '០៦. គុណតម្លៃស្នូល' : '06. Core Values' }}</h1>
          <p class="core-subtitle">{{ lang === 'km' ? 'គុណតម្លៃគ្រឹះដែលដឹកនាំសកម្មភាព ក្រមសីលធម៌ និងសេវាកម្មទាំងអស់' : 'Core Values Guiding All Actions, Professional Ethics, and Services' }}</p>
          <div class="gold-divider"></div>
        </header>

        <!-- 3. Core Values Image Showcase (Image 1: core.jpg) -->
        <div class="core-image-wrapper">
          <div 
            class="core-image-frame"
            @click="openModal(currentCoreImg, coreCaption)"
            :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពធំ' : 'Click to view full image'"
            role="button"
            tabindex="0"
            @keydown.enter="openModal(currentCoreImg, coreCaption)"
            @keydown.space.prevent="openModal(currentCoreImg, coreCaption)"
          >
            <img :src="currentCoreImg" alt="HDC Core Values" class="core-showcase-img" />
            
            <div class="image-hover-action">
              <ZoomIn size="18" />
              <span>{{ lang === 'km' ? 'ពង្រីករូបភាពធំ' : 'View Full Image' }}</span>
            </div>
          </div>
        </div>

        <!-- 4. Text under Image 1 (Plain) -->
        <p class="core-values-desc">
          {{ lang === 'km' ? coreCaption.km : coreCaption.en }}
        </p>

        <!-- Divider / Spacing between images -->
        <div class="core-section-spacer"></div>

        <!-- 5. Harmony Image Showcase (Image 2: sokadom.jpg) -->
        <div class="core-image-wrapper">
          <div 
            class="core-image-frame portrait-frame"
            @click="openModal(sokadomImg, sokadomCaption)"
            :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពធំ' : 'Click to view full image'"
            role="button"
            tabindex="0"
            @keydown.enter="openModal(sokadomImg, sokadomCaption)"
            @keydown.space.prevent="openModal(sokadomImg, sokadomCaption)"
          >
            <img :src="sokadomImg" alt="HDC Harmony - សុខដុមរមនា" class="core-showcase-img" />
            
            <div class="image-hover-action">
              <ZoomIn size="18" />
              <span>{{ lang === 'km' ? 'ពង្រីករូបភាពធំ' : 'View Full Image' }}</span>
            </div>
          </div>
        </div>

        <!-- 6. Text under Image 2 (Plain) -->
        <div class="core-values-desc">
          <template v-if="lang === 'km'">
            <div v-for="(line, idx) in sokadomCaption.km" :key="idx" class="desc-line">{{ line }}</div>
          </template>
          <template v-else>
            <p>{{ sokadomCaption.en }}</p>
          </template>
        </div>

        <!-- Divider / Spacing between images -->
        <div class="core-section-spacer"></div>

        <!-- 7. Loyalty Image Showcase (Image 3: royal.jpg) -->
        <div class="core-image-wrapper">
          <div 
            class="core-image-frame"
            @click="openModal(royalImg, royalCaption)"
            :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពធំ' : 'Click to view full image'"
            role="button"
            tabindex="0"
            @keydown.enter="openModal(royalImg, royalCaption)"
            @keydown.space.prevent="openModal(royalImg, royalCaption)"
          >
            <img :src="royalImg" alt="HDC Loyalty - ភក្តីភាព" class="core-showcase-img" />
            
            <div class="image-hover-action">
              <ZoomIn size="18" />
              <span>{{ lang === 'km' ? 'ពង្រីករូបភាពធំ' : 'View Full Image' }}</span>
            </div>
          </div>
        </div>

        <!-- 8. Text under Image 3 (Plain) -->
        <div class="core-values-desc">
          <template v-if="lang === 'km'">
            <div v-for="(line, idx) in royalCaption.km" :key="idx" class="desc-line">{{ line }}</div>
          </template>
          <template v-else>
            <p>{{ royalCaption.en }}</p>
          </template>
        </div>

        <!-- Divider / Spacing between images -->
        <div class="core-section-spacer"></div>

        <!-- 9. Virtue Image Showcase (Image 4: virtue.jpg) -->
        <div class="core-image-wrapper">
          <div 
            class="core-image-frame"
            @click="openModal(virtueImg, virtueCaption)"
            :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពធំ' : 'Click to view full image'"
            role="button"
            tabindex="0"
            @keydown.enter="openModal(virtueImg, virtueCaption)"
            @keydown.space.prevent="openModal(virtueImg, virtueCaption)"
          >
            <img :src="virtueImg" alt="HDC Virtue - គុណធម៌" class="core-showcase-img" />
            
            <div class="image-hover-action">
              <ZoomIn size="18" />
              <span>{{ lang === 'km' ? 'ពង្រីករូបភាពធំ' : 'View Full Image' }}</span>
            </div>
          </div>
        </div>

        <!-- 10. Text under Image 4 (Plain) -->
        <div class="core-values-desc">
          <template v-if="lang === 'km'">
            <div v-for="(line, idx) in virtueCaption.km" :key="idx" class="desc-line">{{ line }}</div>
          </template>
          <template v-else>
            <p>{{ virtueCaption.en }}</p>
          </template>
        </div>

        <!-- Divider / Spacing between images -->
        <div class="core-section-spacer"></div>

        <!-- 11. Integrity Image Showcase (Image 5: integrity.jpg) -->
        <div class="core-image-wrapper">
          <div 
            class="core-image-frame"
            @click="openModal(integrityImg, integrityCaption)"
            :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពធំ' : 'Click to view full image'"
            role="button"
            tabindex="0"
            @keydown.enter="openModal(integrityImg, integrityCaption)"
            @keydown.space.prevent="openModal(integrityImg, integrityCaption)"
          >
            <img :src="integrityImg" alt="HDC Integrity - សុចរិតភាព" class="core-showcase-img" />
            
            <div class="image-hover-action">
              <ZoomIn size="18" />
              <span>{{ lang === 'km' ? 'ពង្រីករូបភាពធំ' : 'View Full Image' }}</span>
            </div>
          </div>
        </div>

        <!-- 12. Text under Image 5 (Plain) -->
        <div class="core-values-desc">
          <template v-if="lang === 'km'">
            <div v-for="(line, idx) in integrityCaption.km" :key="idx" class="desc-line">{{ line }}</div>
          </template>
          <template v-else>
            <p>{{ integrityCaption.en }}</p>
          </template>
        </div>

        <!-- Divider / Spacing between images -->
        <div class="core-section-spacer"></div>

        <!-- 13. Decorum / Etiquette Image Showcase (Image 6: sochi.jpg) -->
        <div class="core-image-wrapper">
          <div 
            class="core-image-frame"
            @click="openModal(sochiImg, sochiCaption)"
            :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពធំ' : 'Click to view full image'"
            role="button"
            tabindex="0"
            @keydown.enter="openModal(sochiImg, sochiCaption)"
            @keydown.space.prevent="openModal(sochiImg, sochiCaption)"
          >
            <img :src="sochiImg" alt="HDC Etiquette - សុជីវធម៌" class="core-showcase-img" />
            
            <div class="image-hover-action">
              <ZoomIn size="18" />
              <span>{{ lang === 'km' ? 'ពង្រីករូបភាពធំ' : 'View Full Image' }}</span>
            </div>
          </div>
        </div>

        <!-- 14. Text under Image 6 (Plain) -->
        <div v-if="sochiCaption && (sochiCaption.km?.length || sochiCaption.en)" class="core-values-desc">
          <template v-if="lang === 'km'">
            <div v-for="(line, idx) in sochiCaption.km" :key="idx" class="desc-line">{{ line }}</div>
          </template>
          <template v-else>
            <p>{{ sochiCaption.en }}</p>
          </template>
        </div>

        <!-- Divider / Spacing between images -->
        <div class="core-section-spacer"></div>

        <!-- 15. Professionalism Image Showcase (Image 7: professionalism.jpg) -->
        <div class="core-image-wrapper">
          <div 
            class="core-image-frame"
            @click="openModal(professionalismImg, professionalismCaption)"
            :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពធំ' : 'Click to view full image'"
            role="button"
            tabindex="0"
            @keydown.enter="openModal(professionalismImg, professionalismCaption)"
            @keydown.space.prevent="openModal(professionalismImg, professionalismCaption)"
          >
            <img :src="professionalismImg" alt="HDC Professionalism - វិជ្ជាជីវៈ" class="core-showcase-img" />
            
            <div class="image-hover-action">
              <ZoomIn size="18" />
              <span>{{ lang === 'km' ? 'ពង្រីករូបភាពធំ' : 'View Full Image' }}</span>
            </div>
          </div>
        </div>

        <!-- 16. Text under Image 7 (Plain) -->
        <div class="core-values-desc">
          <template v-if="lang === 'km'">
            <div v-for="(line, idx) in professionalismCaption.km" :key="idx" class="desc-line">{{ line }}</div>
          </template>
          <template v-else>
            <p>{{ professionalismCaption.en }}</p>
          </template>
        </div>

        <!-- Divider / Spacing between images -->
        <div class="core-section-spacer"></div>

        <!-- 17. Transparency Image Showcase (Image 8: balance.jpg) -->
        <div class="core-image-wrapper">
          <div 
            class="core-image-frame"
            @click="openModal(balanceImg, balanceCaption)"
            :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពធំ' : 'Click to view full image'"
            role="button"
            tabindex="0"
            @keydown.enter="openModal(balanceImg, balanceCaption)"
            @keydown.space.prevent="openModal(balanceImg, balanceCaption)"
          >
            <img :src="balanceImg" alt="HDC Transparency - តម្លាភាព" class="core-showcase-img" />
            
            <div class="image-hover-action">
              <ZoomIn size="18" />
              <span>{{ lang === 'km' ? 'ពង្រីករូបភាពធំ' : 'View Full Image' }}</span>
            </div>
          </div>
        </div>

        <!-- 18. Text under Image 8 (Plain) -->
        <div class="core-values-desc">
          <template v-if="lang === 'km'">
            <div v-for="(line, idx) in balanceCaption.km" :key="idx" class="desc-line">{{ line }}</div>
          </template>
          <template v-else>
            <p>{{ balanceCaption.en }}</p>
          </template>
        </div>

        <!-- Divider / Spacing between images -->
        <div class="core-section-spacer"></div>

        <!-- 19. Well-being Image Showcase (Image 9: well-begin.jpg) -->
        <div class="core-image-wrapper">
          <div 
            class="core-image-frame"
            @click="openModal(wellBeingImg, wellBeingCaption)"
            :title="lang === 'km' ? 'ចុចដើម្បីមើលរូបភាពធំ' : 'Click to view full image'"
            role="button"
            tabindex="0"
            @keydown.enter="openModal(wellBeingImg, wellBeingCaption)"
            @keydown.space.prevent="openModal(wellBeingImg, wellBeingCaption)"
          >
            <img :src="wellBeingImg" alt="HDC Well-being - សុខុមាលភាព" class="core-showcase-img" />
            
            <div class="image-hover-action">
              <ZoomIn size="18" />
              <span>{{ lang === 'km' ? 'ពង្រីករូបភាពធំ' : 'View Full Image' }}</span>
            </div>
          </div>
        </div>

        <!-- 20. Text under Image 9 (Plain) -->
        <div class="core-values-desc">
          <template v-if="lang === 'km'">
            <div v-for="(line, idx) in wellBeingCaption.km" :key="idx" class="desc-line">{{ line }}</div>
          </template>
          <template v-else>
            <p>{{ wellBeingCaption.en }}</p>
          </template>
        </div>
      </article>

      <!-- Lightbox Modal for Full Image View -->
      <Teleport to="body">
        <Transition name="fade">
          <div 
            v-if="isModalOpen" 
            class="image-modal-backdrop" 
            @click="isModalOpen = false"
          >
            <div class="modal-content-wrapper" @click.stop>
              <button 
                class="modal-close-btn" 
                @click="isModalOpen = false" 
                :title="lang === 'km' ? 'បិទ' : 'Close'"
              >
                <X size="22" />
              </button>
              <img :src="isCoreModalActive ? currentCoreImg : activeModalImg" alt="Full Image" class="modal-full-img" />
              <div v-if="activeCaption" class="modal-caption-text">
                <template v-if="lang === 'km'">
                  <template v-if="Array.isArray(activeCaption.km)">
                    <div v-for="(line, idx) in activeCaption.km" :key="idx" class="modal-desc-line">{{ line }}</div>
                  </template>
                  <template v-else>
                    {{ activeCaption.km }}
                  </template>
                </template>
                <template v-else>
                  {{ activeCaption.en }}
                </template>
              </div>
            </div>
          </div>
        </Transition>
      </Teleport>
    </main>

    <RightSidebar />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import LeftSidebar from '../../components/layout/LeftSidebar.vue';
import RightSidebar from '../../components/layout/RightSidebar.vue';
import { HeartHandshake, ZoomIn, X } from 'lucide-vue-next';
import coreImg from '../../assets/images/core-values/core.webp';
import coreEnImg from '../../assets/images/core-values/cor-en.webp';
import sokadomImg from '../../assets/images/core-values/sokadom.webp';
import royalImg from '../../assets/images/core-values/royal.webp';
import virtueImg from '../../assets/images/core-values/virtue.webp';
import integrityImg from '../../assets/images/core-values/integrity.webp';
import sochiImg from '../../assets/images/core-values/sochi.webp';
import professionalismImg from '../../assets/images/core-values/professionalism.webp';
import balanceImg from '../../assets/images/core-values/balance.webp';
import wellBeingImg from '../../assets/images/core-values/well-begin.webp';

const { t, lang } = useLanguage();

const currentCoreImg = computed(() => (lang.value === 'en' ? coreEnImg : coreImg));

const isModalOpen = ref(false);
const activeModalImg = ref(coreImg);
const activeCaption = ref(null);

const isCoreModalActive = computed(() => {
  return activeModalImg.value === coreImg || activeModalImg.value === coreEnImg;
});

const coreCaption = {
  km: 'គុណតម្លៃស្នូលទាំង ៩ ខាងលើនេះ នឹងប្រើជាមូលដ្ឋានសម្រាប់ការអប់រំ បណ្តុះបណ្តាល និងអភិវឌ្ឍបុគ្គល គូស្វាមីភរិយា គ្រួសារ និងសង្គម ឱ្យមានសុភមង្គល ភាពជោគជ័យ និងការរស់នៅប្រកបដោយគុណតម្លៃ ។',
  en: 'These above 9 core values will serve as a foundation for the education, training, and development of individuals, couples, families, and society, fostering happiness, success, and a life of true value.'
};

const sokadomCaption = {
  km: [
    'រស់នៅជាមួយគ្នាដោយសេចក្តីសុខ ការយោគយល់ និងការគោរពគ្នាទៅវិញទៅមក។',
    'ចេះស្តាប់ និងយល់ពីអារម្មណ៍របស់អ្នកដទៃ។',
    'ចេះសម្របសម្រួល និងដោះស្រាយជម្លោះដោយសន្តិវិធី។',
    'គោរពភាពខុសគ្នានៃគំនិត និងបុគ្គលិកលក្ខណៈ។',
    'បង្កើតបរិយាកាសល្អក្នុងគ្រួសារ កន្លែងធ្វើការ និងសង្គម។',
    '«សុខដុមរមនា កើតចេញពីការយោគយល់ និងការគោរពគ្នា»។'
  ],
  en: 'Living together in peace, with mutual understanding and respect. Listening to and understanding the feelings of others. Knowing how to compromise and resolve conflicts peacefully. Respecting differences in opinions and personalities. Creating a positive atmosphere within the family, the workplace, and society. "Harmony stems from mutual understanding and respect."'
};

const royalCaption = {
  km: [
    'ស្មោះត្រង់ ចេះរក្សាពាក្យសន្យា និងមានការទទួលខុសត្រូវចំពោះទំនាក់ទំនងក្នុងគ្រួសារ កន្លែងធ្វើការ និងសង្គម ។',
    'ស្មោះត្រង់ចំពោះដៃគូ គ្រួសារ និងអង្គភាព។',
    'គោរពការប្តេជ្ញាចិត្ត និងពាក្យសន្យា ។',
    'ចេះគាំទ្រគ្នាក្នុងគ្រាលំបាក និងគ្រាជោគជ័យ ។',
    'រក្សាទំនុកចិត្ត និងមិនក្បត់ការជឿទុកចិត្ត ។',
    '«ភក្តីភាព គឺជាស្ពាននៃទំនុកចិត្ត និងចំណងមិត្តភាពយូរអង្វែង» ។'
  ],
  en: 'Being honest, keeping promises, and acting responsibly regarding relationships within the family, the workplace, and society. Being faithful to one\'s partner, family, and organization. Honoring commitments and promises. Supporting one another through both hardships and successes. Maintaining confidence and never betraying trust. "Loyalty is the bridge to trust and enduring friendship."'
};

const virtueCaption = {
  km: [
    'បណ្តុះចិត្តល្អ មានមេត្តាករុណា សប្បុរសធម៌ និងចេះជួយអ្នកដទៃ ។',
    'ចេះចែករំលែក និងជួយអ្នកដែលត្រូវការជំនួយ ។',
    'មានការអត់ធ្មត់ សុភាពរាបសារ និងចេះអភ័យទោស ។',
    'ចេះដឹងគុណ និងតបស្នងសងគុណ ។',
    '«គុណធម៌ គឺជាសម្រស់នៃចិត្ត និងជាតម្លៃពិតរបស់មនុស្ស» ។'
  ],
  en: 'Cultivate a kind heart; possess compassion, generosity, and a willingness to help others. Share with and assist those in need. Practice patience, humility, and forgiveness. Show gratitude and reciprocate kindness. "Virtue is the beauty of the heart and the true worth of a person."'
};

const integrityCaption = {
  km: [
    'ប្រកាន់ខ្ជាប់នូវភាពត្រឹមត្រូវ និងភាពស្មោះត្រង់ ធ្វើអ្វីដែលត្រឹមត្រូវទោះបីជាគ្មានអ្នកណាមើលឃើញក៏ដោយ ។',
    'និយាយការពិត និងមិនបោកប្រាស់អ្នកដទៃ ។',
    'មានភាពស្មោះត្រង់ក្នុងការសម្រេចចិត្ត ។',
    'ទទួលស្គាល់កំហុស និងកែលម្អខ្លួនឯង ។',
    'មិនប្រើអំណាច ឬផលប្រយោជន៍ផ្ទាល់ខ្លួនដើម្បីធ្វើបាបអ្នកដទៃ ។',
    '«សុចរិតភាព គឺជាការធ្វើអ្វីដែលត្រឹមត្រូវទាំងពាក្យសម្តី និងសកម្មភាព» ។'
  ],
  en: 'Adhere to righteousness and honesty; do what is right even when no one is watching. Speak the truth and do not deceive others. Be honest in decision-making. Acknowledge mistakes and correct oneself. Do not abuse power or personal interests to mistreat others. "Integrity means doing what is right in both words and actions."'
};

const sochiCaption = {
  km: [
    'មានឫកពា សម្តី និងអាកប្បកិរិយាសមរម្យ ដែលបង្ហាញពីការគោរពអ្នកដទៃ ។',
    'ប្រើពាក្យសម្តីទន់ភ្លន់ និងមិនប្រើពាក្យប្រមាថ ។',
    'គោរពចាស់ទុំ ភ្ញៀវ មិត្តរួមការងារ និងសាធារណជន ។',
    'មានវិន័យក្នុងការស្លៀកពាក់ ការទទួលទាន និងការប្រាស្រ័យទាក់ទង ។',
    '«សុជីវធម៌ល្អ បង្ហាញពីការអប់រំ និងតម្លៃរបស់បុគ្គល» ។'
  ],
  en: 'Maintain appropriate demeanor, speech, and behavior that demonstrate respect for others. Use polite language and avoid insulting words. Show respect to elders, guests, colleagues, and the public. Observe proper standards regarding attire, dining etiquette, and communication. "Good civility reflects an individual\'s upbringing and personal values."'
};

const professionalismCaption = {
  km: [
    'បំពេញការងារដោយសមត្ថភាព វិន័យ ការទទួលខុសត្រូវ និងការប្តេជ្ញាចិត្តចំពោះគុណភាពការងារ ។',
    'មានចំណេះដឹង ជំនាញ និងសមត្ថភាពពិតប្រាកដ ។',
    'គោរពពេលវេលា កាតព្វកិច្ច និងស្តង់ដារការងារ ។',
    'ចេះធ្វើការជាក្រុម ដោះស្រាយបញ្ហា និងដឹកនាំប្រកបដោយប្រសិទ្ធភាព ។',
    'បន្តរៀនសូត្រ និងអភិវឌ្ឍខ្លួនឱ្យទាន់សម័យឌីជីថល ។',
    '«វិជ្ជាជីវៈខ្ពស់ បង្កើតទំនុកចិត្ត លទ្ធផលល្អ និងភាពជោគជ័យយូរអង្វែង» ។'
  ],
  en: 'Perform duties with competence, discipline, responsibility, and a commitment to quality. Possess genuine knowledge, skills, and capabilities. Adhere to schedules, obligations, and work standards. Demonstrate teamwork, problem-solving abilities, and effective leadership. Continuously learn and develop oneself to keep pace with the digital era. "High professionalism fosters trust, delivers excellent results, and ensures long-term success."'
};

const balanceCaption = {
  km: [
    'ដំណើរការការងារ និងការសម្រេចចិត្តមានភាពច្បាស់លាស់ បើកចំហ និងអាចពន្យល់បាន ។',
    'ផ្តល់ព័ត៌មានពិតប្រាកដ និងច្បាស់លាស់ ។',
    'បង្ហាញលក្ខខណ្ឌ គោលការណ៍ និងការទទួលខុសត្រូវឱ្យបានច្បាស់លាស់ ។',
    'សម្រេចចិត្តដោយយុត្តិធម៌ និងមានហេតុផល ។',
    'មានប្រព័ន្ធត្រួតពិនិត្យ និងទទួលខុសត្រូវចំពោះលទ្ធផល ។',
    '«តម្លាភាព បង្កើតទំនុកចិត្ត និងពង្រឹងភាពជឿជាក់» ។'
  ],
  en: 'Ensure work processes and decision-making are clear, open, and explainable. Provide accurate and clear information. Clearly articulate conditions, policies, and responsibilities. Make decisions fairly and based on sound reasoning. Maintain systems for oversight and accountability regarding outcomes. "Transparency builds trust and strengthens confidence."'
};

const wellBeingCaption = {
  km: [
    'លើកកម្ពស់សុខភាពផ្លូវកាយ ផ្លូវចិត្ត ទំនាក់ទំនងសង្គម និងគុណភាពជីវិត ។',
    'ថែរក្សាសុខភាពរាងកាយ និងផ្លូវចិត្ត ។',
    'ចេះគ្រប់គ្រងភាពតានតឹង និងរក្សាតុល្យភាពជីវិត ។',
    'បង្កើតទំនាក់ទំនងល្អក្នុងគ្រួសារ កន្លែងធ្វើការ និងសង្គម ។',
    'រៀបចំហិរញ្ញវត្ថុ ពេលវេលា និងបរិយាកាសរស់នៅឱ្យមានស្ថិរភាព ។',
    'លើកកម្ពស់សុវត្ថិភាព ការគាំទ្រគ្នា និងសុភមង្គលរួម ។',
    '«សុខុមាលភាពល្អ ជាមូលដ្ឋាននៃជីវិតមានសុភមង្គល និងផលិតភាពការងារខ្ពស់»'
  ],
  en: 'Promote physical and mental health, social connections, and quality of life. Maintain physical and mental health. Manage stress and maintain work-life balance. Foster positive relationships within the family, workplace, and society. Ensure stability in finances, time management, and living environment. Promote safety, mutual support, and shared happiness. "Good well-being is the foundation of a happy life and high work productivity."'
};

const openModal = (img, caption) => {
  activeModalImg.value = img;
  activeCaption.value = caption;
  isModalOpen.value = true;
};
</script>

<style scoped>
.core-main-card {
  padding: 30px 34px 38px;
  background: #ffffff;
  border-radius: var(--radius-md);
  border: none;
  box-shadow: 0 2px 12px rgba(0, 45, 92, 0.06);
}

.breadcrumb-trail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: #64748b;
  margin-bottom: 18px;
}

.breadcrumb-trail a {
  color: var(--primary-blue);
  font-weight: 600;
  text-decoration: none;
}

.crumb-sep {
  color: #cbd5e1;
}

.active-crumb {
  color: var(--accent-red);
  font-weight: 600;
}

.core-header-section {
  margin-bottom: 24px;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f0f7ff;
  color: var(--primary-blue);
  border: none;
  padding: 3px 10px;
  border-radius: 4px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}

.core-title {
  font-family: var(--font-khmer-title);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin: 0 0 6px 0;
  line-height: 1.35;
}

.core-subtitle {
  font-size: 0.92rem;
  color: #64748b;
  margin: 0 0 14px 0;
  line-height: 1.5;
}

.gold-divider {
  height: 2px;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212, 175, 55, 0.25) 75%, transparent 100%);
  width: 100%;
}

/* Image Showcase */
.core-image-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.core-image-frame {
  position: relative;
  width: 100%;
  max-width: 900px;
  border-radius: 16px;
  overflow: hidden;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  cursor: pointer;
  box-shadow: 0 4px 20px rgba(0, 45, 92, 0.06);
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
  display: flex;
  justify-content: center;
  align-items: center;
}

.core-image-frame:hover {
  transform: translateY(-2px);
  border-color: #93c5fd;
  box-shadow: 0 12px 30px rgba(8, 59, 102, 0.12);
}

.core-showcase-img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: contain;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.core-image-frame:hover .core-showcase-img {
  transform: scale(1.015);
}

/* Hover Action Pill */
.image-hover-action {
  position: absolute;
  bottom: 20px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(8, 59, 102, 0.9);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: #ffffff;
  padding: 8px 20px;
  border-radius: 30px;
  font-size: 0.88rem;
  font-weight: 600;
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.25);
  opacity: 0;
  transform: translateY(8px);
  transition: all 0.25s ease;
  pointer-events: none;
}

.core-image-frame:hover .image-hover-action {
  opacity: 1;
  transform: translateY(0);
}

/* Text under image (Plain) */
.core-values-desc {
  margin-top: 18px;
  max-width: 900px;
  margin-left: auto;
  margin-right: auto;
  font-size: 1rem;
  line-height: 1.85;
  color: #334155;
  text-align: left;
}

.core-values-desc p {
  margin: 0;
  line-height: 1.85;
}

.desc-line {
  margin-bottom: 4px;
}

.desc-line:last-child {
  margin-bottom: 0;
}

.core-section-spacer {
  height: 48px;
}

.portrait-frame {
  max-width: 680px;
}

/* Lightbox Modal */
.image-modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 20px;
}

.modal-content-wrapper {
  position: relative;
  max-width: 95vw;
  max-height: 94vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.modal-full-img {
  max-width: 100%;
  max-height: 78vh;
  object-fit: contain;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
}

.modal-caption-text {
  margin-top: 14px;
  color: #f1f5f9;
  font-size: 0.95rem;
  line-height: 1.6;
  text-align: center;
  max-width: 900px;
}

.modal-desc-line {
  margin-bottom: 3px;
}

.modal-desc-line:last-child {
  margin-bottom: 0;
}

.modal-close-btn {
  position: absolute;
  top: -16px;
  right: -16px;
  background: #ffffff;
  color: #1e293b;
  border: none;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  transition: transform 0.2s ease, background 0.2s ease;
  z-index: 10;
}

.modal-close-btn:hover {
  transform: scale(1.1);
  background: #f1f5f9;
}

/* Transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 768px) {
  .core-main-card {
    padding: 20px 16px 28px;
  }
  .modal-close-btn {
    top: -10px;
    right: -10px;
  }
  .core-section-spacer {
    height: 32px;
  }
  .core-values-desc {
    font-size: 0.92rem;
    line-height: 1.7;
  }
  .modal-caption-text {
    font-size: 0.85rem;
  }
}
</style>

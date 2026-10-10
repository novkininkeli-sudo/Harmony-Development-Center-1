<template>
  <div v-if="isModalOpen" class="modal-backdrop" @click.self="closeModal">
    <div class="modal-card">
      <div class="modal-header">
        <div class="modal-title-wrap">
          <span class="modal-badge">{{ getCategoryLabel }}</span>
          <h3>{{ selectedItemForModal?.title || (lang === 'km' ? 'ទម្រង់ចុះឈ្មោះ / ស្នើសុំសេវា' : 'Application / Inquiry Form') }}</h3>
        </div>
        <button class="modal-close-btn" @click="closeModal">
          <X size="20" />
        </button>
      </div>

      <div class="modal-body">
        <div v-if="submitted" class="success-message-box">
          <CheckCircle2 size="48" class="success-icon" />
          <h4>{{ lang === 'km' ? 'ទទួលបានពាក្យស្នើសុំជោគជ័យ!' : 'Application Submitted Successfully!' }}</h4>
          <p>{{ lang === 'km' ? 'ក្រុមការងារ HDC នឹងទាក់ទងមកលោកអ្នកក្នុងរយៈពេល ២៤ ម៉ោង។ សូមអរគុណ!' : 'Our HDC team will contact you within 24 hours. Thank you!' }}</p>
          <button @click="resetAndClose" class="submit-btn" style="margin-top: 16px;">
            {{ lang === 'km' ? 'បិទបង្អួច' : 'Close' }}
          </button>
        </div>

        <form v-else @submit.prevent="handleSubmit" class="inquiry-form">
          <p class="form-desc">
            {{ lang === 'km' 
              ? 'សូមបំពេញព័ត៌មានខាងក្រោមដោយស្មោះត្រង់។ រាល់ព័ត៌មានរបស់លោកអ្នកត្រូវបានរក្សាជាការសម្ងាត់ខ្ពស់បំផុត។' 
              : 'Please fill out your details honestly. All your personal information is kept strictly confidential.' 
            }}
          </p>

          <div class="form-row">
            <div class="form-group">
              <label>{{ lang === 'km' ? 'គោត្តនាម និងនាម' : 'Full Name' }} *</label>
              <input type="text" v-model="formData.fullName" required :placeholder="lang === 'km' ? 'ឧ. សុខ ចាន់ដារ៉ា' : 'e.g. John Doe'" />
            </div>
            <div class="form-group">
              <label>{{ lang === 'km' ? 'លេខទូរស័ព្ទ' : 'Phone Number' }} *</label>
              <input type="tel" v-model="formData.phone" required :placeholder="lang === 'km' ? 'ឧ. 012 345 678' : 'e.g. 012 345 678'" />
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label>{{ lang === 'km' ? 'អ៊ីមែល' : 'Email Address' }}</label>
              <input type="email" v-model="formData.email" placeholder="example@domain.com" />
            </div>
            <div class="form-group">
              <label>{{ lang === 'km' ? 'សេវាកម្ម / កម្មវិធីដែលចាប់អារម្មណ៍' : 'Interested Program' }} *</label>
              <select v-model="formData.program" required>
                <option value="counselling">{{ lang === 'km' ? 'ការប្រឹក្សាយោបល់ (Counselling)' : 'Counselling' }}</option>
                <option value="matchmaking">{{ lang === 'km' ? 'ការផ្គូផ្គងដៃគូ (Matchmaking)' : 'Matchmaking' }}</option>
                <option value="kou-prengpret">{{ lang === 'km' ? 'សមាជិកគូព្រេងព្រឹទ្ធ (Kou PrenGPret)' : 'Kou PrenGPret Membership' }}</option>
                <option value="micro-wedding">{{ lang === 'km' ? 'កញ្ចប់ Micro Wedding' : 'Micro Wedding Package' }}</option>
                <option value="transforming-life">{{ lang === 'km' ? 'កញ្ចប់ Transforming Life' : 'Transforming Life' }}</option>
                <option value="parenting">{{ lang === 'km' ? 'កញ្ចប់ Parenting (ភាពជាឪពុកម្តាយ)' : 'Parenting Program' }}</option>
                <option value="recruitment">{{ lang === 'km' ? 'ការជ្រើសរើសបុគ្គលិក (Recruitment)' : 'Recruitment Services' }}</option>
                <option value="merchandise">{{ lang === 'km' ? 'ទិញសម្ភារ HDC Merchandise' : 'HDC Merchandise Order' }}</option>
              </select>
            </div>
          </div>

          <div class="form-group">
            <label>{{ lang === 'km' ? 'សារ ឬសំណូមពរបន្ថែម' : 'Additional Message / Notes' }}</label>
            <textarea rows="3" v-model="formData.message" :placeholder="lang === 'km' ? 'សូមបញ្ជាក់ពីតម្រូវការ ឬពេលវេលាដែលលោកអ្នកងាយស្រួល...' : 'Please specify your needs or preferred consultation time...'"></textarea>
          </div>

          <div class="form-actions">
            <button type="button" @click="closeModal" class="cancel-btn">
              {{ lang === 'km' ? 'ថយក្រោយ' : 'Cancel' }}
            </button>
            <button type="submit" class="submit-btn">
              <Send size="14" />
              <span>{{ lang === 'km' ? 'ផ្ញើសំណើឥឡូវនេះ' : 'Submit Application' }}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import { X, CheckCircle2, Send } from 'lucide-vue-next';

const { isModalOpen, selectedItemForModal, closeModal, lang } = useLanguage();

const submitted = ref(false);
const formData = ref({
  fullName: '',
  phone: '',
  email: '',
  program: 'counselling',
  message: '',
});

watch(selectedItemForModal, (newItem) => {
  if (newItem?.type) {
    formData.value.program = newItem.type;
  }
});

const getCategoryLabel = computed(() => {
  if (selectedItemForModal.value?.type === 'counselling') return 'Counselling';
  if (selectedItemForModal.value?.type === 'matchmaking') return 'Matchmaking';
  if (selectedItemForModal.value?.type === 'kou-prengpret') return 'Kou PrenGPret';
  if (selectedItemForModal.value?.type === 'merchandise') return 'Merchandise';
  return 'Official Inquiry';
});

const handleSubmit = () => {
  submitted.value = true;
};

const resetAndClose = () => {
  submitted.value = false;
  formData.value = {
    fullName: '',
    phone: '',
    email: '',
    program: 'counselling',
    message: '',
  };
  closeModal();
};
</script>

<style scoped>
.modal-title-wrap {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.modal-badge {
  font-size: 0.7rem;
  background: var(--primary-light);
  color: #fff;
  padding: 2px 8px;
  border-radius: 3px;
  width: fit-content;
  font-weight: 600;
  text-transform: uppercase;
}

.modal-close-btn {
  color: var(--text-muted);
  padding: 4px;
  border-radius: 4px;
  transition: all 0.2s ease;
}

.modal-close-btn:hover {
  background: #f1f5f9;
  color: var(--text-main);
}

.inquiry-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.form-desc {
  font-size: 0.92rem;
  color: var(--text-muted);
  background: #f8fafc;
  padding: 12px;
  border-radius: var(--radius-sm);
  border-left: 3px solid var(--accent-gold);
  line-height: 1.6;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.form-group label {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-main);
}

.form-group input,
.form-group select,
.form-group textarea {
  padding: 9px 12px;
  border: 1px solid #cbd5e1;
  border-radius: var(--radius-sm);
  font-family: inherit;
  font-size: 0.92rem;
  outline: none;
  transition: border-color 0.2s ease;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: var(--primary-blue);
  box-shadow: 0 0 0 2px rgba(8, 59, 102, 0.1);
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 10px;
}

.cancel-btn {
  padding: 9px 18px;
  border: 1px solid #cbd5e1;
  border-radius: var(--radius-sm);
  font-size: 0.92rem;
  color: var(--text-muted);
}

.cancel-btn:hover {
  background: #f1f5f9;
}

.submit-btn {
  background: var(--primary-blue);
  color: #fff;
  padding: 9px 20px;
  border-radius: var(--radius-sm);
  font-size: 0.92rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: background-color 0.2s ease;
}

.submit-btn:hover {
  background: var(--primary-light);
}

.success-message-box {
  text-align: center;
  padding: 24px;
}

.success-icon {
  color: #16a34a;
  margin-bottom: 12px;
}

.success-message-box h4 {
  color: var(--primary-blue);
  font-size: 1.2rem;
  margin-bottom: 8px;
}

.success-message-box p {
  font-size: 0.95rem;
  color: var(--text-muted);
  line-height: 1.6;
}

@media (max-width: 576px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>

import { ref, computed } from "vue";
import { siteData } from "../data/siteData";

const currentLang = ref("km"); // Default to Khmer
const searchQuery = ref("");
const selectedItemForModal = ref(null);
const isModalOpen = ref(false);

export function useLanguage() {
  const setLanguage = (lang) => {
    currentLang.value = lang;
    localStorage.setItem("hdc_lang", lang);
    document.documentElement.lang = lang;
  };

  const toggleLanguage = () => {
    setLanguage(currentLang.value === "km" ? "en" : "km");
  };

  const t = computed(() => siteData[currentLang.value] || siteData.km);
  const lang = computed(() => currentLang.value);

  // Initialize from storage if exists
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem("hdc_lang");
    if (saved && (saved === "km" || saved === "en")) {
      currentLang.value = saved;
      document.documentElement.lang = saved;
    }
  }

  const openInquiryModal = (item) => {
    selectedItemForModal.value = item;
    isModalOpen.value = true;
  };

  const closeModal = () => {
    isModalOpen.value = false;
    selectedItemForModal.value = null;
  };

  return {
    lang,
    setLanguage,
    toggleLanguage,
    t,
    searchQuery,
    selectedItemForModal,
    isModalOpen,
    openInquiryModal,
    closeModal,
  };
}

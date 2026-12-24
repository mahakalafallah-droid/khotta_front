import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useUiStore = defineStore('ui', () => {
  const isDarkMode = ref(localStorage.getItem('horouf_dark') === 'true');
  const fontSize = ref(localStorage.getItem('horouf_font_size') || 'normal'); // normal, large, xlarge
  const isCartDrawerOpen = ref(false);
  const activeToast = ref(null);

  function toggleDarkMode() {
    isDarkMode.value = !isDarkMode.value;
    localStorage.setItem('horouf_dark', isDarkMode.value);
    applyTheme();
  }

  function setFontSize(size) {
    fontSize.value = size;
    localStorage.setItem('horouf_font_size', size);
    applyFontSize();
  }

  function applyTheme() {
    if (isDarkMode.value) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  function applyFontSize() {
    document.documentElement.classList.remove('font-normal', 'font-large', 'font-xlarge');
    document.documentElement.classList.add(`font-${fontSize.value}`);
  }

  function showToast(message, type = 'info') {
    activeToast.value = { message, type, id: Date.now() };
    setTimeout(() => {
      activeToast.value = null;
    }, 3500);
  }

  return {
    isDarkMode,
    fontSize,
    isCartDrawerOpen,
    activeToast,
    toggleDarkMode,
    setFontSize,
    applyTheme,
    applyFontSize,
    showToast
  };
});
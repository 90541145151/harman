// Get references to selectors
const bgColorSelect = document.getElementById('bg-color');
const fontSizeSelect = document.getElementById('font-size');
const fontFamilySelect = document.getElementById('font-family');

// Apply saved preferences or defaults on page load
function applyPreferences() {
  const bgColor = localStorage.getItem('bgColor') || 'white';
  const fontSize = localStorage.getItem('fontSize') || '16px';
  const fontFamily = localStorage.getItem('fontFamily') || 'Arial, sans-serif';

  document.body.style.backgroundColor = bgColor;
  document.body.style.fontSize = fontSize;
  document.body.style.fontFamily = fontFamily;

  bgColorSelect.value = bgColor;
  fontSizeSelect.value = fontSize;
  fontFamilySelect.value = fontFamily;
}

// Save a single preference in localStorage
function savePreference(key, value) {
  localStorage.setItem(key, value);
}

// Event listeners for changes
bgColorSelect.addEventListener('change', (e) => {
  const value = e.target.value;
  document.body.style.backgroundColor = value;
  savePreference('bgColor', value);
});

fontSizeSelect.addEventListener('change', (e) => {
  const value = e.target.value;
  document.body.style.fontSize = value;
  savePreference('fontSize', value);
});

fontFamilySelect.addEventListener('change', (e) => {
  const value = e.target.value;
  document.body.style.fontFamily = value;
  savePreference('fontFamily', value);
});

// Initialize preferences on DOM load
window.addEventListener('DOMContentLoaded', applyPreferences);

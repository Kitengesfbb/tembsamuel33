var button = document.getElementById('lang');
var root = document.documentElement;
var savedLanguage = localStorage.getItem('portfolio-language');

function setLanguage(language) {
  root.lang = language;
  button.textContent = language === 'fr' ? 'EN' : 'FR';
  button.setAttribute('aria-label', language === 'fr' ? 'Switch to English' : 'Passer en français');
  document.title = language === 'fr'
    ? 'Temba Samuel, ingénieur informaticien'
    : 'Temba Samuel, Computer Engineer';
  localStorage.setItem('portfolio-language', language);
}

setLanguage(savedLanguage === 'en' ? 'en' : 'fr');

button.addEventListener('click', function () {
  setLanguage(root.lang === 'fr' ? 'en' : 'fr');
});

document.getElementById('year').textContent = new Date().getFullYear();

var themeButton = document.getElementById('theme');
var savedTheme = localStorage.getItem('portfolio-theme');

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  var isLight = theme === 'light';
  themeButton.setAttribute('aria-label', isLight ? 'Activer le thème sombre' : 'Activer le thème clair');
  themeButton.setAttribute('title', isLight ? 'Thème sombre' : 'Thème clair');
  localStorage.setItem('portfolio-theme', theme);
}

setTheme(savedTheme === 'light' ? 'light' : 'dark');

themeButton.addEventListener('click', function () {
  setTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light');
});

(function () {
  var STORAGE_KEY = 'finny_web_lang';

  function detectInitialLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'es' || saved === 'en') return saved;
    } catch (e) {}
    var navLang = (navigator.language || navigator.userLanguage || 'es').toLowerCase();
    return navLang.indexOf('en') === 0 ? 'en' : 'es';
  }

  function applyLanguage(lang) {
    var safeLang = lang === 'en' ? 'en' : 'es';
    document.documentElement.setAttribute('lang', safeLang);

    try {
      localStorage.setItem(STORAGE_KEY, safeLang);
    } catch (e) {}

    var titleEl = document.querySelector('title[data-es][data-en]');
    if (titleEl) {
      document.title = safeLang === 'en' ? titleEl.getAttribute('data-en') : titleEl.getAttribute('data-es');
    }

    var textNodes = document.querySelectorAll('[data-es][data-en]');
    for (var i = 0; i < textNodes.length; i++) {
      var el = textNodes[i];
      if (el.tagName === 'TITLE') continue;
      el.textContent = safeLang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-es');
    }

    var htmlNodes = document.querySelectorAll('[data-html-es][data-html-en]');
    for (var j = 0; j < htmlNodes.length; j++) {
      var hel = htmlNodes[j];
      hel.innerHTML = safeLang === 'en' ? hel.getAttribute('data-html-en') : hel.getAttribute('data-html-es');
    }

    var langButtons = document.querySelectorAll('[data-set-lang]');
    for (var k = 0; k < langButtons.length; k++) {
      var btn = langButtons[k];
      var isActive = btn.getAttribute('data-set-lang') === safeLang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    }
  }

  function initMenu() {
    var toggle = document.getElementById('menuToggle');
    var nav = document.getElementById('mobileNav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function initLangButtons() {
    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLanguage(btn.getAttribute('data-set-lang'));
      });
    });
  }

  applyLanguage(detectInitialLang());
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initMenu();
      initLangButtons();
      applyLanguage(detectInitialLang());
    });
  } else {
    initMenu();
    initLangButtons();
  }
})();

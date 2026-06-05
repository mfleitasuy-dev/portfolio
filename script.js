/* =========================================================
   Portfolio — Michael Fleitas
   JS vanilla: tema, idioma, scroll-reveal.
   Sin dependencias externas.
   ========================================================= */

(function () {
  'use strict';

  const root = document.documentElement;
  const STORAGE_THEME = 'mf-theme';
  const STORAGE_LANG = 'mf-lang';

  /* ---------- 1. TEMA (claro/oscuro) ---------- */
  // Dark por defecto; respeta lo guardado en localStorage.
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_THEME, theme);
  }
  const savedTheme = localStorage.getItem(STORAGE_THEME) || 'dark';
  applyTheme(savedTheme);

  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  /* ---------- 2. IDIOMA (ES/EN) ---------- */
  // Recorre todos los nodos con data-es/data-en y cambia el texto.
  const i18nNodes = document.querySelectorAll('[data-es][data-en]');

  function applyLang(lang) {
    i18nNodes.forEach(function (node) {
      const value = node.getAttribute('data-' + lang);
      if (value !== null) node.textContent = value;
    });
    root.setAttribute('lang', lang);
    localStorage.setItem(STORAGE_LANG, lang);

    // El botón muestra el idioma AL QUE se puede cambiar.
    const label = document.querySelector('.lang-label');
    if (label) label.textContent = lang === 'es' ? 'EN' : 'ES';
  }

  const savedLang = localStorage.getItem(STORAGE_LANG) || 'es';
  applyLang(savedLang);

  const langToggle = document.getElementById('lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', function () {
      const next = root.getAttribute('lang') === 'es' ? 'en' : 'es';
      applyLang(next);
    });
  }

  /* ---------- 3. SCROLL-REVEAL ---------- */
  // Aparición suave de secciones al entrar en viewport.
  const reveals = document.querySelectorAll('.reveal');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    const observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- 4. SMOOTH SCROLL para anclas internas ---------- */
  // (CSS ya define scroll-behavior; este fallback maneja foco accesible)
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      const id = link.getAttribute('href');
      if (id.length <= 1) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      // Mueve el foco al destino para usuarios de teclado.
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });
})();

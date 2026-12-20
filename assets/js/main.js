(function () {
  'use strict';

  // Год в футере
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Цели аналитики: клики по телефону, Viber, Telegram, почте.
  // Счётчики Метрики и GA4 подключены один раз в _includes/head.html.
  var YM_ID = 113988087;

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-goal]');
    if (!el) return;
    var goal = el.getAttribute('data-goal');
    try {
      if (typeof window.ym === 'function' && YM_ID) window.ym(YM_ID, 'reachGoal', goal);
      if (typeof window.gtag === 'function') window.gtag('event', goal, { event_category: 'contact' });
    } catch (err) { /* аналитика не должна ломать сайт */ }
  });

  // Бургер-меню
  var burger = document.querySelector('.burger');
  var mobileNav = document.querySelector('.mobile-nav');
  if (burger && mobileNav) {
    var menuOpen = false;
    var scrollThreshold = 100;
    var ticking = false;

    function setMenu(open) {
      menuOpen = open;
      burger.setAttribute('aria-expanded', String(menuOpen));
      mobileNav.hidden = !menuOpen;
    }

    burger.addEventListener('click', function () {
      setMenu(!menuOpen);
    });

    // Закрыть при клике на ссылку
    mobileNav.addEventListener('click', function () {
      setMenu(false);
    });

    // Закрыть по Escape
    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Escape' || e.key === 'Esc') && menuOpen) {
        setMenu(false);
        burger.focus();
      }
    });

    // Сбросить при ресайзе выше 900px
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900 && menuOpen) setMenu(false);
    });

    // Мобильное меню появляется при прокрутке вниз
    function updateMobileNavVisibility() {
      if (window.scrollY > scrollThreshold) {
        mobileNav.hidden = !menuOpen;
      } else {
        setMenu(false);
      }
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(updateMobileNavVisibility);
        ticking = true;
      }
    });
  }

  // Фильтр и поиск по базе знаний: категории data-filter + текстовый поиск
  var filterBar = document.querySelector('[data-filter-bar]');
  var filterList = document.querySelector('[data-filter-list]');
  var searchInput = document.querySelector('[data-kb-search]');
  var filterCount = document.querySelector('[data-filter-count]');
  var filterEmpty = document.querySelector('[data-filter-empty]');
  if (filterBar && filterList) {
    var activeFilter = 'all';
    var filterButtons = filterBar.querySelectorAll('[data-filter]');
    var filterCards = filterList.querySelectorAll('[data-cat]');

    function applyFilters() {
      var query = searchInput ? searchInput.value.trim().toLowerCase() : '';
      var visible = 0;

      Array.prototype.forEach.call(filterCards, function (card) {
        var cats = ' ' + (card.getAttribute('data-cat') || '').replace(/\s+/g, ' ').trim() + ' ';
        var catMatch = activeFilter === 'all' || cats.indexOf(' ' + activeFilter + ' ') !== -1;
        var textMatch = !query || (card.textContent || '').toLowerCase().indexOf(query) !== -1;
        var show = catMatch && textMatch;
        card.classList.toggle('is-hidden', !show);
        if (show) visible++;
      });

      if (filterCount) filterCount.textContent = 'Показано материалов: ' + visible;
      if (filterEmpty) filterEmpty.classList.toggle('is-hidden', visible !== 0);
    }

    filterBar.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-filter]');
      if (!btn) return;
      activeFilter = btn.getAttribute('data-filter');

      Array.prototype.forEach.call(filterButtons, function (b) {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      applyFilters();
    });

    if (searchInput) {
      searchInput.addEventListener('input', applyFilters);
      searchInput.addEventListener('search', applyFilters);
    }
  }
})();

// ============================================================================
// YUSEA — small progressive enhancements (no dependencies)
// Semua yang bisa diubah ada di blok yang ditandai [EDITABLE].
// ============================================================================
(function () {
  'use strict';

  var reduceMotion = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

  // --------------------------------------------------------------------------
  // 1. MOBILE MENU (hamburger)
  // --------------------------------------------------------------------------
  var toggle = document.querySelector('[data-menu-open]');
  var menu = document.getElementById('mobile-menu');
  var close = document.querySelector('[data-menu-close]');

  function setOpen(open) {
    if (!menu) return;
    menu.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (toggle) toggle.setAttribute('aria-expanded', String(open));
    if (open && close) close.focus();
    if (!open && toggle) toggle.focus();
  }

  if (toggle) toggle.addEventListener('click', function () { setOpen(true); });
  if (close) close.addEventListener('click', function () { setOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });

  // --------------------------------------------------------------------------
  // 2. STICKY HEADER
  // Di atas halaman: transparan di atas foto hero.
  // Setelah discroll: putih (class .is-scrolled diatur di style.css).
  // [EDITABLE] Ubah angka 8 di bawah kalau mau header berubah lebih cepat/lambat.
  // --------------------------------------------------------------------------
  var header = document.querySelector('.site-header');
  if (header) {
    var headerTicking = false;
    var updateHeader = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
      headerTicking = false;
    };
    window.addEventListener('scroll', function () {
      if (!headerTicking) {
        headerTicking = true;
        window.requestAnimationFrame(updateHeader);
      }
    }, { passive: true });
    updateHeader();
  }

  // --------------------------------------------------------------------------
  // 3. SECTION TABS
  // - Menandai tab yang sedang terlihat (IntersectionObserver).
  // - Di mobile, tab jadi satu tombol yang membuka daftar section (tanpa geser).
  // --------------------------------------------------------------------------
  var tabsNav = document.querySelector('.tabs');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs a[href^="#"]'));
  var tabsToggle = tabsNav && tabsNav.querySelector('[data-tabs-toggle]');
  var tabsList = tabsNav && tabsNav.querySelector('[data-tabs-list]');
  var tabsCurrent = tabsNav && tabsNav.querySelector('[data-tabs-current]');

  function setTabsOpen(open) {
    if (!tabsNav || !tabsToggle) return;
    tabsNav.classList.toggle('is-open', open);
    tabsToggle.setAttribute('aria-expanded', String(open));
  }

  if (tabsNav && tabsToggle && tabsList) {
    // Class ini menyalakan desain tombol; tanpa JS tab tetap bisa digeser.
    tabsNav.classList.add('is-enhanced');
    tabsToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      setTabsOpen(!tabsNav.classList.contains('is-open'));
    });
    tabsList.addEventListener('click', function (e) {
      if (e.target.closest('a')) setTabsOpen(false);
    });
    document.addEventListener('click', function (e) {
      if (!tabsNav.contains(e.target)) setTabsOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setTabsOpen(false);
    });
  }

  if (tabs.length && 'IntersectionObserver' in window) {
    var byId = {};
    tabs.forEach(function (t) {
      var id = t.getAttribute('href').slice(1);
      byId[id] = t;
    });

    var setActiveTab = function (active) {
      tabs.forEach(function (t) { t.classList.remove('is-active'); });
      active.classList.add('is-active');
      if (tabsCurrent) tabsCurrent.textContent = active.textContent.trim();
    };

    // Label tombol mobile mengikuti tab pertama saat halaman dibuka.
    var initialTab = tabsNav && tabsNav.querySelector('.tabs__list .is-active');
    if (initialTab && tabsCurrent) tabsCurrent.textContent = initialTab.textContent.trim();

    var tabObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var active = byId[entry.target.id];
        if (!active) return;
        setActiveTab(active);
        // Geser tab aktif ke tengah hanya di baris horizontal (desktop).
        if (tabsList && tabsList.scrollWidth > tabsList.clientWidth) {
          active.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });

    Object.keys(byId).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) tabObserver.observe(el);
    });
  }

  // --------------------------------------------------------------------------
  // 4. ARCHIVE FILTER CHIPS (Knowledge Portal)
  // --------------------------------------------------------------------------
  var chips = document.querySelectorAll('[data-filter]');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.getAttribute('data-filter');
      chips.forEach(function (c) {
        c.classList.toggle('is-active', c === chip);
        c.setAttribute('aria-pressed', String(c === chip));
      });
      document.querySelectorAll('[data-type]').forEach(function (row) {
        row.hidden = !(f === 'all' || row.getAttribute('data-type') === f);
      });
    });
  });

  // --------------------------------------------------------------------------
  // 5. SCROLL REVEAL — blok konten naik pelan dari bawah saat masuk layar.
  // [EDITABLE] Angka 80 = jeda antar blok (ms). Animasi mulai begitu bagian
  // atas blok masuk layar (threshold 0.01).
  // --------------------------------------------------------------------------
  if (!reduceMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('has-reveal');

    // Hanya blok besar (bukan setiap kartu) supaya animasinya tenang.
    var revealNodes = document.querySelectorAll([
      '.section > .container > *',
      '.banner .container > *',
      '.chapter-detail',
      '.program-feature',
      '.event-more'
    ].join(','));

    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.01, rootMargin: '0px 0px -6% 0px' });

    revealNodes.forEach(function (node) {
      // Lewati elemen yang sudah ada di dalam blok reveal lain.
      if (node.parentElement && node.parentElement.closest('.reveal')) return;
      node.classList.add('reveal');
      var siblings = node.parentElement
        ? Array.prototype.filter.call(node.parentElement.children, function (el) {
            return el.classList.contains('reveal');
          })
        : [node];
      var index = siblings.indexOf(node);
      node.style.setProperty('--reveal-delay', Math.min(index, 4) * 80 + 'ms');
      revealObserver.observe(node);
    });
  }

  // --------------------------------------------------------------------------
  // 6. ANGKA STATISTIK — count-up saat blok angka masuk layar.
  // [EDITABLE] 1300 = durasi animasi (ms). Angka target diambil otomatis dari
  // teks di HTML, misal "1000+" -> menghitung 0..1000 lalu menambah "+".
  // --------------------------------------------------------------------------
  var counters = document.querySelectorAll('.stat__value');
  if (counters.length && !reduceMotion && 'IntersectionObserver' in window) {
    var countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        countObserver.unobserve(entry.target);
        animateCount(entry.target);
      });
    }, { threshold: 0.4 });

    counters.forEach(function (el) { countObserver.observe(el); });
  }

  function animateCount(el) {
    var raw = (el.textContent || '').trim();
    var match = raw.match(/^([\d.,]+)(.*)$/);
    if (!match) return;

    var target = parseFloat(match[1].replace(/[.,]/g, ''));
    if (!isFinite(target)) return;

    var suffix = match[2] || '';
    var duration = 1300;
    var startTime = null;

    el.setAttribute('aria-label', raw);

    function frame(now) {
      if (startTime === null) startTime = now;
      var progress = Math.min((now - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) {
        window.requestAnimationFrame(frame);
      } else {
        el.textContent = raw; // pastikan nilai akhir sama persis dengan HTML
      }
    }

    window.requestAnimationFrame(frame);
  }
})();

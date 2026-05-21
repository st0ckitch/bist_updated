/* BIST.ge redesign — tasks 6-8
   - Injects the simplified header CTAs (Book a Tour + Inquire)
   - Animates stat numbers on scroll into view
   - Reveals .rd-reveal elements on scroll                                  */

(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  /* ---------- Build base path (works from / and from /subpage/) ---------- */
  function basePath() {
    var path = window.location.pathname.replace(/\/index\.html$/, '/');
    var segments = path.split('/').filter(Boolean);
    if (window.location.hostname.match(/\.github\.io$/i) && segments.length > 0) {
      segments.shift();
    }
    var depth = segments.length;
    if (depth <= 0) return '';
    return '../'.repeat(depth);
  }

  /* ---------- Inline primary nav with hover dropdowns ---------- */
  function injectPrimaryNav() {
    var header = document.querySelector('header.bga_header');
    if (!header || header.querySelector('.rd-primary-nav')) return;

    var b = basePath();
    var items = [
      { label: 'About', href: b + 'about-us/index.html', children: [
        { label: 'Overview',                   href: b + 'about-us/index.html' },
        { label: 'Welcome from the Principal', href: b + 'welcome-from-the-principal/index.html' },
        { label: 'Philosophy & Values',        href: b + 'philosophy-and-values/index.html' },
        { label: 'Leadership Team',            href: b + 'our-team/index.html' },
        { label: 'Staff',                      href: b + 'staff/index.html' },
        { label: 'University Destinations',    href: b + 'destinations/index.html' },
        { label: 'Policies',                   href: b + 'policies/index.html' }
      ]},
      { label: 'Academics', href: b + 'programmes/index.html', children: [
        { label: 'All Programmes',             href: b + 'programmes/index.html' },
        { label: 'Early Years',                href: b + 'early-years/index.html' },
        { label: 'Primary (KS 1 & 2)',         href: b + 'primary-ks12/index.html' },
        { label: 'Lower Secondary (KS 3)',     href: b + 'secondary-ks3/index.html' },
        { label: 'Upper Secondary (IGCSE)',    href: b + 'secondaryks4/index.html' },
        { label: 'Sixth Form',                 href: b + 'sixth-form/index.html' },
        { label: 'Assessment',                 href: b + 'assessment/index.html' },
        { label: 'EAL Support',                href: b + 'eal-support/index.html' }
      ]},
      { label: 'Beyond', href: b + 'beyond-the-classroom/index.html', children: [
        { label: 'Overview',                   href: b + 'beyond-the-classroom/index.html' },
        { label: 'Extra-Curricular Activities',href: b + 'extra-curricular-activities/index.html' },
        { label: 'School Trips',               href: b + 'school-trips/index.html' },
        { label: 'School Events',              href: b + 'school-events/index.html' },
        { label: 'Outdoor Learning',           href: b + 'outdoor-learning/index.html' },
        { label: 'International Award',        href: b + 'internationalaward/index.html' }
      ]},
      { label: 'Admissions', href: b + 'admissions/index.html', children: [
        { label: 'Admissions Overview',        href: b + 'admissions/index.html' },
        { label: 'How to Apply',               href: b + 'how-to-apply/index.html' },
        { label: 'Frequently Asked Questions', href: b + 'frequently-asked-questions/index.html' },
        { label: 'Open Days',                  href: b + 'open-days-at-bist/index.html' },
        { label: 'Scholarship Programme',      href: b + 'scholarship-programme-2026/index.html' },
        { label: 'School Bus Service',         href: b + 'bist-school-bus-service/index.html' }
      ]},
      { label: 'Sixth Form',  href: b + 'sixth-form/index.html' },
      { label: 'Journal', href: b + 'news/index.html', children: [
        { label: 'News',                       href: b + 'news/index.html' },
        { label: 'Gallery',                    href: b + 'gallery/index.html' },
        { label: 'Newsletter',                 href: b + 'newsletter/index.html' },
        { label: 'Social Media',               href: b + 'social-media/index.html' }
      ]},
      { label: 'Career',      href: b + 'career/index.html' }
    ];

    var nav = document.createElement('nav');
    nav.className = 'rd-primary-nav';
    nav.setAttribute('aria-label', 'Primary');

    items.forEach(function (item) {
      var hasChildren = item.children && item.children.length;
      var li = document.createElement('div');
      li.className = 'rd-nav__item' + (hasChildren ? ' rd-nav__item--has-children' : '');

      var link = document.createElement('a');
      link.className = 'rd-nav__link';
      link.href = item.href;
      link.textContent = item.label;
      if (hasChildren) {
        var caret = document.createElement('span');
        caret.className = 'rd-nav__caret';
        caret.setAttribute('aria-hidden', 'true');
        link.appendChild(caret);
        link.setAttribute('aria-haspopup', 'true');
        link.setAttribute('aria-expanded', 'false');
      }
      li.appendChild(link);

      if (hasChildren) {
        var panel = document.createElement('div');
        panel.className = 'rd-nav__dropdown';
        var ul = document.createElement('ul');
        item.children.forEach(function (c) {
          var subLi = document.createElement('li');
          var a = document.createElement('a');
          a.href = c.href;
          a.textContent = c.label;
          subLi.appendChild(a);
          ul.appendChild(subLi);
        });
        panel.appendChild(ul);
        li.appendChild(panel);
      }

      nav.appendChild(li);
    });

    // Insert after the logo section so the nav sits in the center.
    var logo = header.querySelector('.logo-section');
    if (logo && logo.nextSibling) {
      header.insertBefore(nav, logo.nextSibling);
    } else {
      header.insertBefore(nav, header.firstChild);
    }

    // Hide the hamburger trigger button entirely (we no longer need it).
    var hamburger = header.querySelector('a[href*="off_canvas"]');
    if (hamburger) {
      var wrap = hamburger.closest('.bga-head-menu-item') || hamburger.closest('.elementor-widget-button');
      (wrap || hamburger).style.display = 'none';
    }
  }

  /* ---------- Header CTAs ---------- */
  function injectHeaderCtas() {
    var nav = document.querySelector('header.bga_header nav.header_nav_items, header.bga_header .header_nav_items');
    if (!nav || nav.querySelector('.redesign-header-ctas')) return;

    var b = basePath();
    var wrap = document.createElement('div');
    wrap.className = 'redesign-header-ctas';
    wrap.innerHTML =
      '<a class="rd-btn rd-btn--ghost" href="' + b + 'frequently-asked-questions/index.html">Inquire</a>' +
      '<a class="rd-btn rd-btn--primary" href="' + b + 'admissions/index.html">Book a Tour</a>';

    var searchBtn = nav.querySelector('.elementor-element-4d2911a');
    if (searchBtn) nav.insertBefore(wrap, searchBtn);
    else nav.insertBefore(wrap, nav.firstChild);
  }

  /* ---------- Off-canvas submenu click-to-toggle ---------- */
  function initOffcanvasSubmenus() {
    var offcanvas = document.querySelector('.e-off-canvas');
    if (!offcanvas) return;
    var parents = offcanvas.querySelectorAll('.elementor-nav-menu > li.menu-item-has-children');
    parents.forEach(function (li) {
      var trigger = li.querySelector(':scope > a, :scope > .elementor-item');
      if (!trigger) return;
      // If trigger has no href or is just '#', enable toggle. Otherwise also
      // toggle on click but still allow nav.
      trigger.addEventListener('click', function (e) {
        var hasReal = trigger.getAttribute('href') && trigger.getAttribute('href') !== '#' && trigger.getAttribute('href') !== '';
        if (!hasReal) e.preventDefault();
        // Close siblings
        parents.forEach(function (other) {
          if (other !== li) other.classList.remove('is-open');
        });
        li.classList.toggle('is-open');
      });
    });
  }

  /* ---------- Stat number animation ---------- */
  function animateNumber(el) {
    var target = parseFloat(el.dataset.target || el.textContent);
    if (isNaN(target)) return;
    var decimals = (el.dataset.decimals != null) ? parseInt(el.dataset.decimals, 10) : 0;
    var duration = 1400;
    var start = performance.now();
    function frame(now) {
      var t = Math.min(1, (now - start) / duration);
      // ease-out cubic
      var eased = 1 - Math.pow(1 - t, 3);
      var v = target * eased;
      var rendered;
      if (decimals) {
        rendered = v.toFixed(decimals);
      } else {
        rendered = Math.round(v).toLocaleString('en-US'); // 17000 -> "17,000"
      }
      el.textContent = rendered;
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ---------- Reveal on scroll ---------- */
  function revealObserver() {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.rd-reveal').forEach(function (n) { n.classList.add('is-in'); });
      document.querySelectorAll('.rd-stat__value[data-target]').forEach(animateNumber);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        if (e.target.classList.contains('rd-stat__value')) animateNumber(e.target);
        io.unobserve(e.target);
      });
    }, { threshold: 0.2 });
    document.querySelectorAll('.rd-reveal, .rd-stat__value[data-target]').forEach(function (n) { io.observe(n); });
  }

  /* ---------- Video fallback if background video errors ---------- */
  function ensureVideoFallback() {
    var v = document.querySelector('.rd-hero__video');
    if (!v) return;
    function showFallback() {
      var fb = document.querySelector('.rd-hero__video-fallback');
      if (fb) fb.classList.add('is-visible');
    }
    v.addEventListener('error', showFallback);
    v.addEventListener('stalled', showFallback);
    // If the video is hidden by reduced-motion preference, show poster
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      v.removeAttribute('autoplay');
      v.pause();
      showFallback();
    }
  }

  /* ---------- Testimonials carousel ---------- */
  function initTestimonials() {
    var root = document.querySelector('[data-rd-carousel]');
    if (!root) return;
    var track = root.querySelector('.rd-testi-track');
    var slides = Array.prototype.slice.call(track.querySelectorAll('.rd-testi'));
    var dotsEl = root.querySelector('[data-rd-dots]');
    var prevBtn = root.querySelector('[data-rd-prev]');
    var nextBtn = root.querySelector('[data-rd-next]');
    var perView = 3;
    var idx = 0;
    var auto;

    function computePerView() {
      var w = window.innerWidth;
      if (w <= 680) return 1;
      if (w <= 980) return 2;
      return 3;
    }

    function pages() {
      return Math.max(1, slides.length - perView + 1);
    }

    function buildDots() {
      dotsEl.innerHTML = '';
      var count = pages();
      for (var i = 0; i < count; i++) {
        var b = document.createElement('button');
        b.className = 'rd-testi-dot';
        b.type = 'button';
        b.setAttribute('aria-label', 'Go to testimonial ' + (i + 1));
        (function (i) { b.addEventListener('click', function () { goTo(i, true); }); })(i);
        dotsEl.appendChild(b);
      }
    }

    function update() {
      var slide = slides[0];
      if (!slide) return;
      var gap = parseFloat(getComputedStyle(track).gap || 20);
      var step = slide.getBoundingClientRect().width + gap;
      track.style.transform = 'translateX(' + (-step * idx) + 'px)';
      Array.prototype.forEach.call(dotsEl.children, function (d, i) {
        d.classList.toggle('is-active', i === idx);
      });
    }

    function goTo(i, pause) {
      idx = (i + pages()) % pages();
      update();
      if (pause) { stopAuto(); startAuto(); }
    }

    function startAuto() {
      stopAuto();
      auto = setInterval(function () { goTo(idx + 1); }, 6000);
    }
    function stopAuto() { clearInterval(auto); }

    prevBtn.addEventListener('click', function () { goTo(idx - 1, true); });
    nextBtn.addEventListener('click', function () { goTo(idx + 1, true); });
    root.addEventListener('mouseenter', stopAuto);
    root.addEventListener('mouseleave', startAuto);

    window.addEventListener('resize', function () {
      var pv = computePerView();
      if (pv !== perView) { perView = pv; idx = 0; buildDots(); }
      update();
    });

    perView = computePerView();
    buildDots();
    update();
    startAuto();
  }

  /* ---------- Conditional Open Day banner ---------- */
  function initOpenDay() {
    var banner = document.querySelector('[data-open-day]');
    if (!banner) return;
    var when = new Date(banner.dataset.openDay);
    if (isNaN(when.getTime())) return;
    var now = new Date();
    var days = (when - now) / 86400000;
    if (days < 0 || days > 60) return; // only show within 60 days
    banner.hidden = false;
    var dayEl = banner.querySelector('[data-rd-openday-day]');
    var monthEl = banner.querySelector('[data-rd-openday-month]');
    var fullEl = banner.querySelector('[data-rd-openday-full]');
    if (dayEl) dayEl.textContent = when.getDate();
    if (monthEl) monthEl.textContent = when.toLocaleString('en-GB', { month: 'short' }).toUpperCase();
    if (fullEl) fullEl.textContent = when.toLocaleString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  }

  /* ---------- WhatsApp widget ---------- */
  function initWhatsApp() {
    var root = document.querySelector('[data-rd-block="whatsapp"]');
    if (!root) return;
    var toggle = root.querySelector('[data-rd-wa-toggle]');
    var openLink = root.querySelector('[data-rd-wa-open]');
    var msgs = root.querySelectorAll('[data-rd-wa-msg]');
    var phone = '995322801919'; // BIST WhatsApp Business
    var prefill = '';

    function setLink() {
      openLink.href = 'https://wa.me/' + phone + (prefill ? '?text=' + encodeURIComponent(prefill) : '');
    }
    setLink();

    toggle.addEventListener('click', function () { root.classList.toggle('is-open'); });
    document.addEventListener('click', function (e) {
      if (!root.contains(e.target)) root.classList.remove('is-open');
    });
    msgs.forEach(function (m) {
      m.addEventListener('click', function () {
        prefill = m.dataset.rdWaMsg || '';
        setLink();
        window.open(openLink.href, '_blank', 'noopener');
      });
    });

    // First-time delayed nudge
    setTimeout(function () {
      if (!sessionStorage.getItem('rd-wa-seen')) {
        root.classList.add('is-open');
        sessionStorage.setItem('rd-wa-seen', '1');
        setTimeout(function () { root.classList.remove('is-open'); }, 4500);
      }
    }, 7000);
  }

  /* ---------- Subpage Page Hero injector (rd-page only) ---------- */
  // Section labels per URL slug for the eyebrow + breadcrumb.
  var SECTION_MAP = {
    'about-us':                 ['About Us',              'About'],
    'welcome-from-the-principal':['About Us',             'About'],
    'philosophy-and-values':    ['About Us',              'About'],
    'our-team':                 ['About Us',              'About'],
    'staff':                    ['About Us',              'About'],
    'policies':                 ['About Us',              'About'],
    'destinations':             ['About Us',              'About'],

    'admissions':               ['Admissions',            'Admissions'],
    'how-to-apply':             ['Admissions',            'Admissions'],
    'frequently-asked-questions':['Admissions',           'Admissions'],
    'open-days-at-bist':        ['Admissions',            'Admissions'],
    'scholarship-programme-2026':['Admissions',           'Admissions'],
    'scholarship-programme-2025-26':['Admissions',        'Admissions'],
    'bist-school-bus-service':  ['Admissions',            'Admissions'],

    'programmes':               ['Academic Programmes',   'Programmes'],
    'early-years':              ['Academic Programmes',   'Programmes'],
    'primary-ks12':             ['Academic Programmes',   'Programmes'],
    'secondary-ks3':            ['Academic Programmes',   'Programmes'],
    'secondaryks4':             ['Academic Programmes',   'Programmes'],
    'sixth-form':               ['Academic Programmes',   'Programmes'],
    'assessment':               ['Academic Programmes',   'Programmes'],
    'eal-support':              ['Academic Programmes',   'Programmes'],

    'beyond-the-classroom':     ['Beyond The Classroom',  'Beyond'],
    'extra-curricular-activities':['Beyond The Classroom','Beyond'],
    'school-trips':             ['Beyond The Classroom',  'Beyond'],
    'school-events':            ['Beyond The Classroom',  'Beyond'],
    'outdoor-learning':         ['Beyond The Classroom',  'Beyond'],
    'internationalaward':       ['Beyond The Classroom',  'Beyond'],

    'news':                     ['Recent Highlights',     'News'],
    'social-media':             ['Recent Highlights',     'News'],
    'newsletter':               ['Recent Highlights',     'News'],
    'gallery':                  ['Recent Highlights',     'News'],

    'career':                   ['Career',                'Career'],
    'vacancy-list':             ['Career',                'Career'],

    'calendar':                 ['Calendar',              'Calendar'],
    'summer-camp-2025':         ['Programmes',            'Programmes'],
    'tedx-lisi-lake':           ['Recent Highlights',     'News'],
    'tedx-lisi-lake-youth-2026':['Recent Highlights',     'News'],
    'lions-literary-magazine-2025-edition-released':['Recent Highlights','News'],
    'iii-international-student-research-conference-symposium':['Recent Highlights','News'],
    'junior-theatre-festival-2025':['Recent Highlights',  'News'],
    'a-ho-ho-holiday-surprise': ['Recent Highlights',     'News'],
    'lunar-new-year-celebrations':['Recent Highlights',   'News'],
  };

  function detectSlug() {
    var path = window.location.pathname.replace(/\/index\.html$/, '/').replace(/\/$/, '');
    var parts = path.split('/').filter(Boolean);
    if (!parts.length) return null;
    return decodeURIComponent(parts[parts.length - 1]);
  }

  function injectPageHero() {
    if (!document.body.classList.contains('rd-page')) return;
    if (document.querySelector('.rd-page-hero')) return;

    var slug = detectSlug();
    if (!slug) return;

    var existing = document.querySelector('.elementor[data-elementor-type="wp-page"] .elementor-heading-title, .elementor[data-elementor-type="wp-page"] h1');
    var docTitle = (document.title || '').split(/[–—\-|]/)[0].trim();
    var title = existing ? existing.textContent.trim() : docTitle;
    if (!title) return;

    var section = SECTION_MAP[slug] || ['BIST', 'BIST'];
    var sectionName = section[0];
    var crumbName = section[1];

    var wrap = document.querySelector('.elementor[data-elementor-type="wp-page"]');
    if (!wrap) return;

    var hero = document.createElement('header');
    hero.className = 'rd-page-hero';
    hero.innerHTML =
      '<nav class="rd-breadcrumb" aria-label="Breadcrumb">' +
      '<a href="/index.html">Home</a>' +
      '<span aria-hidden="true">›</span>' +
      '<span>' + escapeHtml(crumbName) + '</span>' +
      '</nav>' +
      '<p class="rd-eyebrow">' + escapeHtml(sectionName) + '</p>' +
      '<h1 class="rd-page-hero__h1">' + escapeHtml(title) + '</h1>';
    wrap.insertBefore(hero, wrap.firstChild);

    // If the original Elementor markup has its own h1 of the same title near
    // the top, hide it to avoid duplication.
    if (existing && existing.textContent.trim().toLowerCase() === title.toLowerCase()) {
      var origContainer = existing.closest('.elementor-widget-heading');
      if (origContainer) origContainer.style.display = 'none';
    }
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c];
    });
  }

  /* ---------- Sitewide "Next Steps" CTA block ---------- */
  // Append a 3-CTA conversion block to every rd-page that doesn't already
  // have a bespoke restructure (those carry rd-subpage-content sentinel).
  function injectNextSteps() {
    if (!document.body.classList.contains('rd-page')) return;
    if (document.querySelector('.rd-subpage-content')) return; // already restructured
    if (document.querySelector('.rd-next-steps')) return;       // already injected
    var wrap = document.querySelector('.elementor[data-elementor-type="wp-page"]');
    if (!wrap) return;

    var slug = detectSlug();
    var ctx  = ctxFor(slug);

    var section = document.createElement('section');
    section.className = 'rd-section rd-subpage-section rd-next-steps';
    section.innerHTML =
      '<div class="rd-container">' +
        '<div class="rd-next-steps__inner">' +
          '<p class="rd-eyebrow">Next steps</p>' +
          '<h2 class="rd-h2">' + ctx.h + '</h2>' +
          '<p class="rd-lede">' + ctx.lede + '</p>' +
          '<div class="rd-next-steps__row">' +
            '<a class="rd-cta rd-cta--gold" href="' + ctx.primary.href + '">' + ctx.primary.label + '</a>' +
            '<a class="rd-cta rd-cta--ghost" href="' + ctx.secondary.href + '">' + ctx.secondary.label + '</a>' +
            (ctx.tertiary ? '<a class="rd-finalcta__tertiary" href="' + ctx.tertiary.href + '">' + ctx.tertiary.label + ' →</a>' : '') +
          '</div>' +
        '</div>' +
      '</div>';
    wrap.appendChild(section);
  }

  function ctxFor(slug) {
    // Default CTAs: Book a Tour + Speak with Admissions + Begin Application
    var d = {
      h: 'Ready to take the <em>next step</em>?',
      lede: 'Book a personalised tour, speak with our admissions team, or apply now.',
      primary:   { label: 'Book a campus tour',   href: '../admissions/index.html' },
      secondary: { label: 'Speak with admissions',href: 'mailto:bist@bist.ge' },
      tertiary:  { label: 'Begin application',    href: '../how-to-apply/index.html' }
    };

    // Per-section CTA overrides
    var section = (SECTION_MAP[slug] || [])[0] || '';
    if (section === 'Academic Programmes') {
      d.h = 'Considering this programme for <em>your child</em>?';
      d.lede = 'Book a tour and meet the teachers leading this stage. Mid-year places are often available.';
    } else if (section === 'Beyond The Classroom') {
      d.h = 'Want to see this in action?';
      d.lede = 'A campus tour is the best way to understand what life at BIST really looks like.';
      d.primary = { label: 'Book a campus tour', href: '../admissions/index.html' };
    } else if (section === 'Career') {
      d.h = 'Want to join the <em>BIST team</em>?';
      d.lede = 'See current opportunities or send a speculative application.';
      d.primary   = { label: 'View open roles', href: '../vacancy-list/index.html' };
      d.secondary = { label: 'Email careers',   href: 'mailto:bist@bist.ge' };
      d.tertiary  = null;
    } else if (section === 'Recent Highlights') {
      d.h = 'Stay close to the <em>BIST community</em>.';
      d.lede = 'Read our latest stories, or come and meet the people behind them.';
      d.primary   = { label: 'Read more news',  href: '../news/index.html' };
      d.secondary = { label: 'Book a tour',     href: '../admissions/index.html' };
      d.tertiary  = null;
    } else if (slug === 'frequently-asked-questions') {
      d.h = 'Question not answered?';
      d.lede = 'Speak directly with our admissions team for anything specific to your family.';
      d.primary   = { label: 'Speak with admissions',  href: 'mailto:bist@bist.ge' };
      d.secondary = { label: 'Book a campus tour',     href: '../admissions/index.html' };
    } else if (slug === 'how-to-apply') {
      d.h = 'Ready to <em>begin</em>?';
      d.lede = 'Start your online application today, or speak with our team if you have questions first.';
      d.primary   = { label: 'Start application',      href: '../how-to-apply/index.html#apply' };
      d.secondary = { label: 'Speak with admissions',  href: 'mailto:bist@bist.ge' };
      d.tertiary  = { label: 'View FAQ',               href: '../frequently-asked-questions/index.html' };
    }
    return d;
  }

  /* ---------- Full sitewide header (replaces the Elementor header completely) ---------- */
  function injectHeader() {
    if (document.querySelector('.rd-site-header')) return;
    var b = basePath();

    // Find and kill the Elementor outer header so it's removed from the DOM.
    var oldHeader = document.querySelector('header[data-elementor-type="header"]');
    if (oldHeader) oldHeader.remove();

    // Find logo path — works from home and any depth of subpage
    var logoSrc = b + 'wp-content/uploads/2025/09/Bist_logo_yellow.svg';

    var header = document.createElement('header');
    header.className = 'rd-site-header';

    var menuItems = [
      { label: 'About', href: b + 'about-us/index.html', children: [
        { label: 'Overview',                   href: b + 'about-us/index.html' },
        { label: 'Welcome from the Principal', href: b + 'welcome-from-the-principal/index.html' },
        { label: 'Philosophy & Values',        href: b + 'philosophy-and-values/index.html' },
        { label: 'Leadership Team',            href: b + 'our-team/index.html' },
        { label: 'Staff',                      href: b + 'staff/index.html' },
        { label: 'University Destinations',    href: b + 'destinations/index.html' },
        { label: 'Policies',                   href: b + 'policies/index.html' }
      ]},
      { label: 'Academics', href: b + 'programmes/index.html', children: [
        { label: 'All Programmes',             href: b + 'programmes/index.html' },
        { label: 'Early Years',                href: b + 'early-years/index.html' },
        { label: 'Primary (KS 1 & 2)',         href: b + 'primary-ks12/index.html' },
        { label: 'Lower Secondary (KS 3)',     href: b + 'secondary-ks3/index.html' },
        { label: 'Upper Secondary (IGCSE)',    href: b + 'secondaryks4/index.html' },
        { label: 'Sixth Form',                 href: b + 'sixth-form/index.html' },
        { label: 'Assessment',                 href: b + 'assessment/index.html' },
        { label: 'EAL Support',                href: b + 'eal-support/index.html' }
      ]},
      { label: 'Beyond', href: b + 'beyond-the-classroom/index.html', children: [
        { label: 'Overview',                   href: b + 'beyond-the-classroom/index.html' },
        { label: 'Extra-Curricular Activities',href: b + 'extra-curricular-activities/index.html' },
        { label: 'School Trips',               href: b + 'school-trips/index.html' },
        { label: 'School Events',              href: b + 'school-events/index.html' },
        { label: 'Outdoor Learning',           href: b + 'outdoor-learning/index.html' },
        { label: 'International Award',        href: b + 'internationalaward/index.html' }
      ]},
      { label: 'Admissions', href: b + 'admissions/index.html', children: [
        { label: 'Admissions Overview',        href: b + 'admissions/index.html' },
        { label: 'How to Apply',               href: b + 'how-to-apply/index.html' },
        { label: 'Frequently Asked Questions', href: b + 'frequently-asked-questions/index.html' },
        { label: 'Open Days',                  href: b + 'open-days-at-bist/index.html' },
        { label: 'Scholarship Programme',      href: b + 'scholarship-programme-2026/index.html' },
        { label: 'School Bus Service',         href: b + 'bist-school-bus-service/index.html' }
      ]},
      { label: 'Sixth Form',  href: b + 'sixth-form/index.html' },
      { label: 'Journal', href: b + 'news/index.html', children: [
        { label: 'News',                       href: b + 'news/index.html' },
        { label: 'Gallery',                    href: b + 'gallery/index.html' },
        { label: 'Newsletter',                 href: b + 'newsletter/index.html' },
        { label: 'Social Media',               href: b + 'social-media/index.html' }
      ]},
      { label: 'Career',      href: b + 'career/index.html' }
    ];

    var navHTML = menuItems.map(function (item) {
      var has = item.children && item.children.length;
      var caret = has ? '<span class="rd-nav__caret" aria-hidden="true"></span>' : '';
      var dropdown = '';
      if (has) {
        dropdown = '<div class="rd-nav__dropdown"><ul>' +
          item.children.map(function (c) {
            return '<li><a href="' + c.href + '">' + c.label + '</a></li>';
          }).join('') +
          '</ul></div>';
      }
      return '<div class="rd-nav__item' + (has ? ' rd-nav__item--has-children' : '') + '">' +
        '<a class="rd-nav__link" href="' + item.href + '"' +
          (has ? ' aria-haspopup="true" aria-expanded="false"' : '') +
        '>' + item.label + caret + '</a>' +
        dropdown +
      '</div>';
    }).join('');

    header.innerHTML =
      '<a class="rd-site-header__brand" href="' + b + 'index.html" aria-label="BIST home">' +
        '<img src="' + logoSrc + '" alt="British International School of Tbilisi">' +
      '</a>' +
      '<nav class="rd-primary-nav" aria-label="Primary">' + navHTML + '</nav>' +
      '<div class="rd-site-header__actions">' +
        '<a class="rd-site-header__chip" href="' + b + 'calendar/index.html">' +
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/></svg>' +
          '<span>Calendar</span>' +
        '</a>' +
        '<a class="rd-cta rd-cta--ghost" href="' + b + 'frequently-asked-questions/index.html">Inquire</a>' +
        '<a class="rd-cta rd-cta--primary" href="' + b + 'admissions/index.html">Book a Tour</a>' +
      '</div>';

    document.body.insertBefore(header, document.body.firstChild);
  }

  /* ---------- Editorial Topbar (sitewide) ---------- */
  function injectTopbar() {
    if (document.querySelector('.rd-topbar')) return;
    var b = basePath();
    var bar = document.createElement('div');
    bar.className = 'rd-topbar';
    bar.innerHTML =
      '<div class="rd-topbar__inner">' +
        '<div class="rd-topbar__left">' +
          '<a href="' + b + '../portal.bist.ge/Login.aspx">Parents Portal</a>' +
          '<span class="rd-dot">·</span>' +
          '<a href="' + b + '../portal.bist.ge/Login.aspx">Student Login</a>' +
          '<span class="rd-dot">·</span>' +
          '<a href="' + b + 'staff/index.html">Staff</a>' +
        '</div>' +
        '<div class="rd-topbar__right">' +
          '<a href="#">EN</a>' +
          '<span class="rd-dot">/</span>' +
          '<a href="#">ქართული</a>' +
          '<span class="rd-dot">·</span>' +
          '<a href="tel:+995322801919">+995 322 80 19 19</a>' +
        '</div>' +
      '</div>';
    document.body.insertBefore(bar, document.body.firstChild);
  }

  /* ---------- Editorial Marquee (homepage only, after hero stats) ---------- */
  function injectMarquee() {
    if (!document.body.classList.contains('home')) return;
    if (document.querySelector('.rd-marquee')) return;
    var stats = document.querySelector('[data-rd-block="stats"]');
    if (!stats) return;
    var marquee = document.createElement('div');
    marquee.className = 'rd-marquee';
    var line =
      '<span>' +
        'Care to know <em class="rd-star">✦</em> ' +
        'Care to explore <em class="rd-star">✦</em> ' +
        'Care to belong <em class="rd-star">✦</em> ' +
        'Care to lead <em class="rd-star">✦</em> ' +
        'Care to know <em class="rd-star">✦</em> ' +
        'Care to explore <em class="rd-star">✦</em> ' +
        'Care to belong <em class="rd-star">✦</em> ' +
        'Care to lead <em class="rd-star">✦</em>' +
      '</span>';
    marquee.innerHTML = '<div class="rd-marquee__track">' + line + line + '</div>';
    stats.parentNode.insertBefore(marquee, stats.nextSibling);
  }

  ready(function () {
    injectHeader();
    injectTopbar();
    revealObserver();
    ensureVideoFallback();
    initTestimonials();
    initOpenDay();
    initWhatsApp();
    initOffcanvasSubmenus();
    injectPageHero();
    injectNextSteps();
    injectMarquee();
  });
})();

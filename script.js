/* ================================================================
   THE SWEET RETREAT — script.js
   Artisan Cakes | Mumbai & Pune
   ================================================================
   FORMAT:
     1.  Announcement Bar      — close button
     2.  Navbar                — sticky shadow on scroll
     3.  City Picker           — dropdown open / close / select
     4.  Mega Menus            — hover (desktop) · click (mobile)
     5.  Hamburger             — mobile nav drawer
     6.  Hero Carousel         — autoplay · arrows · dots · swipe
     7.  Category Strip        — scroll arrows · active pill
     8.  Products Carousel     — scroll arrows · swipe
     9.  Add to Cart           — visual feedback only (no backend yet)
     10. Testimonials          — arrows · dots · autoplay · swipe
     11. Scroll Reveal         — IntersectionObserver fade-in
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ==============================================================
     1. ANNOUNCEMENT BAR — Close button
     Hides the bar and removes its height from the layout
  ============================================================== */

  const annBar   = document.getElementById('announcementBar');
  const closeAnn = document.getElementById('closeAnn');

  if (annBar && closeAnn) {
    closeAnn.addEventListener('click', () => {
      annBar.classList.add('hidden');
    });
  }


  /* ==============================================================
     2. NAVBAR — Sticky shadow on scroll
     Adds .scrolled class when user has scrolled more than 10px,
     which triggers a box-shadow in the CSS.
  ============================================================== */

  const navbar = document.getElementById('navbar');

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true }); // passive = better scroll performance
  }


  /* ==============================================================
     3. CITY PICKER — Dropdown open / close / select
     Clicking the location pill opens a small dropdown.
     Selecting a city updates the displayed city name.
     Clicking anywhere outside closes the dropdown.
  ============================================================== */

  const locationPicker = document.getElementById('locationPicker');
  const cityDisplay    = document.getElementById('cityDisplay');
  const cityOpts       = document.querySelectorAll('.city-opt');

  if (locationPicker) {

    /* Toggle dropdown open / closed */
    locationPicker.addEventListener('click', (e) => {
      e.stopPropagation(); // prevent document click from closing it immediately
      locationPicker.classList.toggle('open');
    });

    /* Select a city */
    cityOpts.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();

        /* Update displayed city name */
        if (cityDisplay) cityDisplay.textContent = btn.dataset.city;

        /* Mark selected option as active */
        cityOpts.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        /* Close the dropdown */
        locationPicker.classList.remove('open');
      });
    });

    /* Close dropdown when clicking anywhere outside it */
    document.addEventListener('click', () => {
      locationPicker.classList.remove('open');
    });
  }


  /* ==============================================================
     4. MEGA MENUS — Hover on desktop · Click on mobile
     Desktop: opens on mouseenter, closes on mouseleave.
     Mobile:  toggles on button click (accordion style).
     Clicking outside always closes all open menus.
  ============================================================== */

  const megaItems = document.querySelectorAll('.nav-item.has-mega');

  /* Helper — returns true if viewport is mobile width */
  const isMobile = () => window.innerWidth <= 768;

  /* Close every open mega menu */
  function closeAllMegas() {
    megaItems.forEach(item => {
      item.classList.remove('open');
      const btn = item.querySelector('.nav-btn');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  }

  megaItems.forEach(item => {
    const btn = item.querySelector('.nav-btn');

    /* ── Desktop: mouse hover ── */
    item.addEventListener('mouseenter', () => {
      if (isMobile()) return;
      closeAllMegas();
      item.classList.add('open');
      if (btn) btn.setAttribute('aria-expanded', 'true');
    });

    item.addEventListener('mouseleave', () => {
      if (isMobile()) return;
      item.classList.remove('open');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });

    /* ── Mobile: button click (accordion toggle) ── */
    if (btn) {
      btn.addEventListener('click', (e) => {
        if (!isMobile()) return;
        e.stopPropagation();

        const wasOpen = item.classList.contains('open');
        closeAllMegas();        // close others first

        if (!wasOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    }
  });

  /* Close all megas on outside click */
  document.addEventListener('click', closeAllMegas);


  /* ==============================================================
     5. HAMBURGER — Mobile nav drawer
     Toggles the full-screen nav drawer on mobile.
     Locks body scroll while drawer is open.
     Closes automatically when a nav link is tapped.
  ============================================================== */

  const hamburger = document.getElementById('hamburger');
  const mainNav   = document.getElementById('mainNav');

  if (hamburger && mainNav) {

    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();

      const isOpen = hamburger.classList.toggle('open');
      mainNav.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));

      /* Prevent background page from scrolling while drawer is open */
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    /* Close drawer when any nav link inside it is clicked */
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mainNav.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }


  /* ==============================================================
     6. HERO CAROUSEL — Autoplay · Arrows · Dots · Swipe
     Slides the hero track horizontally using translateX.
     Auto-advances every 5 seconds.
     Pauses autoplay on mouse hover.
     Supports touch swipe on mobile.
  ============================================================== */

  const heroTrack  = document.getElementById('heroTrack');
  const heroPrev   = document.getElementById('heroPrev');
  const heroNext   = document.getElementById('heroNext');
  const heroDots   = document.querySelectorAll('.h-dot');
  const heroSlides = document.querySelectorAll('.hero-slide');
  const heroTotal  = heroSlides.length;

  let heroIdx   = 0;   // current slide index
  let heroTimer = null;

  /* Move to slide n (wraps around) */
  function goToSlide(n) {
    heroIdx = ((n % heroTotal) + heroTotal) % heroTotal;

    /* Slide the track */
    heroTrack.style.transform = `translateX(-${heroIdx * 100}%)`;

    /* Update dot states */
    heroDots.forEach((dot, i) => {
      dot.classList.toggle('active', i === heroIdx);
      dot.setAttribute('aria-selected', String(i === heroIdx));
    });
  }

  /* Start the 5-second autoplay timer */
  function startHeroAuto() {
    heroTimer = setInterval(() => goToSlide(heroIdx + 1), 5000);
  }

  /* Restart timer (called after manual navigation) */
  function resetHeroAuto() {
    clearInterval(heroTimer);
    startHeroAuto();
  }

  /* ── Arrow buttons ── */
  if (heroPrev) heroPrev.addEventListener('click', () => { goToSlide(heroIdx - 1); resetHeroAuto(); });
  if (heroNext) heroNext.addEventListener('click', () => { goToSlide(heroIdx + 1); resetHeroAuto(); });

  /* ── Dot buttons ── */
  heroDots.forEach((dot, i) => {
    dot.addEventListener('click', () => { goToSlide(i); resetHeroAuto(); });
  });

  /* ── Touch / Swipe support ── */
  let heroTouchStartX = null;

  if (heroTrack) {
    heroTrack.addEventListener('touchstart', (e) => {
      heroTouchStartX = e.touches[0].clientX;
    }, { passive: true });

    heroTrack.addEventListener('touchend', (e) => {
      if (heroTouchStartX === null) return;
      const diff = heroTouchStartX - e.changedTouches[0].clientX;

      if (Math.abs(diff) > 50) {                  // minimum 50px swipe
        goToSlide(heroIdx + (diff > 0 ? 1 : -1)); // right swipe = prev
        resetHeroAuto();
      }
      heroTouchStartX = null;
    });

    /* ── Pause on hover, resume on leave ── */
    heroTrack.addEventListener('mouseenter', () => clearInterval(heroTimer));
    heroTrack.addEventListener('mouseleave', startHeroAuto);
  }

  /* ── Initialise ── */
  if (heroTrack && heroTotal > 0) {
    goToSlide(0);
    startHeroAuto();
  }


  /* ==============================================================
     7. CATEGORY STRIP — Scroll arrows · Active pill toggle
     Arrow buttons scroll the pill strip left or right.
     Clicking a pill marks it as active.
  ============================================================== */

  const catStrip   = document.getElementById('catStrip');
  const stripLeft  = document.getElementById('stripLeft');
  const stripRight = document.getElementById('stripRight');

  if (catStrip) {
    const STRIP_SCROLL_AMT = 240; // pixels per arrow click

    if (stripLeft)  stripLeft.addEventListener('click',  () => catStrip.scrollBy({ left: -STRIP_SCROLL_AMT, behavior: 'smooth' }));
    if (stripRight) stripRight.addEventListener('click', () => catStrip.scrollBy({ left:  STRIP_SCROLL_AMT, behavior: 'smooth' }));
  }

  /* Active pill — clicking a pill highlights it */
  document.querySelectorAll('.cat-pill').forEach(pill => {
    pill.addEventListener('click', (e) => {
      e.preventDefault();
      document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
    });
  });


  /* ==============================================================
     8. PRODUCTS CAROUSEL — Scroll arrows · Touch swipe
     Arrow buttons scroll the trending cakes row.
     Scrolls by exactly one card width + gap per click.
  ============================================================== */

  const trendScroll = document.getElementById('trendScroll');
  const trendLeft   = document.getElementById('trendLeft');
  const trendRight  = document.getElementById('trendRight');

  /* Dynamically measures one card + gap so scroll feels precise */
  function getCardScrollAmt() {
    if (!trendScroll) return 270;
    const firstCard = trendScroll.querySelector('.prod-card');
    return firstCard ? firstCard.offsetWidth + 20 : 270; // 20 = CSS gap
  }

  if (trendScroll) {
    if (trendLeft)  trendLeft.addEventListener('click',  () => trendScroll.scrollBy({ left: -getCardScrollAmt(), behavior: 'smooth' }));
    if (trendRight) trendRight.addEventListener('click', () => trendScroll.scrollBy({ left:  getCardScrollAmt(), behavior: 'smooth' }));

    /* Touch swipe */
    let prodTouchX = null;

    trendScroll.addEventListener('touchstart', (e) => {
      prodTouchX = e.touches[0].clientX;
    }, { passive: true });

    trendScroll.addEventListener('touchend', (e) => {
      if (prodTouchX === null) return;
      const diff = prodTouchX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 30) {
        trendScroll.scrollBy({ left: diff > 0 ? getCardScrollAmt() : -getCardScrollAmt(), behavior: 'smooth' });
      }
      prodTouchX = null;
    });
  }


  /* ==============================================================
     9. ADD TO CART — Visual feedback only (no backend yet)
     Each "Add" button temporarily shows a green "✓ Added" state
     and increments the cart badge counter in the navbar.
  ============================================================== */

  const cartBadge = document.getElementById('cartBadge');

  document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();

      /* — Update cart badge — */
      if (cartBadge) {
        const newCount = parseInt(cartBadge.textContent || '0', 10) + 1;
        cartBadge.textContent = newCount;

        /* Bounce animation */
        cartBadge.style.transform = 'scale(1.6)';
        setTimeout(() => { cartBadge.style.transform = ''; }, 250);
      }

      /* — Button feedback — */
      if (btn.classList.contains('added')) return; // prevent double-click spam

      const originalLabel = btn.textContent;
      btn.textContent = '✓ Added';
      btn.classList.add('added');

      setTimeout(() => {
        btn.textContent = originalLabel;
        btn.classList.remove('added');
      }, 2000);
    });
  });


  /* ==============================================================
     10. TESTIMONIALS CAROUSEL — Arrows · Dots · Autoplay · Swipe
     Shows one testimonial at a time (CSS display: none / block).
     Auto-advances every 6 seconds.
     Swipe left/right works on touch devices.
  ============================================================== */

  const testTrack  = document.getElementById('testTrack');
  const testLeft   = document.getElementById('testLeft');
  const testRight  = document.getElementById('testRight');
  const tDots      = document.querySelectorAll('.t-dot');
  const tCards     = document.querySelectorAll('.test-card');
  const tTotal     = tCards.length;

  let testIdx   = 0;
  let testTimer = null;

  /* Show card n, update dots */
  function goToCard(n) {
    testIdx = ((n % tTotal) + tTotal) % tTotal;

    tCards.forEach((card, i) => card.classList.toggle('active', i === testIdx));
    tDots.forEach((dot, i) => {
      dot.classList.toggle('active', i === testIdx);
      dot.setAttribute('aria-selected', String(i === testIdx));
    });
  }

  function startTestAuto()  { testTimer = setInterval(() => goToCard(testIdx + 1), 6000); }
  function resetTestAuto()  { clearInterval(testTimer); startTestAuto(); }

  if (testLeft)  testLeft.addEventListener('click',  () => { goToCard(testIdx - 1); resetTestAuto(); });
  if (testRight) testRight.addEventListener('click', () => { goToCard(testIdx + 1); resetTestAuto(); });

  tDots.forEach((dot, i) => {
    dot.addEventListener('click', () => { goToCard(i); resetTestAuto(); });
  });

  /* Touch swipe on testimonials */
  let testTouchX = null;

  if (testTrack) {
    testTrack.addEventListener('touchstart', (e) => {
      testTouchX = e.touches[0].clientX;
    }, { passive: true });

    testTrack.addEventListener('touchend', (e) => {
      if (testTouchX === null) return;
      const diff = testTouchX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) { goToCard(testIdx + (diff > 0 ? 1 : -1)); resetTestAuto(); }
      testTouchX = null;
    });
  }

  /* Initialise testimonials */
  if (tTotal > 0) {
    goToCard(0);
    startTestAuto();
  }


  /* ==============================================================
     11. SCROLL REVEAL — IntersectionObserver
     Elements with class .reveal start at opacity 0 (see CSS).
     Once they enter the viewport, .visible is added → they fade in.
     --delay CSS custom property staggers children automatically.
     Falls back to showing everything immediately on old browsers.
  ============================================================== */

  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target); // only animate once
        }
      });
    }, {
      threshold: 0.12,              // trigger when 12% of element is visible
      rootMargin: '0px 0px -40px 0px' // 40px before the bottom of viewport
    });

    revealEls.forEach(el => revealObserver.observe(el));

  } else {
    /* Fallback: older browsers see everything immediately */
    revealEls.forEach(el => el.classList.add('visible'));
  }


/* ================================================================
   END — DOMContentLoaded
================================================================ */
}); // end DOMContentLoaded
/* OneClick Montenegro – shared header and footer (English only for now).
   Every page includes this script where the header should appear:
     <script src="js/layout.js"></script>        (pages in the main folder)
     <script src="../js/layout.js"></script>     (pages in /regions)
   and an empty <div id="site-footer"></div> where the footer goes.
   Change the menu or footer here once and every page updates. */
(function () {
  var me = document.currentScript;
  var src = (me && me.getAttribute('src')) || 'js/layout.js';
  var ROOT = src.replace(/js\/layout\.js.*$/, '');   // "" or "../"
  window.OCI_ROOT = ROOT;

  /* ---------- header & footer ---------- */
  var NAV = [
    ['regions/index.html', 'Regions'], ['culture.html', 'Culture'], ['montenegrins-abroad.html', 'Montenegrins Abroad'],
    ['news.html', 'News'], ['live-montenegro.html', 'Live'], ['food-drink.html', 'Food & Drink'],
    ['visit-montenegro.html', 'Visit Montenegro'], ['events.html', 'Events'], ['sport.html', 'Sport'], ['communities.html', 'Communities']
  ];
  var here = location.pathname.replace(/\/$/, '/index.html');
  function isActive(href) {
    if (href === 'regions/index.html') return /\/regions\//.test(here);
    if (href === 'news.html' && /news-region\.html$/.test(here)) return true;
    return here.slice(-href.length - 1) === '/' + href;
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function links() {
    return NAV.map(function (n) {
      return '<a href="' + ROOT + n[0] + '"' + (isActive(n[0]) ? ' class="is-active" aria-current="page"' : '') + '>' + esc(n[1]) + '</a>';
    }).join('');
  }

  function headerHTML() {
    return '<header class="site-header">' +
      '<div class="header-row wrap">' +
      '<a href="' + ROOT + 'index.html" class="logo"><span class="mark"></span> OneClick Montenegro</a>' +
      '<nav class="main-nav" aria-label="Main">' + links() + '</nav>' +
      '<div class="header-actions">' +
      '<a href="' + ROOT + 'index.html#join" class="btn btn-outline">Sign in</a>' +
      '<a href="' + ROOT + 'index.html#join" class="btn btn-primary">Create my Montenegro</a>' +
      '</div>' +
      '<button class="nav-toggle" aria-label="Menu" aria-expanded="false" aria-controls="mobile-nav">&#9776;</button>' +
      '</div>' +
      '<nav class="mobile-nav" id="mobile-nav" aria-label="Mobile">' + links() + '</nav>' +
      '</header>';
  }
  function footerHTML() {
    return '<footer class="site-footer"><div class="wrap">' +
      '<div class="footer-grid">' +
      '<div class="footer-brand"><a href="' + ROOT + 'index.html" class="logo"><span class="mark"></span> OneClick Montenegro</a>' +
      '<p>A live digital window into every region, town and community of Montenegro, and Montenegrins around the world.</p></div>' +
      '<div><h5>Explore</h5><ul><li><a href="' + ROOT + 'regions/index.html">Regions</a></li><li><a href="' + ROOT + 'news.html">News</a></li><li><a href="' + ROOT + 'live-montenegro.html">Live Montenegro</a></li></ul></div>' +
      '<div><h5>Montenegrins Abroad</h5><ul><li><a href="' + ROOT + 'montenegrins-abroad.html">Montenegrins Abroad</a></li><li><a href="' + ROOT + 'sport.html">Sport</a></li><li><a href="' + ROOT + 'communities.html">Communities</a></li></ul></div>' +
      '<div><h5>Home, wherever you are</h5><ul><li><a href="' + ROOT + 'food-drink.html">Food & Drink</a></li><li><a href="' + ROOT + 'culture.html">Culture</a></li><li><a href="' + ROOT + 'events.html">Events</a></li><li><a href="' + ROOT + 'visit-montenegro.html">Visit Montenegro</a></li></ul></div>' +
      '</div>' +
      '<div class="footer-bottom"><span>&copy; ' + new Date().getFullYear() + ' OneClick Montenegro · <a href="mailto:info@oneclickmontenegro.com">info@oneclickmontenegro.com</a> · <a href="https://one-click-world.com" target="_blank" rel="noopener">Part of OneClick World</a></span>' +
      '<span><a href="#">Privacy</a> · <a href="#">Terms</a></span></div>' +
      '</div></footer>';
  }

  /* ---------- wiring ---------- */
  /* Red field, gold edging and the double-headed eagle with lion in every hero banner. */
  function addFlags() {
    var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    [].forEach.call(document.querySelectorAll('.hero'), function (hero, i) {
      if (hero.querySelector('.hero-flag')) return;
      var id = 'ocf' + i;
      var wave = calm ? '' : '<animate attributeName="baseFrequency" dur="16s" values="0.003 0.010;0.005 0.014;0.003 0.010" repeatCount="indefinite"/>';
      var move = calm ? '' : '<animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="300 0" dur="6s" repeatCount="indefinite"/>';
      hero.insertAdjacentHTML('afterbegin',
        '<div class="hero-flag" aria-hidden="true">' +
        '<svg class="hero-flag__field" viewBox="0 0 800 500" preserveAspectRatio="none" focusable="false">' +
        '<defs><filter id="' + id + 'w" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="turbulence" baseFrequency="0.003 0.010" numOctaves="2" seed="4" result="t">' + wave + '</feTurbulence>' +
        '<feDisplacementMap in="SourceGraphic" in2="t" scale="14" xChannelSelector="R" yChannelSelector="G"/></filter>' +
        '<linearGradient id="' + id + 's" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="300" y2="0" spreadMethod="repeat">' + move +
        '<stop offset="0" stop-color="#000" stop-opacity="0.14"/><stop offset="0.5" stop-color="#fff" stop-opacity="0.08"/><stop offset="1" stop-color="#000" stop-opacity="0.14"/></linearGradient></defs>' +
        '<g filter="url(#' + id + 'w)">' +
        '<rect x="-20" y="-20" width="840" height="540" fill="#CE1126"/>' +
        '<rect x="-20" y="-20" width="840" height="540" fill="url(#' + id + 's)"/></g>' +
        '<rect x="0" y="0" width="800" height="500" fill="none" stroke="#D4AF37" stroke-width="22" vector-effect="non-scaling-stroke"/>' +
        '</svg>' +
        '<svg class="hero-flag__crest" viewBox="-45 -30 190 160" preserveAspectRatio="xMidYMid meet" focusable="false">' +
        '<g fill="#D4AF37" stroke="#8A6A12" stroke-width="1" stroke-linejoin="round"><path d="M54 47C60 37 72 25 90 15l-1 8 6 1-4 7 6 3-5 6 6 4-6 5 5 6-8 1 1 7-10-3-2 7-8-6C58 61 55 57 54 53z"/><path d="M49 44c5-3 9-8 10-17l7 1c0 9-5 17-12 23z"/><circle cx="63" cy="22" r="6.5"/><path d="M67 18l11 5-11 5z"/><g transform="translate(100 0) scale(-1 1)"><path d="M54 47C60 37 72 25 90 15l-1 8 6 1-4 7 6 3-5 6 6 4-6 5 5 6-8 1 1 7-10-3-2 7-8-6C58 61 55 57 54 53z"/><path d="M49 44c5-3 9-8 10-17l7 1c0 9-5 17-12 23z"/><circle cx="63" cy="22" r="6.5"/><path d="M67 18l11 5-11 5z"/></g><path d="M50 38c-9 2-11 14-9 25 1 8 5 14 9 18 4-4 8-10 9-18 2-11 0-23-9-25z"/><path d="M43 76l-8 19 10-6 5 9 5-9 10 6-8-19z"/><path d="M42 22l1-8 4 4 3-7 3 7 4-4 1 8z"/></g><path d="M42 45h16v13c0 6-4 10-8 12-4-2-8-6-8-12z" fill="#2A5FA8" stroke="#8A6A12" stroke-width="1"/><path d="M42 58c0 6 4 10 8 12 4-2 8-6 8-12z" fill="#3E8E41"/><g fill="#D4AF37"><ellipse cx="49" cy="53" rx="5" ry="2.4"/><circle cx="54.5" cy="50.3" r="1.9"/><path d="M44 53c-2-1-3-3-2-5 1 2 2 3 3 3zM46 55v3h1.4v-3zM52 55v3h1.4v-3z"/></g>' +
        '</svg></div>');
    });
  }
  function mountFooter() {
    var slot = document.getElementById('site-footer');
    if (slot && !slot.firstChild) slot.outerHTML = footerHTML();
  }
  function wire() {
    var btn = document.querySelector('.nav-toggle');
    var menu = document.getElementById('mobile-nav');
    if (btn && menu && !btn.dataset.wired) {
      btn.dataset.wired = '1';
      btn.addEventListener('click', function () {
        var open = menu.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }
  }
  function onReady(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn();
  }

  window.OCI_LAYOUT = {
    header: function () {
      var s = document.currentScript;
      if (s) s.insertAdjacentHTML('beforebegin', headerHTML());
      wire();
      onReady(function () {
        mountFooter(); addFlags();
        // region and news pages draw their banner after load: give it the flag too
        new MutationObserver(function () { addFlags(); }).observe(document.body, { childList: true, subtree: true });
      });
    }
  };

  window.OCI_LAYOUT.header.call(null);
})();

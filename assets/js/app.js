/* ===================== HELPERS ===================== */

function $(id) { return document.getElementById(id); }

function showToast(msg, type) {
  type = type || 'info';
  var colors = { success: '#2A9D8F', error: '#E76F51', info: '#264653' };
  var icons  = { success: 'fa-check-circle', error: 'fa-exclamation-circle', info: 'fa-info-circle' };

  var wrap = document.querySelector('.toast-wrap');
  if (!wrap) {
    wrap = document.createElement('div');
    wrap.className = 'toast-wrap';
    document.body.appendChild(wrap);
  }

  var el = document.createElement('div');
  el.className = 'toast-item';
  el.style.background = colors[type] || colors.info;
  el.innerHTML = '<i class="fas ' + (icons[type] || icons.info) + '"></i><span>' + msg + '</span>';
  wrap.appendChild(el);

  setTimeout(function() { el.classList.add('show'); }, 10);
  setTimeout(function() {
    el.classList.remove('show');
    setTimeout(function() { el.remove(); }, 400);
  }, 3500);
}

function setFieldError(input, msg) {
  input.style.borderColor = '#E76F51';
  input.style.boxShadow   = '0 0 0 3px rgba(231,111,81,.18)';
  var hint = input.parentElement.querySelector('.v-hint');
  if (!hint) {
    hint = document.createElement('span');
    hint.className = 'v-hint';
    input.parentElement.appendChild(hint);
  }
  hint.textContent = msg;
}

function setFieldOk(input) {
  input.style.borderColor = '#2A9D8F';
  input.style.boxShadow   = '0 0 0 3px rgba(42,157,143,.15)';
  var h = input.parentElement.querySelector('.v-hint');
  if (h) h.remove();
}

function resetField(input) {
  input.style.borderColor = '';
  input.style.boxShadow   = '';
  var h = input.parentElement.querySelector('.v-hint');
  if (h) h.remove();
}

function spinBtn(btn, on) {
  if (on) {
    btn.dataset.orig = btn.innerHTML;
    btn.innerHTML    = '<i class="fas fa-spinner fa-spin"></i>';
    btn.disabled     = true;
  } else {
    btn.innerHTML = btn.dataset.orig;
    btn.disabled  = false;
  }
}

function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); }
function isPhone(v) { return /^[\+\d\s\-\(\)]{7,20}$/.test(v.trim()); }

function starsHtml(r) {
  var h = '';
  for (var i = 0; i < 5; i++) {
    h += '<i class="' + (i < Math.floor(r) ? 'fas' : 'far') + ' fa-star"></i>';
  }
  return h;
}

function delay(ms) { return new Promise(function(r) { setTimeout(r, ms); }); }


/* ===================== TRANSLATIONS ===================== */

class Translations {
  constructor() {
    this.lang = localStorage.getItem('gt_lang') || 'en';
    this.data = {};
  }

  async load() {
    try {
      this.data = await fetch('data/translations.json').then(function(r) { return r.json(); });
    } catch(e) {}
  }

  t(key) {
    var parts = key.split('.');
    var v = this.data[this.lang];
    for (var i = 0; i < parts.length; i++) { v = v && v[parts[i]]; }
    return v || parts[parts.length - 1];
  }

  setLang(lang) {
    this.lang = lang;
    localStorage.setItem('gt_lang', lang);
  }

  applyToPage() {
    var self = this;
    var label = $('currentLang');
    if (label) label.textContent = this.lang.toUpperCase();

    document.querySelectorAll('[data-i18n]').forEach(function(el) {
      var v = self.t(el.dataset.i18n);
      if (v) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function(el) {
      var v = self.t(el.dataset.i18nPlaceholder);
      if (v) el.placeholder = v;
    });

    var travelSel = $('travelersSelect');
    if (travelSel) {
      var cur  = travelSel.value;
      var suf  = self.t('hero.travelerCount');
      travelSel.innerHTML = '';
      for (var i = 1; i <= 5; i++) {
        var opt = document.createElement('option');
        opt.value       = i;
        opt.textContent = (i === 5 ? '5+' : i) + ' ' + suf;
        travelSel.appendChild(opt);
      }
      travelSel.value = cur;
    }

    var starsSel = $('calcStars');
    if (starsSel) {
      var scur = starsSel.value;
      starsSel.innerHTML = '';
      [3, 4, 5].forEach(function(n) {
        var opt = document.createElement('option');
        opt.value       = n;
        opt.textContent = self.t('calculator.stars' + n);
        starsSel.appendChild(opt);
      });
      starsSel.value = scur;
    }
  }
}


/* ===================== NAVBAR ===================== */

class Navbar {
  constructor() {
    this.nav    = $('navbar');
    this.menu   = $('navMenu');
    this.toggle = $('mobileToggle');
    this.bind();
  }

  bind() {
    var self = this;
    window.addEventListener('scroll', function() { self.onScroll(); });
    if (this.toggle && this.menu) {
      this.toggle.addEventListener('click', function() { self.toggleMenu(); });
    }
    document.querySelectorAll('a[href^="#"]').forEach(function(a) {
      a.addEventListener('click', function(e) {
        var target = document.querySelector(a.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        self.closeMenu();
      });
    });
  }

  onScroll() {
    if (!this.nav) return;
    if (window.scrollY > 60) {
      this.nav.classList.add('nav-scrolled');
    } else {
      this.nav.classList.remove('nav-scrolled');
    }
  }

  toggleMenu() {
    var open = this.menu.classList.toggle('open');
    var icon = this.toggle.querySelector('i');
    if (icon) {
      icon.className = open ? 'fas fa-times' : 'fas fa-bars';
    }
  }

  closeMenu() {
    if (!this.menu) return;
    this.menu.classList.remove('open');
    var icon = this.toggle && this.toggle.querySelector('i');
    if (icon) icon.className = 'fas fa-bars';
  }
}


/* ===================== LANGUAGE SWITCHER ===================== */

class LangSwitcher {
  constructor(i18n, onSwitch) {
    this.i18n     = i18n;
    this.onSwitch = onSwitch;
    this.btn      = $('langBtn');
    this.menu     = $('langMenu');
    this.bind();
  }

  bind() {
    var self = this;
    if (this.btn) {
      this.btn.addEventListener('click', function(e) {
        e.stopPropagation();
        self.menu && self.menu.classList.toggle('show');
      });
    }
    document.querySelectorAll('#langMenu button').forEach(function(b) {
      b.addEventListener('click', function() {
        self.i18n.setLang(b.dataset.lang);
        self.i18n.applyToPage();
        self.menu && self.menu.classList.remove('show');
        self.onSwitch && self.onSwitch();
      });
    });
    document.addEventListener('click', function() {
      self.menu && self.menu.classList.remove('show');
    });
  }
}


/* ===================== HERO SLIDER ===================== */

class HeroSlider {
  constructor() {
    this.slides  = window.heroSlides || [];
    this.current = 0;
    this.wrap    = $('heroSlider');
    this.dots    = $('sliderDots');
    this.timer   = null;
    if (!this.wrap || !this.slides.length) return;
    this.build();
    this.bind();
    this.start();
  }

  build() {
    var self = this;
    this.wrap.innerHTML = this.slides.map(function(s, i) {
      return '<div class="hero-slide' + (i === 0 ? ' active' : '') + '" style="background-image:url(\'' + s.image + '\')">'
        + '<div class="hero-overlay"></div>'
        + '<div class="slide-label"><span class="slide-loc">' + s.location + '</span><span class="slide-desc">' + s.description + '</span></div>'
        + '</div>';
    }).join('');

    this.dots.innerHTML = this.slides.map(function(_, i) {
      return '<button class="dot' + (i === 0 ? ' active' : '') + '" data-i="' + i + '"></button>';
    }).join('');

    this.slideEls = Array.from(this.wrap.querySelectorAll('.hero-slide'));
    this.dotEls   = Array.from(this.dots.querySelectorAll('.dot'));
  }

  bind() {
    var self = this;
    var prev = $('prevBtn');
    var next = $('nextBtn');
    if (prev) prev.addEventListener('click', function() { self.prev(); self.restart(); });
    if (next) next.addEventListener('click', function() { self.next(); self.restart(); });
    this.dotEls.forEach(function(d) {
      d.addEventListener('click', function() { self.goTo(+d.dataset.i); self.restart(); });
    });
  }

  goTo(n) {
    this.slideEls[this.current].classList.remove('active');
    this.dotEls[this.current].classList.remove('active');
    this.current = ((n % this.slides.length) + this.slides.length) % this.slides.length;
    this.slideEls[this.current].classList.add('active');
    this.dotEls[this.current].classList.add('active');
  }

  next()    { this.goTo(this.current + 1); }
  prev()    { this.goTo(this.current - 1); }
  start()   { this.timer = setInterval(function() { }, 5000); var self = this; this.timer = setInterval(function() { self.next(); }, 5000); }
  restart() { clearInterval(this.timer); this.start(); }
}


/* ===================== COUNTDOWN ===================== */

class Countdown {
  constructor() {
    this.h   = 23; this.m = 59; this.s = 45;
    this.hEl = $('hours');
    this.mEl = $('minutes');
    this.sEl = $('seconds');
    if (!this.hEl) return;
    var self = this;
    setInterval(function() { self.tick(); }, 1000);
  }

  tick() {
    if      (this.s > 0) this.s--;
    else if (this.m > 0) { this.m--; this.s = 59; }
    else if (this.h > 0) { this.h--; this.m = this.s = 59; }
    else                 { this.h = 23; this.m = this.s = 59; }
    function p(n) { return String(n).padStart(2, '0'); }
    this.hEl.textContent = p(this.h);
    this.mEl.textContent = p(this.m);
    this.sEl.textContent = p(this.s);
  }
}


/* ===================== SCROLL-TO-TOP ===================== */

class ScrollTop {
  constructor() {
    this.btn = $('scrollTop');
    if (!this.btn) return;
    var self = this;
    window.addEventListener('scroll', function() {
      self.btn.classList.toggle('visible', window.scrollY > 500);
    });
    this.btn.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}


/* ===================== SEARCH MODAL ===================== */

class SearchModal {
  constructor(i18n) {
    this.i18n     = i18n;
    this.category = 'all';
    this.build();
    this.bind();
  }

  build() {
    var modal = document.createElement('div');
    modal.id        = 'searchModal';
    modal.className = 'search-modal';
    modal.innerHTML =
      '<div class="sm-box">'
      + '<div class="sm-bar">'
      + '<i class="fas fa-search"></i>'
      + '<input id="smInput" type="text" placeholder="Search tours, destinations…" autocomplete="off">'
      + '<button id="smClear" class="sm-clear-btn"><i class="fas fa-times"></i></button>'
      + '</div>'
      + '<div class="sm-chips" id="smChips">'
      + ['All','Cultural','Adventure','Beach','Nature','Luxury'].map(function(c, i) {
          return '<button class="sm-chip' + (i === 0 ? ' active' : '') + '" data-cat="' + (c === 'All' ? 'all' : c) + '">' + c + '</button>';
        }).join('')
      + '</div>'
      + '<div class="sm-results" id="smResults"><div class="sm-hint"><i class="fas fa-compass"></i><p>Start typing to discover tours…</p></div></div>'
      + '<button class="sm-close" id="smClose"><i class="fas fa-times"></i> Close</button>'
      + '</div>';
    document.body.appendChild(modal);

    var ovl = document.createElement('div');
    ovl.id        = 'smOverlay';
    ovl.className = 'sm-overlay';
    document.body.appendChild(ovl);
  }

  bind() {
    var self  = this;
    var input = $('smInput');
    var clear = $('smClear');

    var openBtn = $('searchBtn');
    if (openBtn) openBtn.addEventListener('click', function() { self.open(); });

    $('smClose')   && $('smClose').addEventListener('click',   function() { self.close(); });
    $('smOverlay') && $('smOverlay').addEventListener('click', function() { self.close(); });
    document.addEventListener('keydown', function(e) { if (e.key === 'Escape') self.close(); });

    var timer;
    if (input) {
      input.addEventListener('input', function() {
        if (clear) clear.classList.toggle('show', input.value.length > 0);
        clearTimeout(timer);
        timer = setTimeout(function() { self.search(input.value.trim()); }, 200);
      });
    }

    if (clear) {
      clear.addEventListener('click', function() {
        input.value = '';
        clear.classList.remove('show');
        self.search('');
      });
    }

    document.querySelectorAll('#smChips .sm-chip').forEach(function(c) {
      c.addEventListener('click', function() {
        document.querySelectorAll('#smChips .sm-chip').forEach(function(x) { x.classList.remove('active'); });
        c.classList.add('active');
        self.category = c.dataset.cat;
        self.search(input ? input.value.trim() : '');
      });
    });
  }

  search(query) {
    var box   = $('smResults');
    if (!box) return;
    var tours = window.allTours || [];
    var q     = query.toLowerCase();
    var cat   = this.category;

    if (!query && cat === 'all') {
      box.innerHTML = '<div class="sm-hint"><i class="fas fa-compass"></i><p>Start typing to discover tours…</p></div>';
      return;
    }

    var matched = tours.filter(function(t) {
      var catOk  = cat === 'all' || t.category === cat;
      var textOk = !q
        || t.name.toLowerCase().indexOf(q) > -1
        || t.country.toLowerCase().indexOf(q) > -1
        || t.description.toLowerCase().indexOf(q) > -1;
      return catOk && textOk;
    });

    if (!matched.length) {
      box.innerHTML = '<div class="sm-hint"><i class="fas fa-search"></i><p>No results for "<strong>' + query + '</strong>"</p></div>';
      return;
    }

    function hl(text, q) {
      if (!q) return text;
      return text.replace(new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'), '<mark>$1</mark>');
    }

    box.innerHTML = matched.slice(0, 12).map(function(t) {
      return '<a class="sm-result" href="pages/tour-details.html?id=' + t.id + '" target="_blank">'
        + '<div class="sm-thumb" style="background-image:url(\'' + t.image + '\')"></div>'
        + '<div class="sm-info">'
        + '<div class="sm-name">' + hl(t.name, query) + '</div>'
        + '<div class="sm-meta"><span><i class="fas fa-map-marker-alt"></i> ' + hl(t.country, query) + '</span><span><i class="fas fa-tag"></i> ' + t.category + '</span><span><i class="fas fa-clock"></i> ' + t.duration + 'd</span></div>'
        + '<div class="sm-stars">' + starsHtml(t.rating) + ' ' + t.rating + '</div>'
        + '</div>'
        + '<div class="sm-price">$' + t.price + '</div>'
        + '</a>';
    }).join('') + (matched.length > 12 ? '<div class="sm-more">+' + (matched.length - 12) + ' more</div>' : '');
  }

  open() {
    $('searchModal') && $('searchModal').classList.add('open');
    $('smOverlay')   && $('smOverlay').classList.add('show');
    document.body.style.overflow = 'hidden';
    setTimeout(function() { var inp = $('smInput'); if (inp) inp.focus(); }, 100);
  }

  close() {
    $('searchModal') && $('searchModal').classList.remove('open');
    $('smOverlay')   && $('smOverlay').classList.remove('show');
    document.body.style.overflow = '';
  }
}


/* ===================== ADVANCED FILTER ===================== */

class AdvancedFilter {
  constructor(tourRenderer, i18n) {
    this.renderer = tourRenderer;
    this.i18n     = i18n;
    this.state    = { budgetMin: 0, budgetMax: 4000, durMin: 1, durMax: 15, category: 'all', rating: 0, sort: 'recommended' };
    this.injectBtn();
    this.buildPanel();
  }

  injectBtn() {
    var row = document.querySelector('.filters');
    if (!row) return;
    var btn = document.createElement('button');
    btn.className   = 'filter-btn filter-adv';
    btn.id          = 'openAdvFilter';
    btn.innerHTML   = '<i class="fas fa-sliders-h"></i> Advanced';
    row.appendChild(btn);
    var self = this;
    btn.addEventListener('click', function() { self.open(); });
  }

  buildPanel() {
    var self = this;
    var panel = document.createElement('div');
    panel.id        = 'advPanel';
    panel.className = 'adv-panel';
    panel.innerHTML =
      '<div class="adv-head">'
      + '<h3><i class="fas fa-sliders-h"></i> Find Your Destination</h3>'
      + '<button id="advClose"><i class="fas fa-times"></i></button>'
      + '</div>'
      + '<div class="adv-body">'

      + '<div class="adv-sec"><label class="adv-label">💰 Budget (USD)</label>'
      + '<div class="range-row"><span id="bMin">$0</span>'
      + '<div class="range-wrap"><input type="range" class="drange" id="bLow" min="0" max="4000" step="50" value="0"><input type="range" class="drange" id="bHigh" min="0" max="4000" step="50" value="4000"><div class="range-fill" id="bFill"></div></div>'
      + '<span id="bMax">$4000</span></div></div>'

      + '<div class="adv-sec"><label class="adv-label">📅 Duration (days)</label>'
      + '<div class="range-row"><span id="dMin">1d</span>'
      + '<div class="range-wrap"><input type="range" class="drange" id="dLow" min="1" max="15" step="1" value="1"><input type="range" class="drange" id="dHigh" min="1" max="15" step="1" value="15"><div class="range-fill" id="dFill"></div></div>'
      + '<span id="dMax">15d</span></div></div>'

      + '<div class="adv-sec"><label class="adv-label">🗺️ Category</label>'
      + '<div class="adv-chips" id="advChips">'
      + [['all','🌍 All'],['Cultural','🏛️ Cultural'],['Adventure','⛰️ Adventure'],['Beach','🏖️ Beach'],['Nature','🌿 Nature'],['Luxury','✨ Luxury']].map(function(c, i) {
          return '<button class="adv-chip' + (i === 0 ? ' on' : '') + '" data-cat="' + c[0] + '">' + c[1] + '</button>';
        }).join('')
      + '</div></div>'

      + '<div class="adv-sec"><label class="adv-label">⭐ Min Rating</label>'
      + '<div class="adv-stars" id="advStars">'
      + [1,2,3,4,5].map(function(n) {
          return '<button class="adv-star" data-s="' + n + '">' + '★'.repeat(n) + '☆'.repeat(5 - n) + ' ' + n + '+</button>';
        }).join('')
      + '</div></div>'

      + '<div class="adv-sec"><label class="adv-label">🔀 Sort by</label>'
      + '<select class="adv-select" id="advSort">'
      + '<option value="recommended">Recommended</option>'
      + '<option value="price-asc">Price: Low → High</option>'
      + '<option value="price-desc">Price: High → Low</option>'
      + '<option value="rating">Highest Rated</option>'
      + '<option value="dur-asc">Shortest First</option>'
      + '<option value="dur-desc">Longest First</option>'
      + '</select></div>'

      + '</div>'
      + '<div class="adv-foot">'
      + '<button class="btn-outline" id="advReset"><i class="fas fa-undo"></i> Reset</button>'
      + '<button class="btn-primary" id="advApply"><i class="fas fa-search"></i> Show Results</button>'
      + '</div>';
    document.body.appendChild(panel);

    var ovl = document.createElement('div');
    ovl.id        = 'advOverlay';
    ovl.className = 'adv-overlay';
    document.body.appendChild(ovl);

    $('advClose')   && $('advClose').addEventListener('click',   function() { self.close(); });
    $('advOverlay') && $('advOverlay').addEventListener('click', function() { self.close(); });
    $('advReset')   && $('advReset').addEventListener('click',   function() { self.reset(); });
    $('advApply')   && $('advApply').addEventListener('click',   function() { self.apply(); });

    document.querySelectorAll('#advChips .adv-chip').forEach(function(c) {
      c.addEventListener('click', function() {
        document.querySelectorAll('#advChips .adv-chip').forEach(function(x) { x.classList.remove('on'); });
        c.classList.add('on');
        self.state.category = c.dataset.cat;
      });
    });

    document.querySelectorAll('#advStars .adv-star').forEach(function(s) {
      s.addEventListener('click', function() {
        document.querySelectorAll('#advStars .adv-star').forEach(function(x) { x.classList.remove('on'); });
        s.classList.add('on');
        self.state.rating = +s.dataset.s;
      });
    });

    $('advSort') && $('advSort').addEventListener('change', function(e) { self.state.sort = e.target.value; });

    this.setupRange('bLow', 'bHigh', 'bMin', 'bMax', 'bFill', function(v) { return '$' + v; }, function(lo, hi) { self.state.budgetMin = lo; self.state.budgetMax = hi; });
    this.setupRange('dLow', 'dHigh', 'dMin', 'dMax', 'dFill', function(v) { return v + 'd'; }, function(lo, hi) { self.state.durMin = lo; self.state.durMax = hi; });
  }

  setupRange(loId, hiId, minLbl, maxLbl, fillId, fmt, onChange) {
    var lo   = $(loId);
    var hi   = $(hiId);
    var minL = $(minLbl);
    var maxL = $(maxLbl);
    var fill = $(fillId);

    function update() {
      var l = +lo.value, h = +hi.value;
      if (l > h) { var tmp = l; l = h; h = tmp; lo.value = l; hi.value = h; }
      if (minL) minL.textContent = fmt(l);
      if (maxL) maxL.textContent = fmt(h);
      if (fill) {
        var mn = +lo.min, mx = +lo.max;
        fill.style.left  = ((l - mn) / (mx - mn) * 100) + '%';
        fill.style.right = (100 - (h - mn) / (mx - mn) * 100) + '%';
      }
      onChange(l, h);
    }

    lo && lo.addEventListener('input', update);
    hi && hi.addEventListener('input', update);
    update();
  }

  reset() {
    this.state = { budgetMin: 0, budgetMax: 4000, durMin: 1, durMax: 15, category: 'all', rating: 0, sort: 'recommended' };
    function sv(id, v) { var el = $(id); if (el) el.value = v; }
    sv('bLow', 0); sv('bHigh', 4000); sv('dLow', 1); sv('dHigh', 15);
    ['bLow','bHigh','dLow','dHigh'].forEach(function(id) {
      var el = $(id); if (el) el.dispatchEvent(new Event('input'));
    });
    document.querySelectorAll('#advChips .adv-chip').forEach(function(c, i) { c.classList.toggle('on', i === 0); });
    document.querySelectorAll('#advStars .adv-star').forEach(function(s) { s.classList.remove('on'); });
    var sort = $('advSort'); if (sort) sort.value = 'recommended';
    this.apply();
  }

  apply() {
    var s    = this.state;
    var list = (window.allTours || []).filter(function(t) {
      if (t.price    < s.budgetMin || t.price    > s.budgetMax) return false;
      if (t.duration < s.durMin    || t.duration > s.durMax)    return false;
      if (s.category !== 'all' && t.category !== s.category)   return false;
      if (t.rating < s.rating)                                  return false;
      return true;
    });

    list = list.sort(function(a, b) {
      if (s.sort === 'price-asc')   return a.price    - b.price;
      if (s.sort === 'price-desc')  return b.price    - a.price;
      if (s.sort === 'rating')      return b.rating   - a.rating;
      if (s.sort === 'dur-asc')     return a.duration - b.duration;
      if (s.sort === 'dur-desc')    return b.duration - a.duration;
      return b.rating - a.rating;
    });

    this.renderer.renderFiltered(list);
    this.close();
    showToast('Found ' + list.length + ' tour' + (list.length !== 1 ? 's' : ''), 'success');
    setTimeout(function() {
      var sec = $('tours'); if (sec) sec.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  }

  open() {
    $('advPanel')   && $('advPanel').classList.add('open');
    $('advOverlay') && $('advOverlay').classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  close() {
    $('advPanel')   && $('advPanel').classList.remove('open');
    $('advOverlay') && $('advOverlay').classList.remove('show');
    document.body.style.overflow = '';
  }
}


/* ===================== HOTELS SECTION ===================== */

class HotelsSection {
  constructor(i18n) {
    this.i18n = i18n;
    this.hotelData = [
      { country:'France',      flag:'🇫🇷', name:'Hôtel Plaza Athénée',        stars:5, price:580,  img:'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80',  amenities:['Spa','Rooftop Bar','Michelin Restaurant','Pool'] },
      { country:'Japan',       flag:'🇯🇵', name:'Park Hyatt Tokyo',            stars:5, price:420,  img:'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80', amenities:['Onsen','Sky Bar','City View','Gym'] },
      { country:'UAE',         flag:'🇦🇪', name:'Burj Al Arab Jumeirah',       stars:5, price:1200, img:'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80',  amenities:['Private Beach','Butler Service','Helipad','Pool'] },
      { country:'Greece',      flag:'🇬🇷', name:'Canaves Oia Boutique Hotel',  stars:5, price:650,  img:'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80', amenities:['Caldera View','Infinity Pool','Spa','Wine Cellar'] },
      { country:'USA',         flag:'🇺🇸', name:'The Plaza Hotel New York',    stars:5, price:800,  img:'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80', amenities:['Central Park View','Champagne Bar','Spa','Gym'] },
      { country:'Indonesia',   flag:'🇮🇩', name:'COMO Uma Ubud Bali',          stars:5, price:380,  img:'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80', amenities:['Jungle View','Infinity Pool','Yoga','Spa'] },
      { country:'Italy',       flag:'🇮🇹', name:'Hotel Danieli Venice',        stars:5, price:720,  img:'https://images.unsplash.com/photo-1543286386-713bdd548da4?w=800&q=80',  amenities:['Canal View','Gothic Palace','Terrace Restaurant','Bar'] },
      { country:'Maldives',    flag:'🇲🇻', name:'Soneva Jani Maldives',        stars:5, price:1800, img:'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80', amenities:['Overwater Villa','Observatory','Spa','Dive Center'] },
      { country:'Switzerland', flag:'🇨🇭', name:"Badrutt's Palace St. Moritz", stars:5, price:950,  img:'https://images.unsplash.com/photo-1529290130-4ca3753253ae?w=800&q=80',  amenities:['Ski-in/Ski-out','Lake View','Spa','Fine Dining'] },
      { country:'Spain',       flag:'🇪🇸', name:'Hotel Arts Barcelona',        stars:5, price:460,  img:'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&q=80',  amenities:['Beachfront','Rooftop Pool','Sea View','Spa'] },
      { country:'Morocco',     flag:'🇲🇦', name:'Royal Mansour Marrakech',     stars:5, price:700,  img:'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80', amenities:['Private Riads','Hammam','Cooking School','Garden'] },
      { country:'Iceland',     flag:'🇮🇸', name:'The Retreat at Blue Lagoon',  stars:5, price:1100, img:'https://images.unsplash.com/photo-1504829857797-ddff29c27927?w=800&q=80', amenities:['Geothermal Pool','Lava Cave Spa','Northern Lights','Suites'] },
    ];
    this.inject();
  }

  inject() {
    var pkg = $('packages');
    if (!pkg) return;
    var sec = document.createElement('section');
    sec.className = 'section bg-white';
    sec.id        = 'hotels';
    sec.innerHTML =
      '<div class="container">'
      + '<div class="section-header">'
      + '<div class="badge badge-gold"><i class="fas fa-hotel"></i> Curated Luxury</div>'
      + '<h2 class="section-title">World-Class Hotels</h2>'
      + '<p class="section-subtitle">Handpicked luxury stays with local laws &amp; safety guides</p>'
      + '</div>'
      + '<div class="hotels-grid" id="hotelsGrid"></div>'
      + '</div>';
    pkg.parentNode.insertBefore(sec, pkg);
    this.render();
  }

  render() {
    var grid  = $('hotelsGrid');
    if (!grid) return;
    var laws  = window.countryLaws || {};
    var self  = this;

    grid.innerHTML = this.hotelData.map(function(h, i) {
      var l        = laws[h.country];
      var lawsHtml = l
        ? l.laws.slice(0, 4).map(function(r) {
            return '<div class="law-row"><span class="law-ico">' + r.icon + '</span><span class="law-txt">' + r.text + '</span></div>';
          }).join('')
        : '<div class="law-row"><span class="law-ico">ℹ️</span><span class="law-txt">Check local regulations before travelling.</span></div>';

      return '<div class="hotel-card">'
        + '<div class="hotel-img-wrap">'
        + '<img src="' + h.img + '" alt="' + h.name + '" loading="lazy">'
        + '<div class="hotel-ctag">' + h.flag + ' ' + h.country + '</div>'
        + '<div class="hotel-stag">' + '★'.repeat(h.stars) + '</div>'
        + '</div>'
        + '<div class="hotel-body">'
        + '<h3 class="hotel-name">' + h.name + '</h3>'
        + '<div class="hotel-amenities">' + h.amenities.map(function(a) { return '<span class="amenity-tag">' + a + '</span>'; }).join('') + '</div>'
        + '<div class="hotel-price-row">'
        + '<div><div class="hotel-from">From</div><div class="hotel-price">$' + h.price + '<span>/night</span></div></div>'
        + '<button class="btn-primary btn-small hotel-book">Book Now</button>'
        + '</div>'
        + '</div>'
        + '<div class="hotel-laws">'
        + '<div class="laws-head"><i class="fas fa-shield-alt"></i> ' + h.flag + ' ' + h.country + ' — Laws &amp; Safety</div>'
        + '<div class="laws-rows">' + lawsHtml + '</div>'
        + '<button class="laws-more" data-country="' + h.country + '"><i class="fas fa-chevron-down"></i> View all rules</button>'
        + '</div>'
        + '</div>';
    }).join('');

    grid.querySelectorAll('.hotel-book').forEach(function(b) {
      b.addEventListener('click', function() {
        var contact = $('contact');
        if (contact) contact.scrollIntoView({ behavior: 'smooth' });
      });
    });

    grid.querySelectorAll('.laws-more').forEach(function(b) {
      b.addEventListener('click', function() { self.openLawsModal(b.dataset.country); });
    });
  }

  openLawsModal(country) {
    var laws = window.countryLaws || {};
    var data = laws[country];
    if (!data) return;

    document.getElementById('lawsModal')    && document.getElementById('lawsModal').remove();
    document.getElementById('lawsModalOvl') && document.getElementById('lawsModalOvl').remove();

    var modal = document.createElement('div');
    modal.id        = 'lawsModal';
    modal.className = 'laws-modal';
    modal.innerHTML =
      '<div class="laws-inner">'
      + '<div class="laws-mhead">'
      + '<h2>' + data.flag + ' ' + country + ' — Laws &amp; Safety</h2>'
      + '<button id="lawsClose"><i class="fas fa-times"></i></button>'
      + '</div>'
      + '<p class="laws-intro">Important legal and safety rules every traveller must respect in <strong>' + country + '</strong>.</p>'
      + '<div class="laws-grid">'
      + data.laws.map(function(r) {
          return '<div class="laws-item"><div class="laws-ico">' + r.icon + '</div><p>' + r.text + '</p></div>';
        }).join('')
      + '</div>'
      + '<div class="laws-mfoot"><i class="fas fa-info-circle"></i> Always check official government travel advisories before departure.</div>'
      + '</div>';
    document.body.appendChild(modal);

    var ovl = document.createElement('div');
    ovl.id        = 'lawsModalOvl';
    ovl.className = 'laws-ovl';
    document.body.appendChild(ovl);

    requestAnimationFrame(function() { modal.classList.add('open'); ovl.classList.add('show'); });
    document.body.style.overflow = 'hidden';

    function close() {
      modal.classList.remove('open');
      ovl.classList.remove('show');
      setTimeout(function() { modal.remove(); ovl.remove(); }, 350);
      document.body.style.overflow = '';
    }

    $('lawsClose') && $('lawsClose').addEventListener('click', close);
    ovl.addEventListener('click', close);
  }
}


/* ===================== TOUR RENDERER ===================== */

class TourRenderer {
  constructor(i18n) {
    this.i18n   = i18n;
    this.tours  = window.allTours || [];
    this.shown  = 12;
    this.filter = 'all';
    this.bindFilters();
    this.bindLoadMore();
    this.renderAll();
  }

  tourCard(t, i) {
    var disc = t.discount
      ? '<div class="disc-badge">-' + Math.round((1 - t.price / t.originalPrice) * 100) + '%</div>'
      : '';
    return '<div class="card tour-card" data-category="' + t.category + '">'
      + '<a href="pages/tour-details.html?id=' + t.id + '" target="_blank" class="card-link">'
      + '<div class="tour-img-wrap">'
      + '<img src="' + t.image + '" alt="' + t.name + '" loading="lazy">'
      + disc
      + '<div class="tour-cat-badge">' + t.category + '</div>'
      + '</div>'
      + '<div class="tour-body">'
      + '<h3 class="tour-title">' + t.name + '</h3>'
      + '<div class="tour-meta">'
      + '<span><i class="fas fa-map-marker-alt"></i> ' + t.country + '</span>'
      + '<span><i class="fas fa-calendar"></i> ' + t.duration + ' ' + this.i18n.t('tours.days') + '</span>'
      + '<span><i class="fas fa-star"></i> ' + t.rating + '</span>'
      + '</div>'
      + '<p class="tour-desc">' + t.description + '</p>'
      + '<div class="tour-foot">'
      + '<div class="price-tag">$' + t.price + '</div>'
      + '<span class="btn-primary btn-small">' + this.i18n.t('tours.bookNow') + '</span>'
      + '</div>'
      + '</div>'
      + '</a>'
      + '</div>';
  }

  renderFiltered(list) {
    var grid = $('toursGrid');
    if (!grid) return;
    grid.className = 'grid';
    var self = this;
    grid.innerHTML = list.map(function(t, i) { return self.tourCard(t, i); }).join('');
    var btn = $('loadMoreBtn');
    if (btn) btn.style.display = 'none';
  }

  renderAll() {
    this.renderDeals();
    this.renderDestinations();
    this.renderTours();
    this.renderPackages();
    this.renderReviews();
  }

  renderDeals() {
    var el = $('dealsGrid');
    if (!el) return;
    var self = this;
    var list = this.tours.filter(function(t) { return t.discount; }).slice(0, 6);
    el.innerHTML = list.map(function(d, i) {
      var pct = Math.round((1 - d.price / d.originalPrice) * 100);
      return '<div class="card deal-card">'
        + '<a href="pages/tour-details.html?id=' + d.id + '" target="_blank" class="card-link">'
        + '<div class="deal-img">'
        + '<img src="' + d.image + '" alt="' + d.name + '" loading="lazy">'
        + '<div class="disc-badge">-' + pct + '%</div>'
        + '<div class="grad-overlay"></div>'
        + '</div>'
        + '<div class="deal-body">'
        + '<h3>' + d.name + '</h3>'
        + '<div class="rating"><div class="stars">' + starsHtml(d.rating) + '</div><span>(' + d.reviews + ' ' + self.i18n.t('deals.reviews') + ')</span></div>'
        + '<p>' + d.description + '</p>'
        + '<div class="deal-foot">'
        + '<div><div class="orig-price">$' + d.originalPrice + '</div><div class="price-tag">$' + d.price + '</div></div>'
        + '<span class="btn-primary btn-small">' + self.i18n.t('deals.bookNow') + '</span>'
        + '</div>'
        + '</div>'
        + '</a>'
        + '</div>';
    }).join('');
  }

  renderDestinations() {
    var el = $('destinationsGrid');
    if (!el) return;
    var seen = {}, dests = [];
    this.tours.forEach(function(t) {
      if (!seen[t.country] && dests.length < 6) { seen[t.country] = 1; dests.push(t); }
    });
    var self = this;
    el.className = 'bento-grid';
    el.innerHTML = dests.map(function(d, i) {
      return '<div class="card dest-card">'
        + '<img src="' + d.image + '" alt="' + d.country + '" loading="lazy">'
        + '<div class="grad-overlay"></div>'
        + '<div class="dest-overlay">'
        + '<div class="dest-cat">' + d.category + '</div>'
        + '<h3 class="dest-name">' + d.country + '</h3>'
        + '<p class="dest-desc">' + d.description + '</p>'
        + '<div class="dest-foot">'
        + '<div><div class="dest-from">' + self.i18n.t('destinations.from') + '</div><div class="price-tag">' + '$' + d.price + '</div></div>'
        + '<a href="pages/tour-details.html?id=' + d.id + '" target="_blank" class="btn-primary btn-small">' + self.i18n.t('destinations.explore') + '</a>'
        + '</div>'
        + '</div>'
        + '</div>';
    }).join('');
  }

  renderTours() {
    var el = $('toursGrid');
    if (!el) return;
    var self   = this;
    var source = this.filter === 'all' ? this.tours : this.tours.filter(function(t) { return t.category === self.filter; });
    var list   = source.slice(0, this.shown);
    el.className = 'grid';
    el.innerHTML = list.map(function(t, i) { return self.tourCard(t, i); }).join('');
    var btn   = $('loadMoreBtn');
    if (btn) btn.style.display = list.length < source.length ? 'inline-flex' : 'none';
  }

  renderPackages() {
    var el = $('packagesGrid');
    if (!el) return;
    var self = this;
    var pkgs = [
      { name:'European Explorer',   price:2499, dur:14, f:['5-Star Hotels','All Meals','Private Guide','Airport Transfers','10 Cities','Museum Entries'] },
      { name:'Asian Adventure',     price:1899, dur:10, f:['4-Star Hotels','Breakfast & Dinner','Group Tours','Domestic Flights','Cultural Shows','Shopping'] },
      { name:'Caribbean Dreams',    price:3299, dur:7,  f:['Beach Resort','All-Inclusive','Water Sports','Spa Access','Island Hopping','Sunset Cruises'] },
      { name:'Middle East Magic',   price:2799, dur:12, f:['Luxury Hotels','Desert Safari','City Tours','Traditional Dining','Shopping','Cultural Sites'] },
      { name:'South American Trek', price:2199, dur:15, f:['Eco Lodges','Hiking Tours','Wildlife Safaris','Local Cuisine','Adventure Activities','Nature Guides'] },
      { name:'African Safari',      price:3499, dur:10, f:['Safari Camps','Game Drives','Big Five Tours','Bush Dinners','Photography Tours','Conservation'] }
    ];
    el.innerHTML = pkgs.map(function(p, i) {
      return '<div class="card package-card">'
        + '<div class="pkg-head"><h3>' + p.name + '</h3><div class="pkg-price">$' + p.price + '</div><div class="pkg-dur">' + p.dur + ' ' + self.i18n.t('packages.days') + '</div></div>'
        + '<div class="pkg-feats"><ul>' + p.f.map(function(f) { return '<li><i class="fas fa-check-circle"></i>' + f + '</li>'; }).join('') + '</ul></div>'
        + '<div class="pkg-foot"><button class="btn-primary" data-scroll-to="contact">' + self.i18n.t('packages.bookPackage') + '</button></div>'
        + '</div>';
    }).join('');

    el.querySelectorAll('[data-scroll-to]').forEach(function(b) {
      b.addEventListener('click', function() {
        var target = document.getElementById(b.dataset.scrollTo);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  renderReviews() {
    var el = $('reviewsSlider');
    if (!el) return;
    var reviews = [
      { name:'Sarah Johnson',  photo:'https://i.pravatar.cc/150?img=5',  r:5, t:'Amazing experience! The tour was perfectly organised and every detail was taken care of.' },
      { name:'Michael Chen',   photo:'https://i.pravatar.cc/150?img=12', r:5, t:'Best vacation ever! From the hotel to the activities, everything exceeded our expectations.' },
      { name:'Emma Williams',  photo:'https://i.pravatar.cc/150?img=9',  r:4, t:'Great city tour with a knowledgeable guide. Well planned and gave us enough free time.' },
      { name:'David Brown',    photo:'https://i.pravatar.cc/150?img=14', r:5, t:'Excellent service, beautiful locations, unforgettable memories! Will definitely book again.' },
      { name:'Lisa Anderson',  photo:'https://i.pravatar.cc/150?img=20', r:5, t:'The best travel experience of my life. Professional team that went above and beyond.' },
      { name:'James Wilson',   photo:'https://i.pravatar.cc/150?img=33', r:5, t:'Fantastic trip with amazing accommodations and great food. Worth every penny!' }
    ];
    el.innerHTML = reviews.map(function(r) {
      return '<div class="review-card">'
        + '<div class="review-head">'
        + '<img src="' + r.photo + '" alt="' + r.name + '" class="review-av" loading="lazy">'
        + '<div><h4>' + r.name + '</h4><div class="review-stars">' + starsHtml(r.r) + '</div></div>'
        + '</div>'
        + '<p class="review-txt">"' + r.t + '"</p>'
        + '</div>';
    }).join('');
  }

  bindFilters() {
    var self = this;
    document.querySelectorAll('.filter-btn:not(.filter-adv)').forEach(function(btn) {
      btn.addEventListener('click', function() {
        document.querySelectorAll('.filter-btn:not(.filter-adv)').forEach(function(b) { b.classList.remove('active'); });
        btn.classList.add('active');
        self.filter = btn.dataset.filter;
        self.shown  = 12;
        self.renderTours();
      });
    });
  }

  bindLoadMore() {
    var self = this;
    var btn  = $('loadMoreBtn');
    if (btn) {
      btn.addEventListener('click', function() { self.shown += 12; self.renderTours(); });
    }
  }
}


/* ===================== BUDGET CALCULATOR ===================== */

class Calculator {
  constructor(i18n) {
    this.i18n = i18n;
    var form  = $('calculatorForm');
    if (!form) return;
    var self = this;
    form.addEventListener('submit', function(e) { e.preventDefault(); self.calc(); });
    form.querySelectorAll('input').forEach(function(inp) {
      inp.addEventListener('input', function() { resetField(inp); });
    });
  }

  calc() {
    var days  = +($('calcDays')     && $('calcDays').value)     || 5;
    var stars = +($('calcStars')    && $('calcStars').value)    || 4;
    var pax   = +($('calcTravelers') && $('calcTravelers').value) || 1;
    var acc   = ({ 3:50, 4:100, 5:200 }[stars] || 75) * days * pax;
    var food  = 30 * days * pax;
    var trans = 20 * days * pax;
    var act   = 50 * days * pax;

    function set(id, val) { var el = $(id); if (el) el.textContent = '$' + val; }
    set('resultAccommodation', acc);
    set('resultFood',          food);
    set('resultTransport',     trans);
    set('resultActivities',    act);
    set('resultTotal',         acc + food + trans + act);

    var res = $('calculatorResult');
    if (res) {
      res.style.display = 'block';
      res.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }
}


/* ===================== FORMS ===================== */

class Forms {
  constructor(i18n) {
    this.i18n = i18n;
    this.bindSearch();
    this.bindContact();
    this.bindNewsletter();
  }

  loading(btn, on) {
    if (!btn) return;
    if (on) { btn.dataset.orig = btn.innerHTML; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>'; btn.disabled = true; }
    else    { btn.innerHTML = btn.dataset.orig; btn.disabled = false; }
  }

  resetForm(form) {
    form.reset();
    form.querySelectorAll('input,textarea,select').forEach(function(el) { resetField(el); });
  }

  bindSearch() {
    var self = this;
    var form = $('searchForm');
    if (!form) return;
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      var inputs = form.querySelectorAll('input[type="text"]');
      var from   = inputs[0];
      var to     = inputs[1];
      var date   = form.querySelector('input[type="date"]');
      var ok     = true;
      if (from && !from.value.trim()) { setFieldError(from, '—'); ok = false; } else if (from) setFieldOk(from);
      if (to   && !to.value.trim())   { setFieldError(to, '—');   ok = false; } else if (to)   setFieldOk(to);
      if (date && !date.value)        { setFieldError(date, '—'); ok = false; } else if (date) setFieldOk(date);
      if (!ok) return;
      var btn = form.querySelector('button[type="submit"]');
      self.loading(btn, true);
      setTimeout(function() {
        self.loading(btn, false);
        showToast(self.i18n.t('alerts.searchProcessed'), 'success');
        self.resetForm(form);
      }, 900);
    });
  }

  bindContact() {
    var self = this;
    var form = $('contactForm');
    if (!form) return;
    form.querySelectorAll('input,textarea').forEach(function(el) {
      el.addEventListener('input', function() { resetField(el); });
    });
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      var name  = form.querySelector('input[type="text"]');
      var phone = form.querySelector('input[type="tel"]');
      var email = form.querySelector('input[type="email"]');
      var dest  = form.querySelectorAll('input[type="text"]')[1];
      var msg   = form.querySelector('textarea');
      var ok    = true;
      if (name  && !name.value.trim())   { setFieldError(name,  '—'); ok = false; } else if (name)  setFieldOk(name);
      if (phone && !isPhone(phone.value)){ setFieldError(phone, '—'); ok = false; } else if (phone) setFieldOk(phone);
      if (email && !isEmail(email.value)){ setFieldError(email, '—'); ok = false; } else if (email) setFieldOk(email);
      if (dest  && !dest.value.trim())   { setFieldError(dest,  '—'); ok = false; } else if (dest)  setFieldOk(dest);
      if (msg   && msg.value.trim().length < 10) { setFieldError(msg, '—'); ok = false; } else if (msg) setFieldOk(msg);
      if (!ok) return;
      var btn = form.querySelector('button[type="submit"]');
      self.loading(btn, true);
      setTimeout(function() {
        self.loading(btn, false);
        showToast(self.i18n.t('alerts.thankYouContact'), 'success');
        self.resetForm(form);
      }, 1000);
    });
  }

  bindNewsletter() {
    var self  = this;
    var form  = $('newsletterForm');
    if (!form) return;
    var input = form.querySelector('input[type="email"]');
    if (input) input.addEventListener('input', function() { resetField(input); });
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      if (!isEmail(input ? input.value : '')) { setFieldError(input, 'example@mail.com'); return; }
      setFieldOk(input);
      var btn = form.querySelector('button[type="submit"]');
      self.loading(btn, true);
      setTimeout(function() {
        self.loading(btn, false);
        showToast(self.i18n.t('alerts.thankYouSubscribe'), 'success');
        self.resetForm(form);
      }, 800);
    });
  }
}


/* ===================== AUTH UI ===================== */

function updateAuthUI() {
  var auth     = new AuthSystem();
  var loginBtn = $('loginBtn');
  var userBtn  = $('userBtn');
  if (auth.isLoggedIn()) {
    if (loginBtn) loginBtn.style.display = 'none';
    if (userBtn)  {
      userBtn.style.display = 'flex';
      userBtn.addEventListener('click', function() { location.href = 'pages/profile.html'; });
    }
  } else {
    if (loginBtn) loginBtn.style.display = 'inline-flex';
    if (userBtn)  userBtn.style.display  = 'none';
  }
  var favBtn = $('favoritesBtn');
  if (favBtn) {
    favBtn.addEventListener('click', function() {
      if (auth.isLoggedIn()) location.href = 'pages/profile.html';
      else showToast('Please log in to view your favourites', 'info');
    });
  }
}


/* ===================== CHAT BUTTON ===================== */

function bindChat(i18n) {
  var btn = $('chatBtn');
  if (btn) {
    btn.addEventListener('click', function() {
      showToast(i18n.t('chat') || 'Live Chat coming soon!', 'info');
    });
  }
}


/* ===================== INIT ===================== */

document.addEventListener('DOMContentLoaded', async function() {
  var i18n = new Translations();
  await i18n.load();
  i18n.applyToPage();

  var navbar   = new Navbar();
  var slider   = new HeroSlider();
  var countdown = new Countdown();
  var scrollTop = new ScrollTop();
  var renderer = new TourRenderer(i18n);
  var hotels   = new HotelsSection(i18n);
  var search   = new SearchModal(i18n);
  var filter   = new AdvancedFilter(renderer, i18n);
  var calc     = new Calculator(i18n);
  var forms    = new Forms(i18n);
  var langSwitch = new LangSwitcher(i18n, function() { renderer.renderAll(); });

  updateAuthUI();
  bindChat(i18n);
});

const quotesWork = [
	"And that there is not for man except that (good) for which he strives— Surah Al-Najm:39",
	"I'm a great believer in luck, and I find the harder I work, the more I have of it — Thomas Jefferson ",
	"Success is not final; failure is not fatal: It is the courage to continue that counts — Winston Churchill",
	"The reward of a thing well done is to have done it — Ralph Waldo Emerson",
	"Quality means doing it right when no one is looking — Mark Twain",
	"If you get tired, learn to rest, not to quit — Banksy",
	"In the name of God, stop a moment, cease your work, look around you ― Leo Tolstoy",
	"Action may not always bring happiness, but there is no happiness without action ― William James",
	"When he worked, he really worked. But when he played, he really PLAYED ― Dr. Seuss",
	"Work without love is slavery ― Mother Teresa"
]

const quotesLife =[
	"And whether ye hide your word or publish it, He certainly has (full) knowledge, of the secrets of (all) hearts — Surah Al-Mulk:13",
	"Life is what happens to us while we are making other plans — John Lennon",
	"You may not control all the events that happen to you, but you can decide not to be reduced by them — Maya Angelou",
	"Life is very interesting … In the end, some of your greatest pains become your greatest strengths — Drew Barrymore",
	"The big secret in life is that there is no big secret. Whatever your goal, you can get there if you’re willing to work — Oprah Winfrey",
	"What we do for ourselves dies with us. What we do for others and the world remains and is immortal — Albert Pine",
	"It does not matter how long you are spending on the earth, how much money you have gathered, or how much attention you have received. It is the amount of positive vibration you have radiated in life that matters — Amit Ray",
	"When thinking about life, remember this: no amount of guilt can change the past and no amount of anxiety can change the future — Unknown",
	"The two most important days in your life are the day you’re born and the day you find out why — Mark Twain",
	"In any situation in life, you always have three choices: you can change it, you can accept it, or you can leave it — Naval Ravikant",
	"My life is my message – Mahatma Gandhi",
	"If you want to be happy, be — Leo Tolstoy",
	"Spread love everywhere you go — Mother Teresa",
	"Let love rule — Lenny Kravitz",
	"He who has a why to live can bear almost any how — Friedrich Nietzsche",
	"The best things in life aren’t things — Unknown",
	"Life is ten percent what happens to you and ninety percent how you respond to it — Lou Holtz",
	"In a gentle way, you can shake the world — Mahatma Gandhi",
]

const quotesBalance =[
	"Mathematics expresses values that reflect the cosmos, including orderliness, balance, harmony, logic, and abstract beauty ― Deepak Chopra",
	"You must let what happens happen. Everything must be equal in your eyes, good and evil, beautiful and ugly, foolish and wise ― Michael Ende",
	"Everything has boundaries. The same holds true with thought. You shouldn't fear boundaries, but you should not be afraid of destroying them. That's what is most important if you want to be free: respect for and exasperation with boundaries ― Haruki Murakami",
	"Life is like riding a bicycle. To keep your balance, you must keep moving ― Albert Einstein",
	"Balance is not something you find, it’s something you create — Jana Kingsford",
	"Be moderate in order to taste the joys of life in abundance — Epicurus",
	"You can't do a good job if your job is all you do — Katie Thurmes"
]


let quoteWorkCard = document.getElementById("quote-work")
if(quoteWorkCard != null) {
	quoteWorkCard.innerText = quotesWork[Math.floor(Math.random() * quotesWork.length)]
	setInterval(() => {
	  quoteWorkCard.innerText = quotesWork[Math.floor(Math.random() * quotesWork.length)]
	}, Math.floor(Math.random() * (9876 - 4567 + 1)) + 4567)
}


let quoteLifeCard = document.getElementById("quote-life")
if(quoteLifeCard != null) {
	quoteLifeCard.innerText = quotesLife[Math.floor(Math.random() * quotesLife.length)]
	setInterval(() => {
	  quoteLifeCard.innerText = quotesLife[Math.floor(Math.random() * quotesLife.length)]
	}, Math.floor(Math.random() * (9876 - 4567 + 1)) + 4567)
}

let quoteBalanceCard = document.getElementById("quote-balance")
if(quoteBalanceCard != null) {
	quoteBalanceCard.innerText = quotesBalance[Math.floor(Math.random() * quotesBalance.length)]
	setInterval(() => {
	  quoteBalanceCard.innerText = quotesBalance[Math.floor(Math.random() * quotesBalance.length)]
	}, Math.floor(Math.random() * (9876 - 4567 + 1)) + 4567)
}

// Auto Scroll 'card-body'
document.addEventListener("DOMContentLoaded", () => {
  const cardBodies = document.querySelectorAll(".card-body");

  // Utility: random delay between 3–7s
  function randomDelay() {
    return (Math.floor(Math.random() * 5) + 3) * 1000; // ms
  }
  // Utility: random scroll duration between 1–3s
  function randomDuration() {
    return (Math.floor(Math.random() * 3) + 1) * 1000; // ms
  }

  // Smooth scroll to target position
  function smoothScroll(element, target, duration = randomDuration()) {
    return new Promise(resolve => {
      const start = element.scrollTop;
      const distance = target - start;
      let startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        element.scrollTop = start + distance * progress;

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          resolve();
        }
      }

      requestAnimationFrame(step);
    });
  }

  // Loop behaviour for one element
  async function autoScroll(element) {
    while (true) {
      await new Promise(r => setTimeout(r, randomDelay()));
      await smoothScroll(element, element.scrollHeight - element.clientHeight);

      await new Promise(r => setTimeout(r, randomDelay()));
      await smoothScroll(element, 0);
    }
  }

  // Apply to all .card-body elements
  cardBodies.forEach(el => {
    if (el.scrollHeight > el.clientHeight) {
      autoScroll(el);
    }
  });
});

// Scroll Affordance - Show fade indicators on horizontal scroll sections
document.addEventListener("DOMContentLoaded", () => {
  const scrollWrappers = document.querySelectorAll('.scroll-wrapper');

  scrollWrappers.forEach(wrapper => {
    const scrollArea = wrapper.querySelector('.overflow-x-scroll');
    if (!scrollArea) return;

    function updateFades() {
      const scrollLeft = scrollArea.scrollLeft;
      const scrollWidth = scrollArea.scrollWidth;
      const clientWidth = scrollArea.clientWidth;

      // Show left fade if scrolled right
      if (scrollLeft > 10) {
        wrapper.classList.add('show-left-fade');
      } else {
        wrapper.classList.remove('show-left-fade');
      }

      // Show right fade if more content to scroll
      if (scrollLeft < scrollWidth - clientWidth - 10) {
        wrapper.classList.add('show-right-fade');
      } else {
        wrapper.classList.remove('show-right-fade');
      }
    }

    // Initial check
    updateFades();

    // Update on scroll
    scrollArea.addEventListener('scroll', updateFades, { passive: true });

    // Update on resize
    window.addEventListener('resize', updateFades, { passive: true });
  });
});

const ansArray = [
	"true","correct","yes","right","accurate","valid",
	"betul","sungguh","ya","benar","tepat","haah","ha'ah",
	"yup","yups","y","t","1","em","yea",
	"hai",
	"ran'galhu","rangalhu","kanaaiy","munaasibu","aan","aan'","saḩḩa","sahha",
];

let hackering = () => {
  jawaban = document.getElementById("answer").value;
  console.log(jawaban);
  if(ansArray.includes(jawaban.toLowerCase())) {
    const title = "The Doorway <i>is Opened!</i>";
    let modalTitle = document.getElementById('takdeeModalLabel');
    modalTitle.innerHTML = title;
    let box = document.getElementById('box');
    box.innerHTML = "Congrtulations code breaker person! 👀<br />Here are some goodies for you:<br /><ol><li><a href='/docs/'>Some documents</a></li><li>...</li><li>Unlisted YouTube videos:<ul><li><a href='https://youtu.be/haeEC00aPTM'>Maya x Rudzainy Solemnization</a></li><li><a href='https://youtu.be/VVevtD-_F8Y'>Test link</a></li></ul></li><li><a href='https://rudzainy.blogspot.com/'>Old blog</a></li></ol><br /><h2>Thinking of a name for this section 🤔</h2><ul><li><a href='/components/index.html'>Components</a></li><li><a href='https://rudzainy.github.io'>rudzainy.github.io</a></li><li>3</li><li>4</li></ul>";
  };
};

// SmartImage: swap failed images for the songket-stripe placeholder
(function () {
  function toPlaceholder(img) {
    var frame = img.closest('.smart-image');
    if (!frame) return;
    var label = img.getAttribute('data-fallback') || img.getAttribute('alt') || 'image';
    frame.classList.add('smart-image-placeholder');
    frame.setAttribute('role', 'img');
    frame.setAttribute('aria-label', label);
    frame.innerHTML = '<span class="label"></span>';
    frame.querySelector('.label').textContent = label;
  }
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG' && t.closest('.smart-image')) toPlaceholder(t);
  }, true); // capture: image error events don't bubble
})();

// Navbar scroll-reveal: below lg the navbar is sticky; it slides away while
// scrolling down and returns on any upward scroll (CSS: .navbar.is-scroll-hidden)
(function () {
  var nav = document.querySelector('.navbar');
  if (!nav || !window.matchMedia) return;

  var HIDE_CLASS = 'is-scroll-hidden';
  var THRESHOLD = 6; // px of travel to ignore as jitter
  var mq = window.matchMedia('(max-width: 991.98px)');
  var lastY = window.pageYOffset;
  var ticking = false;

  function menuOpen() {
    return !!nav.querySelector('.navbar-collapse.show, .navbar-collapse.collapsing');
  }

  function keyboardInside() {
    try { return nav.matches(':has(:focus-visible)'); } catch (e) { return false; }
  }

  function show() { nav.classList.remove(HIDE_CLASS); }

  function update() {
    ticking = false;
    if (!mq.matches) { show(); return; }
    var y = Math.max(0, window.pageYOffset);
    if (y <= nav.offsetHeight || menuOpen() || keyboardInside()) {
      show();
      lastY = y;
      return;
    }
    var delta = y - lastY;
    if (Math.abs(delta) < THRESHOLD) return;
    nav.classList.toggle(HIDE_CLASS, delta > 0);
    lastY = y;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }, { passive: true });

  nav.addEventListener('focusin', show);
  nav.addEventListener('show.bs.collapse', show);

  var onChange = function () { show(); lastY = window.pageYOffset; };
  if (mq.addEventListener) mq.addEventListener('change', onChange);
  else if (mq.addListener) mq.addListener(onChange);
})();

// Index cards (homepage + section indexes): staggered entrance, long-press
// peek modal, and random name effects on the homepage name card.
// A long press (mouse or touch) or the ContextMenu key / Shift+F10 on a
// focused card opens the peek:
//   post card  -> a scaled, live preview of the post, cut off at the modal's foot
//   media card -> the image, full size
//   info card  -> the card's content, set large
//   name card  -> no modal; one of several letter effects plays in place
(function () {
  var body = document.body;
  if (!body || !(body.classList.contains('home') || body.classList.contains('section'))) return;

  var CARD = 'article.card';
  var POST_PATH = /^\/(work|life|balance)\/\d{4}-\d{2}-\d{2}-[^\/]+\.html$/;
  var MOVE_TOLERANCE = 10;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function holdMs() {
    var v = getComputedStyle(document.documentElement).getPropertyValue('--motion-hold').trim();
    var n = parseFloat(v);
    if (!n) return 500;
    return /ms$/.test(v) ? n : n * 1000;
  }
  var HOLD = holdMs();

  function cards() { return document.querySelectorAll(CARD); }
  function isIndexCard(el) { return el && el.closest('header, main') && !el.closest('.modal'); }

  // --- Entrance -----------------------------------------------------------
  if (!reduceMotion) {
    var sections = document.querySelectorAll('header section, main section');
    var base = 0;
    sections.forEach(function (sec) {
      var i = 0;
      Array.prototype.forEach.call(sec.children, function (c) {
        if (!c.matches(CARD)) return;
        c.style.setProperty('--enter-i', Math.min(base + i, 14));
        c.classList.add('card-enter');
        i++;
      });
      base += 2;
    });
    body.addEventListener('animationend', function (e) {
      if (e.animationName === 'card-enter') e.target.classList.remove('card-enter');
      if (e.animationName === 'card-peeked') e.target.classList.remove('is-peeked');
    });
  }

  // --- Classification -----------------------------------------------------
  function postUrlOf(card) {
    var links = card.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var u = new URL(links[i].getAttribute('href'), location.href);
      if (u.origin === location.origin && POST_PATH.test(u.pathname)) return u.href;
    }
    return null;
  }

  function nameHeading(card) {
    if (!body.classList.contains('home') || !card.closest('header')) return null;
    return card.querySelector('h1.card-title');
  }

  function categoryOf(card, url) {
    if (url) {
      var m = /^\/(work|life|balance)\//.exec(new URL(url).pathname);
      if (m) return m[1];
    }
    var map = { info: 'work', success: 'life', warning: 'balance' };
    var b = /\b(?:border|bg)-(info|success|warning)\b/.exec(card.className);
    if (b) return map[b[1]];
    var dc = body.getAttribute('data-category');
    if (dc) return dc;
    var t = card.querySelector('.text-info, .text-success, .text-warning');
    if (t) return map[/text-(info|success|warning)/.exec(t.className)[1]];
    return '';
  }

  function textOf(el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; }

  // --- Modal --------------------------------------------------------------
  var modal, modalEl, dialog, kicker, title, bodyEl, foot;

  function buildModal() {
    modalEl = document.createElement('div');
    modalEl.className = 'modal fade peek-modal';
    modalEl.tabIndex = -1;
    modalEl.setAttribute('aria-labelledby', 'peekModalTitle');
    modalEl.setAttribute('aria-hidden', 'true');
    modalEl.innerHTML =
      '<div class="modal-dialog modal-dialog-centered">' +
        '<div class="modal-content">' +
          '<div class="modal-header peek-head">' +
            '<div class="peek-titles flex-grow-1">' +
              '<p class="peek-kicker"></p>' +
              '<h2 class="modal-title peek-title" id="peekModalTitle"></h2>' +
            '</div>' +
            '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>' +
          '</div>' +
          '<div class="modal-body peek-body"></div>' +
          '<div class="modal-footer peek-foot"></div>' +
        '</div>' +
      '</div>';
    body.appendChild(modalEl);
    dialog = modalEl.querySelector('.modal-dialog');
    kicker = modalEl.querySelector('.peek-kicker');
    title = modalEl.querySelector('.peek-title');
    bodyEl = modalEl.querySelector('.peek-body');
    foot = modalEl.querySelector('.peek-foot');
    modalEl.addEventListener('hidden.bs.modal', function () {
      bodyEl.innerHTML = ''; // stops the iframe / GIF
      foot.innerHTML = '';
    });
    modal = new bootstrap.Modal(modalEl);
  }

  function resetModal(size, cat, card) {
    if (!modal) buildModal();
    dialog.className = 'modal-dialog modal-dialog-centered' + (size ? ' ' + size : '');
    if (cat) modalEl.setAttribute('data-category', cat); else modalEl.removeAttribute('data-category');
    bodyEl.className = 'modal-body peek-body';
    bodyEl.innerHTML = '';
    foot.innerHTML = '';
    kicker.textContent = '';
    title.textContent = '';
    title.classList.remove('visually-hidden');
    modalEl.classList.remove('is-bare');
    // Grow the dialog out of the card that was pressed.
    var r = card.getBoundingClientRect();
    var dx = Math.round(r.left + r.width / 2 - window.innerWidth / 2);
    var dy = Math.round(r.top + r.height / 2 - window.innerHeight / 2);
    dialog.style.setProperty('--peek-origin', 'calc(50% + ' + dx + 'px) calc(50% + ' + dy + 'px)');
  }

  function footLink(href, label, cls, external) {
    var a = document.createElement('a');
    a.href = href;
    a.className = 'btn ' + cls;
    a.textContent = label;
    if (external) { a.target = '_blank'; a.rel = 'noopener'; }
    foot.appendChild(a);
  }

  function otherLinks(card, except) {
    card.querySelectorAll('a.btn[href]').forEach(function (a) {
      var u = new URL(a.getAttribute('href'), location.href);
      if (u.href === except) return;
      footLink(u.href, textOf(a), 'btn-outline-dark', a.target === '_blank');
    });
  }

  function peekPost(card, url) {
    resetModal('modal-xl', categoryOf(card, url), card);
    kicker.textContent = textOf(card.querySelector('.card-header'));
    title.textContent = textOf(card.querySelector('.card-title')) || 'Post preview';
    bodyEl.classList.add('is-post');

    var frame = document.createElement('div');
    frame.className = 'peek-frame';
    frame.innerHTML =
      '<div class="peek-loading"><div class="spinner-border" role="status"><span class="visually-hidden">Loading preview</span></div></div>';
    var iframe = document.createElement('iframe');
    iframe.title = 'Preview of ' + title.textContent;
    iframe.tabIndex = -1;
    iframe.setAttribute('scrolling', 'no');
    var link = document.createElement('a');
    link.className = 'peek-frame-link';
    link.href = url;
    link.setAttribute('aria-label', 'Open ' + title.textContent);
    frame.appendChild(iframe);
    frame.appendChild(link);
    bodyEl.appendChild(frame);

    // Render the page at the viewport's own width (clamped), scaled to fit,
    // so phones see the phone layout and desktops the desktop one.
    function fit() {
      var w = frame.clientWidth, h = frame.clientHeight;
      if (!w || !h) return;
      var vw = Math.min(1280, Math.max(360, window.innerWidth));
      var s = w / vw;
      iframe.style.width = vw + 'px';
      iframe.style.height = Math.ceil(h / s) + 'px';
      iframe.style.transform = 'scale(' + s + ')';
    }
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(fit);
      ro.observe(frame);
      modalEl.addEventListener('hidden.bs.modal', function () { ro.disconnect(); }, { once: true });
    }
    iframe.addEventListener('load', function () {
      try {
        var d = iframe.contentDocument;
        var st = d.createElement('style');
        st.textContent = 'html,body{overflow:hidden!important;scrollbar-width:none}' +
          'body::-webkit-scrollbar{display:none}.navbar{display:none!important}';
        d.head.appendChild(st);
      } catch (e) { /* cross-origin: leave as is */ }
      frame.classList.add('is-loaded');
    });
    iframe.src = url;
    fit();

    footLink(url, 'Read the full post', 'btn-dark');
    otherLinks(card, url);
    modal.show();
  }

  function peekMedia(card, img) {
    resetModal('modal-xl', '', card);
    var cap = textOf(card.querySelector('figcaption')) || img.alt || '';
    title.textContent = cap || 'Image';
    bodyEl.classList.add('is-media');
    var fig = document.createElement('figure');
    fig.className = 'peek-media';
    var big = document.createElement('img');
    big.src = img.currentSrc || img.src;
    big.alt = img.alt || '';
    fig.appendChild(big);
    if (cap) {
      var fc = document.createElement('figcaption');
      fc.textContent = cap;
      fig.appendChild(fc);
    }
    bodyEl.appendChild(fig);
    modal.show();
  }

  function peekInfo(card) {
    resetModal('modal-lg', categoryOf(card, null), card);
    var head = card.querySelector('.card-header');
    var wrap = document.createElement('div');
    wrap.className = 'peek-info';

    if (card.classList.contains('button')) {
      wrap.classList.add('is-button');
      var a = card.querySelector('a');
      var clone = a.cloneNode(true);
      var hidden = clone.querySelector('.visually-hidden');
      if (hidden) { hidden.className = 'peek-label'; }
      wrap.appendChild(clone);
      title.textContent = textOf(a);
    } else {
      Array.prototype.forEach.call(card.children, function (child) {
        if (child.classList.contains('card-header')) return;
        var c = child.cloneNode(true);
        // A bare <p class="card-body"> (quote, lead) keeps its text, not its box.
        if (c.classList.contains('card-body')) {
          var holder = document.createElement('div');
          if (c.tagName === 'P') { holder.appendChild(c); c.className = ''; }
          else { while (c.firstChild) holder.appendChild(c.firstChild); }
          c = holder;
        }
        while (c.firstChild) wrap.appendChild(c.firstChild);
      });
      title.textContent = textOf(head) || textOf(card.querySelector('.card-title')) || 'Card';
    }
    if (!head) { title.classList.add('visually-hidden'); modalEl.classList.add('is-bare'); }
    wrap.querySelectorAll('[id]').forEach(function (el) { el.removeAttribute('id'); });
    wrap.querySelectorAll('.card-title, .card-text').forEach(function (el) {
      el.classList.remove('card-title', 'card-text');
    });
    // Drop whitespace-only text nodes so :nth-child stagger lands on content.
    Array.prototype.slice.call(wrap.childNodes).forEach(function (n) {
      if (n.nodeType === 3 && !n.textContent.trim()) wrap.removeChild(n);
    });
    bodyEl.appendChild(wrap);
    modal.show();
  }

  // "More of <category>" arrow cards: list that section's posts as
  // "dd/mm title", grouped by year, read from the section index itself so
  // unpublished posts never show up.
  var SECTION_PATH = /^\/(work|life|balance)\/$/;
  var sectionCache = {};

  function sectionUrlOf(card) {
    if (!card.classList.contains('button')) return null;
    var a = card.querySelector('a[href]');
    if (!a) return null;
    var u = new URL(a.getAttribute('href'), location.href);
    return (u.origin === location.origin && SECTION_PATH.test(u.pathname)) ? u.href : null;
  }

  function loadSection(url) {
    if (!sectionCache[url]) {
      sectionCache[url] = fetch(url, { credentials: 'same-origin' })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
        .then(function (html) {
          var doc = new DOMParser().parseFromString(html, 'text/html');
          var years = [], seen = {};
          doc.querySelectorAll('main section').forEach(function (sec) {
            var first = sec.querySelector('article.card');
            var group = { year: textOf(first && first.querySelector('.card-title')), posts: [] };
            sec.querySelectorAll('article.card').forEach(function (c) {
              var links = c.querySelectorAll('a[href]');
              for (var i = 0; i < links.length; i++) {
                var u = new URL(links[i].getAttribute('href'), url);
                var m = POST_PATH.test(u.pathname) && /\/(\d{4})-(\d{2})-(\d{2})-/.exec(u.pathname);
                if (!m || seen[u.pathname]) continue;
                seen[u.pathname] = true;
                group.posts.push({ href: u.href, date: m[3] + '/' + m[2], title: textOf(c.querySelector('.card-title')) || textOf(links[i]) });
                break;
              }
            });
            if (group.posts.length) years.push(group);
          });
          return years;
        });
      sectionCache[url].catch(function () { delete sectionCache[url]; });
    }
    return sectionCache[url];
  }

  function peekSection(card, url) {
    var cat = /^\/(work|life|balance)\//.exec(new URL(url).pathname)[1];
    var name = cat.charAt(0).toUpperCase() + cat.slice(1);
    resetModal('modal-lg modal-dialog-scrollable', cat, card);
    kicker.textContent = 'all of';
    title.textContent = name;
    bodyEl.classList.add('is-list');
    bodyEl.innerHTML = '<div class="peek-list-loading"><div class="spinner-border" role="status"><span class="visually-hidden">Loading posts</span></div></div>';
    footLink(url, 'More of ' + cat, 'btn-dark');
    modal.show();

    loadSection(url).then(function (years) {
      bodyEl.innerHTML = '';
      years.forEach(function (g, gi) {
        var group = document.createElement('section');
        group.className = 'peek-year-group';
        if (g.year) {
          var h = document.createElement('h3');
          h.className = 'peek-year';
          h.textContent = g.year;
          group.appendChild(h);
        }
        var ul = document.createElement('ul');
        ul.className = 'peek-list';
        ul.style.setProperty('--list-i', gi);
        g.posts.forEach(function (post) {
          var li = document.createElement('li');
          var a = document.createElement('a');
          a.href = post.href;
          var t = document.createElement('time');
          t.textContent = post.date;
          var span = document.createElement('span');
          span.textContent = post.title;
          a.appendChild(t);
          a.appendChild(span);
          li.appendChild(a);
          ul.appendChild(li);
        });
        group.appendChild(ul);
        bodyEl.appendChild(group);
      });
      if (!years.length) bodyEl.innerHTML = '<p class="peek-list-empty">No posts yet.</p>';
    }, function () {
      bodyEl.innerHTML = '<p class="peek-list-empty">Couldn’t load the list. Use the link below.</p>';
    });
  }

  // --- Name card effects --------------------------------------------------
  var NAME_FX = ['wave', 'flip', 'drop', 'spin', 'rainbow', 'scatter', 'jelly', 'glitch', 'scramble', 'type'];
  var nameBusy = false, lastFx = '';
  var GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=?<>/\\';

  function splitName(h1) {
    if (h1.querySelector('.name-fx-word')) return;
    var node = h1.lastChild;
    while (node && !(node.nodeType === 3 && node.textContent.trim())) node = node.previousSibling;
    if (!node) return;
    var frag = document.createDocumentFragment();
    var n = 0;
    node.textContent.trim().split(/\s+/).forEach(function (word, wi) {
      if (wi) frag.appendChild(document.createTextNode(' '));
      var w = document.createElement('span');
      w.className = 'name-fx-word';
      Array.prototype.forEach.call(word, function (ch) {
        var l = document.createElement('span');
        l.className = 'name-fx-letter';
        l.style.setProperty('--n', n++);
        l.textContent = ch;
        w.appendChild(l);
      });
      frag.appendChild(w);
    });
    h1.replaceChild(frag, node);
    h1.setAttribute('aria-label', textOf(h1));
  }

  function playName(card, h1) {
    if (nameBusy) return;
    splitName(h1);
    var letters = h1.querySelectorAll('.name-fx-letter');
    if (!letters.length) return;
    var pool = NAME_FX.filter(function (f) { return f !== lastFx; });
    if (reduceMotion) pool = ['rainbow'];
    var fx = pool[Math.floor(Math.random() * pool.length)];
    lastFx = fx;
    nameBusy = true;

    // Hold the card's width so swapped glyphs don't make it breathe.
    card.style.width = card.offsetWidth + 'px';
    var done = function () {
      h1.classList.remove('name-fx', 'name-fx-' + fx);
      letters.forEach(function (l) {
        l.classList.remove('is-typed-out');
        l.style.width = '';
        if (l.dataset.ch) { l.textContent = l.dataset.ch; delete l.dataset.ch; }
      });
      card.style.width = '';
      nameBusy = false;
    };

    if (fx === 'scatter') {
      letters.forEach(function (l) {
        l.style.setProperty('--dx', (Math.random() * 2 - 1).toFixed(2) + 'em');
        l.style.setProperty('--dy', (Math.random() * 2 - 1).toFixed(2) + 'em');
        l.style.setProperty('--rot', Math.round(Math.random() * 360 - 180) + 'deg');
      });
    }

    h1.classList.add('name-fx', 'name-fx-' + fx);

    if (fx === 'scramble') {
      letters.forEach(function (l) { l.style.width = l.offsetWidth + 'px'; l.dataset.ch = l.textContent; });
      var frame = 0;
      var tick = setInterval(function () {
        frame++;
        var settled = 0;
        letters.forEach(function (l, i) {
          if (frame > 6 + i * 2) { l.textContent = l.dataset.ch; settled++; }
          else l.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        });
        if (settled === letters.length) { clearInterval(tick); done(); }
      }, 45);
      return;
    }

    if (fx === 'type') {
      var i = letters.length;
      var back = setInterval(function () {
        letters[--i].classList.add('is-typed-out');
        if (i === 0) {
          clearInterval(back);
          var j = 0;
          setTimeout(function () {
            var fwd = setInterval(function () {
              letters[j++].classList.remove('is-typed-out');
              if (j === letters.length) { clearInterval(fwd); setTimeout(done, 700); }
            }, 90);
          }, 350);
        }
      }, 45);
      return;
    }

    var ms = { wave: 700, flip: 800, drop: 700, spin: 900, rainbow: 1400, scatter: 1200, jelly: 900, glitch: 900 }[fx];
    var stagger = (fx === 'jelly' || fx === 'glitch' || fx === 'scatter') ? 0 : letters.length * 45;
    setTimeout(done, ms + stagger + 50);
  }

  // --- Dispatch -----------------------------------------------------------
  function peek(card) {
    var h1 = nameHeading(card);
    if (h1) { playName(card, h1); return; }
    if (typeof bootstrap === 'undefined') return;
    card.classList.add('is-peeked');
    var section = sectionUrlOf(card);
    if (section) return peekSection(card, section);
    var url = postUrlOf(card);
    if (url) return peekPost(card, url);
    var img = card.querySelector('figure img, :scope > img');
    if (img && !card.querySelector('.card-header')) return peekMedia(card, img);
    peekInfo(card);
  }

  // --- Long-press detection -----------------------------------------------
  var hold = null;
  var swallowClick = false;

  function cancelHold() {
    if (!hold) return;
    clearTimeout(hold.timer);
    hold.card.classList.remove('is-holding');
    hold = null;
  }

  document.addEventListener('pointerdown', function (e) {
    swallowClick = false;
    if (!e.isPrimary || e.button !== 0) return;
    var card = e.target.closest(CARD);
    if (!card || !isIndexCard(card)) return;
    cancelHold();
    hold = {
      card: card, x: e.clientX, y: e.clientY,
      timer: setTimeout(function () {
        var c = hold.card;
        cancelHold();
        swallowClick = true;
        if (window.getSelection) window.getSelection().removeAllRanges();
        if (navigator.vibrate) { try { navigator.vibrate(12); } catch (err) {} }
        peek(c);
      }, HOLD)
    };
    card.classList.add('is-holding');
  });

  document.addEventListener('pointermove', function (e) {
    if (hold && Math.hypot(e.clientX - hold.x, e.clientY - hold.y) > MOVE_TOLERANCE) cancelHold();
  }, { passive: true });

  ['pointerup', 'pointercancel', 'dragstart'].forEach(function (t) {
    document.addEventListener(t, cancelHold);
  });
  // Only a scroll that moves the held card cancels it; the auto-scrolling
  // card bodies fire scroll events all the time and must not.
  window.addEventListener('scroll', function (e) {
    var t = e.target;
    if (hold && (t === document || t === window || (t.contains && t.contains(hold.card)))) cancelHold();
  }, { passive: true, capture: true });
  window.addEventListener('blur', cancelHold);

  // The release after a long press must not also follow the card's link.
  document.addEventListener('click', function (e) {
    if (!swallowClick) return;
    swallowClick = false;
    if (e.target.closest(CARD)) { e.preventDefault(); e.stopPropagation(); }
  }, true);

  // Touch long-press fires contextmenu on Android; keep it for the peek.
  document.addEventListener('contextmenu', function (e) {
    var card = e.target.closest(CARD);
    if (card && isIndexCard(card) && (hold || swallowClick) && e.pointerType !== 'mouse') e.preventDefault();
  });

  // Keyboard: ContextMenu key or Shift+F10 on a focused card (or its link).
  document.addEventListener('keydown', function (e) {
    if (!(e.key === 'ContextMenu' || (e.shiftKey && e.key === 'F10'))) return;
    var card = e.target.closest && e.target.closest(CARD);
    if (!card || !isIndexCard(card)) return;
    e.preventDefault();
    peek(card);
  });
})();

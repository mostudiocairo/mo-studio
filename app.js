/* Page behaviour: the category tabs, the card rails with their arrows, and the
   full-screen player. Nothing in this file needs editing to add footage;
   edit videos.js instead. */
(function () {
  'use strict';

  var DATA = window.MO_VIDEOS || {};
  var FOLDER = DATA.mediaFolder || 'media/';
  var CATEGORIES = DATA.categories || [];
  var LIBRARY = DATA.library || {};
  var TABS = ['All work'].concat(CATEGORIES);
  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function pad(n) { return String(n).padStart(2, '0'); }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function media(name) { return name ? FOLDER + name : ''; }

  function slotHtml(tag, label, hero) {
    return '<div class="' + (hero ? 'mo-slot mo-slot-hero' : 'mo-slot') + '">' +
      (tag ? '<span class="mo-tag">' + esc(tag) + '</span>' : '') +
      '<div class="mo-slot-in"><span class="mo-slot-k">' + esc(label) + '</span>' +
      '<span class="mo-slot-t">9:16</span></div>' +
      '<span class="mo-play" aria-hidden="true"></span></div>';
  }

  /* Drive's own thumbnail for a file, used as the card's poster frame. */
  function driveThumb(id) {
    return 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(id) + '&sz=w1200';
  }

  function cardHtml(item, opts) {
    item = item || {};
    var hero = !!opts.hero;
    var tag = opts.tag || '';
    var n = opts.n || 0;
    var id = item.id || '';
    var src = media(item.file);
    var poster = media(item.poster);
    if (!id && !src) return slotHtml(tag, hero ? 'Hero reel' : 'Video ' + pad(n), hero);
    var label = hero ? 'the hero reel' : 'video ' + n + ' in ' + tag;
    var open = '<button type="button" class="' + (hero ? 'mo-vcard mo-vcard-hero' : 'mo-vcard') +
      '" aria-label="Play ' + esc(label) + '"' +
      (id ? ' data-drive="' + esc(id) + '"' : '') + '>';
    var tail = (tag ? '<span class="mo-tag">' + esc(tag) + '</span>' : '') +
      '<span class="mo-play" aria-hidden="true"></span></button>';

    /* A Drive video: a still poster frame, and Drive's player on tap. */
    if (id) {
      return open +
        '<img class="mo-poster" src="' + esc(poster || driveThumb(id)) + '" alt=""' +
        ' loading="lazy" decoding="async">' + tail;
    }

    /* A file that ships with the page: silent preview while on screen. */
    return open +
      '<video class="mo-video" src="' + esc(src) + '"' +
      (poster ? ' poster="' + esc(poster) + '"' : '') +
      ' muted loop playsinline preload="metadata" tabindex="-1" aria-hidden="true"></video>' + tail;
  }

  var ARROW = {
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M15 5l-7 7 7 7" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M9 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"></path></svg>'
  };

  /* --- the player ------------------------------------------------------- */

  function showDialog(inner) {
    var dialog = document.createElement('dialog');
    dialog.className = 'mo-modal';
    dialog.innerHTML = '<div class="mo-modal-in">' + inner +
      '<button type="button" class="mo-modal-x">Close</button></div>';
    document.body.appendChild(dialog);
    function close() { if (dialog.open) dialog.close(); else dialog.remove(); }
    dialog.addEventListener('click', function (event) { if (event.target === dialog) close(); });
    dialog.addEventListener('close', function () { dialog.remove(); });
    dialog.querySelector('.mo-modal-x').addEventListener('click', close);
    if (!dialog.open) dialog.showModal();
    return dialog;
  }

  function openPlayer(src, poster) {
    showDialog('<video src="' + esc(src) + '"' + (poster ? ' poster="' + esc(poster) + '"' : '') +
      ' controls playsinline preload="metadata"></video>');
  }

  /* Drive's own player, in the same 9:16 overlay. */
  function openDrive(id) {
    showDialog('<iframe src="https://drive.google.com/file/d/' + encodeURIComponent(id) +
      '/preview" allow="autoplay; encrypted-media; fullscreen" allowfullscreen' +
      ' title="Video player"></iframe>');
  }

  document.addEventListener('click', function (event) {
    var button = event.target.closest && event.target.closest('.mo-vcard');
    if (!button) return;
    var drive = button.getAttribute('data-drive');
    if (drive) { openDrive(drive); return; }
    var video = button.querySelector('video');
    if (!video) return;
    openPlayer(video.getAttribute('src'), video.getAttribute('poster'));
  });

  /* Silent previews play while they are on screen, and only then. */
  var observer = null;
  if (!REDUCED && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var video = entry.target;
        if (entry.isIntersecting) {
          var played = video.play();
          if (played && played.catch) played.catch(function () {});
        } else {
          video.pause();
        }
      });
    }, { threshold: 0.35 });
  }

  function watch(videos) {
    if (!observer) return;
    videos.forEach(function (video) { observer.observe(video); });
  }

  /* --- the rails -------------------------------------------------------- */

  function itemsFor(tab) {
    var all = [];
    CATEGORIES.forEach(function (category) {
      (LIBRARY[category] || []).forEach(function (item, index) {
        all.push({ tag: category, n: index + 1, item: item });
      });
    });
    return tab === 'All work' ? all : all.filter(function (entry) { return entry.tag === tab; });
  }

  function renderRail(host, tab) {
    var items = itemsFor(tab);
    var last = items.length - 1;
    var index = 0;

    host.innerHTML = '<div class="mo-rail">' +
      '<div class="mo-track" role="group" aria-label="' + esc(tab) + ' videos">' +
      items.map(function (entry) {
        return '<div class="mo-card">' + cardHtml(entry.item, { tag: entry.tag, n: entry.n }) + '</div>';
      }).join('') +
      '<div class="mo-pad" aria-hidden="true"></div></div>' +
      '<div class="mo-rail-ctl">' +
      '<button type="button" class="mo-arrow" aria-label="Previous video" disabled>' + ARROW.prev + '</button>' +
      '<button type="button" class="mo-arrow" aria-label="Next video">' + ARROW.next + '</button>' +
      '<div class="mo-bar" aria-hidden="true"><span style="width:' + progress() + '%"></span></div>' +
      '<span class="mo-count" aria-live="polite"><b>' + pad(index + 1) + '</b></span>' +
      '</div></div>';

    var track = host.querySelector('.mo-track');
    var arrows = host.querySelectorAll('.mo-arrow');
    var bar = host.querySelector('.mo-bar span');
    var count = host.querySelector('.mo-count b');

    function progress() {
      return items.length > 1 ? ((index + 1) / items.length) * 100 : 100;
    }

    function cards() {
      return Array.prototype.slice.call(track.querySelectorAll('.mo-card'));
    }

    function offsetOf(card) {
      return card.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
    }

    function paint() {
      bar.style.width = progress() + '%';
      count.textContent = pad(index + 1);
      arrows[0].disabled = index <= 0;
      arrows[1].disabled = index >= last;
    }

    function measure() {
      var list = cards();
      if (!list.length) return;
      var left = track.getBoundingClientRect().left;
      if (track.scrollWidth - track.clientWidth - track.scrollLeft <= 3) {
        index = list.length - 1;
        paint();
        return;
      }
      var best = 0;
      var bestGap = Infinity;
      list.forEach(function (card, position) {
        var gap = Math.abs(card.getBoundingClientRect().left - left);
        if (gap < bestGap) { bestGap = gap; best = position; }
      });
      index = best;
      paint();
    }

    function go(step) {
      var list = cards();
      if (!list.length) return;
      var target = list[Math.min(last, Math.max(0, index + step))];
      if (!target) return;
      track.scrollTo({ left: offsetOf(target), behavior: 'smooth' });
    }

    track.addEventListener('scroll', measure, { passive: true });
    arrows[0].addEventListener('click', function () { go(-1); });
    arrows[1].addEventListener('click', function () { go(1); });
    measure();
    watch(host.querySelectorAll('.mo-video'));
  }

  /* --- the tabs --------------------------------------------------------- */

  function renderTabs(host, onPick) {
    host.innerHTML = TABS.map(function (tab, index) {
      return '<button type="button" role="tab" id="mo-tab-' + index +
        '" aria-selected="' + (index === 0 ? 'true' : 'false') +
        '" aria-controls="mo-library-panel" tabindex="' + (index === 0 ? '0' : '-1') +
        '" class="mo-tab' + (index === 0 ? ' is-on' : '') + '">' + esc(tab) + '</button>';
    }).join('');

    var buttons = Array.prototype.slice.call(host.querySelectorAll('.mo-tab'));

    function pick(index) {
      buttons.forEach(function (button, position) {
        var on = position === index;
        button.classList.toggle('is-on', on);
        button.setAttribute('aria-selected', on ? 'true' : 'false');
        button.tabIndex = on ? 0 : -1;
      });
      onPick(TABS[index]);
    }

    buttons.forEach(function (button, index) {
      button.addEventListener('click', function () { pick(index); });
      button.addEventListener('keydown', function (event) {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
        event.preventDefault();
        var next = (index + (event.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length;
        buttons[next].focus();
        pick(next);
      });
    });
  }

  /* --- build the page --------------------------------------------------- */

  function init() {
    var hero = document.querySelector('[data-mo-videos="hero"]');
    if (hero) {
      hero.innerHTML = cardHtml(DATA.hero || {}, { hero: true });
      watch(hero.querySelectorAll('.mo-video'));
    }

    var top = document.querySelector('[data-mo-videos="top"]');
    if (top) {
      top.innerHTML = (DATA.top || []).map(function (entry, index) {
        return cardHtml(entry, { tag: entry.tag, n: index + 1 });
      }).join('');
      watch(top.querySelectorAll('.mo-video'));
    }

    var shelves = document.getElementById('mo-library-panel');
    var tabs = document.querySelector('.mo-tabs');
    if (shelves && tabs) {
      renderTabs(tabs, function (tab) {
        shelves.setAttribute('aria-label', tab);
        renderRail(shelves, tab);
      });
      renderRail(shelves, TABS[0]);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

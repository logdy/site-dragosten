/*
 * Dragosten – statistici de trafic (Umami Cloud).
 * Fără cookie-uri, fără date personale, fără banner de consimțământ.
 *
 * ACTIVARE: lipește mai jos ID-ul site-ului din Umami (pașii sunt în README.md).
 * Cât timp WEBSITE_ID este gol, acest fișier nu face nimic.
 */
(function () {
  'use strict';

  /* ================= SETĂRI ================= */
  var WEBSITE_ID = '2eca1116-e523-4683-a3ba-fa73137b177e';   // ID-ul din Umami
  var SCRIPT_URL = 'https://cloud.umami.is/script.js';
  var DOMAINS = 'dragosten.ro,www.dragosten.ro';   // statisticile se trimit doar de pe aceste adrese
  /* ========================================== */

  var OFF_KEY = 'umami.disabled';   // cheia pe care o respectă Umami

  /* Exclude-ți propriile vizite: deschide o dată  dragosten.ro/?fara-statistici
     (reactivare: dragosten.ro/?cu-statistici). Se aplică doar în browserul respectiv. */
  try {
    if (/[?&]fara-statistici(=|&|$)/.test(location.search)) localStorage.setItem(OFF_KEY, '1');
    if (/[?&]cu-statistici(=|&|$)/.test(location.search)) localStorage.removeItem(OFF_KEY);
    if (localStorage.getItem(OFF_KEY)) return;
  } catch (e) {}

  if (!WEBSITE_ID) return;

  /* Respectă „Do Not Track” și Global Privacy Control */
  var dnt = navigator.doNotTrack || window.doNotTrack || navigator.msDoNotTrack;
  if (dnt === '1' || dnt === 'yes' || navigator.globalPrivacyControl) return;

  /* ---------- load the Umami tracker ---------- */
  var queue = [];
  function flush() {
    while (queue.length) send.apply(null, queue.shift());
  }
  function send(name, data) {
    try {
      if (window.umami && typeof window.umami.track === 'function') window.umami.track(name, data);
      else if (queue.length < 50) queue.push([name, data]);
    } catch (e) {}
  }
  var tag = document.createElement('script');
  tag.async = true;
  tag.src = SCRIPT_URL;
  tag.setAttribute('data-website-id', WEBSITE_ID);
  tag.setAttribute('data-domains', DOMAINS);
  tag.onload = flush;
  document.head.appendChild(tag);

  /* ---------- transparency note in the footer ---------- */
  var bot = document.querySelector('.dg-foot-bot');
  if (bot) {
    var note = document.createElement('span');
    note.className = 'dg-legal';
    note.textContent = 'Măsurăm vizitele cu statistici anonime, fără cookie-uri.';
    bot.appendChild(note);
  }

  /* ---------- helpers ---------- */
  var PLACES = { top: 'zbor', despre: 'despre', gama: 'gama', marci: 'marci', marimi: 'marimea-ta', standul: 'standul', contact: 'contact' };
  function where(el) {
    if (el.closest('.dg-mbar')) return 'bara-mobila';
    if (el.closest('header')) return 'meniu';
    if (el.closest('footer')) return 'subsol';
    if (el.closest('[data-fly]')) return 'zbor';
    var s = el.closest('section[id]');
    return (s && PLACES[s.id]) || 'pagina';
  }
  function text(el) {
    return el ? el.textContent.replace(/\s+/g, ' ').trim().slice(0, 80) : '';
  }

  /* ---------- clicks: calls, directions, e-mail, brands, photos, ... ---------- */
  document.addEventListener('click', function (e) {
    try {
      var el = e.target.closest && e.target.closest('a, button');
      if (!el) return;

      if (el.matches('a[href^="tel:"]')) return send('apel', { loc: where(el) });
      if (el.matches('a[href^="mailto:"]')) return send('email', { loc: where(el) });
      if (el.matches('a[href*="google.com/maps"]')) return send('traseu', { loc: where(el) });
      if (el.matches('a[href*="writereview"]')) return send('recenzie-google');
      if (el.matches('.dg-bc-link')) return send('site-marca', { marca: text(el.closest('.dg-bc-body').querySelector('.dg-bc-name')) });
      if (el.matches('[data-copy]')) return send('copiaza-adresa');
      if (el.matches('[data-fly-skip]')) return send('sari-peste-zbor');
      if (el.matches('.dg-gbtn')) return send('categorie', { nume: text(el.querySelector('.dg-gname')) });
      if (el.matches('[data-gal]')) return send('foto-stand', { foto: text(el.querySelector('.dg-gcap')) });
      if (el.matches('a[href^="http"]') && el.hostname !== location.hostname) return send('link-extern', { site: el.hostname });
    } catch (err) {}
  }, true);

  /* ---------- bra size calculator (counted once per visit, values are not sent) ---------- */
  var fit = document.getElementById('marimi'), fitDone = false;
  if (fit) {
    fit.addEventListener('input', function () {
      if (fitDone) return;
      fitDone = true;
      send('calculator-marime');
    });
  }

  /* ---------- how far visitors scroll: a section counts once per visit,
     only after it has stayed in view for 2 seconds (fast scrolling past it does not count) ---------- */
  if ('IntersectionObserver' in window) {
    var DWELL_MS = 2000, timers = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var id = en.target.id;
        if (en.isIntersecting) {
          if (timers[id]) return;
          timers[id] = setTimeout(function () {
            io.unobserve(en.target);
            send('sectiune-' + PLACES[id]);
          }, DWELL_MS);
        } else if (timers[id]) {
          clearTimeout(timers[id]);
          timers[id] = 0;
        }
      });
    }, { rootMargin: '0px 0px -40% 0px' });
    ['despre', 'gama', 'marci', 'marimi', 'standul', 'contact'].forEach(function (id) {
      var s = document.getElementById(id);
      if (s) io.observe(s);
    });
  }
})();

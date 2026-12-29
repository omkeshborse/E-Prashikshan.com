(function () {
  var toggle = document.getElementById('menu-toggle');
  var menu = document.getElementById('mobile-nav');
  if (!toggle || !menu) return;

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    if (open) {
      menu.removeAttribute('hidden');
    } else {
      menu.setAttribute('hidden', '');
    }
  }

  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  menu.addEventListener('click', function (event) {
    if (event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });

  document.addEventListener('click', function (event) {
    if (toggle.getAttribute('aria-expanded') === 'true' &&
        !menu.contains(event.target) && !toggle.contains(event.target)) {
      setOpen(false);
    }
  });

  window.matchMedia('(min-width: 1024px)').addEventListener('change', function (mq) {
    if (mq.matches) setOpen(false);
  });
})();

/* Language switch: keep the visitor's current section when changing language.
   Without JavaScript the links still go to / and /en/. */
(function () {
  var links = document.querySelectorAll('[data-lang-link]');
  if (!links.length) return;

  var ids = ['upakram', 'vishay', 'mobile-app', 'app-konasathi', 'nirmate', 'sampark'];
  var header = document.querySelector('.site-header');
  var bases = [];
  for (var i = 0; i < links.length; i++) {
    bases.push(links[i].getAttribute('href').split('#')[0]);
  }

  function currentSection() {
    var hash = location.hash.slice(1);
    var line = (header ? header.getBoundingClientRect().bottom : 0) + 8;
    // A section the visitor jumped to and can still see wins.
    if (ids.indexOf(hash) !== -1) {
      var el = document.getElementById(hash);
      var r = el && el.getBoundingClientRect();
      if (r && r.top < window.innerHeight && r.bottom > line) return hash;
    }
    // Otherwise the last section whose top has passed under the header.
    var found = '';
    for (var j = 0; j < ids.length; j++) {
      var s = document.getElementById(ids[j]);
      if (s && s.getBoundingClientRect().top <= line) found = ids[j];
    }
    return found;
  }

  function update() {
    var id = currentSection();
    for (var k = 0; k < links.length; k++) {
      links[k].setAttribute('href', bases[k] + (id ? '#' + id : ''));
    }
  }

  var queued = false;
  window.addEventListener('scroll', function () {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(function () { queued = false; update(); });
  }, { passive: true });
  window.addEventListener('hashchange', update);
  window.addEventListener('load', update);
  for (var m = 0; m < links.length; m++) {
    links[m].addEventListener('pointerdown', update);
    links[m].addEventListener('focus', update);
  }
  update();
})();

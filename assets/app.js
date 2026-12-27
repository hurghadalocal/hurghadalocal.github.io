(function () {
  var root = document.documentElement;
  var here = root.getAttribute('lang') === 'ar' ? 'ar' : 'en';
  var KEY = 'hl-lang';
  var links = document.querySelectorAll('[data-lang]');
  var i;

  for (i = 0; i < links.length; i++) {
    var l = links[i].getAttribute('data-lang');
    links[i].setAttribute('aria-current', l === here ? 'true' : 'false');
    links[i].addEventListener('click', function () {
      try { localStorage.setItem(KEY, this.getAttribute('data-lang')); } catch (e) {}
    });
  }

  // English is the default at the bare address. A visitor who already chose
  // Arabic is sent to the Arabic version instead. ar.html never redirects
  // anyone away, so a shared Arabic link always opens in Arabic.
  if (here === 'en') {
    try {
      if (localStorage.getItem(KEY) === 'ar') location.replace('ar.html');
    } catch (e) {}
  }
})();

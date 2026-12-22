(function () {
  var root = document.documentElement;
  var buttons = document.querySelectorAll('[data-setlang]');
  var KEY = 'hl-lang';

  function apply(lang) {
    var l = lang === 'en' ? 'en' : 'ar';
    root.setAttribute('lang', l);
    root.setAttribute('dir', l === 'ar' ? 'rtl' : 'ltr');
    document.title = l === 'ar'
      ? 'الغردقة لوكال | Hurghada Local'
      : 'Hurghada Local | الغردقة لوكال';
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-pressed', buttons[i].getAttribute('data-setlang') === l ? 'true' : 'false');
    }
    try { localStorage.setItem(KEY, l); } catch (e) {}
  }

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', function () {
      apply(this.getAttribute('data-setlang'));
    });
  }

  var initial = 'ar';
  if (location.hash.toLowerCase() === '#en') {
    initial = 'en';
  } else {
    try {
      var saved = localStorage.getItem(KEY);
      if (saved === 'en' || saved === 'ar') initial = saved;
    } catch (e) {}
  }
  apply(initial);
})();

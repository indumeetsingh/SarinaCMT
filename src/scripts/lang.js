// Language switch (FR / EN). Both languages are in the page; CSS shows one.
// Order of choice: ?lang=fr|en in the URL, then the visitor's last choice, then data-lang-default.
(function () {
  var root = document.getElementById('sc-top');
  if (!root) return;
  var KEY = 'sc-lang';
  var lang = null;
  try {
    var q = /[?&]lang=(fr|en)/.exec(location.search);
    lang = q ? q[1] : localStorage.getItem(KEY);
  } catch (e) {}
  if (lang !== 'fr' && lang !== 'en') lang = root.getAttribute('data-lang-default') === 'en' ? 'en' : 'fr';

  function set(l, save) {
    lang = l;
    root.setAttribute('data-lang', l);
    document.documentElement.setAttribute('lang', l);
    var links = root.querySelectorAll('a[data-fr]');
    for (var i = 0; i < links.length; i++) {
      var h = links[i].getAttribute('href').split('?text=')[0];
      links[i].setAttribute('href', h + '?text=' + links[i].getAttribute('data-' + l));
    }
    var b = root.querySelector('.lang');
    if (b) b.setAttribute('aria-label', l === 'fr' ? 'Switch to English' : 'Passer au français');
    if (save) { try { localStorage.setItem(KEY, l); } catch (e) {} }
    root.dispatchEvent(new Event('sc-lang'));
  }

  root.addEventListener('click', function (e) {
    if (e.target.closest('.lang')) set(lang === 'fr' ? 'en' : 'fr', true);
  });
  set(lang, false);
})();

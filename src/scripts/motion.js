// Scroll reveals. Adds .js to the root so motion.css can hide elements before
// they are revealed; without JS everything stays visible.
(function () {
  var root = document.getElementById('sc-top');
  if (!root) return;
  root.classList.add('js');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;
  var SEL = '.sec>.k,.sec>h2,.sec>.intro,.card,.rt,ol li,.rev,.bc,.ab,.corp,.faq details';
  var STAGGER = ['cards', 'rates', 'revs', 'bk', 'faq'];
  var els = root.querySelectorAll(SEL);
  var i, el;
  for (i = 0; i < els.length; i++) {
    el = els[i];
    el.classList.add('rv');
    var p = el.parentNode;
    var stag = p.tagName === 'OL';
    for (var j = 0; j < STAGGER.length && !stag; j++) stag = p.classList.contains(STAGGER[j]);
    if (stag) el.style.transitionDelay = Math.min(Array.prototype.indexOf.call(p.children, el) * 70, 420) + 'ms';
  }
  function done(e) {
    if (e.propertyName !== 'opacity') return;
    var t = e.currentTarget;
    t.removeEventListener('transitionend', done);
    t.classList.remove('rv');
    t.classList.remove('in');
    t.style.transitionDelay = '';
  }
  var io = new IntersectionObserver(function (entries) {
    for (var k = 0; k < entries.length; k++) {
      if (!entries[k].isIntersecting) continue;
      var t = entries[k].target;
      io.unobserve(t);
      t.addEventListener('transitionend', done);
      t.classList.add('in');
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  for (i = 0; i < els.length; i++) io.observe(els[i]);
})();

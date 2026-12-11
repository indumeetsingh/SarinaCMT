// WhatsApp request builder: the two pill groups fill the pre-written message (EN or FR).
(function () {
  var root = document.getElementById('sc-top');
  var send = document.getElementById('sc-send');
  var svc = document.getElementById('sc-svc');
  var len = document.getElementById('sc-len');
  if (!root || !send || !svc || !len) return;
  function val(g) {
    var o = g.querySelector('.on');
    if (!o) return '';
    var s = o.querySelector('.l-' + (root.getAttribute('data-lang') === 'fr' ? 'fr' : 'en'));
    return (s || o).textContent;
  }
  function update() {
    var fr = root.getAttribute('data-lang') === 'fr';
    var m = fr
      ? 'Bonjour Sarina ! Je souhaite réserver un massage ' + val(svc) + ' (' + val(len) + '). Mon secteur : ___ . Jour et heure souhaités : ___ .'
      : 'Hi Sarina! I would like to book a ' + val(svc) + ' massage (' + val(len) + '). My area is: ___ . Preferred day and time: ___ .';
    send.href = 'https://wa.me/' + send.getAttribute('data-wa') + '?text=' + encodeURIComponent(m);
  }
  function wire(g) {
    g.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      var all = g.querySelectorAll('button');
      for (var i = 0; i < all.length; i++) all[i].classList.remove('on');
      b.classList.add('on');
      update();
    });
  }
  wire(svc); wire(len);
  root.addEventListener('sc-lang', update);
  update();
})();

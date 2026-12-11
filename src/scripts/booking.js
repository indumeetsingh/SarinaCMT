// WhatsApp request builder: the two pill groups fill the pre-written message.
(function () {
  var send = document.getElementById('sc-send');
  var svc = document.getElementById('sc-svc');
  var len = document.getElementById('sc-len');
  if (!send || !svc || !len) return;
  function val(g) { var o = g.querySelector('.on'); return o ? o.textContent : ''; }
  function update() {
    var m = 'Hi Sarina! I would like to book a ' + val(svc) + ' massage (' + val(len) + '). My area is: ___ . Preferred day and time: ___ .';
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
  wire(svc); wire(len); update();
})();

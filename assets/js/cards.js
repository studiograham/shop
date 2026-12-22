// Photo dots and hover/tap-to-play clips on collection cards.
document.querySelectorAll('.media').forEach(function (media) {
  var pics = media.querySelectorAll('.pic');
  var dots = media.querySelectorAll('.dots button');
  var vid = media.querySelector('.vid');
  var btn = media.querySelector('.play');

  function stop() {
    if (!vid) return;
    vid.pause();
    media.classList.remove('playing');
    if (btn) btn.setAttribute('aria-pressed', 'false');
  }
  function play() {
    if (!vid || !pics[0].classList.contains('on')) return;
    media.classList.add('playing');
    if (btn) btn.setAttribute('aria-pressed', 'true');
    var p = vid.play();
    if (p && p.catch) p.catch(stop);
  }

  dots.forEach(function (d, i) {
    d.addEventListener('click', function (e) {
      e.stopPropagation();
      stop();
      pics.forEach(function (p, j) { p.classList.toggle('on', j === i); });
      dots.forEach(function (x, j) { x.setAttribute('aria-pressed', j === i ? 'true' : 'false'); });
    });
  });

  if (vid) {
    media.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') play(); });
    media.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') stop(); });
    media.addEventListener('click', function (e) {
      if (e.target.closest('.dots')) return;
      if (e.pointerType === 'mouse' && media.classList.contains('playing')) return;
      if (media.classList.contains('playing')) stop(); else play();
    });
  }
});

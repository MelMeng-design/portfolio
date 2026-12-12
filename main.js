if (document.body.classList.contains("public")) {
  document.querySelectorAll("[data-public-poster]").forEach(function (v) { v.poster = v.getAttribute("data-public-poster"); });
  document.querySelectorAll("img[data-public-src], video[data-public-src]").forEach(function (el) { el.src = el.getAttribute("data-public-src"); });
}

(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach(function (e) { e.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }
  var preview = document.querySelector('.preview');
  if (preview && !reduce && window.matchMedia('(hover: hover)').matches) {
    var label = preview.querySelector('.ph');
    var x = 0, y = 0, cx = 0, cy = 0, raf = null;
    function loop() {
      cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
      preview.style.left = cx + 'px'; preview.style.top = cy + 'px';
      raf = requestAnimationFrame(loop);
    }
    document.querySelectorAll('[data-preview]').forEach(function (row) {
      row.addEventListener('mouseenter', function (e) {
        var im = row.getAttribute('data-img');
        label.innerHTML = '';
        if (im) { var i = new Image(); i.src = im; i.alt = ''; label.appendChild(i); } else { label.textContent = row.getAttribute('data-preview'); }
        x = cx = e.clientX + 170; y = cy = e.clientY;
        preview.classList.add('on');
        if (!raf) loop();
      });
      row.addEventListener('mousemove', function (e) { x = e.clientX + 170; y = e.clientY; });
      row.addEventListener('mouseleave', function () {
        preview.classList.remove('on');
        cancelAnimationFrame(raf); raf = null;
      });
    });
  }
  var links = document.querySelectorAll('.toc a');
  if (links.length && 'IntersectionObserver' in window) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var tio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) { a.classList.remove('active'); });
          var a = map[en.target.id]; if (a) a.classList.add('active');
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    document.querySelectorAll('.chapter[id]').forEach(function (c) { tio.observe(c); });
  }
})();

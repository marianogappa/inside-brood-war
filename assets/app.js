/* shared interactions across all pages */
(function () {
  // scroll progress bar
  var bar = document.querySelector('.progress');
  if (bar) {
    window.addEventListener('scroll', function () {
      var h = document.documentElement;
      var p = (h.scrollTop) / (h.scrollHeight - h.clientHeight);
      bar.style.width = (p * 100) + '%';
    }, { passive: true });
  }

  // mobile nav
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () { links.classList.toggle('open'); });
  }

  // mark active nav link by filename
  var here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === here) a.classList.add('active');
  });

  // scroll reveal
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
})();

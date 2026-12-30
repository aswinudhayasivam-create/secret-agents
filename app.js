/* Two small things, and nothing the page depends on:
   the fade-in as sections come into view, and the section name in the header.
   With JavaScript off, everything is simply visible. */

(function () {
  var root = document.documentElement;
  root.classList.add('js');

  var targets = document.querySelectorAll('.section > *, .projects > li, .joint > li');

  if ('IntersectionObserver' in window) {
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          reveal.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.01 });

    targets.forEach(function (el) { reveal.observe(el); });

    var links = Array.prototype.slice.call(document.querySelectorAll('.site-head nav a'));
    var sections = links
      .map(function (a) { return document.querySelector(a.getAttribute('href')); })
      .filter(Boolean);

    var mark = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          var on = a.getAttribute('href') === '#' + entry.target.id;
          a.classList.toggle('is-current', on);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(function (s) { mark.observe(s); });
  } else {
    targets.forEach(function (el) { el.classList.add('is-in'); });
  }
})();

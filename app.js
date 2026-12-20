// Animelex small enhancements — original design untouched.
(function () {
  // Close the mobile menu after choosing a link.
  var check = document.getElementById('check');
  if (check) {
    document.querySelectorAll('nav ul a').forEach(function (a) {
      a.addEventListener('click', function () { check.checked = false; });
    });
  }
  // Back-to-top button (appears after scrolling).
  var btn = document.createElement('button');
  btn.id = 'to-top';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Back to top');
  btn.textContent = '↑';
  document.body.appendChild(btn);
  window.addEventListener('scroll', function () {
    btn.classList.toggle('show', window.scrollY > 600);
  }, { passive: true });
  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

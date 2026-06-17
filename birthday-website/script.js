document.addEventListener('DOMContentLoaded', function () {
  var frame = document.querySelector('.frame');
  if (!frame) return;

  var hotspots = document.querySelectorAll('.hotspot');

  hotspots.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (!href) return;
      e.preventDefault();

      // Ripple at the tap/click point
      var rect = frame.getBoundingClientRect();
      var x = (e.clientX != null ? e.clientX : rect.left + rect.width / 2) - rect.left;
      var y = (e.clientY != null ? e.clientY : rect.top + rect.height / 2) - rect.top;

      var ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      frame.appendChild(ripple);

      // Scrapbook exit, then navigate
      frame.classList.add('leaving');
      window.setTimeout(function () {
        window.location.href = href;
      }, 380);
    }, { passive: false });
  });
});

// Platform filter and client logo carousel for the home page.
document.addEventListener('DOMContentLoaded', function () {
  // Platform filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const tableRows = document.querySelectorAll('#platforms-table tr');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filter = this.dataset.filter;

      filterBtns.forEach(function (b) {
        b.classList.remove('ring-2', 'ring-offset-1');
        b.setAttribute('aria-pressed', 'false');
      });
      this.classList.add('ring-2', 'ring-offset-1');
      this.setAttribute('aria-pressed', 'true');

      tableRows.forEach(function (row) {
        const tags = (row.dataset.tags || '').split(' ');
        row.style.display = filter === 'all' || tags.includes(filter) ? '' : 'none';
      });
    });
  });

  // Logo carousel
  const track = document.getElementById('logo-track');
  const prevBtn = document.getElementById('logo-prev');
  const nextBtn = document.getElementById('logo-next');
  if (!track || !prevBtn || !nextBtn) return;

  const viewport = track.parentElement;
  const logos = track.children;
  const logoWidth = 140 + 48; // min-width + gap (3rem = 48px)
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let position = 0;
  let timer = null;

  function maxPosition() {
    const visible = Math.max(1, Math.floor(viewport.offsetWidth / logoWidth));
    return Math.max(0, logos.length - visible);
  }

  function update() {
    const max = maxPosition();
    if (position > max) position = max;
    track.style.transform = 'translateX(-' + position * logoWidth + 'px)';
    prevBtn.disabled = position === 0;
    nextBtn.disabled = position >= max;
    prevBtn.classList.toggle('opacity-50', position === 0);
    nextBtn.classList.toggle('opacity-50', position >= max);
  }

  function start() {
    // Auto-advance every 3 seconds, unless the visitor prefers reduced motion.
    if (reduceMotion || timer) return;
    timer = setInterval(function () {
      position = position < maxPosition() ? position + 1 : 0;
      update();
    }, 3000);
  }

  function stop() {
    clearInterval(timer);
    timer = null;
  }

  prevBtn.addEventListener('click', function () {
    if (position > 0) { position--; update(); }
  });
  nextBtn.addEventListener('click', function () {
    if (position < maxPosition()) { position++; update(); }
  });

  // Pause while the pointer is over the carousel or keyboard focus is inside it.
  const area = viewport.parentElement;
  area.addEventListener('mouseenter', stop);
  area.addEventListener('mouseleave', start);
  area.addEventListener('focusin', stop);
  area.addEventListener('focusout', start);
  window.addEventListener('resize', update);

  update();
  start();
});

// Tear-off work calendar in the hero. It is an illustration: the number of
// pages is decorative and does not stand for real figures.
{
  const calendar = document.getElementById('days');
  const controls = document.getElementById('switch');
  const buttons = [...controls.querySelectorAll('button')];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const week = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const rows = 4;
  const kept = 4;

  calendar.innerHTML = Array.from({ length: rows * week.length }, (_, i) =>
    `<span class="day"><span class="leaf">${week[i % week.length]}</span></span>`).join('');
  const cells = [...calendar.children];

  function show(view) {
    const after = view === 'after';
    cells.forEach((cell, i) => {
      // Tear from the last page back; put pages back from the first one on.
      const order = after ? cells.length - 1 - i : i - kept;
      cell.style.setProperty('--wait', still ? '0ms' : `${Math.max(0, order) * 55}ms`);
      cell.classList.toggle('torn', after && i >= kept);
    });
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
    calendar.setAttribute('aria-label', after
      ? 'Illustration of a tear-off work calendar. Most of its pages have been torn off.'
      : 'Illustration of a tear-off work calendar with all its pages still on.');
  }

  buttons.forEach(b => b.addEventListener('click', () => show(b.dataset.view)));
  controls.hidden = false;

  if (still) show('after');
  else setTimeout(() => show('after'), 900);
}

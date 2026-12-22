// Tear-off calendar in the hero: 29 leaves, of which 3 stay on.
{
  const days = document.getElementById('days');
  const controls = document.getElementById('switch');
  const buttons = [...controls.querySelectorAll('button')];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  days.innerHTML = Array.from({ length: 29 }, (_, i) =>
    `<span class="day"><span class="leaf">${i + 1}</span></span>`).join('');
  const cells = [...days.children];

  function show(count) {
    cells.forEach((cell, i) => {
      // Tear from the last day back; put leaves back from the first day on.
      const order = count === 3 ? 28 - i : i - 3;
      cell.style.setProperty('--wait', still ? '0ms' : `${Math.max(0, order) * 40}ms`);
      cell.classList.toggle('torn', i >= count);
    });
    buttons.forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.days) === count)));
    days.setAttribute('aria-label', count === 3
      ? 'A tear-off calendar with 29 days. Only the first 3 are left; the other 26 have been torn off.'
      : 'A tear-off calendar with all 29 days still on it.');
  }

  buttons.forEach(b => b.addEventListener('click', () => show(Number(b.dataset.days))));
  controls.hidden = false;

  if (still) show(3);
  else setTimeout(() => show(3), 900);
}

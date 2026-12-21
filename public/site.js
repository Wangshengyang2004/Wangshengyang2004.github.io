const root = document.documentElement;
const theme = document.querySelector('.theme');
const preference = matchMedia('(prefers-color-scheme: dark)');

function syncTheme() {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : preference.matches;
  theme.setAttribute('aria-pressed', String(dark));
}

syncTheme();
theme.hidden = false;
preference.addEventListener('change', syncTheme);
theme.addEventListener('click', () => {
  root.dataset.theme = theme.getAttribute('aria-pressed') === 'true' ? 'light' : 'dark';
  syncTheme();
  try {
    localStorage.setItem('theme', root.dataset.theme);
  } catch {
    // Keep the choice for this page when browser storage is disabled.
  }
});

const filters = document.querySelector('.filters');
if (filters) {
  const cards = document.querySelectorAll('[data-tracks]');
  const buttons = filters.querySelectorAll('button');
  filters.hidden = false;
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const track = button.dataset.filter;
      let visible = 0;
      for (const card of cards) {
        card.hidden = track !== 'All' && !card.dataset.tracks.split(' ').includes(track);
        if (!card.hidden) visible++;
      }
      for (const choice of buttons) choice.setAttribute('aria-pressed', String(choice === button));
      document.querySelector('#count').textContent = visible + ' projects shown';
    });
  }
}

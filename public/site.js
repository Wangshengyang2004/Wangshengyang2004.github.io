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

const chapters = document.querySelector('.chapters');
if (chapters) {
  const demo = document.querySelector('video.cover');
  chapters.hidden = false;
  for (const button of chapters.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      demo.currentTime = Number(button.dataset.start);
      demo.play().catch(() => {});
    });
  }
}

for (const video of document.querySelectorAll('video')) {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) continue;
  let resume = true;
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      // Native controls remain available when the browser blocks autoplay.
      if (resume) video.play().catch(() => {});
    } else if (!video.paused || video.played.length) {
      resume = !video.paused;
      video.pause();
    }
  });
  observer.observe(video);
}

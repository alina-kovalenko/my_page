const root = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');
// Настройки необязательны: даже без доступа к хранилищу кнопки работают.
function readPreference(key) {
  try { return localStorage.getItem('vizitka.' + key); } catch { return null; }
}

function savePreference(key, value) {
  try { localStorage.setItem('vizitka.' + key, value); } catch { /* Локальный режим. */ }
}

function setTheme(dark) {
  root.dataset.theme = dark ? 'dark' : 'light';
  themeButton.setAttribute('aria-pressed', String(dark));
}

setTheme(readPreference('theme') === 'dark');
themeButton.hidden = false;

themeButton.addEventListener('click', () => {
  setTheme(root.dataset.theme !== 'dark');
  savePreference('theme', root.dataset.theme);
});

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('reveal-in');
      observer.unobserve(entry.target);
    }
  }, { threshold: .05 });
  document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));
}

(() => {
  document.querySelectorAll('[data-signal-widget]').forEach((widget) => {
    widget.querySelector('.signal-tabs').hidden = false;
    const buttons = widget.querySelectorAll('[data-signal-mode]');
    const description = widget.querySelector('#signal-description');
    const caption = widget.querySelector('[data-signal-caption]');

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const mode = button.dataset.signalMode;
        widget.dataset.signalState = mode;
        buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
        if (mode === 'normal') {
          description.textContent = 'Условные данные: ровный сигнал без выраженного пика отклонения. Горизонтальная ось — время.';
          caption.textContent = 'Показан обычный условный сигнал.';
        } else {
          description.textContent = 'Условные данные: сигнал с заметным пиком отклонения. Горизонтальная ось — время.';
          caption.textContent = 'Показан сигнал с отклонением и выделенным пиком.';
        }
      });
    });
  });
})();

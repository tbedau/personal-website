// The visitor's choice is 'light', 'dark' or 'system'. Only an explicit light or
// dark is stored; with nothing stored the site follows the operating system.
const STORAGE_KEY = 'theme-preference';
const SETTINGS = ['system', 'light', 'dark'];
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

const readSetting = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === 'light' || stored === 'dark' ? stored : 'system';
  } catch (e) {
    return 'system';
  }
};

const writeSetting = (setting) => {
  try {
    if (setting === 'system') localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, setting);
  } catch (e) {
    // Storage can be blocked; the choice then lasts for this page only.
  }
};

const theme = { setting: readSetting() };

const resolve = (setting) =>
  setting === 'system' ? (darkQuery.matches ? 'dark' : 'light') : setting;

// data-theme carries the colours in use (light or dark) and is what the
// stylesheet reads; data-theme-setting carries the choice and picks the icon.
const reflect = () => {
  const root = document.documentElement;
  root.setAttribute('data-theme', resolve(theme.setting));
  root.setAttribute('data-theme-setting', theme.setting);

  const next = SETTINGS[(SETTINGS.indexOf(theme.setting) + 1) % SETTINGS.length];
  const label = `Theme: ${theme.setting}. Switch to ${next}.`;
  const toggle = document.querySelector('#theme-toggle');
  toggle?.setAttribute('aria-label', label);
  toggle?.setAttribute('title', label);
};

reflect();

document.addEventListener('DOMContentLoaded', () => {
  reflect();

  document.querySelector('#theme-toggle')?.addEventListener('click', () => {
    theme.setting = SETTINGS[(SETTINGS.indexOf(theme.setting) + 1) % SETTINGS.length];
    writeSetting(theme.setting);
    reflect();
  });
});

// Follow the operating system while the choice is 'system'.
darkQuery.addEventListener('change', () => {
  if (theme.setting === 'system') reflect();
});

// Keep other open tabs in step.
window.addEventListener('storage', (event) => {
  if (event.key !== STORAGE_KEY) return;
  theme.setting = readSetting();
  reflect();
});

const $ = (id) => document.getElementById(id);

const menu = document.querySelector('.menu'), links = $('links');
menu.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', open);
});
links.addEventListener('click', (e) => { if (e.target.tagName === 'A') links.classList.remove('open'); });

const mock = $('mock');
let level = 0;
const setSize = (d) => {
  level = Math.max(0, Math.min(5, level + d));
  mock.style.setProperty('--fs', 18 + level * 3 + 'px');
};
$('dBigger').onclick = () => setSize(1);
$('dSmaller').onclick = () => setSize(-1);

const toggle = (btn, cls) => {
  const on = mock.classList.toggle(cls);
  btn.setAttribute('aria-pressed', on);
};
$('dSimple').onclick = (e) => toggle(e.currentTarget, 'simple');
$('dGuide').onclick = (e) => toggle(e.currentTarget, 'guide');

$('dHelp').onclick = () => {
  const box = $('dHelpBox');
  box.hidden = !box.hidden;
};

const ua = navigator.userAgent || '';
const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const device = /Android/i.test(ua) ? 'android' : isIOS ? 'ios' : 'desktop';
document.documentElement.dataset.device = device;
if (device === 'android') $('appNote').textContent = 'Tap the button, then open the downloaded file to install.';
if (device === 'ios') $('appNote').textContent = 'The app is for Android phones. It can\'t be installed on iPhone.';

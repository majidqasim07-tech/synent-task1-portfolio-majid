// Progressive enhancement: content and links work without this file.
const $ = (s) => document.querySelector(s);
document.documentElement.classList.add('js');

// Mobile menu
const menu = $('.menu'), nav = $('#nav');
menu.hidden = false;
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? 'Close' : 'Menu';
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
});

// Mark the section being read
const observer = new IntersectionObserver((entries) => {
  entries.forEach(({ target, isIntersecting }) => {
    const link = nav.querySelector(`a[href="#${target.id}"]`);
    if (!link) return;
    if (isIntersecting) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}, { rootMargin: '-45% 0px -54% 0px' });
document.querySelectorAll('main section').forEach((s) => observer.observe(s));

// Product card demo
const demo = $('.demo'), add = $('.add'), cart = $('.cart'), controls = $('.controls');
let count = 0;
controls.hidden = false;
add.disabled = false;
function sale(on) {
  $('.badge').hidden = !on;
  $('.price del').hidden = !on;
  $('.price span').textContent = on ? 'Rs 1,800' : 'Rs 2,000';
}
sale(false);
add.addEventListener('click', () => {
  count += 1;
  cart.textContent = `${count} ${count === 1 ? 'item' : 'items'} in demo cart`;
});
controls.addEventListener('change', ({ target }) => {
  if (target.name === 'accent') demo.dataset.accent = target.value;
  if (target.id === 'wide') demo.dataset.layout = target.checked ? 'side' : 'stack';
  if (target.id === 'sale') sale(target.checked);
});
$('.reset').addEventListener('click', () => {
  controls.querySelectorAll('input').forEach((i) => { i.checked = i.value === 'cobalt'; });
  demo.dataset.accent = 'cobalt';
  demo.dataset.layout = 'stack';
  sale(false);
  count = 0;
  cart.textContent = 'Cart is empty';
});

// Contact
const copy = $('.copy'), form = $('form');
copy.hidden = false;
form.hidden = false;
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('majidqasim06@gmail.com');
    $('.copied').textContent = 'Email address copied.';
  } catch {
    $('.copied').textContent = 'Copy failed. Select the address above and copy it.';
  }
});
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = $('#name').value.trim(), message = $('#msg').value.trim();
  if (!name || !message) { $('.sent').textContent = 'Enter your name and a message.'; return; }
  $('.sent').textContent = 'Opening your email app. If nothing happens, write to the address shown.';
  location.href = `mailto:majidqasim06@gmail.com?subject=${encodeURIComponent('Portfolio enquiry from ' + name)}&body=${encodeURIComponent(message)}`;
});

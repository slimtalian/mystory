// The link remains usable without JavaScript. With motion enabled, suggest a
// small step down the road before moving to the existing first story section.
const start = document.querySelector('.start');
const cover = document.querySelector('.cover');
const intro = document.querySelector('#introduction');
if (start && cover && intro) {
  start.addEventListener('click', event => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    event.preventDefault();
    cover.classList.add('is-departing');
    window.setTimeout(() => {
      location.hash = 'introduction';
      cover.classList.remove('is-departing');
    }, 500);
  });
}

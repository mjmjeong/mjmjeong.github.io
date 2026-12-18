if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('video[autoplay]').forEach((video) => {
    video.pause();
    video.removeAttribute('autoplay');
  });
}

// A still frame is the default for reduced-motion preferences and without JS.
const animation = document.getElementById('overview-animation');
const animationToggle = document.getElementById('animation-toggle');
if (animation && animationToggle) {
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let playing = false;
  function setAnimation(next) {
    playing = next;
    animation.src = next ? animation.dataset.animation : animation.dataset.still;
    animationToggle.textContent = next ? 'Pause animation' : 'Play animation';
    animationToggle.setAttribute('aria-label', next ? 'Pause overview animation' : 'Play overview animation');
  }
  animationToggle.hidden = false;
  setAnimation(!motionPreference.matches);
  animationToggle.addEventListener('click', () => setAnimation(!playing));
  motionPreference.addEventListener('change', event => setAnimation(!event.matches));
}

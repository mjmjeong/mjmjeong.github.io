for (const [button, dialog] of [['open-reference','reference-dialog'],['open-help','help-dialog']]) {
  document.getElementById(button).addEventListener('click', () => {
    if (document.documentElement.classList.contains('embedded') && window.frameElement) {
      // Keep the dialog in the visible part of the host page, even if the
      // explorer was only partly on screen when its Controls button was used.
      document.documentElement.style.setProperty('--host-height', `${window.parent.innerHeight}px`);
      window.frameElement.scrollIntoView({block: 'start', behavior: 'instant'});
    }
    document.getElementById(dialog).showModal();
  });
}
document.querySelectorAll('[data-close-dialog]').forEach(button => button.addEventListener('click', () => { const dialog = button.closest('dialog'); dialog.querySelectorAll('video').forEach(video => video.pause()); dialog.close(); }));
document.getElementById('reference-dialog').addEventListener('close', event => event.target.querySelectorAll('video').forEach(video => video.pause()));

// In the project page, use its introduction and paper sections instead of repeating them.
if (document.documentElement.classList.contains('embedded')) {
  const helpButton = document.getElementById('open-help');
  helpButton.textContent = 'Controls';
  document.getElementById('gaussian-download').textContent = 'Export PLY';
  document.getElementById('gaussian-reset').textContent = 'Reset';
  document.querySelector('.stage-top').append(helpButton);
}

// Choose a camera and attention layer before interacting with the 3D canvas.
const viewportPanel = document.querySelector('.viewport-panel');
const viewerControls = document.querySelector('.viewer-controls');
const gaussianStage = document.getElementById('gaussian-viewer');
if (viewportPanel && viewerControls && gaussianStage) {
  viewportPanel.insertBefore(viewerControls, gaussianStage);
  const layerExplanation = viewerControls.querySelector('.layer-explanation');
  if (layerExplanation) gaussianStage.insertAdjacentElement('afterend', layerExplanation);
}

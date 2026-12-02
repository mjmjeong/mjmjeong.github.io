const helpDialog = document.getElementById('help-dialog');
document.getElementById('open-help').addEventListener('click', () => helpDialog.showModal());
helpDialog.querySelector('[data-close-dialog]').addEventListener('click', () => helpDialog.close());

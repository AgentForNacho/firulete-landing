const buttons = [...document.querySelectorAll('.thumb')];
const img = document.querySelector('#photo');
const cap = document.querySelector('#photo-label');
buttons.forEach(button => button.addEventListener('click', function() {
  buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  img.src = 'assets/' + button.dataset.photo + '.webp';
  img.alt = button.dataset.alt;
  cap.textContent = button.dataset.label + ' · IMAGEN CONCEPTUAL';
}));
const dlg = document.querySelector('#interest-dialog');
const form = document.querySelector('#demo-form');
const status = document.querySelector('#demo-status');
let opener;
document.querySelectorAll('[data-interest]').forEach(button => button.addEventListener('click', function() {
  opener = button;
  form.reset();
  status.textContent = '';
  dlg.showModal();
}));
dlg.addEventListener('close', () => { if (opener) opener.focus(); });
form.addEventListener('submit', event => {
  event.preventDefault();
  const use = new FormData(form).get('uso');
  const places = {sillón: 'sillón', auto: 'auto', ambos: 'casa y auto'};
  if (!use) return;
  status.textContent = 'Elegiste: ' + places[use] + '. No se envió ni guardó ningún dato.';
});

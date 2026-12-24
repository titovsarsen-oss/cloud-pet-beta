const action = document.querySelector('#petAction');
const stage = document.querySelector('#petStage');
const status = document.querySelector('#petStatus');
const light = document.querySelector('#statusLight');
let resting = false;

action.addEventListener('click', () => {
  resting = !resting;
  stage.classList.toggle('sleeping', resting);
  status.textContent = resting ? 'Спит' : 'Пишет код';
  light.style.background = resting ? '#b7a7d5' : '';
  action.textContent = resting ? 'Проснуться' : 'Сон';
});

document.querySelector('#year').textContent = new Date().getFullYear();


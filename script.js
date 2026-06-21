const messageButton = document.getElementById('messageButton');
const card = document.getElementById('card');
const closeButton = document.getElementById('closeButton');

messageButton.addEventListener('click', () => {
  card.classList.remove('hidden');
  requestAnimationFrame(() => card.classList.add('visible'));
});

closeButton.addEventListener('click', () => {
  card.classList.remove('visible');
  setTimeout(() => card.classList.add('hidden'), 380);
});

const room = document.getElementById('room');
const pullCord = document.getElementById('pullCord');
const loginForm = document.getElementById('loginForm');

// Inicia com a luz acesa (muda para false se quiseres começar no escuro)
let isLightOn = true;
room.classList.add('on');

// Alternar a luz ao clicar no cordão do candeeiro
pullCord.addEventListener('click', () => {
  isLightOn = !isLightOn;
  room.classList.toggle('on', isLightOn);
});

// Prevenir recarregamento da página ao submeter
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Login efetuado com sucesso!');
});
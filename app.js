function createSnow() {
  const container = document.getElementById('snow');
  const count = 40;
  for (let i = 0; i < count; i++) {
    const flake = document.createElement('div');
    flake.className = 'flake';
    flake.textContent = '❄';
    flake.style.left = Math.random() * 100 + 'vw';
    flake.style.animationDuration = (8 + Math.random() * 12) + 's';
    flake.style.animationDelay = Math.random() * 5 + 's';
    flake.style.fontSize = (0.6 + Math.random() * 0.8) + 'rem';
    container.appendChild(flake);
  }
}

createSnow();
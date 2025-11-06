// Floating petals animation on home page
document.addEventListener('DOMContentLoaded', () => {
  const host = document.querySelector('.hero');
  if (!host) return;
  for (let i = 0; i < 20; i++) {
    const span = document.createElement('span');
    span.className = 'petal';
    span.textContent = '❀';
    span.style.left = Math.random() * 100 + 'vw';
    span.style.fontSize = (14 + Math.random() * 18) + 'px';
    span.style.animationDelay = (Math.random() * -12) + 's';
    host.appendChild(span);
  }
});

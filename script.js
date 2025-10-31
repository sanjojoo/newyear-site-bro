// Запуск музыки и управление кнопкой
const music = document.getElementById('bg-music');
const toggleBtn = document.getElementById('toggle-music');
if (music) {
  // Попробовать автозапуск — в некоторых браузерах может потребоваться взаимодействие
  music.volume = 0.35;
  music.play().catch(() => { /* браузер блокировал автозапуск */ });
}
if (toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    if (music.paused) {
      music.play();
      toggleBtn.textContent = 'Выключить музыку';
    } else {
      music.pause();
      toggleBtn.textContent = 'Включить музыку';
    }
  });
}

// Снежинки — создаём canvas-like элементы
(function makeSnow(){
  const snow = document.getElementById('snow');
  if (!snow) return;

  const flakesCount = 40;
  const w = window.innerWidth;
  const h = window.innerHeight;

  for (let i=0;i<flakesCount;i++){
    const flake = document.createElement('div');
    flake.className = 'flake';
    // случайный размер и позиция
    const size = Math.random()*8 + 6;
    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;
    flake.style.position = 'fixed';
    flake.style.left = `${Math.random()*100}vw`;
    flake.style.top = `${-Math.random()*20}vh`;
    flake.style.opacity = Math.random()*0.8 + 0.2;
    flake.style.borderRadius = '50%';
    flake.style.background = 'white';
    flake.style.zIndex = '6';
    flake.style.pointerEvents = 'none';
    // анимация через CSS переменные
    const duration = Math.random()*8 + 8;
    const delay = Math.random()*5;
    flake.style.transition = `transform ${duration}s linear ${delay}s`;
    snow.appendChild(flake);

    // через setTimeout запускаем падение
    setTimeout(() => {
      const xMove = (Math.random()*40 - 20); // смещение влево/вправо
      const finalTop = h + 50;
      flake.style.transform = `translate(${xMove}vw, ${finalTop}px)`;
    }, 50 + Math.random()*200);
    // удаляем и создаём заново, чтобы снег шел постоянно
    setInterval(() => {
      // сбросить позицию
      flake.style.transition = 'none';
      flake.style.left = `${Math.random()*100}vw`;
      flake.style.transform = `translate(0, -${Math.random()*20 + 5}vh)`;
      // дать время на рест
      setTimeout(() => {
        flake.style.transition = `transform ${duration}s linear ${delay}s`;
        const xMove = (Math.random()*40 - 20);
        flake.style.transform = `translate(${xMove}vw, ${finalTop}px)`;
      }, 50);
    }, (duration+delay)*1000 + 2000);
  }
})();

// Локальное добавление пожеланий (в storage)
(function wishesApp(){
  const form = document.getElementById('wish-form');
  const input = document.getElementById('wish-input');
  const list = document.getElementById('wish-list');
  if (!form || !input || !list) return;

  function render(){
    const items = JSON.parse(localStorage.getItem('wishes') || '[]');
    list.innerHTML = '';
    items.slice().reverse().forEach(txt => {
      const li = document.createElement('li');
      li.className = 'wish-item';
      li.textContent = txt;
      list.appendChild(li);
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = input.value.trim();
    if (!v) return;
    const items = JSON.parse(localStorage.getItem('wishes') || '[]');
    items.push(v);
    localStorage.setItem('wishes', JSON.stringify(items));
    input.value = '';
    render();
  });

  render();
})();

// 🌟 Генерация редких звёзд
const starsContainer = document.querySelector('.stars');
if (starsContainer) {
    // 🌠 Падающие звёзды — редкие вспышки
function createShootingStar() {
  const star = document.createElement('div');
  star.classList.add('shooting-star');

  // случайная позиция появления
  star.style.top = `${Math.random() * 40}%`;
  star.style.left = `${Math.random() * 80}%`;

  document.body.appendChild(star);

  // удалить после анимации
  setTimeout(() => star.remove(), 2000);
}

// запускать иногда, каждые 4–8 секунд
setInterval(() => {
  if (Math.random() < 0.4) { // не каждую итерацию, а иногда
    createShootingStar();
  }
}, 5000);

  for (let i = 0; i < 40; i++) { // меньше звёзд — мягче фон
    const star = document.createElement('div');
    star.classList.add('star');

    const size = Math.random() * 2 + 1; // маленькие звёздочки
    const left = Math.random() * 100;
    const top = Math.random() * 100;
    const delay = Math.random() * 5;

    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${left}%`;
    star.style.top = `${top}%`;
    star.style.animationDelay = `${delay}s`;

    starsContainer.appendChild(star);
  }
}


// ❄️ 3D-эффект снежного слоя
const snowContainer = document.querySelector('.snow');

function createSnowflake(layer = 1) {
  const flake = document.createElement('div');
  flake.classList.add('snowflake');

  // параметры для разных "глубин"
  const size = layer === 1 ? Math.random() * 6 + 4 : layer === 2 ? Math.random() * 4 + 2 : Math.random() * 2 + 1;
  const fallDuration = layer === 1 ? Math.random() * 5 + 4 : layer === 2 ? Math.random() * 7 + 6 : Math.random() * 10 + 9;
  const opacity = layer === 1 ? 0.9 : layer === 2 ? 0.7 : 0.5;
  const blur = layer === 1 ? 0.5 : layer === 2 ? 1 : 1.5;
  const drift = Math.random() * 100 - 50; // случайный снос в сторону

  flake.style.width = `${size}px`;
  flake.style.height = `${size}px`;
  flake.style.left = `${Math.random() * window.innerWidth}px`;
  flake.style.opacity = opacity;
  flake.style.animationDuration = `${fallDuration}s`;
  flake.style.filter = `blur(${blur}px)`;
  flake.style.setProperty("--drift", `${drift}px`);

  snowContainer.appendChild(flake);

  setTimeout(() => flake.remove(), fallDuration * 1000);
}

// создаём разные слои снега
setInterval(() => {
  // ближний слой — немного снежинок, но крупные
  for (let i = 0; i < 5; i++) createSnowflake(1);
  // средний слой
  for (let i = 0; i < 7; i++) createSnowflake(2);
  // дальний слой — частый мелкий снег
  for (let i = 0; i < 10; i++) createSnowflake(3);
}, 400);


// ===============================
// ICONES INFO (toggle net)
// ===============================

const buttons = document.querySelectorAll('.icon-btn');

buttons.forEach(button => {

  if (button.tagName.toLowerCase() === 'a') return;

  const infoDiv = button.nextElementSibling;

  button.addEventListener('click', () => {

    const isActive = button.classList.contains('active');

    buttons.forEach(btn => {
      btn.classList.remove('active');
      if (btn.nextElementSibling) {
        btn.nextElementSibling.textContent = '';
      }
    });

    if (!isActive) {
      button.classList.add('active');
      if (infoDiv) infoDiv.textContent = button.dataset.info;
    }

  });

});


// ===============================
// MODES
// ===============================

const modeButtons = document.querySelectorAll('.mode-btn');
const colorVariants = ['yellow', 'green', 'purple', 'pink'];

let lastColor = null;

modeButtons.forEach(btn => {

  btn.addEventListener('click', () => {

    document.body.className = ''; // neteja total
    document.body.classList.remove(
      'color-yellow',
      'color-green',
      'color-purple',
      'color-pink'
    );

    const mode = btn.dataset.mode;

    if (mode === 'colorful') {

      let randomColor;
      do {
        randomColor = colorVariants[Math.floor(Math.random() * colorVariants.length)];
      } while (randomColor === lastColor);

      lastColor = randomColor;

      document.body.classList.add('colorful-mode', `color-${randomColor}`);
      updateIcons(randomColor);

    } else {

      document.body.classList.add(`${mode}-mode`);
      updateIcons(mode);

    }

  });

});


// ===============================
// ICONES DINÀMIQUES (VERSIÓ OPTIMITZADA)
// ===============================

function updateIcons(mode) {

  const suffixMap = {
    dark: 'B',
    yellow: 'G',
    green: 'V',
    purple: 'L',
    pink: 'P'
  };

  buttons.forEach(button => {

    const img = button.querySelector('img');
    if (!img) return;

    const baseName = img.src.match(/(telefon|pin|sobre|behance)/);
    if (!baseName) return;

    const suffix = suffixMap[mode] || '';
    img.src = `img/${baseName[0]}${suffix}.png`;

  });

}


// ===============================
// BOMBOLLES SIDEBAR
// ===============================

const navItems = document.querySelectorAll('.nav-item');

navItems.forEach(item => {

  const bubble = item.nextElementSibling;

  item.addEventListener('click', () => {

    const isOpen = bubble.classList.contains('show');

    navItems.forEach(other => {
      const otherBubble = other.nextElementSibling;
      otherBubble.classList.remove('show');
      otherBubble.innerHTML = '';
    });

    if (!isOpen) {
      bubble.innerHTML = item.dataset.info;
      bubble.classList.add('show');
    }

  });

});

// =======================================
// TANCAR BOMBOLLES SI CLIQUES FORA
// =======================================

document.addEventListener('click', (e) => {

  const clickedInsideNav = e.target.closest('.nav-group');

  if (!clickedInsideNav) {

    navItems.forEach(item => {
      const bubble = item.nextElementSibling;
      bubble.classList.remove('show');
      bubble.innerHTML = '';
    });

  }

});
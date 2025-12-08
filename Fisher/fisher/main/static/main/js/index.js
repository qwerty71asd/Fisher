// === Генерация шахматной доски ===
function generateChessBoard() {
  const board = document.getElementById('chessBoard');
  if (!board) return;

  board.innerHTML = '';

const pieces = {
  // Белые фигуры (теперь сверху)
  0: '♖', 1: '♘', 2: '♗', 3: '♕', 4: '♔', 5: '♗', 6: '♘', 7: '♖',
  8: '♙', 9: '♙', 10: '♙', 11: '♙', 12: '♙', 13: '♙', 14: '♙', 15: '♙',

  // Чёрные фигуры (теперь снизу)
  48: '♟', 49: '♟', 50: '♟', 51: '♟', 52: '♟', 53: '♟', 54: '♟', 55: '♟',
  56: '♜', 57: '♞', 58: '♝', 59: '♛', 60: '♚', 61: '♝', 62: '♞', 63: '♜'
};


  for (let i = 0; i < 64; i++) {
    const square = document.createElement('div');
    const row = Math.floor(i / 8);
    const col = i % 8;
    const isBlack = (row + col) % 2 === 1;
    square.className = `chess-square ${isBlack ? 'black' : 'white'}`;

    if (pieces[i]) {
      const piece = document.createElement('span');
      piece.textContent = pieces[i];
      piece.className = 'chess-piece';
      square.appendChild(piece);
    }

    board.appendChild(square);
  }
}

// === Анимации появления ===
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// === Работа с модалкой ===
function openTrialModal() {
  const modal = document.getElementById("trialModal");
  if (modal) {
    modal.style.display = "block";
    document.body.style.overflow = "hidden";
  }
}

function closeTrialModal() {
  const modal = document.getElementById("trialModal");
  if (modal) {
    modal.style.display = "none";
    document.body.style.overflow = "";
  }
}

// Закрытие по клику вне содержимого
window.addEventListener("click", (e) => {
  const modal = document.getElementById("trialModal");
  if (modal && e.target === modal) {
    closeTrialModal();
  }
});

// Закрытие по ESC
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeTrialModal();
});

// === Инициализация ===
document.addEventListener('DOMContentLoaded', () => {
  generateChessBoard();
  initScrollAnimations();
});

window.addEventListener('resize', generateChessBoard);

// Clase para el estado del juego
class TicTacToe {
  private board: string[];
  private currentPlayer: string;
  private isGameOver: boolean;
  private boardElement: HTMLElement;
  private statusElement: HTMLElement;
  private resetButton: HTMLElement;

  // Rutas de imágenes
  private xImage = 'img/X.png';
  private oImage = 'img/O.png';

  constructor() {
    this.board = Array(9).fill('');
    this.currentPlayer = 'X';
    this.isGameOver = false;
    this.boardElement = document.getElementById('board') as HTMLElement;
    this.statusElement = document.getElementById('status') as HTMLElement;
    this.resetButton = document.getElementById('reset') as HTMLElement;

    this.initGame();
    this.resetButton.addEventListener('click', this.resetGame.bind(this));
  }

  // Inicializa el tablero de juego
  private initGame(): void {
    this.boardElement.innerHTML = '';
    this.board.forEach((_, index) => {
      const cell = document.createElement('div');
      cell.classList.add('cell');
      cell.dataset.index = index.toString();
      cell.addEventListener('click', this.handleCellClick.bind(this));
      this.boardElement.appendChild(cell);
    });
    this.updateStatus();
  }

  // Maneja el clic en una celda del tablero
  private handleCellClick(event: Event): void {
    const target = event.target as HTMLElement;
    const index = target.dataset.index as string;

    if (this.board[parseInt(index)] || this.isGameOver) return;

    // Actualiza el estado interno del tablero con el símbolo actual
    this.board[parseInt(index)] = this.currentPlayer;
    this.updateBoard();

    if (this.checkWinner()) {
      this.isGameOver = true;
      this.statusElement.textContent = `Jugador ${this.currentPlayer} ha ganado!`;
    } else if (this.board.every(cell => cell !== '')) {
      this.isGameOver = true;
      this.statusElement.textContent = 'Empate!';
    } else {
      this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
      this.updateStatus();
    }
  }

  // Actualiza el contenido del tablero visualmente
  private updateBoard(): void {
    const cells = this.boardElement.querySelectorAll('.cell');
    cells.forEach((cell, index) => {
      const cellElement = cell as HTMLElement;
      cellElement.innerHTML = ''; // Limpia la celda antes de agregar una imagen

      if (this.board[index] === 'X') {
        const img = document.createElement('img');
        img.src = this.xImage;
        img.style.width = '100%';
        img.style.height = '100%';
        cellElement.appendChild(img);
      } else if (this.board[index] === 'O') {
        const img = document.createElement('img');
        img.src = this.oImage;
        img.style.width = '100%';
        img.style.height = '100%';
        cellElement.appendChild(img);
      }
    });
  }

  // Actualiza el estado de quién es el siguiente en jugar
  private updateStatus(): void {
    if (!this.isGameOver) {
      this.statusElement.textContent = `Turno del jugador: ${this.currentPlayer}`;
    }
  }

  // Verifica si hay un ganador
  private checkWinner(): boolean {
    const winningCombinations = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    return winningCombinations.some(combo => {
      const [a, b, c] = combo;
      return (
        this.board[a] &&
        this.board[a] === this.board[b] &&
        this.board[a] === this.board[c]
      );
    });
  }

  // Reinicia el juego
  private resetGame(): void {
    this.board = Array(9).fill('');
    this.currentPlayer = 'X';
    this.isGameOver = false;
    this.updateBoard();
    this.updateStatus();
  }
}

// Inicializa el juego cuando la página carga
document.addEventListener('DOMContentLoaded', () => new TicTacToe());

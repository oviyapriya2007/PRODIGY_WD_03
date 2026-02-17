const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const resetButton = document.getElementById('reset');
const backToMenuButton = document.getElementById('back-to-menu');
const startScreen = document.getElementById('start-screen');
const game = document.getElementById('game');
const pvpButton = document.getElementById('pvp-mode');
const aiButton = document.getElementById('ai-mode');
const winPopup = document.getElementById('win-popup');
const winMessage = document.getElementById('win-message');
const closePopupButton = document.getElementById('close-popup');

let currentPlayer = 'X';
let board = ['', '', '', '', '', '', '', '', ''];
let gameActive = false;
let isAiMode = false;

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function handleCellClick(event) {
    if (!gameActive) return;

    const cell = event.target;
    const index = cell.getAttribute('data-index');

    if (board[index] !== '') {
        return;
    }

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add('taken');

    if (checkWin()) {
        if (isAiMode) {
            if (currentPlayer === 'X') {
                statusText.textContent = 'Player wins!';
                winMessage.textContent = 'Player won!';
            } else {
                statusText.textContent = 'AI wins!';
                winMessage.textContent = 'AI won!';
            }
        } else {
            statusText.textContent = `Player ${currentPlayer} wins!`;
            winMessage.textContent = `Player ${currentPlayer} won!`;
        }
        winPopup.classList.remove('hidden');
        gameActive = false;
        return;
    }

    if (board.every(cell => cell !== '')) {
        statusText.textContent = 'It\'s a draw!';
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusText.textContent = `Player ${currentPlayer}'s turn`;

    if (isAiMode && currentPlayer === 'O' && gameActive) {
        setTimeout(makeAiMove, 500);
    }
}

function checkWin() {
    return winningConditions.some(condition => {
        return condition.every(index => board[index] === currentPlayer);
    });
}

function isWinningMove(player, index) {
    board[index] = player;
    const wins = winningConditions.some(condition => {
        return condition.every(i => board[i] === player);
    });
    board[index] = '';
    return wins;
}

function makeAiMove() {
    for (let i = 0; i < board.length; i++) {
        if (board[i] === '' && isWinningMove('O', i)) {
            board[i] = 'O';
            cells[i].textContent = 'O';
            cells[i].classList.add('taken');
            statusText.textContent = 'AI wins!';
            winMessage.textContent = 'AI won!';
            winPopup.classList.remove('hidden');
            gameActive = false;
            return;
        }
    }

    for (let i = 0; i < board.length; i++) {
        if (board[i] === '' && isWinningMove('X', i)) {
            board[i] = 'O';
            cells[i].textContent = 'O';
            cells[i].classList.add('taken');
            currentPlayer = 'X';
            statusText.textContent = `Player ${currentPlayer}'s turn`;
            return;
        }
    }

    if (board[4] === '') {
        board[4] = 'O';
        cells[4].textContent = 'O';
        cells[4].classList.add('taken');
        currentPlayer = 'X';
        statusText.textContent = `Player ${currentPlayer}'s turn`;
        return;
    }

    const corners = [0, 2, 6, 8];
    for (let corner of corners) {
        if (board[corner] === '') {
            board[corner] = 'O';
            cells[corner].textContent = 'O';
            cells[corner].classList.add('taken');
            currentPlayer = 'X';
            statusText.textContent = `Player ${currentPlayer}'s turn`;
            return;
        }
    }

    for (let i = 0; i < board.length; i++) {
        if (board[i] === '') {
            board[i] = 'O';
            cells[i].textContent = 'O';
            cells[i].classList.add('taken');
            currentPlayer = 'X';
            statusText.textContent = `Player ${currentPlayer}'s turn`;
            return;
        }
    }
}

function resetGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    currentPlayer = 'X';
    statusText.textContent = `Player ${currentPlayer}'s turn`;
    winPopup.classList.add('hidden');
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('taken');
    });
}

function backToMenu() {
    game.classList.add('hidden');
    startScreen.classList.remove('hidden');
    gameActive = false;
    winPopup.classList.add('hidden');
}

function startGame(mode) {
    isAiMode = mode === 'ai';
    startScreen.classList.add('hidden');
    game.classList.remove('hidden');
    resetGame();
}

pvpButton.addEventListener('click', () => startGame('pvp'));
aiButton.addEventListener('click', () => startGame('ai'));
cells.forEach(cell => cell.addEventListener('click', handleCellClick));
resetButton.addEventListener('click', resetGame);
backToMenuButton.addEventListener('click', backToMenu);
closePopupButton.addEventListener('click', () => winPopup.classList.add('hidden'));
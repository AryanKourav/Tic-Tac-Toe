
const startBtn = document.querySelector('.Btn');
const gameBoard = document.querySelector('.gameBoard');
const turnResult = document.querySelector('.turn-result');
const pl = document.querySelector('.player');
const sb = document.querySelector('.scoreboard');

let pxs = 0;
let pos = 0;
let start = 0;
let chance = 0;

const gameboard = Array(9).fill(' ');

function gamecontroler(gameboard) {

    const mark = (e) => {
        const block = e.target.closest('.Block');

        if (!block || !gameBoard.contains(block)) return false;

        let player = chance == 0 ? 'X' : 'O';
        let position = 0;

        if (block.id[0] == 'M') position += 3;
        else if (block.id[0] == 'L') position += 6;

        if (block.id[1] == 'M') position += 1;
        else if (block.id[1] == 'L') position += 2;

        if (gameboard[position] != ' ') return false;

        chance = 1 - chance;
        gameboard[position] = player;

        let h1 = document.createElement('h1');
        h1.innerText = player;
        block.appendChild(h1);

        return true;
    };

    const check = () => {

        // Check rows
        for (let i = 0; i < 7; i += 3) {
            if (gameboard[i] != ' ' &&
                gameboard[i] == gameboard[i + 1] &&
                gameboard[i + 1] == gameboard[i + 2]) {

                return winner(gameboard[i]);
            }
        }

        // Check columns
        for (let i = 0; i < 3; i++) {
            if (gameboard[i] != ' ' &&
                gameboard[i] == gameboard[i + 3] &&
                gameboard[i + 3] == gameboard[i + 6]) {

                return winner(gameboard[i]);
            }
        }

        // Check diagonals
        if (gameboard[4] != ' ' &&
            ((gameboard[0] == gameboard[4] && gameboard[4] == gameboard[8]) ||
             (gameboard[2] == gameboard[4] && gameboard[4] == gameboard[6]))) {

            return winner(gameboard[4]);
        }

        // Check draw
        if (!gameboard.includes(' ')) {
            turnResult.innerText = 'It is a tie....';
            return true;
        }

        return false;
    };

    const winner = (player) => {
        if (player == 'X') pxs++;
        else pos++;

        turnResult.innerText = `Player ${player} Won!!!`;
        return true;
    };

    const reset = () => {
        gameboard.fill(' ');
        chance = 0;

        Array.from(gameBoard.children).forEach((f) => {
            f.innerHTML = '';
        });
    };

    return { mark, check, reset };
}

const a = gamecontroler(gameboard);

// Handle player moves
gameBoard.addEventListener('click', (e) => {

    if (start != 1) return;

    if (!a.mark(e)) return;

    if (!a.check()) {
        let player = chance == 0 ? 'X' : 'O';
        turnResult.innerText = `Player ${player} turn`;
    }
    else {
        start = 0;
        chance = 0;

        startBtn.innerText = 'New Game';
        sb.innerText = `Score: ${pxs} - ${pos}`;
    }
});

// Reset and start game
function startfunc() {

    if (start == 1) {
        pxs = 0;
        pos = 0;
    }

    a.reset();

    start = 1;

    startBtn.innerText = 'Restart';
    gameBoard.style.display = 'grid';
    sb.style.display = 'flex';
    pl.style.display = 'flex';

    sb.innerText = `Score: ${pxs} - ${pos}`;
    turnResult.innerText = 'Player X turn';
}

startBtn.addEventListener('click', startfunc);

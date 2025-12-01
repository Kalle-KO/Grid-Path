const ROWS = 5;
const COLS = 12;

// [row, col]
const WALLS = [
    [0, 3], [0, 4], [0, 5], [0, 6], [0, 7], [0, 8],
    [1, 3],
    [2, 2]
];

function createGrid() {
    const gridElement = document.getElementById('grid');
    gridElement.innerHTML = '';

    for (let i = 0; i < ROWS; i++) {
        for (let j = 0; j < COLS; j++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.id = `cell-${i}-${j}`;

            const isWall = WALLS.some(([r, c]) => r === i && c === j);

            if (isWall) {
                cell.classList.add('wall');
            } else if (i === 0 && j === 0) {
                cell.classList.add('start');
                cell.textContent = 'S';
            } else if (i === ROWS - 1 && j === COLS - 1) {
                cell.classList.add('end');
                cell.textContent = 'E';
            }

            gridElement.appendChild(cell);
        }
    }
}

function isWall(row, col) {
    return WALLS.some(([r, c]) => r === row && c === col);
}

// Calculate number of paths from S to E using dynamic programming
function calculatePaths() {
    const dp = Array(ROWS).fill(0).map(() => Array(COLS).fill(0));

    // Base case: one way to reach E from E
    dp[ROWS - 1][COLS - 1] = 1;

    // Fill table backwards from end
    for (let i = ROWS - 1; i >= 0; i--) {
        for (let j = COLS - 1; j >= 0; j--) {
            if (isWall(i, j)) {
                continue;
            }

            if (i === ROWS - 1 && j === COLS - 1) {
                continue;
            }

            let sum = 0;

            // Add paths from cell below
            if (i + 1 < ROWS && !isWall(i + 1, j)) {
                sum += dp[i + 1][j];
            }

            // Add paths from cell to the right
            if (j + 1 < COLS && !isWall(i, j + 1)) {
                sum += dp[i][j + 1];
            }

            dp[i][j] = sum;
        }
    }

    displayResults(dp);
}

function displayResults(dp) {
    let delay = 0;
    const DELAY_MS = 50;

    for (let i = ROWS - 1; i >= 0; i--) {
        for (let j = COLS - 1; j >= 0; j--) {
            if (isWall(i, j)) {
                continue;
            }

            setTimeout(() => {
                const cellElement = document.getElementById(`cell-${i}-${j}`);
                const value = dp[i][j];

                cellElement.textContent = value;

                if (i === 0 && j === 0) {
                    setTimeout(() => {
                        cellElement.classList.add('highlight');
                        cellElement.textContent = `S=${value}`;
                    }, 100);
                } else if (i === ROWS - 1 && j === COLS - 1) {
                    cellElement.textContent = `E=${value}`;
                }
            }, delay);

            delay += DELAY_MS;
        }
    }
}

window.onload = function() {
    createGrid();
};
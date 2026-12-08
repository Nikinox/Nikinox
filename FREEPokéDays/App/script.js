const poke_grid = document.getElementById("Grid");
const guess_input = document.getElementById("guess-input");

let currentBoard = null;
let selectedCell = null;

function formatKeyDisplay(key) {
  if (!key) return "";

  let formatted = key
    .replace('gen:generation-', 'GEN ')
    .replace('type:', 'TYPE: ')
    .replace('color:', 'COLOR: ')
    .replace('category:', '')
    .replace(/_/g, ' ')
    .replace(':', ' ');

  return formatted.toUpperCase();
}

function getIntersectedPokemon(key1, key2) {
  const index = POKEDEX_INDEX;

  const list1 = index[key1] ? new Set(index[key1]) : new Set();
  const list2 = index[key2] ? new Set(index[key2]) : new Set();

  const intersectionSet = new Set();

  const smallerSet = list1.size < list2.size ? list1 : list2;
  const largerSet = list1.size < list2.size ? list2 : list1;

  for (const pokemon of smallerSet) {
    if (largerSet.has(pokemon)) {
      intersectionSet.add(pokemon);
    }
  }

  return Array.from(intersectionSet);
}

function getRandomElements(arr, count) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

function generateValidBoard() {
  const allKeys = Object.keys(POKEDEX_INDEX);
  let validBoard = false;
  let rows, cols;

  while (!validBoard) {
    const picked = getRandomElements(allKeys, 6);
    rows = picked.slice(0, 3);
    cols = picked.slice(3, 6);

    let isCurrentBoardValid = true;

    for (const rowKey of rows) {
      for (const colKey of cols) {
        const intersection = getIntersectedPokemon(rowKey, colKey);
        if (intersection.length === 0) {
          isCurrentBoardValid = false;
          break;
        }
      }
      if (!isCurrentBoardValid) break;
    }

    if (isCurrentBoardValid) {
      validBoard = true;
    }
  }

  return { rows, cols };
}

function renderBoard() {
  currentBoard = generateValidBoard();
  const rows = currentBoard.rows;
  const cols = currentBoard.cols;

  let htmlContent = `<div class="cell pokeball-cell"><img src="Pokéball.png" alt="Pokéball"></div>`;
  
  for (const colKey of cols) {
    htmlContent += `<div class="cell header-cell">${formatKeyDisplay(colKey)}</div>`;
  }

  for (let r = 0; r < rows.length; r++) {
    htmlContent += `<div class="cell header-cell">${formatKeyDisplay(rows[r])}</div>`;
    
    for (let c = 0; c < cols.length; c++) {
      htmlContent += `<div class="cell game-cell" data-row="${r}" data-col="${c}">?</div>`;
    }
  }

  poke_grid.innerHTML = htmlContent;

  const gameCells = document.querySelectorAll(".game-cell");
  gameCells.forEach(cell => {
    cell.addEventListener("click", () => {
      gameCells.forEach(c => c.classList.remove("selected"));
      cell.classList.add("selected");
      selectedCell = cell;
      guess_input.focus();
    });
  });
}

guess_input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && selectedCell) {
    const guess = guess_input.value.trim().toLowerCase();
    const r = selectedCell.dataset.row;
    const c = selectedCell.dataset.col;
    const rowKey = currentBoard.rows[r];
    const colKey = currentBoard.cols[c];

    const validPokemon = getIntersectedPokemon(rowKey, colKey).map(p => p.toLowerCase());

    if (validPokemon.includes(guess)) {
      selectedCell.textContent = guess_input.value.trim();
      selectedCell.style.backgroundColor = "#c8f7c5";
      selectedCell.classList.remove("selected");
      selectedCell = null;
      guess_input.value = "";
    } else {
      selectedCell.style.backgroundColor = "#f7c5c5";
      setTimeout(() => {
        if (selectedCell) selectedCell.style.backgroundColor = "";
      }, 500);
    }
  }
});

renderBoard();

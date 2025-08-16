let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#newgame-btn");
let winnerText = document.querySelector("#winner");

let turn = true; // true = X, false = O
let gameOver = false;

// Winning combinations
const WinPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// Add click event to boxes
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (!gameOver && box.innerText === "") {
      if (turn) {
        box.innerText = "X";
        turn = false;
      } else {
        box.innerText = "O";
        turn = true;
      }
      box.disabled = true; // stop clicking same box again
      checkwinner();
    }
  });
});

// Check winner
const checkwinner = () => {
  for (let pattern of WinPatterns) {
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;

    if (pos1 !== "" && pos2 !== "" && pos3 !== "") {
      if (pos1 === pos2 && pos2 === pos3) {
        winnerText.innerText = `🎉 Player ${pos1} Wins!`;
        gameOver = true;

        // Disable all boxes after win
        boxes.forEach((box) => (box.disabled = true));
        return;
      }
    }
  }

  // Check for draw
  if (![...boxes].some((box) => box.innerText === "") && !gameOver) {
    winnerText.innerText = "🤝 It's a Draw!";
    gameOver = true;
  }
};

// Reset Game (keep turn as it is)
resetBtn.addEventListener("click", () => {
  boxes.forEach((box) => {
    box.innerText = "";
    box.disabled = false;
  });
  gameOver = false;
  winnerText.innerText = "";
});

// New Game (always start with X)
newGameBtn.addEventListener("click", () => {
  boxes.forEach((box) => {
    box.innerText = "";
    box.disabled = false;
  });
  turn = true; // reset turn to X
  gameOver = false;
  winnerText.innerText = "";
});


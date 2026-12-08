const winPatterns = [
  //Gorizontal yutish
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  // Vertical yutish
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  // Dioganal yutish
  [0, 4, 8],
  [2, 4, 6],
];
const OGOHLANTIRUVCHI = document.getElementById("Cell_Ogohlantiruvchi");
const cellDivs = document.querySelectorAll(".cell");
let cells = ["", "", "", "", "", "", "", "", ""];
let cellDivsArrayed = [...cellDivs];
let turn = "X";
cellDivs.forEach((elem) => {
  elem.addEventListener("click", () => {
    funcDivClick(elem);
    WhoWin();
  });
});
let gameOver = false;
function funcDivClick(elem) {
  if (gameOver === true) {
    return;
  } else {
    if (elem.innerHTML == "X" || elem.innerHTML == "O") {
      OGOHLANTIRUVCHI.style.display = "block";
      OGOHLANTIRUVCHI.style.color = "red";
    } else {
      OGOHLANTIRUVCHI.style.display = "none";
      if (turn === "X") {
        turn = "O";
      } else {
        turn = "X";
      }
      elem.innerHTML = turn;
      cells[cellDivsArrayed.indexOf(elem)] = turn;
    }
  }
}
function WhoWin() {
  for (let i = 0; i < winPatterns.length; i++) {
    let winX = winPatterns[i].every((x) => {
      return cells[x] === "X";
    });
    let winO = winPatterns[i].every((x) => {
      return cells[x] === "O";
    });
    if (winX === true) {
      cellDivs.innerHTML = "";
      console.log("Yutding");
      cellDivsArrayed.forEach((e) => {
        e.addEventListener("click", () => {
          if (e.innerHTML == "") {
            e.innerHTML = "";
          }
          gameOver = true;
        });
      });
      document.getElementById("who-winner-show-div").style.display = "block";
      document.getElementById("who_win_x_or_o_and_draw").innerHTML =
        "Player X winner ⭐";
      winPatterns[i].forEach((element) => {
        cellDivsArrayed[element].style.border = "solid rgb(19, 232, 19) 2px";
      });
    }
    if (winO === true) {
      document.getElementById("who-winner-show-div").style.display = "block";
      document.getElementById("who_win_x_or_o_and_draw").innerHTML =
        "Player X winner ⭐";
      winPatterns[i].forEach((element) => {
        cellDivsArrayed[element].style.border = "solid rgb(19, 232, 19) 2px";
      });
      document.getElementById("who-winner-show-div").style.display = "block";
      gameOver = true;
      document.getElementById("who_win_x_or_o_and_draw").innerHTML =
        "Player O winner ⭐";
        cellDivsArrayed.forEach((elemen) => {
          if (elemen.innerHTML == "") {
          elemen.style.opacity = "0.2";
        }
      });
    }
  }
}
function restartGame() {
  cells = ["", "", "", "", "", "", "", "", ""];
 location.reload()
}
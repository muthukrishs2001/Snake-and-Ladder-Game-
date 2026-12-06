let playAgainBtn = document.getElementById("playAgainBtn");
let playerNameBtn = document.getElementById("playerNameBtn");

playAgainBtn.addEventListener("click", () => {
    window.location.href = "./game.html";
});

playerNameBtn.addEventListener("click", () => {
    window.location.href = "./players.html";
});

let receivePlayerFirstWin = localStorage.getItem('firstPlayerWin');
let receivePlayerSecondWin = localStorage.getItem('secondPlayerWin');

let firstWinner = localStorage.getItem("p1");
let secondWinner = localStorage.getItem("p2");

if (receivePlayerFirstWin) {
    let standingBox = document.getElementById("standing-box")
    let winnerTile = document.getElementById("WinnerTile");
    let winnerNameText = document.getElementById("winnerNameText");
    winnerNameText.innerText = firstWinner;
    winnerTile.innerText = `${receivePlayerFirstWin} 👑`;
} standingBox.style = "border-color: rgba(251, 191, 36, 0.5); background: rgba(251, 191, 36, 0.12);"


if (receivePlayerSecondWin) {
    let standingRow = document.getElementById("standing-row");
    let winnerTile = document.getElementById("WinnerTile");
    let winnerNameText = document.getElementById("winnerNameText");
    winnerNameText.innerText = secondWinner;
    winnerTile.innerText = `${receivePlayerSecondWin} 👑`;
    standingRow.style = "border-color: rgba(251, 191, 36, 0.5);background: rgba(251, 191, 36, 0.12);"
} 
let playAgainBtn = document.getElementById("playAgainBtn");
let playerNameBtn = document.getElementById("playerNameBtn");

playAgainBtn.addEventListener("click", () => {
    window.location.href = "./game.html";
});

playerNameBtn.addEventListener("click", () => {
    window.location.href = "./players.html";
});

let receivePlayerFirstWin = localStorage.getItem("firstPlayerWin");
let receivePlayerSecondWin = localStorage.getItem("secondPlayerWin");

let firstWinner = localStorage.getItem("p1");
let secondWinner = localStorage.getItem("p2");

let winnerNameText = document.getElementById("winnerNameText");
let firstPlaceName = document.getElementById("firstPlaceName");
let secondPlaceName = document.getElementById("secondPlaceName");
let firstTile = document.getElementById("winnerTile");
let standingBox = document.getElementById("standings-first-win");

if (receivePlayerFirstWin) {
    winnerNameText.innerText = firstWinner;
    firstPlaceName.innerText = firstWinner;
    secondPlaceName.innerText = secondWinner;
    firstTile.innerText = "👑";
    standingBox.style.borderColor = "rgba(251, 191, 36, 0.5)";
    standingBox.style.background = "rgba(251, 191, 36, 0.12)";
} 

if (receivePlayerSecondWin) {
    winnerNameText.innerText = secondWinner;
    firstPlaceName.innerText = secondWinner;
    secondPlaceName.innerText = firstWinner;
    firstTile.innerText = "👑";
    standingBox.style.borderColor = "rgba(251, 191, 36, 0.5)";
    standingBox.style.background = "rgba(251, 191, 36, 0.12)";
}
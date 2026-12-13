// game page logic

let receive1player = localStorage.getItem("p1") || "Player 1";
let receive2player = localStorage.getItem("p2") || "Player 2";

let p1DisplayName = document.getElementById("p1DisplayName");
let p2DisplayName = document.getElementById("p2DisplayName");
let activeTurnName = document.getElementById("activeTurnName");

p1DisplayName.innerText = receive1player;
p2DisplayName.innerText = receive2player;

let rollBtn = document.getElementById("rollBtn");
let playerStatus = false;
let firstPlayer = 1;  // Pawn tile 1-la start panradhunaala 1-la irundhu start pannalam
let secondPlayer = 1;
const TOTAL_TILES = 100; // Ungge board-la 100 tiles irukku (100 tiles board na 100 maathikkalam)

rollBtn.addEventListener("click", () => {
    let random = Math.floor(Math.random() * 6) + 1;
    let diceCube = document.getElementById("diceCube");
    let p1Card = document.getElementById("p1Card");
    let p2Card = document.getElementById("p2Card");
    let p1TilePos = document.getElementById("p1TilePos");
    let p2TilePos = document.getElementById("p2TilePos");

    playerStatus = !playerStatus;
    diceCube.setAttribute("data-face", random);
    sound(random);

    if (playerStatus) {
        // Player 1 turn
        activeTurnName.innerText = receive1player;
        p1Card.style = "border-color: #fbbf24; background: rgba(251, 191, 36, 0.1); transform: translateX(1px);";
        p2Card.style = "";

        firstPlayer += random;
        p1TilePos.innerText = `Tile: ${firstPlayer}`;

        // Ladder / bonus example: tile 4 vandha tile 8-ku jump (10 tiles board-ku etha maari)
        if (firstPlayer === 4) {
            firstPlayer = 25;
            p1TilePos.innerText = `Tile: ${firstPlayer}`;
        } else if(firstPlayer === 13) {
            firstPlayer = 49;
            p1TilePos.innerText = `Tile: ${firstPlayer}`;
        } else if(firstPlayer === 27) {
            firstPlayer = 5;
            p1TilePos.innerText = `Tile: ${firstPlayer}`;
        } else if(firstPlayer === 42) {
            firstPlayer = 63;
            p1TilePos.innerText = `Tile: ${firstPlayer}`;
        } else if(firstPlayer === 50) {
            firstPlayer = 69;
            p1TilePos.innerText = `Tile: ${firstPlayer}`;
        } else if(firstPlayer === 54) {
            firstPlayer = 34;
            p1TilePos.innerText = `Tile: ${firstPlayer}`;
        } else if(firstPlayer === 62) {
            firstPlayer = 19;
            p1TilePos.innerText = `Tile: ${firstPlayer}`;
        } else if(firstPlayer === 74) {
            firstPlayer = 92;
            p1TilePos.innerText = `Tile: ${firstPlayer}`;
        } else if(firstPlayer === 95) {
            firstPlayer = 56;
            p1TilePos.innerText = `Tile: ${firstPlayer}`;
        }else if(firstPlayer === 98) {
            firstPlayer = 79;
            p1TilePos.innerText = `Tile: ${firstPlayer}`;
        } 

        // Board limit check
        if (firstPlayer >= TOTAL_TILES) {
            firstPlayer = TOTAL_TILES;
            p1TilePos.innerText = `Tile: ${firstPlayer}`;
            movePawn("p1Pawn", firstPlayer);
            localStorage.setItem('firstPlayerWin', firstPlayer);
            window.location.href = "./result.html";
            return;
        }

        movePawn("p1Pawn", firstPlayer);
    } else {
        // Player 2 turn
        activeTurnName.innerText = receive2player;
        p2Card.style = "border-color: #fbbf24; background: rgba(251, 191, 36, 0.1); transform: translateX(1px);";
        p1Card.style = "";

        secondPlayer += random;
        p2TilePos.innerText = `Tile: ${secondPlayer}`;

        if (secondPlayer === 4) {
            secondPlayer = 25;
            p2TilePos.innerText = `Tile: ${secondPlayer}`;
        } else if(secondPlayer === 13) {
            secondPlayer = 49;
            p2TilePos.innerText = `Tile: ${secondPlayer}`;
        } else if(secondPlayer === 27) {
            secondPlayer = 5;
            p2TilePos.innerText = `Tile: ${secondPlayer}`;
        } else if(secondPlayer === 42) {
            secondPlayer = 63;
            p2TilePos.innerText = `Tile: ${secondPlayer}`;
        } else if(secondPlayer === 50) {
            secondPlayer = 69;
            p2TilePos.innerText = `Tile: ${secondPlayer}`;
        } else if(secondPlayer === 54) {
            secondPlayer = 34;
            p2TilePos.innerText = `Tile: ${secondPlayer}`;
        } else if(secondPlayer === 62) {
            secondPlayer = 19;
            p2TilePos.innerText = `Tile: ${secondPlayer}`;
        } else if(secondPlayer === 74) {
            secondPlayer = 92;
            p2TilePos.innerText = `Tile: ${secondPlayer}`;
        } else if(secondPlayer === 95) {
            secondPlayer = 56;
            p2TilePos.innerText = `Tile: ${secondPlayer}`;
        }  else if(secondPlayer === 98) {
            secondPlayer = 79;
            p2TilePos.innerText = `Tile: ${secondPlayer}`;
        } 

        if (secondPlayer >= TOTAL_TILES) {
            secondPlayer = TOTAL_TILES;
            p2TilePos.innerText = `Tile: ${secondPlayer}`;
            movePawn("p2Pawn", secondPlayer);
            localStorage.setItem('secondPlayerWin', secondPlayer)
            window.location.href = "./result.html";
            return;
        }

        movePawn("p2Pawn", secondPlayer);
    }
});

function movePawn(pawnId, targetTileNumber) {
    // pawnId string-ah vachu andha player coin DOM element-ah edukkurom
    let pawn = document.getElementById(pawnId);

    // targetTileNumber-ku match aagura .tile[data-tile="..."] element-ah kandupidikkurom
    let targetTile = document.querySelector(`.tile[data-tile="${targetTileNumber}"]`);

    // Safety guard: element illatti null varum, error varama function-ah veliya anuppum
    if (!pawn || !targetTile) return;

    // Target tile-kulla already .token-group irukka-nu paakkurom; illatti create panni append panrom
    let group = targetTile.querySelector(".token-group");
    if (!group) {
        group = document.createElement("div");
        group.className = "token-group";
        targetTile.appendChild(group);
    }

    // Existing pawn-ah pazhaya tile-la irundhu eduthu pudhu group-kulla move panrom
    group.appendChild(pawn);
}

function sound(roll) {
    let diceRollSound = new Audio("./diceroll.mp3");
    if (roll) {
        diceRollSound.currentTime = 0;
        diceRollSound.play();
    }
}
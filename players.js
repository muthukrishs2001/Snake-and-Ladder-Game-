// player page logic

let startMatchBtn = document.getElementById("startMatchBtn");

startMatchBtn.addEventListener("click", () => {
    let palyer1Input = document.getElementById("player1Input").value;
    let player2Input = document.getElementById("player2Input").value;

    localStorage.setItem("p1", palyer1Input);
    localStorage.setItem("p2", player2Input);

    setTimeout(() => {
        window.location.href = "./game.html";
    }, 200);
});

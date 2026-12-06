// starting page logic
let startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {
    setTimeout(() => {
        window.location.href = "./players.html";
    }, 100);
});

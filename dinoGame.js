const dinosaur = document.getElementById("dinosaur");
const rock = document.getElementById("rock");
const score = document.getElementById("score");

function jump() {
    dinosaur.classList.add("jump-animation");
    setTimeout(() => {
        dinosaur.classList.remove("jump-animation");
    }, 500);
}
document.addEventListener('keypress', () => {
    if (!dinosaur.classList.contains('jump-animation')) {
        jump();
    } 
});

setInterval(() => {
    score.innerText++;
    const dinosaurTop = parseInt(window.getComputedStyle(dinosaur)
    .getPropertyValue("top"));
    const rockLeft = parseInt(window.getComputedStyle(rock)
    .getPropertyValue("left"));
    if (rockLeft < 0) {
        rock.style.display = "none";
    } else {
        rock.style.display = "";
    }

    if (rockLeft <50 && rockLeft > 0 && dinosaurTop >= 150) {
        alert("Game Over! Your score: " + score.innerText + "Play again?");
        location.reload();
    }
}, 50);
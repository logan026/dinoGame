const game = document.getElementById("game");
const dinosaur = document.getElementById("dinosaur");
const score = document.getElementById("score");

let rocks = [];

function jump() {
    if (!dinosaur.classList.contains("jump-animation")) {
        dinosaur.classList.add("jump-animation");
        setTimeout(() => {
            dinosaur.classList.remove("jump-animation");
        }, 500);
    }
};

document.addEventListener("keypress", jump);

function spawnRock() {
    const rock = document.createElement("div");
    rock.classList.add("rock");

    // random speed (1.5–3 seconds)
    const speed = 1500 + Math.random() * 1500;
    rockDuration = speed.style.animation + "ms";

    game.appendChild(rock);
    rocks.push(rock);

    // remove after animation
    setTimeout(() => {
        rock.remove();
        rocks = rocks.filter(r => r !== rock);
    }, speed);
};

// spawn every 0.5–1.5 seconds spawnRock(), 500
setInterval(() => + Math.random() * 1000);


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
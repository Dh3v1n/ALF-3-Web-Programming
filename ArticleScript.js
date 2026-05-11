//article
const articleImg = document.querySelector(".articleImg");

let pressed = 0;
function easterEgg() {
    if (pressed == 3) {
        articleImg.src = "img/Armed.png";
    } else if (pressed > 3) {
        pressed = 0;
        articleImg.src = "img/BuryaWIP.jpg";
    }
}

articleImg.onclick = () => {
    pressed++;
    easterEgg();
    console.log("pressed");
};
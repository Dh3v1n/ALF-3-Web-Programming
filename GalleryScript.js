//gallery
const character = document.querySelector(".character");
const prop = document.querySelector(".prop");
const carouselProp = document.querySelector(".carouselProp");

var showChar = true;
function imageCategory() {
  if (showChar == true) {
    carouselProp.style.visibility = "hidden";
    character.style.backgroundImage =
      "linear-gradient(black, rgb(0, 175, 255))";
    prop.style.backgroundImage = "linear-gradient(black, black)";
  } else {
    carouselProp.style.visibility = "visible";
    character.style.backgroundImage = "linear-gradient(black, black)";
    prop.style.backgroundImage = "linear-gradient(black, rgb(0, 175, 255))";
  }
}

character.onclick = () => {
  showChar = true;
  imageCategory();
};

prop.onclick = () => {
  showChar = false;
  imageCategory();
};

const next = document.getElementsByClassName("next")[0];
const prev = document.getElementsByClassName("prev")[0];
const wrap = document.getElementsByClassName("img-wrap")[0];
const imgs = document
  .getElementsByClassName("img-wrap")[0]
  .getElementsByTagName("img");
const wrapProp = document.getElementsByClassName("img-wrapProp")[0];
const propImgs = document
  .getElementsByClassName("img-wrapProp")[0]
  .getElementsByTagName("img");

let idx = 0;
function showImg() {
  if (showChar) {
    if (idx >= imgs.length) {
      idx = 0;
    }
    if (idx < 0) {
      idx = imgs.length - 1;
    }
    wrap.style.transform = `translateX(-${idx * 100}%)`;
  } else {
    if (idx >= propImgs.length) {
      idx = 0;
    }
    if (idx < 0) {
      idx = propImgs.length - 1;
    }
    wrapProp.style.transform = `translateX(-${idx * 100}%)`;
  }
}

next.onclick = () => {
  idx++;
  showImg();
  showPropImg();
};

prev.onclick = () => {
  idx--;
  showImg();
  showPropImg();
};

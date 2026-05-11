const nav0 = document.querySelector('.nav0');
const nav1 = document.querySelector('.nav1');
const nav2 = document.querySelector('.nav2');

function selectTab() {
    if (window.location.pathname.endsWith("index.html")) {
        nav0.style.backgroundImage = 'linear-gradient(black, rgb(0, 175, 255))';
        nav1.style.backgroundImage = 'linear-gradient(black, black)';
        nav2.style.backgroundImage = 'linear-gradient(black, black)';
        console.log("Home");
    } else if (window.location.pathname.endsWith("MyHobby.html")) {
        nav0.style.backgroundImage = 'linear-gradient(black, black)';
        nav1.style.backgroundImage = 'linear-gradient(black, rgb(0, 175, 255))';
        nav2.style.backgroundImage = 'linear-gradient(black, black)';
        console.log("Hobby");
    } else if (window.location.pathname.endsWith("Gallery.html")) {
        nav0.style.backgroundImage = 'linear-gradient(black, black)';
        nav1.style.backgroundImage = 'linear-gradient(black, black)';
        nav2.style.backgroundImage = 'linear-gradient(black, rgb(0, 175, 255))';
        console.log("Gallery");
    }
}

nav0.onload = () => {
    selectTab();
}
nav0.onload = () => {
    selectTab();
}
nav0.onload = () => {
    selectTab();
}

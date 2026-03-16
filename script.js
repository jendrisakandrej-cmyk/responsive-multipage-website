// BURGER MENU
const menuBtn = document.querySelector('#menuBtn');
const mainNav = document.querySelector('#mainNav');

if (menuBtn && mainNav) {
  menuBtn.addEventListener('click', () => {
    mainNav.classList.toggle('open');
  });
}


// HERO VIDEO 
const video = document.getElementById("heroVideo");

if (video) {
  const sources = ["video1.mp4", "video2.mp4"];
  let current = 0;

  video.addEventListener("ended", function () {
    current = (current + 1) % sources.length;
    video.src = sources[current];
    video.play();
  });
}
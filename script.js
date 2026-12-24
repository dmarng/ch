
// Icon
const images = ["images/me_pfp.PNG", "images/hachiware_pfp.PNG", "images/kuchipachi_pfp.PNG"];
let current = 0;

// Preload so there's no flicker on the first swap
images.forEach(src => new Image().src = src);

function changeIcon() {
  current = (current + 1) % images.length;
  document.getElementById("icon").src = images[current];
}

// Header images 

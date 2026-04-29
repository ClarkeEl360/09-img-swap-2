// Elliot Clarke
// 4/29/2026
// JS Image Swap Project

const allImages = ["infinity-trail.jpg", "coffee-shop.jpg", "girl-with-chopsticks.jpg"];

const imgElement = document.getElementById("image-frame");

const preload = new Image();
preload.src = allImages[1];

imgElement.addEventListener("mouseenter", () => {
    imgElement.src = "images/" + allImages[Math.floor(Math.random() * 2) + 1];
});

imgElement.addEventListener("mouseleave", () => {
    imgElement.src = "images/" + allImages[0];
});

var images = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoFRQjM-wM_nXMA03AGDXgJK3VeX7vtD3ctA&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGa70BgePn1Rsf41oiG6ac0_TAzpKXj4d9qg&s",
    "https://assets.monica.im/tools-web/_next/static/media/mobile_upscale.e93d7497.webp",
    "https://blog.adobe.com/en/publish/2024/10/14/media_1ca79b205381242c5f8beaaee2f0e1cfb2aa8f324.png?width=750&format=png&optimize=medium"
];
var currentIndex = 0; // Tracks current image index
// get DOM elements
var image = document.getElementById("image"); // Image element from DOM
var nextBtn = document.getElementById("next"); // Next button element
var prevBtn = document.getElementById("prev"); // Previous button element
// function to show image
function showImage() {
    image.src = images[currentIndex]; // Update image source based on index
}
// next button
nextBtn.addEventListener("click", function () {
    currentIndex++; // Move to next image index
    if (currentIndex >= images.length) { // Check if index exceeds array length
        currentIndex = 0; // Reset index to first image
    }
    showImage(); // Display updated image
});
// previous button
prevBtn.addEventListener("click", function () {
    currentIndex--; // Move to previous image index
    if (currentIndex < 0) { // Check if index goes below 0
        currentIndex = images.length - 1; // Set index to last image
    }
    showImage(); // Display updated image
});
// initial image
showImage(); // Display first image when page loads

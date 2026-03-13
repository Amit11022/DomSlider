const images: string[] = [                                  // Array storing image URLs
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoFRQjM-wM_nXMA03AGDXgJK3VeX7vtD3ctA&s",                   
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGa70BgePn1Rsf41oiG6ac0_TAzpKXj4d9qg&s",                   
  "https://assets.monica.im/tools-web/_next/static/media/mobile_upscale.e93d7497.webp",                   
  "https://blog.adobe.com/en/publish/2024/10/14/media_1ca79b205381242c5f8beaaee2f0e1cfb2aa8f324.png?width=750&format=png&optimize=medium"                    
];

let currentIndex: number = 0;                                // Tracks current image index

// get DOM elements
const image = document.getElementById("image") as HTMLImageElement;     // Image element from DOM
const nextBtn = document.getElementById("next") as HTMLButtonElement;   // Next button element
const prevBtn = document.getElementById("prev") as HTMLButtonElement;   // Previous button element

// function to show image
function showImage(): void {                                 // Function to display current image
  image.src = images[currentIndex];                          // Update image source based on index
}

// next button
nextBtn.addEventListener("click", () => {                    // Event listener for next button

  currentIndex++;                                            // Move to next image index

  if (currentIndex >= images.length) {                       // Check if index exceeds array length
    currentIndex = 0;                                        // Reset index to first image
  }

  showImage();                                               // Display updated image
});

// previous button
prevBtn.addEventListener("click", () => {                    // Event listener for previous button

  currentIndex--;                                            // Move to previous image index

  if (currentIndex < 0) {                                    // Check if index goes below 0
    currentIndex = images.length - 1;                        // Set index to last image
  }

  showImage();                                               // Display updated image
});

// initial image
showImage();                                                 // Display first image when page loads
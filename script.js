// AUTO YEAR
document.getElementById("year").textContent = new Date().getFullYear();

// DARK MODE
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

// IMAGE SLIDER
let images = [
    "images/chips.jpg",
    "images/pasta.jpg",
    "images/hero.jpg"
];

let currentIndex = 0;

function showSlide(index) {
    document.getElementById("slideImage").src = images[index];
}

function nextSlide() {
    currentIndex++;
    if (currentIndex >= images.length) {
        currentIndex = 0;
    }
    showSlide(currentIndex);
}

function prevSlide() {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }
    showSlide(currentIndex);
}

// AUTO SLIDE EVERY 3 SECONDS
setInterval(nextSlide, 3000);

// SEARCH FUNCTION
function searchRecipe() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        let title = card.querySelector(".recipe-title").textContent.toLowerCase();
        if (title.includes(input)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}
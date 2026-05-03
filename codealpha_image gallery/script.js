let cards = document.querySelectorAll(".card");
let lightbox = document.getElementById("lightbox");
let lightboxImg = document.getElementById("lightbox-img");

let visibleCards = [];
let currentIndex = 0;

// Open
cards.forEach(card => {
    card.addEventListener("click", () => {
        visibleCards = Array.from(cards).filter(c => c.style.display !== "none");
        currentIndex = visibleCards.indexOf(card);

        lightbox.style.display = "flex";
        lightboxImg.src = card.querySelector("img").src;
    });
});

// Close
function closeLightbox() {
    lightbox.style.display = "none";
}

// Next/Prev
function changeImage(step) {
    currentIndex += step;

    if (currentIndex < 0) currentIndex = visibleCards.length - 1;
    if (currentIndex >= visibleCards.length) currentIndex = 0;

    lightboxImg.src = visibleCards[currentIndex].querySelector("img").src;
}

// Filter
function filterImages(category) {
    cards.forEach(card => {
        if (category === "all" || card.classList.contains(category)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}
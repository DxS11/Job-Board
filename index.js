const track = document.querySelector(".review-track");
const cards = document.querySelectorAll(".review-card");
let currentIndex = 0;
const totalCards = cards.length;
const visibleCards = 3; // 3 cards visible at once

function updateCards() {
  // Move track to show the current set of cards
  track.style.transform = `translateX(-${currentIndex * (250 + 20)}px)`;

  // Reset active state
  cards.forEach(card => card.classList.remove("active"));

  // Highlight center card
  let centerIndex = currentIndex + 1; 
  if (centerIndex >= totalCards) centerIndex = 0;
  cards[centerIndex].classList.add("active");
}

function nextSlide() {
  currentIndex++;
  if (currentIndex > totalCards - visibleCards) {
    currentIndex = 0;
  }
  updateCards();
}

// Start slideshow
updateCards();
setInterval(nextSlide, 3000);


const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('show');
});
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Show/Hide button on scroll
window.addEventListener("scroll", () => {
  if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
    scrollUpBtn.classList.add("show");
  } else {
    scrollUpBtn.classList.remove("show");
  }
});
function Find() {
  alert("Finding Job...")
}
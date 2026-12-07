
// ===================================
// ML UNIVERSE — Main JavaScript
// ===================================

document.addEventListener("DOMContentLoaded", function () {

  // 1. Welcome message in browser console
  console.log("Welcome to ML Universe!");

  // 2. Smooth navigation
  document.querySelectorAll('nav a, .btn').forEach(function (link) {
    link.addEventListener("click", function () {
      console.log("Navigating to:", link.getAttribute("href"));
    });
  });

  // 3. Interactive card effects
  const cards = document.querySelectorAll(".card");

  cards.forEach(function (card) {
    card.addEventListener("mouseenter", function () {
      card.style.borderColor = "#54d6ff";
    });

    card.addEventListener("mouseleave", function () {
      card.style.borderColor = "";
    });
  });

  // 4. Current year in footer (if an element exists)
  const yearElement = document.getElementById("current-year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

});

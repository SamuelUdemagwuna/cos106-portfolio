/* =========================================================
   projects.js
   Category filter for the Projects page.
   Demonstrates: arrays and functions, event handling,
   DOM manipulation, dynamic content updates.
   ========================================================= */

(function () {
  var buttons = document.querySelectorAll(".filter-btn");
  var cards = document.querySelectorAll(".project-card");
  if (!buttons.length || !cards.length) return;

  var cardList = Array.prototype.slice.call(cards);

  function applyFilter(category) {
    cardList.forEach(function (card) {
      var matches = category === "all" || card.dataset.category === category;
      card.classList.toggle("hidden-card", !matches);
    });
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      buttons.forEach(function (b) { b.classList.remove("active"); });
      button.classList.add("active");
      applyFilter(button.dataset.filter);
    });
  });
})();

"use strict";

const cards = document.querySelectorAll(".restaurant-card");
const searchInput = document.querySelector("#restaurant-search");
const dialog = document.createElement("dialog");
const closeButton = document.createElement("button");

searchInput?.addEventListener("input", () => {
  const query = searchInput.value.trim().toLocaleLowerCase();

  cards.forEach((card) => {
    card.hidden = !card.textContent.toLocaleLowerCase().includes(query);
  });
});

dialog.className = "card-dialog";
dialog.setAttribute("aria-label", "Expanded restaurant card");

closeButton.className = "dialog-close";
closeButton.type = "button";
closeButton.setAttribute("aria-label", "Close expanded card");
closeButton.textContent = "\u00d7";

document.body.append(dialog);

let activeCard = null;
let cardPlaceholder = null;

function openCard(card) {
  if (dialog.open) {
    return;
  }

  activeCard = card;
  cardPlaceholder = document.createComment("Card position");
  card.before(cardPlaceholder);
  dialog.append(closeButton, card);
  dialog.showModal();
  closeButton.focus();
}

function closeCard() {
  if (!activeCard || !cardPlaceholder) {
    return;
  }

  cardPlaceholder.before(activeCard);
  cardPlaceholder.remove();
  activeCard.focus();
  activeCard = null;
  cardPlaceholder = null;
}

cards.forEach((card) => {
  card.tabIndex = 0;
  card.setAttribute("aria-haspopup", "dialog");

  const heading = card.querySelector("h2, legend");
  card.setAttribute("aria-label", `Expand ${heading?.textContent.trim() || "restaurant card"}`);

  const rating = card.querySelector(".restaurant-rating");
  if (rating) {
    const stars = document.createElement("span");
    const label = rating.querySelector("strong");

    stars.className = "rating-stars";
    stars.setAttribute("role", "group");
    stars.setAttribute("aria-label", "Choose a rating");

    for (let value = 1; value <= 5; value += 1) {
      const star = document.createElement("button");
      star.className = "rating-star";
      star.type = "button";
      star.textContent = "\u2606";
      star.setAttribute("aria-label", `${value} ${value === 1 ? "star" : "stars"}`);
      star.setAttribute("aria-pressed", "false");

      star.addEventListener("click", () => {
        stars.querySelectorAll(".rating-star").forEach((otherStar, index) => {
          const selected = index < value;
          otherStar.textContent = selected ? "\u2605" : "\u2606";
          otherStar.classList.toggle("is-selected", selected);
          otherStar.setAttribute("aria-pressed", String(index + 1 === value));
        });
        stars.setAttribute("aria-label", `Your rating: ${value} ${value === 1 ? "star" : "stars"}`);
      });

      stars.append(star);
    }

    rating.replaceChildren(label, stars);
  }

  card.addEventListener("click", (event) => {
    if (event.target.closest("button, input, textarea, select, label, form, a")) {
      return;
    }

    openCard(card);
  });

  card.addEventListener("keydown", (event) => {
    if (event.target !== card || (event.key !== "Enter" && event.key !== " ")) {
      return;
    }

    event.preventDefault();
    openCard(card);
  });
});

closeButton.addEventListener("click", () => dialog.close());

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});

dialog.addEventListener("close", closeCard);

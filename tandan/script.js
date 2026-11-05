const cards = document.querySelectorAll(".card:not(.placeholder)");
const lists = document.querySelectorAll(".list");

cards.forEach((card) => {
  card.addEventListener("dragstart", dragStart);
  card.addEventListener("dragend", dragEnd);
});

lists.forEach((list) => {
  list.addEventListener("dragover", dragOver);
  list.addEventListener("drop", drop);
});

function dragStart(e) {
  e.dataTransfer.setData("text/plain", e.target.textContent);
  e.target.classList.add("dragging");
}

function dragEnd(e) {
  e.target.classList.remove("dragging");
}

function dragOver(e) {
  e.preventDefault();
}

function drop(e) {
  e.preventDefault();
  const draggingCard = document.querySelector(".dragging");

  if (draggingCard) {
    e.currentTarget.appendChild(draggingCard);
  }
}
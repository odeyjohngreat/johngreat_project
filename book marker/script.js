const addbookmakerBtn = document.getElementById("add-bookmaker");
const bookmakerNameInput = document.getElementById("bookmaker-name");
const bookmakerUrlInput = document.getElementById("bookmaker-url");
const bookmakerList = document.getElementById("bookmaker-list");

document.addEventListener("DOMContentLoaded", loadBookmakers);

addbookmakerBtn.addEventListener("click", function (event) {
  event.preventDefault();
  const name = bookmakerNameInput.value.trim();
  const url = bookmakerUrlInput.value.trim();

  if (!name||!url) {
    alert("Please enter both a name and a URL.");
    return;
  } else {
    if(!url.startsWith("http://") && !url.startsWith("https://")) {
      alert("Please enter a valid URL starting with http:// or https://");
      return;
    }

    addbookmaker(name, url);
    saveBookmaker(name, url);
    bookmakerNameInput.value = "";
    bookmakerUrlInput.value = "";
  }
});

function addbookmaker(name, url) {
  const li = document.createElement("li");
  const link = document.createElement("a");
  link.href = url;
  link.textContent = name;
  link.target = "_blank";
  /*li.appendChild(link);
  bookmakerList.appendChild(li);*/

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function () {
      bookmakerList.removeChild(li);
      removeBookmakerFromStorage(name, url);
    });

    li.appendChild(link);
    li.appendChild(deleteBtn);
    bookmakerList.appendChild(li);
}

function getBookmakersFromStorage() {
    const bookmakers = localStorage.getItem("bookmakers");
    return bookmakers ? JSON.parse(bookmakers) : [];
}

function saveBookmaker(name, url) {
    const bookmakers = getBookmakersFromStorage();
    bookmakers.push({ name, url });
    localStorage.setItem("bookmakers", JSON.stringify(bookmakers));
}
function loadBookmakers() {
    const bookmakers = getBookmakersFromStorage();
    bookmakers.forEach(bookmaker => {
        addbookmaker(bookmaker.name, bookmaker.url);
    });
}

function removeBookmakerFromStorage(name, url) {
    let bookmakers = getBookmakersFromStorage();
    bookmakers = bookmakers.filter(bookmaker => !(bookmaker.name === name && bookmaker.url === url));
    localStorage.setItem("bookmakers", JSON.stringify(bookmakers));
}
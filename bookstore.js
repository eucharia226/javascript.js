const kill = document.querySelector("#book");
const bookzs = document.querySelector("#book-title");
const books = document.querySelector("#book-price");
const bookzz = document.querySelector("#list");

const bookss = [];

kill.addEventListener("submit", function (e) {
  e.preventDefault();

  bookss.push({ titles: `${bookzs.value}`, prices: `${books.value}` });
  console.log(bookss);

  bookzz.innerHTML = "";

  bookss.forEach(function (bookk, id) {
    const bookl = document.createElement("li");

    bookl.innerHTML = `
    <p>${id + 1}</p>
    <p>${bookk.titles}</p>
    <p>${bookk.prices}</p>
    `;
    bookzz.appendChild(bookl);
  });
  bookzs.value = "";
  bookzz.value = "";
});

const homeszz = document.querySelector("#hobbies");
const homesz = document.querySelector("#todo-input");
const category = document.querySelector("#todo-category");
const hobbyList = document.querySelector("#lists");

const hobbies = JSON.parse(localStorage.getItem("hoobies")) || [];

homeszz.addEventListener("submit", function (e) {
  e.preventDefault();

  hobbies.push({
    titles: homesz.value,
    prices: category.value,
  });

  homesz.value = "";
  category.value = "";

  renderHobbies();
});

function renderHobbies() {
  hobbyList.innerHTML = "";
  localStorage.setItem("hoobies", JSON.stringify(hobbies));
  hobbies.forEach(function (hobby, id) {
    const hobbyItem = document.createElement("li");

    hobbyItem.innerHTML = `
      <p>${id + 1}</p>
      <p>${hobby.titles}</p>
      <p>${hobby.prices}</p>
      <button onclick="deleteHobby(${id})">Delete</button>
      <button onclick="editHobby(${id})">Edit</button>
    `;

    hobbyList.appendChild(hobbyItem);
  });
}

window,
  addEventListener("DOMContentLoaded", function () {
    renderHobbies;
  });

homeszz.addEventListener("submit", function (e) {
  e.preventDefault;
});

function deleteHobby(id) {
  hobbies.splice(id, 1);
  renderHobbies();
}

hobbies.push({
  titles: homesz.value,
  prices: category.value,
});

console.log(hobbies);
renderHobbies;

homesz.value = "";
category.value = "";

renderHobbies();

function editHobby(id) {
  homesz.value = hobbies[id].titles;
  category.value = hobbies[id].prices;

  hobbies.splice(id, 1);
  renderHobbies();
}

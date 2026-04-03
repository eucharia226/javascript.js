const myHeading = document.getElementById("my-heading");
const myHeading2 = document.getElementsByTagName("h1");
const heading = document.getElementsByClassName("heading");
const queryHeading = document.querySelector("#dom-img");
const eventBtn = document.querySelector("#event-btn");
const keyz = document.querySelector("#keys");
const sign = document.querySelector("#submit");

console.log(heading);
console.log(queryHeading);
queryHeading.src = "./img2.jpg";

eventBtn.addEventListener("click", function () {
  Array.from(myHeading2).forEach(function (heading) {
    heading.innerText = "nice clice";
    heading.style.color = "orange";
    heading.style.backgroundColor = "red";
  });
});

Array.from(myHeading2).forEach(function (heading) {
  heading.innerText = "ohayo gozimas";
  heading.style.color = "purple";
  heading.style.backgroundColor = "blue";
});

keyz.addEventListener("keydown", function () {
  console.log(keyz.value);
});

sign.addEventListener("submit", function (e) {
  e.preventDefault();
  const fullName = document.forms["signup"]["full-name"].value;
  const password = document.forms["signup"]["password"].value;
  const email = document.forms["signup"]["email"].value;
  console.log(password);
});

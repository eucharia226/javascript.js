// const postContainer = document.querySelector("#posts");
// const users = [
//   "blessing",
//   "comfort",
//   "deborah",
//   "ngizi",
//   "chigori",
//   "favour",
//   "rejoice",
//   "samuel",
//   "chinedu",
//   "emmanuel",
// ];

// fetch("https://jsonplaceholder.typicode.com/posts")
//   .then(function (response) {
//     console.log(response);
//     return response.json();
//   })
//   .then(function (data) {
//     data.map(function (post) {
//       const postDiv = document.createElement("div");
//       postDiv.innerHTML = `
//       <h3>${post.title}</h3>
//       <p>${post.body}</p>
//       <p>Written by ${users[post.userId - 1]}</p>
//     `;
//       postContainer.appendChild(postDiv);
//     });
//   });
const todoContainer = document.querySelector("#todo");
const task = [
  "wash plate",
  "clean house",
  "wash cloth",
  "sweep zinc",
  "wash toilet",
  "sweep back",
  "press phone",
  "sleep early",
  "go to artillary",
  "bath early",
];

fetch("https://jsonplaceholder.typicode.com/todos")
  .then(function (response) {
    return response.json();
  })
  .then(function (data) {
    data.map(function (todo) {
      const todoDiv = document.createElement("div");
      todoDiv.innerHTML = `  
      <h2>${task[todo.userId - 1]}</h2>
      <p>completed : ${todo.completed}</p>
      `;
      todoContainer.appendChild(todoDiv);
    });
  });

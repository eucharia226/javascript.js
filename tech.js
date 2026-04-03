// const recipes = document.querySelector("#recipe");

// fetch("https://dummyjson.com/recipes")
//   .then(function (response) {
//     return response.json();
//   })
//   .then(function (data) {
//     console.log(data.recipes);
//     data.recipes.map(function (recipe) {
//       const recipeDiv = document.createElement("div");
//       recipeDiv.classList.add("recipe");
//       recipeDiv.innerHTML = `<img src=${recipe.image} />
//       <div> <h3>${recipe.name} </h3>
//       <p>${recipe.reviewCount}</p>
//       </div>`;
//       recipes.appendChild(recipeDiv);
//     });
//   });
const products = document.querySelector("#product");

fetch("https://dummyjson.com/products")
  .then(function (response) {
    return response.json();
  })
  .then(function (data) {
    console.log(data.products);
    data.products.map(function (product) {
      const productDiv = document.createElement("div");
      productDiv.classList.add("product");
      productDiv.innerHTML = `<img src=${product.thumbnail} />
      <div> <h3>${product.title} </h3>
      <p>${product.price}</p>
      </div>`;
      products.appendChild(productDiv);
    });
  });

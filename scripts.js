// /*window.alert("welcome to class");
// prompt("what is your name");
// console.log(" hello world");*/
// //......... variabl declaration ............
// let a = 20;
// var b;
// const c = 30;

// a = 50;
// var b = 60;
// console.log(a);
// console.log(b);
// console.log(c);

// // ---------------------------data types -----------------
// let fullName = "emmanuel";
// let full_name;

// let rainy = true;
// console.log(rainy);

// let f = null;
// console.log(f);

// console.log(typeof fullName);
// console.log(typeof rainy);
// console.log(typeof a);
// console.log(typeof f);

// // -------------------------ARITIMETIC OPERATION-----------------
// let r = 25;
// let s = "5";
// let u = 5;

// console.log(typeof r);
// console.log(typeof s);

// console.log(r - 5);
// console.log(r - u);

// console.log(r * s);
// console.log(r * u);

// console.log(r / s);
// console.log(r / u);

// console.log(r + s);
// console.log(r + u);

// let j = 80;
// j = j + 5;
// j += 5;

// j -= 20;
// j *= 2;
// j %= 4;
// j++;

// console.log(j);

// // -----------------------------------------------------LOGICAL OPERATIONS--------------------------------------------
// // ----------------------------------------------OR---------------------------------------
// /*let h = true || false;
// let m = false || true;
// let w = true || true;

// console.log(h);
// console.log(m);
// console.log(w);

// // -------------------------------AND--------------------------------
// let k = true && false;
// let y = false && true;
// let v = true && true;
// let d = false && false;

// console.log(k, y, v, d);

// let k = !true
// console.log(k)

// // --------------------------------COMPARISON OPERATORS-------------------------------------------------
// */ let k = 15;
// let v = 20;

// /*console.log(k > v);
// console.logk < v);
// console.log(k == v);
// console.log(k != v);

// let y = "8";
// let z = 8;
// console.log(y == z);
// console.log(y === z);*/

// let ans = 5 > 3 || (4 < 6 && 4 > 6);
// console.log(ans);

// /*const weather = prompt("what is the weather condition? choose rainy or sunny");

// if (weather === "rainy") {
//   console.log("take an umbrella");
// } else if (weather === "sunny") {
//   console.log("wear a coat");
// } else {
//   console.log("please choose a current option");
// }*/
// // const exam = prompt("ïnput your score ");

// // if (exam >= "70") {
// //   console.log("A");
// // } else if (exam >= "60") {
// //   console.log("b");
// // } else if (exam >= "50") {
// //   console.log("c");
// // } else if (exam >= "40") {
// //   console.log("d");
// // } else if (exam >= "30") {
// //   console.log("e");
// // } else if (exam <= "29") {
// //   console.log("f");
// // }

// // const math = 40;
// // const eng = 70;
// // const sci = 19;

// // const choice = Number(
// //   prompt(
// //     "what package do you choose? put the number \n 1. Total Score \n 2. Average score \n 3. calculate the grade \n 4. Exit application",
// //   ),
// // );

// // switch (choice) {
// //   case 1:
// //     const Totalscore = math + eng + sci;
// //     console.log("student got a total score of" + " " + Totalscore);
// //     break;

// //   case 2:
// //     const Averagescore = (math + eng + sci) / 3;
// //     console.log("student got an average of" + " " + Averagescore);

// //   case 3:
// //     const grade = console.log("student got a grade of" + " " + grade);

// //   default:
// //     break;
// // }

// const rice = 8500;
// const vegetableOil = 12500;
// const sugar = 5000;

// const decision = Number(
//   prompt(
//     "Welcome to FreshMart! What Would You like to do \n 1. View an item price \n 2. Calculate total for all items \n 3. Apply discount \n 4. Exit",
//   ),
// );

// switch (decision) {
//   case 1:
//     const Itemprice = prompt(
//       "which item would you like \n 1. rice \n 2. vegetableOil \n 3. sugar",
//     );
//     switch (Itemprice) {
//       case 1:
//         console.log("the price of" + " " + rice);
//         break;

//       case 2:
//         console.log("the price is" + " " + vegetableOil);

//       default:
//         break;
//     }

//     break;

//   case 2:
//     const Totalprice = rice + vegetableOil + sugar;
//     console.log("the total price for all our items are" + " " + Totalprice);
//     break;

//   case 3:
//     const discount = prompt("what percentage would you like");
//     console.log("your discount is" + " " + discount);
//     break;

//   case 4:
//     console.log("thank you for visiting");
//   default:
//     console.log("please put a correct option");
//     break;
// }

// function addNum(a, b) {
//   console.log(a + b);
// }
// addNum(7, 8);
// function multi(n) {
//   if (n % 4 == 0 || n % 6 == 0) {
//     console.log("you picked good no");
//   } else {
//     console.log("badooo");
//   }
// }
// let num = Number(prompt("pick num"));
// multi(num);

// const person = {
//   firstName: "emma",
//   lastName: "eze",
//   fullName(newLastName) {
//     return `${this.firstName} ${this.newLastName}`;
//   },
// };

// console.log(person.firstName);
// console.log(person.lastName);
// console.log(person.fullName("okoro"));

// function greetUser(user = "friend") {
//   alert(`Welcome to class ${user}`);
// }

// greetUser("kelvin");

// function greetUserWithTime(user) {
//   const time = new Date();
//   if (time.getHours() < 12) {
//     alert(`Good morning ${user}`);
//   } else if (time.getHours() >= 12 && time.getHours < 15) {
//     alert(`Good afternoon ${user}`);
//   } else if (time.getHours() >= 16) {
//     alert(`Good evening ${user}`);
//   }
//   console.log(time.getHours());
// }
// greetUserWithTime("clinton");

// // console.log(window);
// // function multi(n) {
// //   if (n % 4 == 0 || n % 6 == 0) {
// //     console.log("you picked good no");
// //   } else {
// //     console.log("badooo");
// //   }
// // }
// // let num = Number(prompt("pick num"));
// // multi(num);

// // let userChoice = Number(
// //   prompt("pick a choice \n 0. rock \n 1. paper \n 2. sicssors"),
// // );

// // let computerChoice = Math.floor(Math.random() * 3);
// // console.log("user picked", userChoice);
// // console.log("computer picked", computerChoice);

// // if (
// //   (computerChoice === 0 && userChoice === 1) ||
// //   (computerChoice === 1 && userChoice === 2) ||
// //   (computerChoice === 2 && userChoice === 0)
// // ) {
// //   console.log("user wins");
// // } else if (computerChoice === userChoice) {
// //   console.log("it is a draw");
// // } else {
// //   console.log("computer wins");
// // }

// const items = ["rock", "paper", "sissors"];

// const useChoice =
//   items[
//     Number(prompt("pick a choice \n 1. rock \n 2. paper \n 3. sicssors")) - 1
//   ];

// const random = Math.floor(Math.random() * 3);

// const compChoice = items[random];

// console.log(compChoice);
// console.log(useChoice);
// if (
//   (compChoice === "rock" && useChoice === "paper") ||
//   (compChoice === "paper" && useChoice === "scissors") ||
//   (compChoice === "sicssors" && useChoice === "rock")
// ) {
//   console.log("user wins");
// } else if (compChoice === useChoice) {
//   console.log("it is a draw");
// } else {
//   console.log("computer wins");
// }

// const fruit = ["banana", "pear", "apple", "orange"];
// const foods = ["orange", "udara"];
// console.log(fruit.toString());
// console.log(fruit.at(0));
// console.log(fruit.join("@"));
// console.log(fruit);
// console.log(fruit.pop());
// console.log(fruit);
// console.log(fruit.push("lemon"));
// console.log(fruit);
// console.log(fruit.shift());
// console.log(fruit);
// console.log(fruit.unshift("pinepple"));
// console.log(fruit);
// console.log(fruit[0]);
// fruit[0] = "opa";
// console.log(fruit);
// console.lo;

// // const books = ["naruo", "one piece", "erased", "bleach"];

// // const bookChoice = Number(
// //   prompt(
// //     "please choose your option \n 1. add books \n 2. remove books \n 3 exit",
// //   ),
// // );

// // if (bookChoice == 1) {
// //   const story = prompt("please add your book");
// //   books.push(story);
// //   console.log(books);
// // } else if (bookChoice == 2) {
// //   let removal = prompt("please remove a book");
// //   let index = books.indexOf(removal);
// //   if (index !== -1) {
// //     books.splice(index, 1);
// //   } else {
// //     console.log(`${removal} is not in the library`);
// //   }
// //   console.log(books);
// // } else if (bookChoice == 3) {
// //   let edit = prompt("edit your book");
// //   let editBook = books.indexOf(edit);
// // }

// const nos = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// const multiplesTwo = nos.forEach(function (num, id, arr) {
//   return num * 2;
// });

// const multiples2 = nos.map(function (numba, id, arr) {
//   return numba * 2;
// });
// console.log(multiplesTwo);
// console.log(multiples2);

// const numGRe = nos.filter(function (num, id, arr) {
//   return num > 3;
// });
// console.log(numGRe);
// let sum = 0;
// nos.forEach(function (numbee) {
//   console.log((sum += numbee));
// });

// const total = nos.reduce(function (perv, curr, id, array) {
//   return perv + curr;
// });

// console.log(total / nos.length);

// const nos2 = [11, 12, 13, 14, 15];
// const nos20 = [...nos, ...nos2];

// console.log(nos20);

// const choir = [
//   { title: "car wash", completed: true },
//   { title: "plate wash", completed: false },
//   { title: "wash cloth", completed: true },
//   { title: "play ball", completed: false },
// ];

// const jugdment = choir.filter(function (choirs, id, arr) {
//   return choirs.completed === true;
// });
// console.log(jugdment);

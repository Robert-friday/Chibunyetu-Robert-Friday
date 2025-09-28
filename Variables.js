// in modern JS, Var is seen as outdated and can be replaced with let and const
// let and const are both also block-scoped
var fruit = "apple";
fruit = "banana";      //  you can change it
var fruit = "orange";  // you can re-declare it
console.log(fruit);    // orange

let color = "red";
color = "blue";       //  you can change it
// however, you can't re-declare for example color ="green"
console.log(color);    // blue

const city = "New York";
// city = "London";       It can't change
// const city = "Paris";  It also can't re-declare
console.log(city);        // New York
// 1. Function declaration
console.log(greet("Alice")); // Returns: "Hello, Alice!"
function greet(name) {
  return `Hello, ${name}!`;
}

// 2. Function expression - assignment of function to a variable
const add = function (a, b) {
  return a + b;
};
console.log(add(5, 3)); // Returns: 8

// 3. Arrow function
const greetArrow = (name) => `Hello, ${name}!`;
console.log(greetArrow("Bob")); // Returns: "Hello, Bob!"

const user = {
  name: "Alice",
  sayHi: () => {
    console.log(`Hi, I'm ${this.name}`); // 'this' refers to the user object in regular functions
  },
};
user.sayHi(); // Output: "Hi, I'm undefined" because arrow functions do not have their own 'this' context

// IIFE (Immediately Invoked Function Expression)
(function () {
  console.log("This function runs immediately!");
})(); // Output: "This function runs immediately!"

// Callback function example
function fetchData(callback) {
  const data = { id: 1, name: "Alice" };
  callback(data);
}

fetchData((data) => {
  console.log("Data received:", data); // Output after 1 second: "Data received: { id: 1, name: 'Alice' }"
});

// Return function example
function multiplier(factor) {
  return function (number) {
    return number * factor;
  };
}

const double = multiplier(2);
console.log(double(5)); // Returns: 10

// 'this' keyword in general functions
const person = {
  name: "Alice",
  sayHi: function () {
    console.log(`Hi, I'm ${this.name}`); // 'this' refers to the person object
  },
};
person.sayHi(); // Output: "Hi, I'm Alice"

// 'this' keyword in object methods
const person2 = {
  name: "Alice",
  sayHi: () => {
    console.log(`Hi, I'm ${this.name}`); // 'this' refers to the person object
  },
};
person2.sayHi(); // Output: "Hi, I'm undefined" because arrow functions do not have their own 'this' context

// this usecase in DOM
const button = document.querySelector("button");
button.addEventListener("click", function () {
  console.log(this); // 'this' refers to the button element that was clicked
});

button.addEventListener("click", () => {
  console.log(this); // 'this' refers to the surrounding context, which is likely the window object
});
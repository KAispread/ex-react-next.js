const person = {
    name: "Alice",
    age: 30,
    hobbies: ["reading", "traveling", "coding"],
    greet: function() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
};

console.log(person.name); // Output: "Alice"
console.log(person["age"]); // Output: 30
person.name = "Bob"; // Modifying the name property
person["age"] = 31; // Modifying the age property
delete person.hobbies; // Deleting the hobbies property
console.log(person); // Output: { name: 'Bob', age: 31, greet: [Function: greet] }
person.greet(); // Output: "Hello, my name is Bob and I am 31 years old."

const { name1, age2 } = person; // Object destructuring
console.log(name1); // Output: "Bob"
console.log(age2); // Output: 31
console.log(person);

const alias = "Alice";
const old = 25;
const user = { alias, old }; // { alias: "Alice", old: 25 }
console.log(user); // Output: { alias: 'Alice', old: 25 }

const obj1 = { a: 1, b: 2 };
const obj2 = { b: 3, c: 4 };
const mergeObj = { ...obj1, ...obj2 };
console.log(mergeObj); // { a: 1, b: 3, c: 4 }

const fruit = ["Apple", "Banana", "Cherry"];
console.log(fruit[0]); // Output: "Apple"
console.log(fruit.length); // Output: 3

fruit[0] = "Apricot"; // Modifying the first element of the array
console.log(fruit); // Output: ["Apricot", "Banana", "Cherry"]

fruit.push("Date"); // Adding a new element to the array
console.log(fruit); // Output: ["Apple", "Banana", "Cherry", "Date"]

fruit.pop(); // Removing the last element from the array
console.log(fruit); // Output: ["Apple", "Banana", "Cherry"]

fruit.splice(1, 1, "Blueberry"); // Replacing "Banana" with "Blueberry"
console.log(fruit); // Output: ["Apple", "Blueberry", "Cherry"]

const [first, second] = fruit; // Array destructuring
console.log(first); // Output: "Apricot"
console.log(second); // Output: "Blueberry"

const users = [
    { name: "Alice", age: 30 },
    { name: "Bob", age: 25 },
    { name: "Charlie", age: 35 }
];

// 1. forEach - iterates over each element in the array
users.forEach(user => {
    console.log(`${user.name} is ${user.age} years old.`);
});

// 2. map - creates a new array by applying a function to each element
const names = users.map(user => user.name);
console.log(names); // Output: ["Alice", "Bob", "Charlie"]

// 3. filter - creates a new array with elements that satisfy the condition
const adults = users.filter(user => user.age >= 30);
console.log(adults); // Output: [{ name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]

// 4. reduce - calculates a single value from the array (e.g., sum of ages)
const totalAge = users.reduce((sum, user) => sum + user.age, 0);
console.log(totalAge); // Output: 90

// 5. find - finds the first element that satisfies the condition
const bob = users.find(user => user.name === "Bob");
console.log(bob); // Output: { name: "Bob", age: 25 }

const alice = {
    name: "Alice",
    address: { city: "Seoul" },
};

// Shallow copy using spread operator
const shallowCopy = { ...alice }; // Shallow copy using spread operator
shallowCopy.name = "Bob"; // Modifying the name property in the shallow copy
shallowCopy.address.city = "Busan"; // Modifying the city property in the nested object

console.log(alice); // Output: { name: 'Alice', address: { city: 'Busan' } }
console.log(shallowCopy); // Output: { name: 'Bob', address: { city: 'Busan' } }

// Deep copy
// 1. JSON methods
const deepCopy = JSON.parse(JSON.stringify(alice));

// 2. structuredClone (available in modern browsers)
const deepCopy2 = structuredClone(alice);

// 3. lodash library (if available)
import _ from "lodash";
const deepCopy3 = _.cloneDeep(alice);

deepCopy.name = "Charlie"; // Modifying the name property in the deep copy
deepCopy.address.city = "Incheon"; // Modifying the city property in the nested object

console.log(alice); // Output: { name: 'Alice', address: { city: 'Busan' } }
console.log(deepCopy); // Output: { name: 'Charlie', address: { city: 'Incheon' } }

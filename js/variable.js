console.log(x); // print undifined
var x = 10;

let count = 1;
count = 2;

const name = "Alice";
name = "Bob"; // This will throw an error because 'name' is a constant

const numbers = [1, 2, 3];
numbers.push(4); // This is allowed, we can modify the contents of the array
console.log(numbers); // Output: [1, 2, 3, 4]

const person = {
    name: "Alice",
    age: 30
};

person.age = 31; // This is allowed, we can modify the properties of the object
console.log(person); // Output: { name: 'Alice', age: 31 }
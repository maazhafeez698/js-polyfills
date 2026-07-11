require("./polyfills/array");
require("./polyfills/string");
require("./polyfills/object");
require("./polyfills/promise");

console.log("\n==============================");
console.log("Array Polyfills");
console.log("==============================");

// myForEach()

const technologies = ["React", "Node.js", "MongoDB"];

console.log("\nmyForEach()");
technologies.myForEach((tech, index) => {
    console.log(`${index + 1}. ${tech}`);
});


// myMap()

const prices = [100, 250, 300];

const discountedPrices = prices.myMap(price => price * 0.9);

console.log("\nmyMap()");
console.log(discountedPrices);


// myFilter()

const users = [
    { name: "Ali", active: true },
    { name: "Ahmed", active: false },
    { name: "Sara", active: true }
];

const activeUsers = users.myFilter(user => user.active);

console.log("\nmyFilter()");
console.log(activeUsers);


// myReduce()

const cart = [
    { name: "Keyboard", price: 200 },
    { name: "Mouse", price: 300 },
    { name: "Monitor", price: 500 }
];

const total = cart.myReduce((sum, item) => sum + item.price, 0);

console.log("\nmyReduce()");
console.log(total);


// myFind()

const employees = [
    { id: 1, name: "Ali" },
    { id: 2, name: "Maaz" },
    { id: 3, name: "Sara" }
];

console.log("\nmyFind()");
console.log(employees.myFind(emp => emp.id === 2));


// myFlat()

const nested = [1, 2, [3, 4], [5, [6]]];

console.log("\nmyFlat()");
console.log(nested.myFlat());
console.log(nested.myFlat(2));


// myFindLast()

const scores = [15, 22, 35, 12, 40];

console.log("\nmyFindLast()");
console.log(scores.myFindLast(score => score > 20));


// myToSorted()

const numbers = [9, 2, 7, 4];

console.log("\nmyToSorted()");
console.log(numbers.myToSorted((a, b) => a - b));
console.log("Original:", numbers);



console.log("\n==============================");
console.log("String Polyfills");
console.log("==============================");

console.log("\nmyTrim()");
console.log("     JavaScript     ".myTrim());

console.log("\nmyIncludes()");
console.log("JavaScript".myIncludes("Script"));

console.log("\nmyStartsWith()");
console.log("JavaScript".myStartsWith("Java"));



console.log("\n==============================");
console.log("Object Polyfills");
console.log("==============================");

const student = {
    name: "Maaz",
    age: 21,
    city: "Karachi"
};

console.log("\nmyKeys()");
console.log(Object.myKeys(student));


const profile = { name: "Ali" };
const details = { age: 20, city: "Lahore" };

console.log("\nmyAssign()");
console.log(Object.myAssign({}, profile, details));


const developers = [
    { name: "Ali", team: "Frontend" },
    { name: "Sara", team: "Backend" },
    { name: "Ahmed", team: "Frontend" }
];

console.log("\nmyGroupBy()");
console.log(
    Object.myGroupBy(developers, dev => dev.team)
);



console.log("\n==============================");
console.log("Promise Polyfills");
console.log("==============================");

Promise.myAll([
    Promise.resolve("React"),
    Promise.resolve("Node"),
    Promise.resolve("MongoDB")
]).then(result => {

    console.log("\nmyAll()");
    console.log(result);

});

const { promise, resolve } = Promise.myWithResolvers();

promise.then(result => {

    console.log("\nmyWithResolvers()");
    console.log(result);

});

resolve("Polyfill Completed");
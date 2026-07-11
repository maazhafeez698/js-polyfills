require("./polyfills/array");
require("./polyfills/string");
require("./polyfills/object");
require("./polyfills/promise");

let passedTests = 0;
let failedTests = 0;

function test(name, actual, expected) {
    const passed = JSON.stringify(actual) === JSON.stringify(expected);

    if (passed) {
        console.log(`✅ ${name}`);
        passedTests++;
    } else {
        console.log(`❌ ${name}`);
        console.log("Expected:", expected);
        console.log("Received:", actual);
        failedTests++;
    }
}

console.log("\nRunning Polyfill Tests...\n");


// --------------------------------------------------
// Array
// --------------------------------------------------


let total = 0;

[1, 2, 3].myForEach(num => {
    total += num;
});

test(
    "myForEach()",
    total,
    6
);


test(
    "myMap()",
    [1, 2, 3].myMap(x => x * 2),
    [2, 4, 6]
);


test(
    "myFilter()",
    [1, 2, 3, 4].myFilter(x => x % 2 === 0),
    [2, 4]
);


test(
    "myReduce()",
    [1, 2, 3, 4].myReduce((sum, value) => sum + value, 0),
    10
);


test(
    "myFind()",
    [10, 20, 30].myFind(x => x > 15),
    20
);


test(
    "myFlat()",
    [1, [2, [3]]].myFlat(2),
    [1, 2, 3]
);


test(
    "myFindLast()",
    [5, 10, 15, 20].myFindLast(x => x > 10),
    20
);


test(
    "myToSorted()",
    [3, 1, 2].myToSorted((a, b) => a - b),
    [1, 2, 3]
);


// --------------------------------------------------
// String
// --------------------------------------------------


test(
    "myTrim()",
    "   Hello   ".myTrim(),
    "Hello"
);


test(
    "myIncludes()",
    "JavaScript".myIncludes("Script"),
    true
);


test(
    "myStartsWith()",
    "JavaScript".myStartsWith("Java"),
    true
);


// --------------------------------------------------
// Object
// --------------------------------------------------


test(
    "myKeys()",
    Object.myKeys({ a: 1, b: 2 }),
    ["a", "b"]
);


test(
    "myAssign()",
    Object.myAssign({}, { a: 1 }, { b: 2 }),
    { a: 1, b: 2 }
);


test(
    "myGroupBy()",
    Object.myGroupBy(
        [
            { age: 20 },
            { age: 21 },
            { age: 20 }
        ],
        person => person.age
    ),
    {
        20: [{ age: 20 }, { age: 20 }],
        21: [{ age: 21 }]
    }
);


// --------------------------------------------------
// Promise
// --------------------------------------------------


// Tests async behavior and order preservation

const delay = (value, time) =>
    new Promise(resolve =>
        setTimeout(() => resolve(value), time)
    );


Promise.myAll([
    delay("A", 300),
    delay("B", 100),
    delay("C", 200)
])
.then(result => {

    test(
        "myAll() maintains order",
        result,
        ["A", "B", "C"]
    );


    const { promise, resolve } = Promise.myWithResolvers();

    promise.then(result => {

        test(
            "myWithResolvers()",
            result,
            "Success"
        );


        console.log("\n------------------------------");
        console.log(`Passed: ${passedTests}`);
        console.log(`Failed: ${failedTests}`);
        console.log("------------------------------\n");

    });


    resolve("Success");

});
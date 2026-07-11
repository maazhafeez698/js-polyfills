# JavaScript Polyfills 🚀

A collection of JavaScript polyfills implemented from scratch to understand how built-in JavaScript methods work internally and how developers handle missing browser features.

---

## What are Polyfills?

A **polyfill** is code that provides support for a JavaScript feature that is not available in an older browser or runtime.

Example:

```javascript
if (!Array.prototype.map) {
    Array.prototype.map = function(callback) {
        // custom implementation
    };
}
```

Polyfills are mainly used for:

- Supporting older browsers
- Using modern JavaScript features in legacy environments
- Understanding how native methods work internally

---

## Implementation

This project recreates commonly used JavaScript methods without using their native implementations.

Each polyfill focuses on:

- Prototype behavior
- Callback handling
- Internal method logic
- Modern JavaScript API compatibility

---

## Implemented Polyfills

### Array

| Method | Description |
|---|---|
| myForEach() | Executes callback for every element |
| myMap() | Creates a transformed array |
| myFilter() | Returns elements matching a condition |
| myReduce() | Reduces array into a single value |
| myFind() | Finds first matching element |
| myFlat() | Flattens nested arrays |
| myFindLast() | Finds last matching element |
| myToSorted() | Sorts without modifying original array |

### String

| Method | Description |
|---|---|
| myTrim() | Removes whitespace |
| myIncludes() | Checks substring existence |
| myStartsWith() | Checks string prefix |

### Object

| Method | Description |
|---|---|
| myKeys() | Returns object keys |
| myAssign() | Copies object properties |
| myGroupBy() | Groups data based on callback result |

### Promise

| Method | Description |
|---|---|
| myAll() | Handles multiple promises together |
| myWithResolvers() | Creates externally controlled promises |

---

## Project Structure

```
js-polyfills/

│
├── polyfills/
│   ├── array.js
│   ├── string.js
│   ├── object.js
│   └── promise.js
│
├── examples.js
├── test.js
├── browser-support.md
└── README.md
```

---

## Run Project

### 1. Clone repository

```bash
git clone <repository-url>
```

### 2. Open project folder

```bash
cd js-polyfills
```

### 3. Run examples

```bash
node examples.js
```

### 4. Run tests

```bash
node test.js
```

Expected:

```
✅ myMap()
✅ myFilter()
✅ myReduce()
...
Passed: 16
Failed: 0
```

---

## Browser Support

Some JavaScript methods were introduced in newer ECMAScript versions and are not supported by older browsers.

See:

[Browser Support](./browser-support.md)

---

## Learning Goals

By exploring this project, you will understand:

- How JavaScript built-in methods work
- Prototype-based extension
- Callback functions
- Array iteration methods
- Promise behavior
- Browser compatibility
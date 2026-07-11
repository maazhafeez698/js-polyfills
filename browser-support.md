# Browser Support

JavaScript features are introduced through different ECMAScript versions.

Newer APIs may not be available in older browsers or runtime environments. Polyfills allow developers to use these features while maintaining compatibility.

> Browser support information is based on ECMAScript specifications and MDN compatibility data.

---

## Array Methods

| Method | ECMAScript Version | Support Status |
|---|---|---|
| Array.prototype.forEach() | ES5 (2009) | Widely supported in modern browsers |
| Array.prototype.map() | ES5 (2009) | Widely supported in modern browsers |
| Array.prototype.filter() | ES5 (2009) | Widely supported in modern browsers |
| Array.prototype.reduce() | ES5 (2009) | Widely supported in modern browsers |
| Array.prototype.find() | ES6 (2015) | Supported in modern browsers; older browsers may require polyfill |
| Array.prototype.flat() | ES2019 | Supported in modern browsers; older environments may require polyfill |
| Array.prototype.findLast() | ES2023 | Supported in modern browsers; older environments may require polyfill |
| Array.prototype.toSorted() | ES2023 | Supported in newer browsers; older environments may require polyfill |

---

## String Methods

| Method | ECMAScript Version | Support Status |
|---|---|---|
| String.prototype.trim() | ES5 (2009) | Widely supported in modern browsers |
| String.prototype.includes() | ES2016 | Supported in modern browsers; older environments may require polyfill |
| String.prototype.startsWith() | ES6 (2015) | Supported in modern browsers; older environments may require polyfill |

---

## Object Methods

| Method | ECMAScript Version | Support Status |
|---|---|---|
| Object.keys() | ES5 (2009) | Widely supported in modern browsers |
| Object.assign() | ES6 (2015) | Supported in modern browsers; older environments may require polyfill |
| Object.groupBy() | ES2024 | Newer API; older environments may require polyfill |

---

## Promise Methods

| Method | ECMAScript Version | Support Status |
|---|---|---|
| Promise.all() | ES2015 | Widely supported in modern browsers |
| Promise.withResolvers() | ES2024 | Newer API; older environments may require polyfill |

---

## Why Browser Support Matters

Before using a modern JavaScript feature in production, developers should check:

- Target browsers
- User environment
- Required browser versions
- Available polyfills

Tools like:

- MDN Web Docs
- Can I Use
- core-js

help developers verify feature compatibility.

---

## Purpose of This Repository

The goal of these polyfills is not only browser compatibility but also understanding:

- How JavaScript built-in methods work internally
- How prototypes are extended
- How modern features can be recreated
- Why compatibility layers are needed
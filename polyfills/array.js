/**
 * ==========================================================
 * Array Polyfills
 * ==========================================================
 * Methods Included
 * ----------------------------------------------------------
 * 1. myForEach()
 * 2. myMap()
 * 3. myFilter()
 * 4. myReduce()
 * 5. myFind()
 * 6. myFlat()
 * 7. myFindLast()
 * 8. myToSorted()
 * ==========================================================
 */

/* ----------------------------------------------------------
   Array.prototype.myForEach()
---------------------------------------------------------- */

if (!Array.prototype.myForEach) {
    Array.prototype.myForEach = function (callback, thisArg) {

        if (this == null) {
            throw new TypeError("Cannot read properties of null or undefined");
        }

        if (typeof callback !== "function") {
            throw new TypeError(`${callback} is not a function`);
        }

        const array = Object(this);

        for (let i = 0; i < array.length; i++) {
            if (i in array) {
                callback.call(thisArg, array[i], i, array);
            }
        }
    };
}


/* ----------------------------------------------------------
   Array.prototype.myMap()
---------------------------------------------------------- */

if (!Array.prototype.myMap) {
    Array.prototype.myMap = function (callback, thisArg) {

        if (this == null) {
            throw new TypeError("Cannot read properties of null or undefined");
        }

        if (typeof callback !== "function") {
            throw new TypeError(`${callback} is not a function`);
        }

        const array = Object(this);
        const result = [];

        for (let i = 0; i < array.length; i++) {
            if (i in array) {
                result[i] = callback.call(thisArg, array[i], i, array);
            }
        }

        return result;
    };
}


/* ----------------------------------------------------------
   Array.prototype.myFilter()
---------------------------------------------------------- */

if (!Array.prototype.myFilter) {
    Array.prototype.myFilter = function (callback, thisArg) {

        if (this == null) {
            throw new TypeError("Cannot read properties of null or undefined");
        }

        if (typeof callback !== "function") {
            throw new TypeError(`${callback} is not a function`);
        }

        const array = Object(this);
        const result = [];

        for (let i = 0; i < array.length; i++) {

            if (!(i in array)) continue;

            if (callback.call(thisArg, array[i], i, array)) {
                result.push(array[i]);
            }
        }

        return result;
    };
}


/* ----------------------------------------------------------
   Array.prototype.myReduce()
---------------------------------------------------------- */

if (!Array.prototype.myReduce) {
    Array.prototype.myReduce = function (callback, initialValue) {

        if (this == null) {
            throw new TypeError("Cannot read properties of null or undefined");
        }

        if (typeof callback !== "function") {
            throw new TypeError(`${callback} is not a function`);
        }

        const array = Object(this);

        let accumulator;
        let startIndex;

        if (arguments.length > 1) {
            accumulator = initialValue;
            startIndex = 0;
        } else {

            let found = false;

            for (let i = 0; i < array.length; i++) {
                if (i in array) {
                    accumulator = array[i];
                    startIndex = i + 1;
                    found = true;
                    break;
                }
            }

            if (!found) {
                throw new TypeError("Reduce of empty array with no initial value");
            }
        }

        for (let i = startIndex; i < array.length; i++) {

            if (!(i in array)) continue;

            accumulator = callback(accumulator, array[i], i, array);
        }

        return accumulator;
    };
}


/* ----------------------------------------------------------
   Array.prototype.myFind()
---------------------------------------------------------- */

if (!Array.prototype.myFind) {
    Array.prototype.myFind = function (callback, thisArg) {

        if (this == null) {
            throw new TypeError("Cannot read properties of null or undefined");
        }

        if (typeof callback !== "function") {
            throw new TypeError(`${callback} is not a function`);
        }

        const array = Object(this);

        for (let i = 0; i < array.length; i++) {

            if (!(i in array)) continue;

            if (callback.call(thisArg, array[i], i, array)) {
                return array[i];
            }
        }

        return undefined;
    };
}


/* ----------------------------------------------------------
   Array.prototype.myFlat(depth = 1)
---------------------------------------------------------- */

if (!Array.prototype.myFlat) {

    Array.prototype.myFlat = function (depth = 1) {

        const result = [];

        const flatten = (array, currentDepth) => {

            for (const item of array) {

                if (Array.isArray(item) && currentDepth > 0) {

                    flatten(item, currentDepth - 1);

                } else {

                    result.push(item);

                }

            }

        };

        flatten(this, depth);

        return result;
    };

}


/* ----------------------------------------------------------
   Array.prototype.myFindLast()
---------------------------------------------------------- */

if (!Array.prototype.myFindLast) {

    Array.prototype.myFindLast = function (callback, thisArg) {

        if (typeof callback !== "function") {
            throw new TypeError(`${callback} is not a function`);
        }

        for (let i = this.length - 1; i >= 0; i--) {

            if (!(i in this)) continue;

            if (callback.call(thisArg, this[i], i, this)) {
                return this[i];
            }

        }

        return undefined;

    };

}


/* ----------------------------------------------------------
   Array.prototype.myToSorted()
---------------------------------------------------------- */

if (!Array.prototype.myToSorted) {

    Array.prototype.myToSorted = function (compareFn) {

        const copy = [...this];

        return copy.sort(compareFn);

    };

}
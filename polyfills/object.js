/**
 * ------------------------------------------------------------------
 * Object Polyfills
 * ------------------------------------------------------------------
 * ECMAScript Reference
 *
 * ES5  : Object.keys()
 * ES6  : Object.assign()
 * ES2024 : Object.groupBy()
 * ------------------------------------------------------------------
 */


/**
 * ES5
 * Object.keys()
 *
 * Returns an array containing an object's own enumerable keys.
 */

if (!Object.myKeys) {

    Object.myKeys = function (obj) {

        if (obj == null) {
            throw new TypeError("Cannot convert undefined or null to object");
        }

        const result = [];

        for (const key in obj) {

            if (Object.prototype.hasOwnProperty.call(obj, key)) {
                result.push(key);
            }

        }

        return result;

    };

}


/**
 * ES6
 * Object.assign()
 *
 * Copies enumerable properties from source objects
 * into the target object.
 */

if (!Object.myAssign) {

    Object.myAssign = function (target, ...sources) {

        if (target == null) {
            throw new TypeError("Cannot convert undefined or null to object");
        }

        const output = Object(target);

        for (const source of sources) {

            if (source == null) continue;

            for (const key in source) {

                if (Object.prototype.hasOwnProperty.call(source, key)) {
                    output[key] = source[key];
                }

            }

        }

        return output;

    };

}


/**
 * ES2024
 * Object.groupBy()
 *
 * Groups array elements using a callback function.
 */

if (!Object.myGroupBy) {

    Object.myGroupBy = function (items, callback) {

        if (!Array.isArray(items)) {
            throw new TypeError("First argument must be an array");
        }

        if (typeof callback !== "function") {
            throw new TypeError(`${callback} is not a function`);
        }

        const result = {};

        for (let i = 0; i < items.length; i++) {

            const key = callback(items[i], i);

            if (!result[key]) {
                result[key] = [];
            }

            result[key].push(items[i]);

        }

        return result;

    };

}
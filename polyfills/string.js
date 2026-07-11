/**
 * ==========================================================
 * String Polyfills
 * ==========================================================
 * Methods Included
 * ----------------------------------------------------------
 * 1. myTrim()
 * 2. myIncludes()
 * 3. myStartsWith()
 * ==========================================================
 */


/* ----------------------------------------------------------
   String.prototype.myTrim()
---------------------------------------------------------- */

if (!String.prototype.myTrim) {

    String.prototype.myTrim = function () {

        return this.replace(/^\s+|\s+$/g, "");

    };

}


/* ----------------------------------------------------------
   String.prototype.myIncludes()
---------------------------------------------------------- */

if (!String.prototype.myIncludes) {

    String.prototype.myIncludes = function (searchString, position = 0) {

        if (searchString instanceof RegExp) {
            throw new TypeError("First argument must not be a RegExp");
        }

        return this.indexOf(searchString, position) !== -1;

    };

}


/* ----------------------------------------------------------
   String.prototype.myStartsWith()
---------------------------------------------------------- */

if (!String.prototype.myStartsWith) {

    String.prototype.myStartsWith = function (searchString, position = 0) {

        position = Math.max(position, 0);

        return this.slice(position, position + searchString.length) === searchString;

    };

}
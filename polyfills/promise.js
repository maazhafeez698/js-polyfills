/**
 * ------------------------------------------------------------------
 * Promise Polyfills
 * ------------------------------------------------------------------
 * ECMAScript Reference
 *
 * ES2015 : Promise.all()
 * ES2024 : Promise.withResolvers()
 * ------------------------------------------------------------------
 */


/**
 * ES2015
 * Promise.all()
 *
 * Resolves when every promise resolves.
 * Rejects immediately if any promise rejects.
 */

if (!Promise.myAll) {

    Promise.myAll = function (promises) {

        return new Promise((resolve, reject) => {

            if (!Array.isArray(promises)) {
                return reject(new TypeError("Argument must be an array"));
            }

            const results = [];
            let completed = 0;

            if (promises.length === 0) {
                return resolve([]);
            }

            promises.forEach((promise, index) => {

                Promise.resolve(promise)
                    .then(value => {

                        results[index] = value;

                        completed++;

                        if (completed === promises.length) {
                            resolve(results);
                        }

                    })
                    .catch(reject);

            });

        });

    };

}


/**
 * ES2024
 * Promise.withResolvers()
 *
 * Returns promise, resolve and reject together.
 */

if (!Promise.myWithResolvers) {

    Promise.myWithResolvers = function () {

        let resolve;
        let reject;

        const promise = new Promise((res, rej) => {

            resolve = res;
            reject = rej;

        });

        return {

            promise,
            resolve,
            reject

        };

    };

}
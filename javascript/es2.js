/**
* Task description: Write a method that turns a deep array into a plain array
* Expected Result: [1, 2, [3, 4, [5]]] => [1, 2, 3, 4, 5]
* Do not use array.flat()
* @param {Array} array - A deep array
* @param {Number} numero numero
* @returns {Array}
*/
export const flatten = (array, numero) => array.reduce(
    (acc, val) => {
        if (Array.isArray(val))
            acc.concat( flatten(val) )
        else
            acc.concat( val )
    },
    []
);
/** @type {Array[Number]} */
const data = [1, 2, [3, 4, [5]]];
console.log(flatten(data)); // [1, 2, 3, 4, 5]

flatten()
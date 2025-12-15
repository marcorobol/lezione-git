import { sum } from './sum.js';

test('adds 1 + 2 to equal 3', () => {
    expect(sum(1, 2)).toBe(3);
});

test('adds 1 + 2', () => {
    expect( sum(1, 2) % 2 ).toBe(1);
});

test('adds 1 + 2 to be grater or equal to 3', () => {
    expect( ( sum(1, 2) >= 3 ? true : false )  ).toBe(true);
});

// test('get', () => {
//     expect.assertions(1);

//     fetch("/books")
//     .then( res => {
//         expect( res.status ).toEqual(200)
//     })
// });
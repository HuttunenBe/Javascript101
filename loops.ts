// 1. Multiply every number by 2.
// Input: [1, 2, 3, 4]
// Output: [2, 4, 6, 8]

const numbers: number [] = [1, 5, 6, 3]

const mapped = numbers.map(number => number * 2)


// 2. Convert all names to uppercase.
// Input: ['anna', 'john', 'mike']
// Output: ['ANNA', 'JOHN', 'MIKE']

const names3: string[] = ['Anna', 'John']
const mapped2 = names3.map(name => name.toLocaleUpperCase())


// 3. Get the length of each word.
// Input: ['cat', 'elephant', 'dog']
// Output: [3, 8, 3]

const animals = ['cat', 'elephant']
const mapped3 = animals.map(animal => animal.length)


// 4. Add 10 to every number.
// Input: [5, 10, 15]
// Output: [15, 20, 25]

const numbers5 = [3, 6, 4, 2]
const mapped4 = numbers5.map(num => num + 10)

// 5. Get only numbers greater than 10.
// Input: [5, 12, 3, 20, 15]
// Output: [12, 20, 15]

const filtered = numbers5.filter(num => num > 10)

// 6. Get only even numbers.
// Input: [1, 2, 3, 4, 5, 6]
// Output: [2, 4, 6]


// 7. Get names that have more than 4 characters.
// Input: ['Anna', 'Michael', 'John', 'Jessica']
// Output: ['Michael', 'Jessica']


// 8. Get only products that cost less than 10.
// Input: [5, 15, 8, 20, 3]
// Output: [5, 8, 3]

// 9. Calculate the sum of all numbers.
// Input: [1, 2, 3, 4]
// Output: 10


// 10. Calculate the total price.
// Input: [10, 20, 30]
// Output: 60


// 11. Find the biggest number.
// Input: [5, 12, 3, 20, 8]
// Output: 20

// 12. Print every name in the console.
// Input: ['Anna', 'John', 'Mike']


// 13. Print every number multiplied by 2.
// Input: [2, 4, 6, 8]


// 14. Print every product name and price.
// Input:
const products5 = [
    { name: 'Apple', price: 2 },
    { name: 'Milk', price: 3 },
    { name: 'Bread', price: 4 }
];

// 15. Get the names of all users who are over 18.
// Input:
const users5 = [
    { name: 'Anna', age: 16 },
    { name: 'John', age: 25 },
    { name: 'Mike', age: 17 },
    { name: 'Sarah', age: 30 }
];

// Output: ['John', 'Sarah']
// Hint: Use filter() and map()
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

const filtered2 = numbers5.filter(num => num % 2 === 0)

// 7. Get names that have more than 4 characters.
// Input: ['Anna', 'Michael', 'John', 'Jessica']
// Output: ['Michael', 'Jessica']

const filtered3 = animals.filter(animal => animal.length > 4)


// 8. Get only products that cost less than 10.
// Input: [5, 15, 8, 20, 3]
// Output: [5, 8, 3]

const products2 = [{
    name: 'playstation',
    price: 200
}, {
    name: 'tv',
    price: 1000
}]

const filtered4 = products2.filter(product => product.price < 10)

// 9. Calculate the sum of all numbers.
// Input: [1, 2, 3, 4]
// Output: 10

const reduced = numbers5.reduce((total, number) => total + number, 0)


// 10. Calculate the total price.
// Input: [10, 20, 30]
// Output: 60

const reduced2 = numbers5.reduce((total, price) => total + price, 0)



// 11. Find the biggest number.
// Input: [5, 12, 3, 20, 8]
// Output: 20

const filtered5 = numbers5.reduce((max, number) => {
    return number > max ? number : max
}, 0)



// 12. Print every name in the console.
// Input: ['Anna', 'John', 'Mike']

const foreach2 = names3.forEach((name) => {
    console.log(name)
})


// 13. Print every number multiplied by 2.
// Input: [2, 4, 6, 8]


const foreach3 = numbers.forEach((number) => {
    console.log(number * 2)
})



// 14. Print every product name and price.
// Input:
const products5 = [
    { name: 'Apple', price: 2 },
    { name: 'Milk', price: 3 },
    { name: 'Bread', price: 4 }
];

const foreach = products5.forEach((product) => {
    console.log(product.name, product.price)
})

// 15. Get the names of all users who are over 18.
// Input:
const users5 = [
    { name: 'Anna', age: 16 },
    { name: 'John', age: 25 },
    { name: 'Mike', age: 17 },
    { name: 'Sarah', age: 30 }
];

const over18 = users5.filter(user => user.age > 17 )

// Output: ['John', 'Sarah']
// Hint: Use filter() and map()
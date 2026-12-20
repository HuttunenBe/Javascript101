// 1. Use forEach() to print every item in an array of names.

const names = ["Jack", "Jane", "Anton"];

names.forEach((name) => {
  console.log(name);
});

// 2. Use forEach() to print each number multiplied by 2.

const numbers = [3, 8, 5, 7, 9, 89];

numbers.forEach((number) => {
  console.log(number * 2);
});

// 3. Use map() to create a new array containing each number doubled.

const doubled = numbers.map((number) => {
  return number * 2;
});

console.log(doubled);

// 4. Use map() to create a new array containing each number squared.

const squared = numbers.map((number) => {
  return number * number;
});

console.log(squared);

// 5. Use map() to convert an array of names to uppercase.

const upperCased = names.map((name) => {
  return name.toUpperCase();
});

console.log(upperCased);

// 6. Use filter() to create a new array containing only numbers greater than 10.

const filteredNumbers = numbers.filter((number) => {
  if (number > 10) {
    return number;
  }
});

console.log(filteredNumbers);

// 7. Use filter() to keep only ages that are 18 or older.

const ages = [10, 66, 34, 76, 89];

const filteredAge = ages.filter((age) => {
  if (age >= 18) {
    return age;
  }
});
console.log(filteredAge);

// 8. Use filter() to keep only words longer than five characters.

const longerThanFive = words.filter((word) => {
  if (word.length > 5) {
    return word;
  }
});

console.log(longerThanFive);

// 9. Use find() to get the first number greater than 50.

const greater = numbers.find((number) => {
  return number > 50;
});
console.log(greater);

// 10. Use find() to get the first user whose name is Alex from an array of user objects.

const users = [
    { name: 'John', age: 25 },
    { name: 'Alex', age: 30 },
    { name: 'Alex', age: 22 }
];

const first = users.find((user) => {
    return user.name === 'Alex'
})


// 11. Use findIndex() to get the index of a product with a specific name.

const products = [
    { name: 'Laptop', price: 900 },
    { name: 'Phone', price: 500 },
    { name: 'Tablet', price: 300 },
    { name: 'Headphones', price: 100 }
];

const spesific = products.findIndex((product) => {
    return product.name === 'Laptop'
})

// 12. Use some() to check whether an array contains at least one negative number.

// 13. Use every() to check whether all numbers in an array are positive.

// 14. Use reduce() to calculate the sum of an array of numbers.

// 15. Use reduce() to calculate the total price of an array of product objects.

// 16. Use sort() to sort an array of numbers from smallest to largest.

const numbers4 = [45, 12, 89, 3, 27, 56];

numbers4.sort((a, b) => {
    return a - b
})

console.log(numbers4)

// 17. Use sort() to sort an array of names alphabetically.

names.sort((a, b) => {
   return a.localeCompare(b)
})
console.log(names)

// 18. Use reverse() to reverse an array of words.

const array3 = ["apple", "banana", "cherry", "date"];



// 19. Chain filter() and map() to double numbers greater than 5.

// 20. Chain filter(), map() and reduce() to calculate the total of prices for products that cost more than 10.

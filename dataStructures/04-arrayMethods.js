// 1. Use forEach() to print every item in an array of names.

const names = ["Jack", "Jane", "Anton"];

names.forEach((name) => {
  console.log(name);
});

// 2. Use forEach() to print each number multiplied by 2.

const numbers = [3, 8, 5, 7, 9];

numbers.forEach((number) => {
  console.log(number * 2);
});

// 3. Use map() to create a new array containing each number doubled.

const doubled = numbers.map((number) => {
  return number * 2
});

console.log(doubled)

// 4. Use map() to create a new array containing each number squared.

const squared = numbers.map((number) => {
    return number * number
});

console.log(squared)

// 5. Use map() to convert an array of names to uppercase.

const upperCased = names.map((name) => {
    return name.toUpperCase()
})

console.log(upperCased)

// 6. Use filter() to create a new array containing only numbers greater than 10.

const filteredNumbers = numbers.filter((number) => {
    if (number > 10) {
        return number
    }
})

console.log(filteredNumbers)

// 7. Use filter() to keep only ages that are 18 or older.



// 8. Use filter() to keep only words longer than five characters.

// 9. Use find() to get the first number greater than 50.

// 10. Use find() to get the first user whose name is Alex from an array of user objects.

// 11. Use findIndex() to get the index of a product with a specific name.

// 12. Use some() to check whether an array contains at least one negative number.

// 13. Use every() to check whether all numbers in an array are positive.

// 14. Use reduce() to calculate the sum of an array of numbers.

// 15. Use reduce() to calculate the total price of an array of product objects.

// 16. Use sort() to sort an array of numbers from smallest to largest.

// 17. Use sort() to sort an array of names alphabetically.

// 18. Use reverse() to reverse an array of words.

// 19. Chain filter() and map() to double numbers greater than 5.

// 20. Chain filter(), map() and reduce() to calculate the total of prices for products that cost more than 10.

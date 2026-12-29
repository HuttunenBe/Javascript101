// Use this array for tasks 1–20
const numbers10 = [2, 5, 8, 10, 3, 7, 12, 4];

// MAP

// 1. Use map() to multiply every number by 2.

numbers10.map((num) => num * 2);

// 2. Use map() to add 5 to every number.

numbers10.map((num) => num + 5);

// 3. Use map() to convert every number into a string.

numbers.map((num) => num.toString());

// 4. Use map() to calculate the square of every number.

numbers.map((num) => num * num);

// 5. Use map() to create a new array where every number is multiplied by 10.

numbers.map((num) => num * 10);

// FILTER

// 6. Use filter() to get only even numbers.

const evenNumbers = numbers.filter((num) => num % 2 === 0);

// 7. Use filter() to get only odd numbers.

const oddNumbers = numbers.filter((num) => num % 3 === 0);

// 8. Use filter() to get numbers greater than 5.

const greater = numbers.filter((num) => num > 5);

// 9. Use filter() to get numbers smaller than 8.

const smaller = numbers.filter((num) => num < 8);

// 10. Use filter() to get numbers greater than or equal to 5.

const greaterEqual = numbers.filter((num) => num >= 5);

// REDUCE

// 11. Use reduce() to calculate the sum of all numbers.

const summ = numbers.reduce((total, num) => {
  return total + num;
}, 0);

// 12. Use reduce() to calculate the product of all numbers.

const products = numbers.reduce((total, num) => {
  return total * num;
}, 1);

// 13. Use reduce() to find the largest number.

const products2 = numbers.reduce((largest, num) => {
  return Math.max(max, num);
}, numbers[0]);

// 14. Use reduce() to find the smallest number.

// 15. Use reduce() to count how many numbers are in the array.

// FOREACH

// 16. Use forEach() to print every number.

const every = numbers.forEach((num) => {
  console.log(num);
});

// 17. Use forEach() to print every number multiplied by 2.

const multiplty = numbers.forEach((num) => {
  console.log(num * 2);
});

// 18. Use forEach() to print only the numbers greater than 5.

const greater2 = numbers.forEach((num) => {
  console.log(num > 5);
});

// 19. Use forEach() to calculate and print the square of every number.

// 20. Use forEach() to print each number with the text "Number: " before it.

const print2 = numbers.forEach((num) => {
  console.log("Number" + num);
});







const names = people.map(())
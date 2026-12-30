// 1. Reverse a string
// Input: "hello" -> Output: "olleh"
// Bonus: do it without reverse()

const string = "Hello";

const reversed = string.split("").reverse().join("");

// 2. Palindrome check
// Input: "A man, a plan, a canal: Panama" -> Output: true
// Input: "hello" -> Output: false
// Bonus: ignore case, spaces and punctuation

const isPalindrome = string === string.split("").reserve().join("");

// 4. Remove duplicates from an array
// Input: [1, 2, 2, 3, 3, 3] -> Output: [1, 2, 3]
// Bonus: do it with and without Set

const numbers3 = [1, 2, 2, 3, 3, 3];

const uniqueNumbers3 = [...new Set(numbers)]; // set only unique values

console.log(uniqueNumbers);

// 5. Find the max (and min) in an array
// Input: [3, 9, 2, 7] -> Output: 9
// Bonus: do it with a loop, not Math.max

const array = [3, 5, 6, 7, 8];

const max = Math.max(...array);
const min = Math.min(...array);

// 3. FizzBuzz
// Print 1 to n. Multiples of 3 -> "Fizz", of 5 -> "Buzz", of both -> "FizzBuzz"
// Input: 15 -> prints 1, 2, Fizz, 4, Buzz, ... FizzBuzz

for (let i = 1; i <= 30; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

// 6. Sum and average of an array
// Input: [1, 2, 3, 4] -> Sum: 10, Average: 2.5

const average = reduce(() => {
  console.log();
});

// 7. Count character / word frequency
// Input: "hello" -> Output: { h: 1, e: 1, l: 2, o: 1 }
// Input: "the cat and the hat" -> Output: { the: 2, cat: 1, and: 1, hat: 1 }

// 8. Check if two strings are anagrams
// Input: "listen", "silent" -> Output: true
// Input: "hello", "world" -> Output: false

function anagram(str, str2) {
  const word1 = str.split("").sort("").join("");
  const word2 = str2.split("").sort("").join("");

  return word1 === word2;
}

// 9. Capitalize the first letter of each word
// Input: "hello big world" -> Output: "Hello Big World"

function capitilize(str) {
  return str.toUpperCase(1);
}

console.log("hello world here i am");

// 10. Find the longest word in a sentence
// Input: "I love programming in JavaScript" -> Output: "programming"

// 11. Two Sum
// Find two numbers in the array that add up to the target. Return their indexes.
// Input: [2, 7, 11, 15], target 9 -> Output: [0, 1]
// Bonus: solve it in one pass (O(n)), not with nested loops

// 12. Group items by a property
// Input: [{ name: "Anna", city: "Helsinki" }, { name: "Mika", city: "Espoo" }, { name: "Liisa", city: "Helsinki" }]
// Group by "city" -> Output: { Helsinki: [Anna, Liisa], Espoo: [Mika] }

// 13. Flatten a nested array
// Input: [1, [2, [3, [4]]]] -> Output: [1, 2, 3, 4]
// Bonus: write a recursive version, not just .flat(Infinity)

// 14. Sort an array of objects by a field
// Input: [{ name: "Anna", age: 30 }, { name: "Mika", age: 22 }, { name: "Liisa", age: 27 }]
// Sort by age -> Mika, Liisa, Anna
// Bonus: sort by name (string), and don't mutate the original array

// 15. Merge two arrays and remove duplicates
// Input: [1, 2, 3], [3, 4, 5] -> Output: [1, 2, 3, 4, 5]

// 16. Deep clone an object
// Input: { name: "Bebe", skills: { frontend: true } }
// Change the clone's skills.frontend and make sure the original does NOT change
// Question: why is { ...obj } not enough?

// 17. Implement debounce
// Write debounce(fn, delay) that only runs fn after the caller has stopped
// calling it for `delay` ms.
// Example: search("h"); search("he"); search("hello") -> only "hello" runs, after 300ms

// 18. Counter with a closure
// Write createCounter() that returns increment, decrement and getCount.
// The count variable must be private (not accessible from outside).

// 19. Implement your own map and filter
// Add myMap and myFilter to Array.prototype without using the built-in map/filter.
// [1, 2, 3].myMap(n => n * 2) -> [2, 4, 6]
// [1, 2, 3, 4].myFilter(n => n % 2 === 0) -> [2, 4]

// 20. Fetch data with async/await and handle errors
// Fetch from https://jsonplaceholder.typicode.com/users
// Handle network errors AND bad status codes (remember: fetch doesn't throw on 404/500)
// Return an empty array if something fails

const numbers = [1, 2, 2, 3, 3, 3];

const uniqueNumbers = [...new Set(numbers)];

console.log(uniqueNumbers);

// 1. Add two numbers
// Input: 5, 3
// Output: 8

const added = 5 + 3;
console.log(add);

// 2. Check if a number is even or odd
// Input: 4
// Output: "Even"

const evenorodd = () => {
  if (num % 2 === 0) {
    return "even";
  } else {
    return "odd";
  }
};

// Input: 7
// Output: "Odd"

// 3. Find the biggest number
// Input: 5, 10
// Output: 10

function biggest(num, num2) {
  if (num > num2) {
    return num;
  } else {
    return num2;
  }
}

// 4. Convert a string to uppercase
// Input: "hello"
// Output: "HELLO"

const upperCased = str.toUpperCase();
console.log(upperCased);

// 5. Count the characters in a string
// Input: "hello"
// Output: 5

const string3 = "hello";

const characters = string3.length;

// 6. Reverse a string
// Input: "hello"
// Output: "olleh"

const reversed2 = string.split("").reverse().join("");

// 7. Check if a number is positive or negative
// Input: -5
// Output: "Negative"

function negativePositive() {
  if (number > 0) {
    return "positive";
  } else {
    return "negative";
  }
}

// 8. Capitalize the first letter
// Input: "hello"
// Output: "Hello"

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1)
}

console.log(capitalize("hello")); 

// 9. Multiply all numbers by 2
// Input: [1, 2, 3, 4]
// Output: [2, 4, 6, 8]

const numbers12 = [1, 3, 4, 5]

const mappedNumbers = numbers.map((num) => num * 2)
console.log(num)

// 10. Find the smallest number in an array
// Input: [5, 2, 8, 1, 9]
// Output: 1

smallest = Math.min(...array)


// 11. Check if a string contains a specific letter
// Input: "hello", "e"
// Output: true

function spesific(str, letter) {
    return str.includes(letter)
}

// 12. Count how many numbers are in an array
// Input: [1, 2, 3, 4, 5]
// Output: 5



// 13. Remove spaces from a string
// Input: "hello world"
// Output: "helloworld"

const sringy = 'Hello world'
const removeSpace = sringy.

// 14. Find the sum of an array
// Input: [1, 2, 3, 4]
// Output: 10

// 15. Check if a word is a palindrome
// Input: "madam"
// Output: true

const palidromeword = 'madam'

const isPalindromeOrNot = isPalindrome === isPalindrome.split('').reverse().join('')

// 16. Get only even numbers from an array
// Input: [1, 2, 3, 4, 5, 6]
// Output: [2, 4, 6]

const evenNumbers = array.filter((a) => a % 2 === 0)

// 17. Capitalize every word
// Input: "hello big world"
// Output: "Hello Big World"



// 18. Count vowels in a string
// Input: "hello"
// Output: 2

// 19. Find the longest word
// Input: "I love JavaScript"
// Output: "JavaScript"

// 20. Remove duplicate numbers
// Input: [1, 2, 2, 3, 3, 4]
// Output: [1, 2, 3, 4]

// 21. FizzBuzz
// Print numbers from 1 to 15.
// Multiples of 3 -> "Fizz"
// Multiples of 5 -> "Buzz"
// Multiples of both -> "FizzBuzz"

// 22. Check if two strings are anagrams
// Input: "listen", "silent"
// Output: true

// 23. Find the second largest number
// Input: [10, 5, 8, 20, 15]
// Output: 15

// 24. Count how many times a letter appears
// Input: "banana", "a"
// Output: 3

// 25. Find common numbers in two arrays
// Input: [1, 2, 3], [2, 3, 4]
// Output: [2, 3]
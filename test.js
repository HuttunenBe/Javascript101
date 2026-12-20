
// 1. Reverse a string
// Input: "hello" -> Output: "olleh"
// Bonus: do it without reverse()

const string = 'Hello'

const reversed = string.split('').reverse().join('')


// 2. Palindrome check
// Input: "A man, a plan, a canal: Panama" -> Output: true
// Input: "hello" -> Output: false
// Bonus: ignore case, spaces and punctuation

const isPalindrome = string === string.split('').reserve().join('')




// 4. Remove duplicates from an array
// Input: [1, 2, 2, 3, 3, 3] -> Output: [1, 2, 3]
// Bonus: do it with and without Set

const numbers = [1, 2, 2, 3, 3, 3];

const uniqueNumbers = [...new Set(numbers)]; // set only unique values 

console.log(uniqueNumbers);

// 5. Find the max (and min) in an array
// Input: [3, 9, 2, 7] -> Output: 9
// Bonus: do it with a loop, not Math.max

const array = [3, 5, 6, 7, 8]

const max = Math.max(...array)
const min = Math.min(...array)


// 3. FizzBuzz
// Print 1 to n. Multiples of 3 -> "Fizz", of 5 -> "Buzz", of both -> "FizzBuzz"
// Input: 15 -> prints 1, 2, Fizz, 4, Buzz, ... FizzBuzz



// 6. Sum and average of an array
// Input: [1, 2, 3, 4] -> Sum: 10, Average: 2.5
// Edge case: empty array


// 7. Count character / word frequency
// Input: "hello" -> Output: { h: 1, e: 1, l: 2, o: 1 }
// Input: "the cat and the hat" -> Output: { the: 2, cat: 1, and: 1, hat: 1 }


// 8. Check if two strings are anagrams
// Input: "listen", "silent" -> Output: true
// Input: "hello", "world" -> Output: false


// 9. Capitalize the first letter of each word
// Input: "hello big world" -> Output: "Hello Big World"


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
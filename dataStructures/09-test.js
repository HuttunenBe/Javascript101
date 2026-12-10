// reverse a string

function reverse(str) {
  return str.split("").reverse().join("");
}

console.log(reverse("Hello Javascript"));

// count the number of characters

const string = "Hello test";
console.log(string.length);

function lenght(string) {
  return string.length;
}

console.log(string("Hello"));

// get firts and last character

function firstLast(string) {
  return string[0] + string[string.length - 1];
}

// 4. Check if a string contains a specific word

function spesific(string, word) {
  return string.includes(word);
}

console.log(spesific("Hello world", "hello"));

// 5. Convert a string to uppercase

function upperCase(str) {
  return str.toUpperCase();
}

console.log(upperCase("Hello world here I am"));

// Capitalize the first letter

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

console.log(capitalize("hello"));

// 7. Count how many times a character appears

// 8. Check if a string is a palindrome

function palindrome(str) {
  return str === str.split("").reverse().join("");
}

console.log(palindrome("level"));

// remove all spaces 

function remove(str) {
    return str.replaceAll(' ', '')
}

// find the lomgest word 

// 11. Find the largest number

function longestWord(arr) {
    return Math.max(...arr)
}

console.log(longestWord[2, 3, 4, 5,])



function smallest(arr) {
    return Math.min(...arr)
}

console.log(smallest[3, 4, 5, 6])


// reverse an array 

function reverseArrays() {
    return arr.reverse
}

// sort an array of numbers 

function sortNumbers(arr) {
    return arr.sort((a, b) => a - b)
}
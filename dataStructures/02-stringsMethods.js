// 1. Create a string containing your full name and print its length.

const fullname = "Beniitta Huttunen";

console.log(fullname.length);

// 2. Convert a string to uppercase using toUpperCase().

const string = "Hello";

console.log(string.toUpperCase());

// 3. Convert a string to lowercase using toLowerCase().

console.log(string.toLowerCase());

// 4. Remove whitespace from the beginning and end of a string using trim().

console.log(string.trim());

// 5. Use includes() to check whether a sentence contains a specific word.

const sentence = "Hello Javascript and the world";
console.log(sentence.includes("Hello"));

// 6. Use startsWith() to check how a string begins.

const str = "Hello World";
console.log(str.endsWith("Hello"));

// 7. Use endsWith() to check how a string ends.

console.log(str.endsWith("World"));

// 8. Use indexOf() to find the position of a letter in a string.

console.log(str.indexOf("H"));

// 9. Use lastIndexOf() to find the last occurrence of a letter.

console.log(str.lastIndexOf("o"));

// 10. Use slice() to extract the first five characters of a string.

console.log(str.slice(0, 5));

// 11. Use slice() to extract the last four characters of a string.

console.log(str.slice(-4));

// 12. Use replace() to replace one word in a sentence.

console.log(str.replace("Hello", "Bye"));

// 13. Use replaceAll() to replace every occurrence of a word.

console.log(str.replaceAll("World"));

// 14. Use split() to turn a comma-separated list of names into an array.

const list = "Ana, Hannu, Kari";

console.log(list.split(","));

// 15. Use repeat() to repeat a short string three times.

const short = "hello";
console.log(short.repeat(3));

// 16. Use charAt() to get the first character of a name.

const name = 'Beniitta'
console.log(name.charAt(0))

// 17. Use at() to get the last character of a string.

console.log(name.at(-1));

// 18. Use concat() to combine a first name and last name.

const firstName = 'Beniitta';
const lastName = 'Huttunen';
console.log(firstName.concat('', lastName))

// 19. Create a template literal containing a name, age and city.

const template = `${ name } and ${age}`

// 20. Create a function that accepts a sentence and returns its word count.

function sentenceAccept(sentence) {
    sentence.split('').lenght
}

console.log(sentenceAccept('This is a sentence'))

// 21. Reverse a string

console.log(string.split('').reverse().join(''))

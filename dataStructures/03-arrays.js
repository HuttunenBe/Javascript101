// 1. Create an array containing five favourite foods and print it.

const array = ["banana", "apple", "mandari", "coconut"];
console.log(array);

// 2. Create an array of five numbers and print the first item.

const numbers = [1, 4, 3, 5, 5];
console.log(numbers[0]);

// 3. Print the last item in an array without hardcoding its index.

console.log(numbers[numbers.length - 1]);

// 4. Change the second item in an array to a new value.

numbers[1] = 10;
console.log(numbers);

// 5. Add an item to the end of an array using push().

console.log(numbers.push(3));

// 6. Remove the last item from an array using pop().

console.log(numbers.pop());

// 7. Add an item to the beginning of an array using unshift().

console.log(numbers.unshift(22));

// 8. Remove the first item from an array using shift().

console.log(numbers.shift());

// 9. Find and print the length of an array.

console.log(numbers.length);

// 10. Check whether an array includes a specific value.

console.log(numbers.includes(5));

// 11. Find the index of a value using indexOf().

console.log(numbers.indexOf(3));

// 12. Join an array of words into one sentence using join().

const words = ["Hello", "world"];
console.log(words.join(" "));

// 13. Convert a comma-separated string into an array using split().

const str = "Banana, apple, mushrooms";
console.log(str.split(","));

// 14. Create an array containing strings, numbers and booleans.

const array2 = ["hello", 4, true];

// 15. Create an array containing three objects representing products.

const objects = [
  { name: "Laptop", price: 999 },
  {
    name: "Mouse",
    price: 20,
  },
  {
    name: "Headphones",
    price: 99,
  },
];

// 16. Copy an array using slice() and change the copied array.

const copied = numbers.splice();
copied.push(6);
copied.pop();

console.log(copied);

// 17. Use splice() to remove the second item from an array.

numbers.splice(1, 1); // important!
console.log(numbers);

// 18. Use splice() to insert a new item at index 1.

numbers.splice(1, 0, 5);

// 19. Combine two arrays using concat().

const array3 = [1, 4, 5, 4];
const array4 = [3, 6, 7, 8];

const compined = array3.concat(array4);

// 20. Create a nested array containing two arrays of numbers and access one inner value.

const nested = [[2, 3, 4][(6, 7, 8)]];
console.log(nested[1][1]);

// 1. Use the spread operator to copy an array.

const numbers = [1, 2, 3, 4, 5];
const copiedNum = [...numbers];

console.log(copiedNum);

// 2. Copy an array with spread and add a new item to the copy.

const copyNum = [...numbers, 6];
console.log(copyNum);

// 3. Combine two arrays using the spread operator.

const numbers2 = [3, 4, 8, 7];
const combined = [...numbers, ...numbers2];
console.log(combined);

// 4. Create a new array with an item at the beginning and spread the original array after it.

const newItem = [1, ...numbers];
console.log(newItem);

// 5. Create a new array with an item at the end and spread the original array before it.

const newNumbers = [...numbers, 7];

// 6. Use spread to copy an object.

const person = {
  name: "Anna",
  age: 25,
  city: "Helsinki",
};

const copiedPerson = { ...person };
console.log(copiedPerson);

// 7. Copy an object and change one property without changing the original.

const person2 = {
  name: "Hanna",
  age: 45,
  city: "Helsinki",
};

const copyPerson = { ...person, age: 30 }



// 8. Combine two objects using the spread operator.

const combinedObject = { ...person, ...person2 };
console.log(combinedObject)

// 9. Use spread to add a new property to a copied object.


// 10. Pass an array of numbers to Math.max() using spread.

// 11. Pass an array of numbers to Math.min() using spread.

// 12. Create a function that uses a rest parameter to accept any number of arguments.

// 13. Create a function using rest that returns the sum of all arguments.

// 14. Create a function using rest that returns the largest argument.

// 15. Create a function that accepts a first argument and collects the remaining arguments with rest.

// 16. Use rest in array destructuring to collect the remaining items.

// 17. Use rest in object destructuring to collect remaining properties.

// 18. Create a shallow copy of an array containing objects. Change a nested property and observe what happens.

// 19. Create a shallow copy of an object containing a nested object. Compare the original and copy.

// 20. Write one example showing the difference between spread syntax and a rest parameter.

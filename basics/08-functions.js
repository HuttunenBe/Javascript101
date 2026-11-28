// 1. Create a function called greetUser that prints 'Hello!' when called.

const greetUser = () => {
  console.log("Hello");
};

greetUser();

// 2. Create greetPerson that accepts a name and prints a greeting.

const greetWithName = (name) => {
  console.log(`Hello ${name}`);
};

const greetWithName2 = (name) => {
  console.log("Hello " + name);
};

greetWithName("Anna");
greetWithName2("Anna");

// 3. Create addNumbers that accepts two numbers and returns their sum.

function addNumbers(num, num2) {
  return num + num2;
}

console.log(addNumbers(1, 3));

// 4. Create subtractNumbers that accepts two numbers and returns their difference.

function subtractNumbers(num, num2) {
  console.log(num - num2);
}

subtractNumbers(5, 2);

// 5. Create multiplyNumbers that accepts two numbers and returns their product.

function multiplyNumbers(num, num2) {
  console.log(num * num2);
}

multiplyNumbers(1, 2);

// 6. Create divideNumbers that accepts two numbers and returns their quotient.

function divideNumbers(num, num2) {
  console.log(num / num2);
}

divideNumbers(2, 2);

// 7. Create calculateArea that accepts width and height and returns the area.

function calculateArea(width, height) {
  return width * height;
}

console.log(calculateArea(10, 50));

// 8. Create isAdult that accepts an age and returns a boolean.

function isAdult(age) {
  return age >= 18;
}

console.log(isAdult(12));

// 9. Create isEven that accepts a number and returns true when it is even.

const isEven = (num) => {
  if (num % 2 === 0) return true;
};

console.log(isEven(3));

// 10. Create getFullName that accepts a first name and last name and returns the full name.

const getFullName = (first, last) => {
  return first + " " + last;
};

console.log(getFullName("Ben", "Adams"));

// 11. Create getInitials that returns the initials of a first name and last name.

const getInitials = (first, last) => {
  return first[0] + last[0];
};

console.log(getInitials("Anna", "Park"));

const getInitials2 = (first, last) => {
  return first.charAt(0) + last.charAt(0);
};

console.log(getInitials2("Anna", "Park"));

// 12. Create convertToMinutes that accepts hours and returns minutes.

function convertToMinutes(hours) {
  return hours * 60;
}

console.log(convertToMinutes(2.3));

// 13. Create calculateDiscount that accepts a price and percentage and returns the discounted price.

const calculateDiscount = (price, percent) => {
  return price - (price * percent) / 100;
};

// 14. Create getLargerNumber that accepts two numbers and returns the larger one.

const getLargerNumber = (num, num2) => {
  if (num > num2) {
    return num;
  } else {
    return num2;
  }
};

// 15. Create a function with a default parameter for a user's country.

function country(country = "Finland") {
  return country;
}

console.log(country());
console.log(country("Portugal"));

// 16. Create an arrow function that accepts a name and returns a greeting.

const greeting = (name) => {
  return `Hello ${name}`;
};

console.log(greeting("Beniitta"));

// 17. Create a function expression that accepts a number and returns its square.

const square = function (number) {
  return number * number;
};

console.log(square(5));

// 18. Create countCharacters that accepts a string and returns its length.

const countChar = (string) => {
  return string.length;
};

console.log(countChar("Hello"));

// 19. Create getFirstItem that accepts an array and returns its first item.

function getFirstItem(array) {
  return array[0];
}

console.log(getFirstItem(["banana", "apple"]));

// 20. Create calculateAverage that accepts three numbers and returns their average.

const calculateAverage = (num, num2, num3) => {
  return (num + num2 + num3) / 3;
};

console.log(calculateAverage(1, 2, 5));

// 1. Use if to print 'Adult' when age is 18 or older.

const age = 19;

if (age >= 18) {
  console.log("Over 18");
}

// 2. Use if/else to check whether a number is positive or not positive.

const number = -10;

if (number > 0) {
  console.log("positive");
} else {
  console.log("negative");
}

// 3. Use if/else to check whether a number is even or odd.

if (number % 2 === 0) {
  console.log("even");
} else {
  console.log("odd");
}

// 4. Check whether a person passed an exam with a score of at least 50.

const score = 10;

if (score >= 50) {
  console.log("passed");
} else {
  console.log("failed");
}

// 5. Use if/else if/else to check whether a temperature is below, equal to or above zero.

const temperature = 25;

if (temperature < 0) {
  console.log("Below");
} else if (temperature === 0) {
  console.log("Freezing");
} else {
  console.log("Above zero");
}

// 6. Check whether a password matches a saved password.

const savedPassword = "password123";
const inputPassword = "password123";

if (inputPassword === savedPassword) {
  console.log("Password matches");
} else {
  console.log("Password does not match");
}

// 7. Check whether a product is affordable when the budget is 100.

const budget = 100;
const productPrice = 80;

if (productPrice <= budget) {
  console.log("Affordable");
} else {
  console.log("Too expensive");
}

// 8. Use else if to assign a grade based on a score.

const score2 = 85;

if (score2 >= 90) {
  console.log("Grade A");
} else if (score2 >= 80) {
  console.log("Grade B");
} else {
  console.log("Grade C");
}

// 9. Check whether a year is a leap year.

const year = 2020;

if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
  console.log("Leap year");
} else {
  console.log("Not a leap year");
}

// 10. Use conditionals to assign a child, adult or senior ticket category based on age.

const age2 = 65;
let ticket;

if (age2 < 18) {
  ticket = "Child";
} else if (age2 < 65) {
  ticket = "Adult";
} else {
  ticket = "Senior";
}

console.log(ticket);

// 11. Use a ternary operator to check whether a person can vote.

const aged = 10;
const canVote = aged > 17 ? true : false;

// 12. Use a ternary operator to print whether a number is positive or negative.

const number3 = 10;
const check = number3 > 0 ? "positive" : "negative";

// 13. Use switch to print a weekday name from a number between 1 and 7.

const day = 3;

switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  case 4:
    console.log("Thursday");
    break;
  case 5:
    console.log("Friday");
    break;
  case 6:
    console.log("Saturday");
    break;
  case 7:
    console.log("Sunday");
    break;
  default:
    console.log("Invalid day");
}

// 14. Use switch to display a message for a selected month.

const month = "January";

switch (month) {
  case 1:
    console.log("January");
    break;
  case 2:
    console.log("February");
    break;
  case 3:
    console.log("March");
    break;
  default:
    console.log("Other months");
}

// 15. Use switch to create a basic calculator for +, -, * and /.

switch (op) {
  case "+":
    console.log(number1 + number2);
    break;
  case "-":
    console.log(number1 - number2);
    break;
  case "*":
    console.log(number1 * number2);
    break;
  case "/":
    console.log(number1 / number2);
    break;
  default:
    console.log("not operator");
}

// 16. Check whether a shopping cart qualifies for free delivery.

const freeDelivery = true;

if (freeDelivery) {
  console.log("Free shipping");
} else {
  console.log("Not free");
}

console.log(freeDelivery);

const freeDelivery2 = freeDelivery ? "true" : "false";

// 17. Check whether a user can log in based on their username and password.

const username = "user";
const password2 = "password";

if (username === "user" && password === "password") {
  console.log("Log in");
} else {
  ("access denied");
}

// 18. Check whether a number is divisible by both 3 and 5.

const number6 = 10;

if (number % 3 === 0 && number % 5 === 0) {
  console.log("dividable");
} else {
  console.log("not dividable");
}

// 19. Display a weather message based on whether it is sunny, rainy or cloudy.

const weather = "rainy";

if (weather === "sunny") {
  console.log("the weather is sunny");
} else if (weather === "rainy") {
  console.log("weather is rainy");
} else {
  console.log("weather is cloudy");
}

// 20. Calculate a ticket price using a person's age and student status.

const age3 = 20;
const isStudent = true;
let ticketprice;

if (age < 10) {
  ticketprice = 10;
} else if (age > 20 && isStudent === true) {
  ticketprice = 20;
} else if (age > 20 && isStudent === false) {
  ticketprice = 25;
} else {
  ticketprice = 30;
}

console.log(ticketprice);

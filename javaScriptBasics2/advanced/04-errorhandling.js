// 1. Use try...catch around code that causes a ReferenceError.

try {
  console.log(unknown);
} catch (error) {
  console.log("Error occured", error.message);
}

// 2. Use try...catch to handle converting an invalid string into a number and checking for NaN.

// 3. Create a function that throws an Error when a number is negative.

// 4. Catch the error thrown by your function and print its message.

// 5. Use finally to print a message whether an error occurs or not.

// 6. Create a function that checks whether a username is provided. Throw an error if it is empty.

// 7. Create a function that checks whether a password has at least eight characters. Throw an error if it is too short.

// 8. Handle an error caused by accessing a property of null.

// 9. Use try...catch to handle JSON.parse() with invalid JSON.

// 10. Parse a valid JSON string inside a try...catch block.

// 11. Create a function that validates a person's age and throws an error for an invalid age.

// 12. Use Error() to create a custom error message.

// 13. Check whether a value is a number. Throw an error if it is not.

// 14. Create a function that divides two numbers and throws an error if the second number is zero.

// 15. Use try...catch around a function that may throw an error.

// 16. Print the error name and message inside a catch block.

// 17. Create a function that validates an email string and throws an error if it is empty.

// 18. Use multiple checks in one function and throw a different error for each invalid condition.

// 19. Create a small registration validation example using try...catch.

// 20. Write a function that safely parses JSON and returns a fallback value if parsing fails.

// 1. Use try...catch around code that causes an error.

try {
  console.log(unknown);
} catch (error) {
  console.log("something went wrong");
}

// 2. Create a ReferenceError by using an undeclared variable and catch it.

try {
  console.log(variable);
} catch (error) {
  console.log(error);
}

// 3. Use throw to create a custom error message.

try {
  throw new error("Something went wrong");
} catch (error) {
  console.log(error.message);
}

// 4. Create a function that throws an error if a number is negative.

function checkNumber(num) {
  if (num < 10) {
    throw new Error("Number is negative");
  }
}

try {
  checkNumber(-5);
} catch (error) {
  console.log(error.message);
}

// 5. Call your function inside try...catch.

try {
  checkNumber(10);
} catch (error) {
  console.log(error.message);
}

// 6. Use finally to print "Finished" whether an error occurs or not.

// 7. Create a function that checks if a username is empty.
// Throw an error if it is empty.

// 8. Create a function that checks if a password has at least 8 characters.

function passwordcheck(password) {
    if (password.length < 8) {
        throw new Error ('Password too short')
    }
}

try {
    passwordcheck('9238dudjd')
} catch (error) {
    console.log(error.message)
}


// 9. Use try...catch to handle an error when accessing a property of null.

// 10. Use try...catch to handle invalid JSON using JSON.parse().

// 11. Use try...catch to parse a valid JSON string.

// 12. Create an Error using new Error() and print its message.

// 13. Create a function that checks if a number is greater than 0.
// Throw an error if it isn't.

// 14. Create a function that divides two numbers.
// Throw an error if the second number is 0.

// 15. Use try...catch to handle a function that throws an error.

// 16. Print error.message inside a catch block.

// 17. Create a function that checks if a name is provided.
// Throw an error if it is empty.

// 18. Create a function that checks if an age is at least 18.
// Throw an error if the age is below 18.

// 19. Create a function that checks if an email is provided.
// Use try...catch to handle the error.

// 20. Create a function that tries to convert a string into a number.
// Throw an error if the result is NaN.

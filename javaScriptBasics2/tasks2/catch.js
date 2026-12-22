// 1. Create a try/catch block that prints "Hello World" inside try.

try {
  console.log("Hello");
} catch (error) {
  console.log(error.message);
}

// 2. Create a try/catch block that tries to print a variable that does not exist.

try {
  console.log(variable);
} catch (error) {
  console.log(error.message);
}

// 3. Create a function that divides two numbers. Use try/catch to handle an error.

function dividor(num, num2) {
  try {
    return num / num2;
  } catch (error) {
      console.log(error.message)
  }
}

console.log(dividor(10, 2))

// 4. Use JSON.parse() to convert '{"name":"Anna"}' into a JavaScript object. Handle errors with try/catch.

// 5. Try to convert an invalid JSON string into an object. Display an error message if it fails.

// 6. Create a function that checks if a number is greater than 0. Throw an error if it is not.

// 7. Create a function that checks if a name is empty. Throw an error if the name is empty.

// 8. Use try/catch with fetch() to get users from https://jsonplaceholder.typicode.com/users and display them in the console.

// 9. Fetch users from an API and use try/catch to display an error message if something goes wrong.

// 10. Create a function that checks a user's age. Throw an error if the age is below 18 and use try/catch to display the error message.

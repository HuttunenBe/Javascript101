/* 
21. String length

Create a variable called myName containing your name.


*/

const myName = 'Beniitta'

console.log(myName.length)

/*

22. Convert to uppercase

Create a variable containing your favourite food.


*/

const favFood = 'Banana'

console.log(favFood.toUpperCase())


/*

23. Convert to lowercase

Create a variable containing your name in uppercase.



*/

const myNameUppercase = 'BENIITTA'

console.log(myNameUppercase.toLowerCase())

/*

24. Template literals

Create two variables:
- firstName
- age

Use a template literal to print:
"My name is John and I am 24 years old."

*/

const firstName = 'Beniitta'
const age = 32

console.log(`My Name is ${firstName} and I am ${age} years old`)


/*

25. Check string content

Create a variable called sentence.

Use .includes() to check whether the sentence contains the word "JavaScript".

Print the result.

*/

const sentence = "Hello I'm using Javascript"

console.log(sentence.includes("Javascript"))


/*

26. Temperature checker

Create a variable called temperature.

Check the temperature:
- Above 25: Print "It's hot"
- Between 15 and 25: Print "It's warm"
- Below 15: Print "It's cold"

*/

const temperature = 30;

if (temperature > 25) {
  console.log ("It's hot")
} else if (temperature > 14 && temperature < 26) {
  console.log ("It's warm")
} else {
console.log ("It's cold")
}


/*

27. Voting eligibility

Create a variable called age.

Check whether the person is old enough to vote (18 or older).

Print an appropriate message.

*/

const age2 = 20;

if (age2 >= 18) {
  console.log('Can vote')
} else {
  console.log('Cannot vote')
}

/*

28. Find the bigger number

Create two variables containing different numbers.

Use an if/else statement to print which number is bigger.

*/

const number1 = 10
const number2 = 33

if (number1 > number2) {
  console.log("Number1 is bigger")
} else {
  console.log('Number 2 is bigger')
}


/*

29. Simple login

Create two variables:
- username
- password

Check whether both match your chosen username and password.

Print "Login successful" or "Incorrect details".

*/

const password = 'password'
const username = 'username'

if (password === password && username === username) {
  console.log('Login succesfull')
} else {
console.log('Login denied')
}



/*

30. Shopping discount

Create a variable called price.

If the price is 100 or more, give the customer a 10% discount.
*/
const price = 100

if (price >= 100) {
  price = price * 0.9
} 

console.log(price)



/*

31. Subtraction function

Create a function called subtractNumbers.

It should accept two numbers and return the difference.

Call the function and print the result.

*/

const subtractNumbers = (num1, num2) => {
return num1 - num2
}

subtractNumbers(10,8)

/*

32. Multiplication function

Create a function called multiply.

It should accept two numbers and return their multiplication.

*/

function multiply(num1, num2) {
  console.log (num1 * num2)
}

multiply (1,2)

/*

33. Greeting function

Create a function called greetPerson.

It should accept a name and an age.

Print:
"Hello John, you are 24 years old."

*/

const greetPerson = (name, age) => {
console.log(`Hello ${name} you are ${age}`)
}

greetPerson('Bert', 10)

/*






34. Adult checker

Create a function called checkAge.

It should accept an age.

Return:
- "Adult" if the age is 18 or above.
- "Minor" if the age is below 18.

*/

function checkAge (age) {
  if (age >= 18) {
  return 'Adult'
  } else {
    return 'Minor'
}
}

checkAge(15)


/*

35. Square number

Create a function called squareNumber.

It should accept one number and return that number multiplied by itself.

For example, 5 should return 25.

*/

const squareNumber = (num) => {
return num * num
}

console.log(squareNumber(4))

/*

36. Array length

Create an array containing five animals.

Print how many items are in the array using .length.

*/


const animals = ['lion', 'zebra', 'dog']

console.log(animals.length)


/*

37. Find an item

Create an array containing five countries.

Print the third country using its index.

*/

const countries = ['Finland', 'Portugal', 'Sweden']

console.log(countries[2])

/*






38. Add items

Create an array containing three colours.

Use .push() to add two more colours.

Print the updated array.

*/

const colors = ['red', 'blue', 'yellow'
]

colors.push('purple', 'orange')

console.log(colors)

/*

39. Remove an item

Create an array containing five fruits.

Use .pop() to remove the last fruit.

Print the updated array.

*/

const fruits = ['banana', 'apple', 'mardarin', 'pear', 'ananas']

fruits.pop()

/*

40. Check array contents

Create an array containing five names.

Use .includes() to check whether a particular name exists in the array.

Print the result.

*/

const names = ['John', 'Wick', 'Daisy', 'Joao', 'Ben']

console.log(names.includes('John'))
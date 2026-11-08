/*Part 1: Variables and data types
1. Create variables

Create three variables:
- Your name
- Your age
- Your favourite colour
Print all three using console.log().*/

let name = 'John' 
let age = 24
let favouriteColour = 'blue'

console.log(name)
console.log(age)
console.log(favouriteColour)

/*2. Basic calculations

Create two variables containing numbers.

/*
Print their:
- Sum
- Difference
- Multiplication
- Division

*/

let num1 = 2
let num2 = 4

console.log(num1 + num2)

/*
3. Strings

Create two variables, firstName and lastName.

Print your full name by combining them.

*/

let named = 'Beniitta'
let lastName = 'Huttunen'

console.log(named + '' + lastName)

/*

4. Data types

Create four variables containing:
- A string
- A number
- A boolean
- An array
Check their data types.
*/

const string = 'name'
const number = 10 
const boolean = true 
const array = ['name', 'name2', 'name3']

console.log(typeof string)
console.log(typeof number)
console.log(typeof boolean)
console.log(typeof array)



/*


5. Change variables

Create a variable using let with the value 10.

Change its value to 20 and print it.
Part 2: Conditions

*/

let variable = 10

variable = 20
console.log(variable)

/*

6. Age checker

Create a variable called age.

Check whether the person is 18 or older. Print an appropriate message.

*/

const aged = 10

const checkAge = () => {
    if (age < 18) {
        return 'Under 18'
    } else {
        return '18 or older'
    }
}
console.log(checkAge())

if (age >= 18) {
    console.log('Older')
} else {
    console.log('Younger')
}

/*
7. Positive or negative

Create a variable containing a number.

Check whether it is positive, negative or zero.

*/

const posNeg = 10

if (posNeg > 0) {
    console.log('positive')
} else if (posNeg < 0) {
    console.log('negative')
} else {
    console.log ('zero')
}


/*

8. Even or odd

Create a variable called number.

Check whether the number is even or odd.


*/

const evenOdd = 20

if (evenOdd % 2 === 0) {
    return 'even'
} else {
    return 'odd'
}

/*



9. Password checker

Create a variable called password.

Check whether it matches a password of your choice. Print whether access is granted or denied.

*/

const password = 'password123'

if (password === 'password123') {
    return 'true'
} else {
    return 'false'
}

const passwordChecker = () => {
    if (password === 'password123') {
        return 'true'
    } else {
        return 'false'
    }
}

passwordChecker('hello')


/*



10. Grade checker

Create a variable called score.

Print a grade based on these conditions:
- 90 or above: Excellent
- 70 or above: Good
- 50 or above: Passed
- Below 50: Failed
Part 3: Functions
11. Create a function

Create a function called sayHello that prints "Hello World".

Call the function.

*/

const score = 10

const grade = () => {
    if (number => 90) {
        return 'Excellent'
    } else if (score => 70) {
        return 'good'
    } else if (score => 50) {
        return 'passed'
    } else {
        return 'failed'
    }
}

if (score => 90) {
    console.log('amazing')
} else if (score => 70) {
    console.log('good')
} else if (score => 50) {
    console.log('passed')
} else {
    console.log('failed')
}


/*

12. Function with parameters

Create a function called greetUser.

It should accept a name and print a greeting containing that name.

*/

const greetUser = (name) => {
 console.log('hello' + name + '!')
}

function greetUser2(name) {
    console.log(`Hello, ${name}`)
}

greetUser(Beniitta)


/*
13. Addition function

Create a function called addNumbers.

It should accept two numbers and return their sum.

*/

const addNumbers = (num1, num2) => {
return num1 + num2
}

addNumbers(1, 2)
console.log(addNumbers(1, 2))

/*

14. Arrow function

Create an arrow function called multiply.

It should accept two numbers and return their multiplication.

*/

const arrowFuncton = (num1, num2) => {
return num1 * num2

}

console.log (arrowFuncton(1, 2))

/*

15. Function with conditions

Create a function called checkAge.

It should accept an age and return whether the person is an adult or a minor.
Part 4: Arrays and loops


16. Create an array

Create an array containing five of your favourite foods.

Print the first and last items.

*/

const array1 = ['banana', 'mandarin', 'apples', 'pears'
]

console.log(array1[0])
console.log(array1[4])
console.log(array1[array1.length - 1])
console.log(array1[array1.length - 1])

/*
17. Add and remove items

Create an array containing three fruits.

Add another fruit and then remove the last fruit.

Print the updated array.

*/
const fruits = ['banana', 'apple', 'mandarin', 'kiwi']

fruits.push('mango') // to the end of array 
fruits.pop() // removes last 

console.log(fruits)


/*


18. For loop

Create an array containing five names.

Use a for loop to print every name.

*/
const nameArray = ['john', 'mat', 'andrew']

for (let i = 0; i < names.length; i++){
    console.log(names[i])
}

/*

19. Use map()

Create an array containing five numbers.

Use map() to create a new array where every number is multiplied by 2.

*/

const arrayNumbers = [2, 3, 4, 1, 4]

const doubleNumbers = arrayNumbers.map((number) => {
    return number * 2
})

const doubleNumbers2 = arrayNumbers.map((number) => number * 2)
/*

20. Use filter()

Create an array containing different ages.

Use filter() to create a new array containing only ages that are 18 or older.

*/

const ages = [10, 20, 30, 40, 50]

const adults = ages.filter((age) => {
    return age >= 18;
})

console.log(adults)
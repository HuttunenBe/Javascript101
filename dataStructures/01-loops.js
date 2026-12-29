// 1. Print numbers from 1 to 10.




// 2. Print numbers from 10 to 1.




// 3. Print even numbers from 1 to 20.




// 4. Print odd numbers from 1 to 15.




// 5. Print "Hello" 5 times.




// 6. Calculate the sum of numbers from 1 to 10.

let sum = 0;

for (let i = 1; i <= 10; i++){
    sum = sum + i
}

console.log(sum);

// 7. Loop through an array and print every name.

const names2 = ['John', 'Anna', 'Mike', 'Sara'];

for (let i = 0; i < names2.length; i++){
    console.log(names2[i])
}


// 8. Loop through an array and print every second value.

const numbers = [10, 20, 30, 40, 50, 60];

for (let i = 0; i < numbers.length; i+= 2){
    console.log(numbers[i])
}


// 9. Find the largest number in an array.


const values = [5, 12, 3, 25, 8];

let largest = values[0]

for (let i = 0; i < values.length; i++){
    if (values[i] > largest) {
        largest = values[i]
    }
    
} console.log(largest)


// 10. Count how many numbers in an array are greater than 10.

const numbers2 = [5, 15, 8, 20, 30, 2];




/*
41. Count from 1 to 10

Use a for loop to print numbers from 1 to 10.

*/

for (let i = 1; i <= 10; i++){
    console.log(i)
}

/*
42. Count backwards

Use a for loop to print numbers from 10 down to 1.

*/

for (let i = 10; i >= 1; i++){
    console.log(i)
}


/*
43. Print even numbers

Use a for loop to print all even numbers between 1 and 20.

Hint: Use the % operator.

Operator	Meaning
i++	Increase by 1
i--	Decrease by 1
i += 2	Increase by 2
i <= 5	Less than or equal to 5
i >= 5	Greater than or equal to 5

*/

for (let i = 2; i <= 20; i += 2){
    console.log(i)
}


/*
44. Print odd numbers

Use a for loop to print all odd numbers between 1 and 20.

*/

for (let i = 1; i <= 20; i += 2){
    console.log(i)
}


/*
45. Print a multiplication table

Create a variable called number.

Use a for loop to print its multiplication table from 1 to 10.

Example:
5 x 1 = 5
5 x 2 = 10

*/





/*
46. Calculate a total

Create an array containing five numbers.

Use a for loop to calculate the total of all numbers.

Print the total.

*/


/*
47. Print array items

Create an array containing five favourite foods.

Use a for loop to print every item.

*/


/*
48. Count array items

Create an array containing different animals.

Use a for loop to count how many animals are in the array.

Print the count.

*/


/*
49. Find the biggest number

Create an array containing five different numbers.

Use a for loop to find the biggest number.

Print the result.

*/


/*
50. Find the smallest number

Create an array containing five different numbers.

Use a for loop to find the smallest number.

Print the result.

*/


/*
51. Calculate the average

Create an array containing five numbers.

Use a for loop to calculate the average.

Print the result.

*/


/*
52. Print names using for...of

Create an array containing five names.

Use a for...of loop to print every name.

*/


/*
53. Count characters

Create a variable called word containing a word.

Use a for...of loop to print every character separately.

*/


/*
54. Count vowels

Create a variable called word containing a word.

Use a for...of loop to count how many vowels it contains.

Print the total.

Hint: Vowels are a, e, i, o and u.

*/


/*
55. Find a specific name

Create an array containing five names.

Use a for loop to check whether "John" exists.

Print an appropriate message.

*/


/*
56. Print numbers greater than 10

Create an array containing eight different numbers.

Use a for loop to print only numbers greater than 10.

*/


/*
57. Create a new array

Create an array containing five numbers.

Use a for loop to create a new array containing each number multiplied by 2.

Print the new array.

*/


/*
58. Count positive numbers

Create an array containing positive and negative numbers.

Use a for loop to count how many numbers are positive.

Print the result.

*/


/*
59. Count negative numbers

Create an array containing positive and negative numbers.

Use a for loop to count how many numbers are negative.

Print the result.

*/


/*
60. Print array indexes

Create an array containing five countries.

Use a for loop to print the index of each country.

*/


/*
61. Use a while loop

Use a while loop to print numbers from 1 to 10.

*/


/*
62. Count backwards using while

Use a while loop to print numbers from 10 down to 1.

*/


/*
63. Calculate a total using while

Create an array containing five numbers.

Use a while loop to calculate the total.

Print the result.

*/


/*
64. Find even numbers using while

Use a while loop to print all even numbers between 1 and 30.

*/


/*
65. Password attempts

Create a variable called password.

Create another variable called correctPassword.

Use a while loop to compare them.

Keep checking until the passwords match.

Print "Login successful" when they match.

Hint: You can change the password variable inside the loop.

*/


/*
66. Use break

Use a for loop to count from 1 to 20.

Use break to stop the loop when the number reaches 10.

Print every number.

*/


/*
67. Use continue

Use a for loop to print numbers from 1 to 10.

Use continue to skip number 5.

*/


/*
68. Skip even numbers

Use a for loop to print numbers from 1 to 20.

Use continue to skip all even numbers.

*/


/*
69. Stop at a specific number

Create an array containing different numbers.

Use a for...of loop to print the numbers.

Use break to stop when the number 15 is found.

*/


/*
70. Find a name and stop

Create an array containing five names.

Use a for...of loop to search for "Maria".

Use break to stop once the name is found.

Print an appropriate message.

*/


/*
71. Nested loops

Create two for loops.

The first loop should count from 1 to 3.

The second loop should also count from 1 to 3.

Print both numbers inside the nested loop.

*/


/*
72. Create a number pattern

Use nested for loops to print:

1
12
123
1234
12345

Hint: Use console.log() and console.log() with an empty string or process.stdout.write() if you want to build each row.

*/


/*
73. Multiplication tables

Use nested for loops to print multiplication tables from 1 to 5.

Each table should contain numbers from 1 to 5.

*/


/*
74. Print every second number

Use a for loop to print numbers from 0 to 20.

Increase the number by 2 each time.

*/


/*
75. Calculate the sum from 1 to 100

Use a for loop to calculate the sum of all numbers from 1 to 100.

Print the total.

*/


/*
76. Find numbers divisible by 3

Use a for loop to print all numbers between 1 and 50 that are divisible by 3.

Hint: Use the % operator.

*/


/*
77. Reverse an array

Create an array containing five names.

Use a for loop to print the names in reverse order.

Do not use .reverse().

*/


/*
78. Copy an array

Create an array containing five fruits.

Use a for loop to copy all items into a new array.

Print the new array.

*/


/*
79. Count long words

Create an array containing different words.

Use a for loop to count how many words have more than five characters.

Print the count.

*/


/*
80. Find the first even number

Create an array containing different numbers.

Use a for loop to find the first even number.

Use break to stop after finding it.

Print the number.

*/

// 1. Use a for loop to print numbers from 1 to 10.


// 2. Use a for loop to print numbers from 10 down to 1.


// 3. Use a while loop to print numbers from 1 to 5.


// 4. Use a do...while loop to print numbers from 1 to 5.


// 5. Use a for loop to print even numbers from 2 to 20.


// 6. Use a for loop to print odd numbers from 1 to 19.


// 7. Calculate the sum of numbers from 1 to 100 using a loop.


// 8. Create an array of five names and print each name using a for loop.


// 9. Use a loop to calculate the total of an array of numbers.


// 10. Use a loop to find the largest number in an array.


// 11. Use a loop to find the smallest number in an array.


// 12. Use a loop to count how many numbers in an array are greater than 10.


// 13. Use a loop to print each character in a string.


// 14. Use a loop to count how many vowels are in a string.


// 15. Use nested for loops to print a 3 by 3 grid of asterisks.


// 16. Use a loop to create the multiplication table for a number.


// 17. Use break to stop a loop when it reaches 7.


// 18. Use continue to skip the number 5 when printing 1 to 10.


// 19. Use for...of to print every item in an array.


// 20. Use for...in to print every key and value in a person object.






// 1. Use a for loop to print numbers from 1 to 5.

for (let i = 1; i <= 5; i++){
    console.log(i)
}

// 2. Use a while loop to print numbers from 1 to 5.

let i = 1;

while (i <= 5) {
    console.log(i)
    i++
}


// 3. Use a do...while loop to print numbers from 1 to 5.

let ii = 1 

do {
    console.log(ii);
    ii++
} while (ii <=5)


// 4. Use a for...of loop to print every name in an array.

const names = ['John', 'Anna', 'Mike']

for (const name of names) {
    console.log(name)
};


// 5. Use a for...in loop to print every property name in an object.

const person = {
    name: 'John',
    age: 25,
    city: 'Lisbon'
};

for (const key in person) {
    console.log(key);
}


// 6. Use a for loop to print even numbers from 1 to 10.


// 7. Use a while loop to count backwards from 5 to 1.


// 8. Use a for...of loop to print every number in an array.


// 9. Use a for...in loop to print every property and value in an object.


// 10. Use a do...while loop to print "Hello" 3 times.



// 1. Print numbers from 1 to 10.
 
for (let i = 1; i <= 10; i++){
    console.log(i)
}

// 2. Print numbers from 10 down to 1.
 


 // 3. Print all even numbers from 1 to 20.

 // 4. Print all odd numbers from 1 to 20.

 // 5. Calculate the sum of numbers from 1 to 10.

 // 6. Print the multiplication table of 5 (from 1 to 10).

 // 7. Count how many numbers are between 1 and 100 that are divisible by 5.

 // 8. Calculate the sum of all even numbers from 1 to 50.

 // 9. Use a loop to find the largest number in an array.

 // 10. Use a loop to find the smallest number in an array.

 // 11. Count how many times the letter "a" appears in a string.

 // 12. Reverse a string using a loop.

 // 13. Calculate the factorial of a number.

 // 14. Calculate the average of numbers in an array.

 // 15. Print each item in an array using a for loop.

 // 16. Count how many positive numbers are in an array.

 // 17. Create a new array containing only even numbers from an existing array.

 // 18. Check if a number is prime.

 // 19. Check if a word is a palindrome.

 // 20. Print the Fibonacci sequence (first 10 numbers).

// 1. Convert the string '25' into a number using Number(). Print its value and type.

const string = "25";
const number = Number(string);
console.log(number);
console.log(typeof number);

// 2. Convert the number 42 into a string using String(). Print its value and type.

const num = 42;
const string2 = String(num);
console.log(string);
console.log(typeof string2);

// 3. Convert the string '3.14' into a number.

const string3 = "3.14";
const numbered = Number(string3);

// 4. Convert the string 'hello' into a number and inspect the result.

const helloString = "string";
const numbered2 = Number(helloString);
console.log(numbered2);
console.log(typeof numbered2);

// 5. Convert 0 into a boolean using Boolean().

const zero = 0;
const boolean = Boolean(zero);

// 6. Convert 1 into a boolean using Boolean().

const one = 1;
const booleaned = Boolean(one);
console.log(typeof booleaned);

// 7. Convert an empty string into a boolean.

const emptyString = "";
const booleaned2 = Boolean(emptyString);

// 8. Convert the string 'false' into a boolean. Is the result what you expected?

const false2 = "false";
const booleaned3 = Boolean(false2);

// 9. Convert true into a string.

const true2 = true;
const string4 = String(true2);

// 10. Convert the string '100' into a number and add 50.

const string5 = "100";
const add = Number(string5) + 50;

// 11. Use parseInt() to convert '25px' into an integer.

const px = "25px";
const parseint = parseInt(px);

// 12. Use parseFloat() to convert '19.99 euros' into a decimal number.

const euros = "19.99";
const float = parseFloat(euros);

// 13. Convert a number into a string and join it with another string.

const number2 = 10;
const joined = String(number2) + "hello";

// 14. Convert two numeric strings into numbers and calculate their sum.

const num1 = 1;
const num2 = 2;
const combinedNum = Number(num1) + Number(num2);

// 15. Add a number to a numeric string. Print the result and explain its type in your own notes.

const numString = "10";
const num3 = 3;

const numericString = num3 + numString;
console.log(numericString);
console.log(typeof numericString);

// 16. Subtract a numeric string from a number. Print the result.

const subtract = num3 - numString;
console.log(subtract);

// 17. Convert an age stored as a string into a number and calculate the age next year.

const age = "12";
const numAge = Number(age);
console.log(numAge + 1);

// 18. Convert a decimal number to an integer using Math.floor().

const num5 = 1.3;
const floored = Math.floor(num5);
console.log(floored);

// 19. Use Boolean() to test an empty string, zero, null and a non-empty string.

const empty = "";
const nonEmpty = "hello";
const num6 = 0;
const nullValue = null;

const booleaned4 = Boolean(empty);
const booleaned5 = Boolean(nonEmpty);
const booleaned6 = Boolean(num6);
const booleaned7 = Boolean(nullValue);

console.log(booleaned4);
console.log(booleaned5);
console.log(booleaned6);
console.log(booleaned7);

// 20. Create a small calculator that converts two input values from strings to numbers before adding them.

const num7 = "10";
const num8 = "22";

const calculator = Number(num7) + Number(num8);

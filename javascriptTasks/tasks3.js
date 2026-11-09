/*

41. Remove whitespace

Create a variable called mySentence containing spaces before and after a sentence.

Use .trim() to remove the extra spaces.

Print the result.


*/

const mySentence = "    Hello     ";

console.log(mySentence.trim());

/*

42. Get a character

Create a variable called myWord containing a word.

Use .charAt() to print the first character.


*/

const myWord = "word";

console.log(myWord.charAt(0));

/*

43. Replace a word

Create a variable called sentence containing:

"I love cats"

Use .replace() to replace "cats" with "dogs".

Print the updated sentence.


*/

const sentence = "I love cats";

console.log(sentence.replace("cats", "dogs"));

/*

44. Check the beginning of a string

Create a variable called email containing an email address.

Use .startsWith() to check whether it starts with your chosen name.

Print the result.


*/

const email = "email@email.com";

console.log(email.startsWith("email"));

/*

45. Repeat a string

Create a variable called word containing a word.

Use .repeat() to print that word three times.


*/

const word = "word";

console.log(word.repeat(3));

/*

46. Number checker

Create a variable called number.

Check whether the number is:
- Positive
- Negative
- Zero

Print an appropriate message.


*/

const number = 10;

if (number > 0) {
  console.log("positive");
} else if (number < 0) {
  console.log("negative");
} else {
  console.log("zero");
}

/*

47. Grade checker

Create a variable called grade.

Check the grade:
- 90 or above: Print "Excellent"
- 70–89: Print "Good"
- 50–69: Print "Passed"
- Below 50: Print "Failed"


*/

/*

48. Password length

Create a variable called password.

Check whether the password contains at least 8 characters using .length.

Print:
- "Password is strong"
- "Password is too short"


*/

const password = 'password1234'

if (password.length >= 8) {
    console.log('great')
} else {
    console.log('not great')
}

/*

49. Weather activity

Create a variable called weather.

Check the weather:
- "sunny": Print "Go outside"
- "rainy": Print "Stay inside"
- "snowy": Print "Build a snowman"
- Anything else: Print "Unknown weather"


*/

/*

50. Compare three numbers

Create three variables containing different numbers.

Use conditionals to find and print the biggest number.


*/

const num1 = 1
const num2 = 2 
const num3 = 3

if (num1 > num2 && num1 > num3) {
  console.log('Number 1 is biggest')
} else if (num2 > num1 && num2> num3) {
  console.log('Number 2 is biggest')
} else {
  console.log('Number 3 is biggest')
}

/*

51. Division function

Create a function called divideNumbers.

It should:
- Accept two numbers.
- Return the first number divided by the second.
- Call the function and print the result.


*/

const divideNumbers = (num1, num2) => {
return num1 / num2
}

console.log(divideNumbers(1, 2))


/*

52. Even or odd function

Create a function called checkEven.

It should accept a number and return:
- "Even" if the number is even.
- "Odd" if the number is odd.

Hint: Use the % operator.


*/

/*

53. Full name function

Create a function called getFullName.

It should accept:
- firstName
- lastName

Return the full name using a template literal.

Call the function and print the result.


*/

/*

54. Calculate discount

Create a function called calculateDiscount.

It should accept a price.

If the price is 100 or more, return the price with a 10% discount.

Otherwise, return the original price.


*/

/*

55. Celsius to Fahrenheit

Create a function called convertTemperature.

It should accept a temperature in Celsius.

Convert it to Fahrenheit using this formula:

F = (C * 9/5) + 32

Return the result and print it.


*/

/*

56. Create an array of numbers

Create an array containing five different numbers.

Use a for loop to print every number in the array.


*/

/*

57. Find the last item

Create an array containing five different cities.

Print the last item using .length and its index.


*/

/*

58. Remove the first item

Create an array containing five fruits.

Use .shift() to remove the first fruit.

Print the updated array.


*/

/*

59. Add an item to the beginning

Create an array containing three names.

Use .unshift() to add another name to the beginning.

Print the updated array.


*/

/*

60. Find numbers greater than 10

Create an array containing at least six different numbers.

Use .filter() to create a new array containing only numbers greater than 10.

Print the new array.


*/

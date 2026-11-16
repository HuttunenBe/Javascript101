// 1. Check whether a person is at least 18 AND has a driving licence.

const age = 19;
const hasLicence = true;

console.log(age >= 18 && hasLicence === true);

// 2. Check whether a person can enter if they are at least 18 OR have a special permit.

const age1 = 17;
const specialPermit = false;

console.log(age1 >= 18 || specialPermit === true);

// 3. Use ! to reverse a boolean variable.

const value = true;
console.log(!value);

// 4. Check whether a number is greater than 0 AND less than 100.

const number = 10;

console.log(number > 0 && number < 100);

// 5. Check whether both a username and password are correct.

const password = "password";
const user = "user";

console.log(password === "password" && user === "user");

// 6. Check whether a person qualifies for a discount if they are a student OR over 65.

const student = true;
const age2 = 45;

console.log(student === true || age2 > 65);

// 7. Check whether a number is outside the range 10 to 20.

const num = 25;

console.log(num < 10 || num > 20);

// 8. Create isWeekend and isSunny booleans. Check whether both are true.

const isWeekend = true;
const isSunny = false;

console.log(isWeekend === true && isSunny === true);

// 9. Check whether a user is logged in AND is an administrator.

const logged = true;
const administrator = true;
console.log(logged === true && administrator === true);

// 10. Check whether delivery is free when the order is at least 50 OR the customer is a premium member.

const order = 20;
const premium = true;

console.log(order >= 50 || premium === true);

// 11. Use ! to check whether a shopping basket is not empty.

const shoppingBasket = ["apple", "banana"];

console.log(!shoppingBasket.length === 0);
console.log(!(shoppingBasket.length === 0)); // comparison happens first

// 12. Check whether a person's age is between 18 and 30 inclusive.

console.log(age >= 18 && age <= 30);

// 13. Check whether a number is both even AND positive.

const number2 = 20

console.log(number2 % 2 === 0 && number2 > 0)
console.log(number2 % 2 !== 0 && number2 > 0)

// 14. Check whether a user is logged in AND has verified their email.

const user2 = false
const verified = true

console.log(user2 === true && verified === true )

// 15. Check whether a day is Saturday OR Sunday.

const day = 'sunday'

console.log(day == 'sunday' || day == 'saturday')




// 17. Check whether a temperature is below 0 OR above 35.

const temperature = 35;
console.log(temperature < 0 || temperature > 35);


// 19. Check whether a user is not logged in OR their session has expired.

const loggedIn = true 
const expired = false

console.log(loggedIn === false || expired === true)

// 20. Create an eligibility check that combines at least three logical conditions.

const age3 = 22;
const hasTicket = true;
const vipMember = false;
const specialInvitation = true;

console.log(age3 >= 18 && hasTicket && (vipMember || specialInvitation));

// 16. Combine three conditions using parentheses.

console.log(condition1 && condition2 && (condition3 || condition4));

// 18. Check whether a username is not empty AND has at least four characters.

const username = 'user'
console.log(username !== '' && username.length >= 0)

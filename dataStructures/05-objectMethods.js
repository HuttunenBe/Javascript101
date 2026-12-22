// 21. Create an object called car with brand, model and year properties.

const car = {
  brand: "Toyota",
  model: "Unit",
  year: 1994,
};

// 22. Access the model property using bracket notation and store it in a variable.

const carModel = car["model"];
console.log(carModel);

// 23. Change the car's year property and print the updated object.

car.year = 2025;
car.brand = "Audi";
car.model = "xx";
console.log(car);

// 24. Check if the car object has a color property using the in operator.

console.log("color" in car);
console.log("brand" in car);
console.log("year" in car);

// 25. Add a color property to the car object only if it doesn't already exist.

car.color = "black";

if (!("color" in car)) {
  car.color = "blue";
}

// 26. Create an object called student with name and grades properties.

const student = {
    name: 'Helene',
    grade: [95, 45, 23]
}


// The grades property should contain an array of three numbers.

// 27. Print the student's second grade.

console.log(student(grade[1]))

// 28. Calculate and print the average of the student's grades using reduce().


// 29. Create an object called user with firstName, lastName and age.
// Add a method called introduce that returns a sentence using the object's properties.

// 30. Create an object called calculator with two numbers.
// Add methods called add, subtract, multiply and divide.

// 31. Create an object called rectangle with width and height.
// Add a method called getArea that returns width multiplied by height.

// 32. Create an object called counter with a count property set to 0.
// Add a method called increment that increases count by 1.

// 33. Create an object called bankAccount with balance set to 100.
// Add a deposit method that receives an amount and adds it to the balance.

// 34. Add a withdraw method to your bankAccount object.
// It should subtract an amount from the balance only if there is enough money.

// 35. Create an object containing a nested address object.
// Use Object.keys() to get the keys of the address object.

// 36. Create an object with three properties.
// Use Object.entries() and a for...of loop to print each key and value.

// 37. Create an object called settings with theme, language and notifications properties.
// Use Object.assign() to copy the object into a new object.

// 38. Create two objects with different properties.
// Use the spread operator (...) to combine them into a new object.

// 39. Create an object with name, age, email and password properties.
// Use destructuring to extract name and email into variables.

// 40. Create an array of three products.
// Each product should have name, price and inStock properties.
// Use filter() to create a new array containing only products that are in stock.
// Then use map() to print or return their names.

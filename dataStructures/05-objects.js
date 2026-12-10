// 1. Create an object called person with name, age and city properties.

const person = {
  name: "John",
  age: 43,
  city: "New York",
};

// 2. Print the name property from your person object using dot notation.

console.log(person.name);
console.log(person.age);
console.log(person.city);

// 3. Print the age property using bracket notation.

console.log(person["age"]);
console.log(person["name"]);
console.log(person["city"]);

// 4. Change the value of one property in an object.

person.age = 30;
console.log(person.age);

// 5. Add an email property to an existing object.

person.email = "test@test.com";
person.animal = "gorilla";
person.price = 999;

console.log(person);

// 6. Delete a property from an object using delete.

delete person.email;
delete person.animal;
delete person.price;

console.log(person.price);
console.log(person["animal"]);

// 7. Create a book object with title, author and pageCount properties.

const book = {
  title: "Name of book",
  author: "Anna Smith",
  pageCount: 320,
};

console.log(book.title);
console.log(book["author"]);

// 8. Create a product object with name, price and inStock properties.

const product = {
  name: "tv",
  price: 999,
  inStock: false,
};

console.log(product["inStock"]);

// 9. Create an object with a method called introduce that prints a greeting.

const person = {
  name: "Anna",

  introduce() {
    console.log("Hello I'm Anna");
  },
};

person.introduce();

// 10. Create an object method that returns the full name from firstName and lastName.

const person = {
  firstName: "John",
  lastName: "Wick",

  getFullName() {
    return person.firstName + " " + person.lastName;
  },
};

console.log(person.getFullName());

// 11. Use this inside an object method to access another property.

const person2 = {
  firstname: "John",
  lastname: "Wick",

  getFullName2() {
    return this.firstName + " " + this.lastname;
  },
};

console.log(person2(getFullName2()));

// 12. Create an object containing another object as a property.

const object = {
  firstname: "John",
  lastname: "Wick",
  age: 43,
  address: {
    city: "Helsinki",
    country: "Finland",
  },
};

console.log(person.address.city);

// 13. Create an object containing an array of favourite foods.

const favoriteFoods = {
  foods: ["pizza", "sushi", "hamburger"],
};

console.log(favoriteFoods.foods);
console.log(favoriteFoods(foods[0]));

// 14. Use Object.keys() to get an array of an object's keys.

const animal = {
  name: "capybara",
  age: 2,
  city: "Helsinki",
};

const keys = Object.keys(animal);

console.log(keys); // output ['name', 'age', 'city']
console.log(Object.keys(animal));

// 15. Use Object.values() to get an array of an object's values.

const values = Object.values(animal);
console.log(values); // output values
console.log(Object.values(animal));

// 16. Use Object.entries() to get an array of key-value pairs.

const entries = Object.entries(animal);
console.log(entries);
console.log(Object.entries(animal));

// 17. Use the in operator to check whether an object has a specific property.

console.log("name" in person);
console.log("price" in animal);
console.log("hat" in animal);
console.log("age" in animal);

// 18. Use Object.hasOwn() to check whether an object owns a property.

console.log(Object.hasOwn(animal, "name"));
console.log(Object.hasown(animal, "age"));

// 19. Loop through an object's properties using for...in.

// 20. Create an array of three user objects and print each user's name.

const users = [
  {
    name: "Anna",
    age: 22,
  },
  {
    name: "John",
    age: 67,
  },
  {
    name: "Hanna",
    age: 55,
  },
];

console.log()

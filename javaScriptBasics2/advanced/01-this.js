// 1. Create an object with a name property and a method that prints this.name.

const object = {
  name: "John",
  introduce: function () {
    console.log(this.name);
  },
};

object.introduce();

// 2. Create an object with a firstName property and a method that returns this.firstName.

person = {
  firstName: "John",
  introduceName() {
    return this.firstName;
  },
}(console.log(person.introduceName()));

// 3. Create an object with firstName and lastName properties. Use this to return the full name.

person2 = {
  firstName: "John",
  lastName: "Wick",
  fullName() {
    return this.firstName + this.lastName;
  },
};

console.log(person2(fullname()));

// 4. Create an object with an age property and a method that prints this.age.

person3 = {
  
}

// 5. Create an object with a city property and a method that prints "I live in [city]" using this.city.

// 6. Create an object with a name property and a method called introduce that prints "Hello, my name is [name]".

// 7. Create an object with a price property and a method that returns the price using this.price.

// 8. Create an object with a quantity and price property. Use this to return the total price.

// 9. Create an object with a name property and a method that changes the name using this.name.

// 10. Create an object with a counter property starting at 0. Create a method that increases the counter using this.counter.

// 11. Create an object with firstName and lastName. Create a method that returns both using this.

// 12. Create an object with a person property containing a name. Create a method that prints this.person.name.

// 13. Create an object with a product name and price. Create a method that returns "The product costs [price]".

// 14. Create an object with a balance property. Create a method that adds 50 to the balance using this.balance.

// 15. Create an object with a temperature property. Create a method that changes the temperature using this.temperature.

// 16. Create an object with a name property and a method that calls another method using this.

// 17. Create an object with a user property containing firstName and lastName. Use this to return the full name.

// 18. Create an object with a score property starting at 0. Create two methods: one to increase the score and one to print it.

// 19. Create an object with a bankAccount property containing a balance. Create a method that subtracts 20 using this.

// 20. Create an object with a name and age property. Create a method that returns "My name is [name] and I am [age] years old" using this.

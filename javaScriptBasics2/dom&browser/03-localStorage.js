// 1. Save your name in localStorage using setItem().

localStorage.setItem('name', 'Beniitta');

// 2. Read your saved name from localStorage using getItem().

const name = localStorage.getItem('name');
console.log(name);

// 3. Save your age as a string in localStorage and read it back.

localStorage.setItem('age', '32')
const age = localStorage.getItem('age')
console.log(age)

// 4. Remove one saved item using removeItem().

localStorage.removeItem('age')


// 5. Clear all localStorage items using clear().

localStorage.clear()


// 6. Save a favourite colour and display it on the page after reading it from localStorage.

localStorage.setItem('color', 'blue')


// 7. Save a number as a string and convert it back into a number when reading it.

localStorage.setItem('number', '42');
const number = parseInt(localStorage.getItem('number'));

// 8. Save an array of favourite foods by converting it to JSON first.

const foods = ['pizza', 'sushi', 'tacos'];
localStorage.setItem('foods', JSON.stringify(foods));

// 9. Read the saved foods array and convert it back using JSON.parse().



// 10. Save an object representing a user in localStorage using JSON.stringify().


// 11. Read a saved user object and display its name.


// 12. Create a counter that saves its value in localStorage whenever it changes.


// 13. Create a counter that loads its previous value from localStorage when the page opens.


// 14. Create a favourites list that saves an array of items in localStorage.


// 15. Add an item to a saved favourites array and update localStorage.


// 16. Remove an item from a saved favourites array and update localStorage.


// 17. Create a dark mode setting that saves 'dark' or 'light' in localStorage.


// 18. Load the saved theme when the page opens and apply the matching CSS class.


// 19. Create a small form that saves a username and displays the saved username after refreshing.


// 20. Create a simple to-do list where tasks are saved in localStorage and restored when the page loads.
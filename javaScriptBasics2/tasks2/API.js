// 1. Fetch users from https://jsonplaceholder.typicode.com/users.

fetch("");

// 2. Use .then() to convert the response into JSON.

fetch("").then((response) => response.json());

// 3. Display the fetched users in the console.

fetch("")
  .then((response) => response.json())
  .then((data) => console.log(data));

// 4. Fetch posts from https://jsonplaceholder.typicode.com/posts.

fetch("")
  .then((response) => response.json())
  .then((data) => console.log(data));

// 5. Display the first post in the console.

fetch("")
  .then((response) => response.json())
  .then((data) => console.log(data[0]));

// 6. Fetch users and display their names in the console.

fetch("")
  .then((response) => response.json())
  .then((data) => data.forEach((user) => console.log));

// 7. Fetch users and display their emails in the console.

fetch('')
    .then(response => response.json)
.then(data )

// 8. Fetch posts and display their titles in the console.



// 9. Fetch comments and display the first comment.

// 10. Fetch users using async/await instead of .then().

// 11. Fetch users and display their names inside the div.

// 12. Fetch users and display their names and emails.

// 13. Fetch posts and display their titles inside the div.

// 14. Fetch users and display each user's name inside an h2 element.

// 15. Fetch users and display their names as a list using map().

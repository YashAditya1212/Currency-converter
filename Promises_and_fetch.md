What are Promises?
A Promise is a JavaScript object that represents the eventual completion (or failure) of an asynchronous operation.
Think of it like ordering food online:

Pending: Order placed, waiting for delivery
Fulfilled: Food delivered successfully ✅
Rejected: Delivery failed ❌

Why do we need Promises?
JavaScript is single-threaded (does one thing at a time). But some tasks take time:

Fetching data from an API
Reading files
Database queries

Without Promises, your code would freeze waiting for these tasks. Promises let you say:

"Start this task, and when it's done, then do something with the result."


Promise Example:
```javascript
const myPromise = new Promise((resolve, reject) => {
  // Simulating an async operation (like API call)
  setTimeout(() => {
    const success = true;
    
    if (success) {
      resolve("Data fetched successfully!"); // ✅ Fulfilled
    } else {
      reject("Error occurred!"); // ❌ Rejected
    }
  }, 2000); // Wait 2 seconds
});

// Using the promise
myPromise
  .then((result) => {
    console.log(result); // "Data fetched successfully!"
  })
  .catch((error) => {
    console.log(error); // If rejected
  });
  ```

What is fetch()?
fetch() is a built-in JavaScript function that makes HTTP requests (like calling an API). It returns a Promise.
Basic Syntax:
```javascript
fetch(url)
  .then(response => response.json())  // Convert to JSON
  .then(data => console.log(data))    // Use the data
  .catch(error => console.log(error)) // Handle errors
```
Real Example: Fetching Data from an API:
```javascript
// Fetching weather data
fetch('https://api.github.com/users/yashaditya1212')
  .then((response) => {
    console.log(response); // Response object (not actual data yet)
    return response.json(); // Convert to JSON (also returns a Promise)
  })
  .then((data) => {
    console.log(data); // Actual data (user info)
    console.log(data.name); // Your GitHub name
  })
  .catch((error) => {
    console.log("Error:", error); // If network fails
  });
```
Breaking Down .then()
.then() is a method that runs when a Promise is fulfilled.
```javascript
fetch('https://api.example.com/data')
  .then((response) => {
    // This runs AFTER fetch completes
    return response.json(); // Returns another Promise
  })
  .then((data) => {
    // This runs AFTER json() completes
    console.log(data);
  });```


Chain of Promises:
`
fetch() → Returns Promise (resolves to response)
response.json() → Returns Promise (resolves to data)
Each .then() waits for the previous one`


Modern Way: async/await
Instead of chaining .then(), you can use async/await (cleaner syntax):
```javascript
async function fetchData() {
  try {
    const response = await fetch('https://api.github.com/users/yashaditya1212');
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log("Error:", error);
  }
}

fetchData();```

Same logic, but:

await pauses execution until Promise resolves
Looks like synchronous code (easier to read)
try/catch handles errors


Common Mistakes
❌ Forgetting to return in .then()
```javascript
fetch(url)
  .then((response) => {
    response.json(); // ❌ Not returned!
  })
  .then((data) => {
    console.log(data); // undefined
  });```
✅ Correct
```javascript
fetch(url)
  .then((response) => response.json()) // ✅ Returned
  .then((data) => console.log(data));```

Quick Reference:
Concept          |           What it does
                 |
Promise          |           Object representing async operation's result
fetch()          |           Makes HTTP requests, returns a Promise
.then()          |           Runs when Promise succeeds
.catch()         |           Runs when Promise fails
async/await      |           Modern syntax for handling Promises

Your Password Generator + Fetch Example
```javascript
// Example: Fetch random password from an API
async function getRandomPassword() {
  try {
    const response = await fetch('https://api.example.com/random-password');
    const data = await response.json();
    setPassword(data.password); // Update your state
  } catch (error) {
    console.log("Failed to fetch password:", error);
  }
}
```
Key Takeaway:
```java
Promise = "I'll do this task, wait for me"
fetch() = "Go get data from the internet"
.then() = "When done, do this next"
async/await = Same thing, cleaner code```
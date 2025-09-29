// 1. Create a module file called 'utils.js' that exports a function named 'greetUser' which takes a name parameter and returns "Hello, [name]!". 
// Then import and use this function in another file.
import { greetUser, DataFetcher } from "./utils.js"
greetUser("test")

// 2. Write a Promise that resolves after 2 seconds with the message "Task completed!". Use .then() to log the result to the console.
const task = new Promise((resolve) => {
  setTimeout(() => {
    resolve("Task completed!")
  }, 2000); 
});
task.then((message) => {
  console.log(message)
});

// 3. Create an async function called 'waitAndGreet' that uses setTimeout with a Promise to wait 1 second, then returns "Welcome!".
async function waitAndGreet() {
  await new Promise(resolve => setTimeout(resolve, 1000))
  console.log("Welcome");
}
waitAndGreet()

// 4. Write an async function that fetches user data from 'https://jsonplaceholder.typicode.com/users/1' and logs the user's name and email to the console.
async function fetchUserData(url="https://jsonplaceholder.typicode.com/users/1") {
    const response = await fetch(url)
    // console.log(response.status)
    if (response.status == 200){
        const result = await response.json()
        console.log(`username: ${result.username}`)
        console.log(`email: ${result.email}`)
    }
    else{
        console.log("An error occurred")
    }
}
fetchUserData()

// 5. Create a function that fetches the first 3 posts from 'https://jsonplaceholder.typicode.com/posts' and returns only their titles as an array.
async function getThreePosts(url='https://jsonplaceholder.typicode.com/posts') {
    const response = await fetch(url)
    if (response.status == 200){
        const result = await response.json()
        const [first, second, third] = result
        console.log(first.title)
        console.log(second.title)
        console.log(third.title)
    }
}
getThreePosts()

// 6. Create a simple timer function using Promise that counts from 1 to 3, logging each number after 1 second intervals.
function timerPromise(count){
  return new Promise(resolve =>{
    let current = 1;
    const intervalId = setInterval(() =>{
      console.log(current);
      if(current === count) {
        clearInterval(intervalId);
        resolve(); 
      }
      current++;
    }, 1000); 
  });
}
timerPromise(3)

// 7. Write a function that safely parses JSON data with try/catch. Test it with both valid JSON string '{"name": "Omar"}' and invalid JSON '{name: Omar}'.
async function safeParse(data){
    try{
        const user = JSON.parse(data)
        console.log(user.name)
    }
    catch(error){
        console.log(`An error occurred-> ${error}`)
    }
}
safeParse('{"name": "Omar"}')
safeParse('{name: Omar}')

// 8. Create an async function that fetches data from 'https://jsonplaceholder.typicode.com/users/1/todos', converts it to JSON, and returns the count of completed todos.
async function todos(url='https://jsonplaceholder.typicode.com/users/1/todos'){
    
    try{
        const response = await fetch(url)
        if(response.status == 200){
            let count = 0
            const todos = await response.json()
            console.log(todos)
            for(let i=0; i< todos.length; i++){
                if (todos[i].completed){
                    count += 1
                }
                // console.log(todos[i].completed)
            }
            console.log(`Completed todos: ${count}`)
        }
        else{
            console.log(`An error occurred!`)
        }
        }
    catch(error){
        console.log(`An error occurred-> ${error}`)
    }    
}
todos()

// 9. Build a simple module that exports a default class called 'DataFetcher' with a method 'getUser(id)' that fetches and returns user data from the JSONPlaceholder API.

const url="https://jsonplaceholder.typicode.com/users/1"
const fetcher = new DataFetcher(url)
fetcher.getUser(1)
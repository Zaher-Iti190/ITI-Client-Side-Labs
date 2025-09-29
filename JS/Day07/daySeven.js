// 1- Write a function that greets a user, using a default parameter for the name.
function greets(greeting, userName="Zaher"){
    console.log(`${greeting}, ${userName}`)
}

// 2- Write a function that calculates the total price with a default tax rate parameter.
function tax(amount, taxRate=0.4){
    let total = amount + amount*taxRate
    console.log(total)
}

// 3- Write a function that creates a user object, using a default role parameter.
function createUser(userName ,role="deafult user"){
    return user = {
        name: userName,
        role: role
    }
}
// 4- Write a function that multiplies any number of arguments using the rest operator.
function mul(...args){
    let result = 1;
    for (const num in args){
        result *= num
    }
    return result
}

// 5- Write a function that multiplies the first argument by the sum of all the rest using the rest operator.
function multV2(multiplier, ...multiplicant){
    let sum = multiplicant.reduce((acc, num) => {return acc+num},0)
    return multiplier*sum
}

// 6- Write a function that takes a variable number of strings and returns them as a single array using the rest operator.
function singleArr(...args){
    return args
}

// 7- Create a new array by combining two arrays using the spread operator.
const arr1 = [1,2,3]
const arr2 = [4,5,6]
const arr3 = [...arr1,...arr2]

// 8- Copy an array using the spread operator.
const oldArr = [1,2,3,4,5]
const newArr = [...oldArr]

// 9- Merge two objects into one using the spread operator.
const obj1 = {name:"Zaher", age:24}
const obj2 = {city:"Cairo", phone:123}
const obj3 = {...obj1, ...obj2}

// 10- Update a property in an object using the spread operator to create a new object.
const oldObj = {name:"Zaher", age:24}
const newObj = {...oldObj, age:24.5}

// 11- Destructure an array to get the first and second elements into variables.
const myArr = [4,5,6,8]
const [first, second] = [...myArr]

// 12- Destructure an array to get the first element and the rest into another array.
const anArr = [1,2,3,4,5]
const [firstOf, ...rest] = anArr

// 13- Destructure an object to extract two properties into variables.
const myObj = {
    name: "MZ",
    age: 24,
    contact:{
        email:"maredazaher@gmail.com",
        phone:"+20123456789"
    }
}

const {name, contact:{email}} = myObj

// 14- Destructure an object and rename the extracted properties.
const myOldObj = {
    name: "MZ",
    age: 24,
    contact:{
        email:"maredazaher@gmail.com",
        phone:"+20123456789"
    }
}

const {name:userName, contact:{email:myMail}} = myOldObj

// 15- Write a function that takes an object as a parameter and uses destructuring in the parameter list to extract specific properties.
function destObj(obj){
    let {neme, age} = obj
    return [name, age]
}

const [myName, myAge] = destObj({name:"MZ", age:25})
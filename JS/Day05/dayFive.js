
// 1. Predict (in comments) the output order of this code, then run to verify.
//    console.log(a());
//    var b = function(){ return 'B'; };
//    function a(){ return 'A'; }
//    console.log(b());
//    After verifying, explain (one short line) why a works before definition and b does not.

// ANSWER:
/*
  - Firstly: I thought first line would throw an error because function a() is called before its declaration.
  - After quick google search: I realized that function declarations are hoisted, so calling function a() in the first line would work fine. 
  - However, variable b is assigned a function expression, and only the declaration (var b) is hoisted (not the assignment itself). So calling b() before its assignment would throw an error.
  */


// 2. Rewrite a function declaration sum(a,b) into a function expression stored in a variable named add and confirm both produce same result for (3,4).

// regular function statement declaration
function sum(a, b){
    return a + b;
}

// function expression assigned to variable
var add = function(a, b){
    return a + b;
}

console.log(sum(3, 4)); // Output: 7
console.log(add(3, 4)); // Output: 7

// 3. Create a named function expression assigned to var factorial. Use the internal name ONLY for recursion. Log factorial(5). Show (comment) that the internal name is not global.
var fact = function factorial(n){
    if (n <= 1) {
        return 1;
    }
    return n * factorial(n - 1); // using internal function name for recursion
}
console.log(fact(5));
console.log(factorial(5)); // throw an error since 'factorial' is not defined ( can't see it in the global scope ).

// 4. Write a function showInfo that logs arguments.length and each argument. Call it with 0, then 2, then 5 arguments.
function showInfo(){
    console.log(arguments.length);
    for (let i=0; i< arguments.length; i++){
        console.log(arguments[i]);
    }
}
showInfo();    // Output: nothing
showInfo(1, 2); // Output: 1 2
showInfo(1, 2, 3, 4, 5); // Output: 1 2 3 4 5

// 5. Write a function mutate(x,y) that changes x and y inside and shows arguments[0] / arguments[1] before and after. Explain result in a comment.
function mutate(x,y){
    console.log("Before mutation:");
    console.log(arguments[0], arguments[1]); 
    // let x = x+5;    //  SyntaxError: Identifier 'x' has already been declared (because the use of let).
    // let y = y-5;
    x = x + 5;
    y = y - 5;
    console.log("After mutation:");
    console.log(arguments[0], arguments[1]); 
}

mutate(5, 5);  // Output: Before mutation: 5 5 After mutation: 10 0 
// Explanation: 
/*
   - x, y are the links to arguments[0], arguments[1].
   - So, printing arguments[0], arguments[1] before mutation shows x, y values.
   - mutating x, y (as long as they are not redeclared with let/const) will preserve arguments[0], arguments[1] links (so they get updated with new values).
*/

// 6. Implement sumAll() using only the arguments object (no arrays) to total all numeric arguments. Test sumAll(2,5,3) and sumAll().
function sumAll(){
    if (arguments.length === 0) return 0;
    let total = 0;
    for (let i=0; i<arguments.length; i++){
        total += arguments[i];
    }
    return total;
}
console.log(sumAll(1, 2, 3)); // Output: 6
console.log(sumAll()); // Output: 0
 
// 7.  Implement sumAll() using only the arguments object but with the Array method reduce.
function sumAll(){
    if (arguments.length === 0) return 0;
    let arr = Array.from(arguments); // google searched this method
    return arr.reduce(function(acc, val){
        return acc + val;
    }, 0);
}
console.log(sumAll(1, 2, 3)); // Output: 6
console.log(sumAll()); // Output: 0

// 8. Write describeValue that returns different strings based on number of args: 0 -> 'none', 1 -> 'one:'+val, 2 -> 'two:'+a+','+b else 'too many'.
function decribeValue(){
    if (arguments.length == 0) return 'none';
    if (arguments.length == 1) return `one: ${arguments[0]}`;
    if (arguments.length == 2) return `two: ${arguments[0]}, ${arguments[1]}`;
    return 'too many';
}
console.log(decribeValue()); // Output: none
console.log(decribeValue(9)); // Output: one: 9
console.log(decribeValue(0, 11)); // Output: two: 0, 11
console.log(decribeValue(11, 14, 7)); // Output: too many

// 9. Create an array funcs of three small anonymous functions that transform a number. Apply them in order to start = 10 (loop). Log final result.
let funcs = [
    function(n){ return n + 1; },
    function(n){ return n + 2; },
    function(n){ return n + 3; }
];
let start = 3;
for (let i=0; i<funcs.length; i++){
    start = funcs[i](start);
    console.log(start); // Output: 4 6 9
}   

// 10. Write makeMultiplier(factor) returning a function(n) that multiplies. Create double and triple; test with 7.
function makeMultiplier(factor){
    return function(n){
        return n * factor;
    }   
}

let double = makeMultiplier(2);
let triple = makeMultiplier(3); 
console.log(double(7)); // Output: 14
console.log(triple(7)); // Output: 21

// 11. Implement once(fn) runs fn only first time, returns its return value. Test with a function that logs and returns a string.
function once(fn){
    let flag = true;
    return function inner(){
        if (flag){
            flag = false;
            result = fn();
            return result;
        }
    }
}
let testOnce = once(function(){
    console.log("Called from inner!");
    return "Hello from once -> from inner" ;
});
console.log(testOnce()); // Output: Called from inner! Hello from once -> from inner
console.log(testOnce());

// 12. (Bonus) Modify once so subsequent calls return the FIRST result (like a memo of zero-arg function). Keep original version comment above for comparison.
function once(fn){
    let flag = true;
    let result; // to store the first result (only the return)
    return function inner(){
        if (flag){
            flag = false;
            result = fn();
            return result;
        }
        return result; // return the first stored result on subsequent calls
    }
}
let testOncee = once(function(){
    console.log("Called from inner!");
    return "Hello from once -> from inner" ;
});
console.log(testOncee()); // Output: Called from inner! Hello from once -> from inner
console.log(testOncee()); // Output: Hello from once -> from inner   

// 13. (Bonus) Implement makeCounter(start) that returns { inc: fn, dec: fn, value: fn }. State stays private. Demonstrate two independent counters.
// Closure (The idea behind is to have a private vriable to preserve the state )
function makeCounter(start){
    let count = start;
    return {
        inc: function(){
            count++;    
            return count;
        },
        dec: function(){
            count--;
            return count;
        },
        value: function(){
            return count;
        }
    }
}
let counter1 = makeCounter(5);
let counter2 = makeCounter(10);
console.log(counter1.inc()); // Output: 6
console.log(counter1.dec()); // Output: 5
console.log(counter1.value()); // Output: 5 

// 14. makeAdder(start) returns a function that adds its argument to internal total and returns current total each call. Demonstrate separate instances.
function makeAdder(start){
    let total = start; // internal total
    return function(addend) {
        total += addend;
        return total;
    };
}

let add1 = makeAdder(1);
let add2 = makeAdder(2);
console.log(add1(2));
console.log(add1(3));
console.log(add2(5));
console.log(add2(10));

// * 15. (Bonus) Implement memoize1(fn). Show it caches slowSquare(9) twice.
function memoize1(fn){
    let cache = {};
    return function(n){
        if (n in cache){
            return cache[n];
        } else {
            let result = fn(n);
            cache[n] = result;
            return result;
        }
    }
}
function slowSquare(n){
    for (let i = 0; i < 200; i++);
    return n * n;
}

let fastSquare = memoize1(slowSquare);
console.time("First call (not cached)");
console.log(fastSquare(9)); // Output: 81
console.timeEnd("First call (not cached)"); // 0.18505859375 ms
console.time("Second call (cached)");
console.log(fastSquare(9)); // Output: 81
console.timeEnd("Second call (cached)"); // 0.047119140625 ms


// * 16. (Bonus) Implement memoizeN(fn) that supports any number of primitive args by joining them with '|' as a key. Show with add3(a,b,c).
function memoizeN(fn){
    let cache = {};
    return function(){
        let key = Array.prototype.join.call(arguments, '|');
        if (key in cache){
            return cache[key];
        }   else {
            let result = fn.apply(null, arguments); // to pass all arguments to fn
            cache[key] = result;
            return result;
        }   
    }
}
function add3(a, b, c){
    for (let i = 0; i < 200; i++);
    return a + b + c;
}
let fastAdd3 = memoizeN(add3);
console.time("First call (not cached)");
console.log(fastAdd3(1, 2, 3));
console.timeEnd("First call (not cached)"); //  0.2001953125 ms
console.time("Second call (cached)");
console.log(fastAdd3(1, 2, 3));
console.timeEnd("Second call (cached)"); // 0.0380859375 ms

// 17. Make object user with name and method sayHi logging 'Hi NAME'. Call sayHi, then assign var f = user.sayHi; call f(). Explain (comment) output difference.
let user = {
    name: 'Zaher',
    sayHi: function(){
        console.log(`Hi ${this.name}`);
    }
};
user.sayHi(); // Output: Hi Zaher
var f = user.sayHi;
f(); // Output: Hi undefined (because there is no object before the dot `(obj.fun())`. so, this is not bound to user anymore.)


// 19. Create greeter.greet(greeting,sign). Use apply to invoke it on { name: 'Ali' } with 'Hello','!'.
    let greeter = {
        greet: function(greeting, sign) {
            console.log(`${greeting} ${this.name}${sign}`);
        }
    };
greeter.greet.apply({ name: 'Ali' }, ['Hello', '!']); // Output: Hello Ali!

// 20. Bind greet to { name:'Lara' } as greetLara (no preset greeting). Call with different greetings.
// let greetLara = greeter.greet.bind({ name: 'MZ' }, 'Hello'); // This is a preset greeting
let greetLara = greeter.greet.bind({ name: 'MZ' });
console.log(greetLara('Hi', '!'));
console.log(greetLara('Welcome', '!'));


// 21. Bind greet to produce a sayHello(obj) that always uses greeting 'Hello' but variable sign(!,*,!!,<#).
let sayHello = greeter.greet.bind({ name: 'MZ' }, 'Hello'); // preset greeting 'Hello' but variable sign
console.log(sayHello('#')); // Output: Hello MZ#
console.log(sayHello('!!')); // Output: Hello MZ!!

// 22. Use slice inside a function to convert its arguments(remember it is an array like) to a real array and log reversed copy without mutating original.
function reverseArgs(){
    let argsArray = Array.prototype.slice.call(arguments);

    let reversedArray = argsArray.slice().reverse();
    console.log(reversedArray);
}
reverseArgs(1, 2, 3, 4); // Output: [4, 3, 2, 1]
reverseArgs('a', 'b', 'c'); // Output: ['c', 'b', 'a']

// 23. Given arr = [5,2,11,7] find max WITHOUT loop using max(). Then show an alternative with a loop.
let arr = [5, 2, 11, 7];
console.log(`Using max: ${Math.max.apply(null, arr)}`); // Output: Using max: 11
// Alternative with a loop
let max = arr[0];
for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) { 
        max = arr[i];
    }
}
console.log(`Using loop: ${max}`); // Output: Using loop: 11

// 24. Demonstrate calling Math.max with individual numbers using call and explain why apply is better.
console.log(Math.max.call(null, 5, 2, 11, 7)); // Output: 11
// Explanation: apply takes an array of numbers directly, making it more convenient and cleaner when dealing with multiple values or data already in array form.


// 25. Convert string concatenation 'User: '+name+' Age: '+(age+1) into a template literal equivalent.
let name = 'Zaher';
let age = 24;
console.log(`Template literal form: \nUser: ${name} Age: ${age + 1}`);

// 26. Create a multi-line template with variables title and body and log it; show classical \n build version for contrast.
let title = 'Foundation Models';
let body = 'Let\'s read some SOTA foundation models papers.';
console.log(`${title}
${body}`);
console.log(`${title}\n${body}`);

// 27. Write a block with var i and let j inside if(true) and log both inside and outside. Comment which leaks.
if (true) {
    var i = 1;
    let j = 2;
    console.log(`Inside block: i = ${i}, j = ${j}`);
}
console.log(`Outside block: i = ${i}`);   // leaks because initialization with var is (function-scoped) not block-scoped.
// console.log(`Outside block: j = ${j}`); // Throws an error because j is initialized with let (block-scoped) and does not leak outside the if block.

// 28. Write code that tries to log x before let x = 5;.
console.log(x); // Throws ReferenceError: x is not defined
let x = 5;

// 29. Show that pushing to a const array works but reassigning it does not (comment error you would get if attempted—do not actually break execution).
const newArr = [1, 2, 3];
newArr.push(4);
console.log(newArr); // Output: [1, 2, 3, 4]
newArr = [5, 6, 7]; // Throws TypeError: Assignment to constant variable. (because reassignment is not allowed for const variables)

// 30. Rewrite a normal function square(n) { return n*n; } as arrow in three forms: full body, concise, inline in map over [1,2,3].
function square(n){return n * n;} // full body
let square = (n) => { return n * n; }; // concise body
let square = n => n * n; // inline body

// 31. Create object timer with count:0 and method startClassic using setInterval(function(){...}) and startArrow using setInterval(()=>{...}). Show difference in how this works (stop after a few increments using clearInterval).
const timer = {
    count: 0,
  
    startClassic: function () {
      // To track the interval is for later clearing
      const id = setInterval(function () {
        // this doesn't point to timer object, but to global object mostly (window)
        this.count++; 
        console.log("Classic:", this.count);
      }, 1000);
  
      setTimeout(() => clearInterval(id), 5000); 
    },
  
    startArrow: function () {
      const id = setInterval(() => {
        // arrow function inherits this from the enclosing context (timer object)
        this.count++; 
        console.log("Arrow:", this.count);
      }, 1000);
  
      setTimeout(() => clearInterval(id), 5000); 
    }
  };
    
timer.startClassic();
timer.startArrow();

/*
Classic: NaN
 Arrow: 1
Classic: NaN
 Arrow: 2
Classic: NaN
 Arrow: 3
Classic: NaN
 Arrow: 4
Classic: NaN
 Arrow: 5
*/

// 32. Write an arrow function that returns an object {v:10}. Show the need for parentheses.
const obj = () => { return { v: 10 }; }; // without parentheses 
const obj1 = () => ({ v: 10 }); // with parentheses
console.log(obj());  // Output: { v: 10 }
console.log(obj1()); // Output: { v: 10 }
// The parentheses are needed in the second version (obj1) to distinguish between a function body and an object literal. Without parentheses, the curly braces are interpreted as the start of a function body, not an object.

// 33. Give one example where arrow is a bad choice (e.g., method needing dynamic this).

// When a function requires arguments:
// If a function needs to access all arguments passed to it using the arguments keyword, this won't work in an arrow function.
    
const logArgs = () => {
    console.log(arguments); // ReferenceError: arguments is not defined
  };
  logArgs(1, 2, 3);

/*
const badChoice = () => {
    console.log(this);
};
badChoice(); // Output: global object (window in browsers) 
// I noticed that using function expressions with same implementation gives above output same result.

const badChoiceExpression = function() {
    console.log(this);
};
badChoiceExpression(); // Also, global object (window in browsers) , Is this because both are called in the global context?
*/


// 34. Start with function greet(name){ return 'Hi '+name+'!'; } Convert to arrow function using Const not let ya habeby :).

function greet(name){
    return 'Hi ' + name + '!';
}
const greet = (name) => 'Hi ' + name + '!';
console.log(greet('Zaher')); // Output: Hi Zaher!

// 35. Build pipeline functions: add2, times3, minus1 (all arrows). Write runPipeline(n, fnsArray) that loops through and applies each. Test runPipeline(5, [add2,times3,minus1]).
const add2 = n => n + 2;
const times3 = n => n * 3;
const minus1 = n => n - 1;

const runPipeline = (n, fnsArray) => {
    let res = n;
    for (let i = 0; i < fnsArray.length; i++) {
        res = fnsArray[i](res);
    }
    return res;
};

console.log(runPipeline(11, [add2, times3, minus1])); // Output: 38

// 36. (write answers BEFORE running):
//     var obj = { n: 1, inc: function(){ this.n++; return this.n; } };
//     var inc = obj.inc;
//     console.log(obj.inc()); 
//     console.log(inc()); 
//    Explain both lines.

//     var inc = obj.inc; // gets the function reference from obj and assign it to inc variable
//     console.log(obj.inc()); // Output: 2  where "this" inside function implementation refers to obj, so obj.n is incremented
//     console.log(inc()); // Output: NaN where "this" in this case refers to global object

// 37. Create many counters in a loop (e.g. 1000) and store them in an array. Comment on potential memory considerations of large closure arrays.
const counters = [];
for (let i = 0; i < 1000; i++) {
    counters[i] = function() { return i; };
}
console.log(counters[999]()); // Output: 999
// Memory considerations:
/* 
  - Multiple closures each holds its own captured variable(s).
  -Memory grows with the number of closures.

*/


// 38. Write safeFirst() that returns undefined if called with zero args else return array of the args.
const safeFirst = function(){
    if (arguments.length === 0) return undefined;
    let arr = [];
    for (let i = 0; i < arguments.length; i++) {
        arr.push(arguments[i]);
    }
    return arr;
}
console.log(safeFirst()); // Output: undefined
console.log(safeFirst(1, 2, 3)); // Output: [1, 2, 3]

// After reviewing, I believe the question meant to use arrow function 

const safeFirstArrow = arr => {
    if (!arr || arr.length === 0) return undefined;
    return arr;
};
console.log(safeFirstArrow()); // Output: undefined
console.log(safeFirstArrow([1, 2, 3])); // Output: [1, 2, 3]



// * 39. factory(namesArray) returns object with a counter function for each name (all independent). Example: var counters = factory(['a','b']); counters.a(); counters.b();
function factory(namesArray) {
    let obj = {};
    namesArray.forEach(name => {
        obj[name] = (function(){
            let count = 0;
            return function(){
                count++;
                return count;
            };
        })();
    });
    return obj;
}
var counters = factory(['a', 'b']);
console.log(counters.a()); // Output: 1
console.log(counters.a()); // Output: 2
console.log(counters.b()); // Output: 1
console.log(counters.b()); // Output: 2


// 40. Write 2 things that were new or tricky today (comment).

/*
 - Q12: was new to me, I had to think about how to store the first result and return it on subsequent calls.
   Since, I'm from python background, where decorators are common there to acheive such functionality
  
 - Q15: was the best example to understand memoization and closures 
 
 - Q16: was interesting to see how to create a unique key for multiple arguments using join method. 
   Thinking of creating unique keys depending on the cardinality of arguments, is it the best way? 

 - Q39: This question gave me a glimpse javascript power (modularity and chaining function as if lego pieces).
 
 - Overall, the lab was a good exercise to me to practice and understand:
   * Closures
   * Arrow vs regular functions scope of "this" and "arguments"
   * binding and the lego pieces 🤣 
   * Memoization  
 */
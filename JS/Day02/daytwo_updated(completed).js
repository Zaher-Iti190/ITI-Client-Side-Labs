// 1. Convert the string "258.90" to: (a) integer, (b) floating number. Store in two variables.


var str = "258.90";
var str_int = parseInt(str);
var str_float = parseFloat(str);

console.log(str_int);
console.log(str_float);

// 2. Format the number 7.45678 to exactly 2 decimal places (string) then convert it back to a number.

var numStr = "7.45678";
var num2deStr = parseFloat(numStr).toFixed(2);
var num2deNum = Number(num2deStr);
console.log(num2deNum);
console.log(num2deStr);

// 3. Check if the value 'abc' is NaN. Also show a case where isNaN returns false for a non-number.

isNaN("abc");   


// 4. Floating point: Show that (0.1 + 0.2) != 0.3. Produce a corrected decimal string with exactly 1 decimal place using toFixed.

console.log((0.1+0.2) != 0.3);
console.log((0.1+0.2).toFixed(1) != 0.3);

// 5. Write a function to safely parse a string that may contain trailing text (e.g. "120px") returning the integer part or null if it starts with non-digit.

function safelyParse(str){
    if (isNaN(parseInt(str))) return null
    else return parseInt(str)
};

safelyParse("123d")   
safelyParse("a123")

// 6. Implement isFiniteNumber(value) that returns true only for finite numeric values (reject numeric strings, Infinity, NaN, null, etc.) WITHOUT using Number.isFinite. Provide 4 passing and 4 failing test examples (comments).

function isFiniteNumber(value) {
    return typeof value === "number" && value !== Infinity && value !== -Infinity && !isNaN(value);
}

isFiniteNumber(12345);
isFiniteNumber(12345.123);
isFiniteNumber(5*8);
isFiniteNumber(100/2);

isFiniteNumber("12345");
isFiniteNumber("12345a");
isFiniteNumber(Infinity);
isFiniteNumber("askjaksd");

// 7. Remove leading and trailing spaces from the string "   hello world  ".

var str = "   hello world  ";
console.log(str.trim());

// 8. Get the substring "script" from "javascript" using two different methods (slice + substring).

var js ="javascript";
console.log("slice: " + js.slice(4,10));
console.log("slice(witout end): " + js.slice(4));

console.log("substring: " + js.substring(4,10));

// 9. Count how many times the letter 'a' appears in "Banana Mania" (case-insensitive).

console.log("Banana Mania".split("a").length - 1);

// 10. Write a function reverseString(s) without using array reverse (iterate backwards).

function reverseString(s){
    var reversedStr = '' 
    for (var i = s.length-1; i>=0; i--){
        reversedStr +=s[i];
    }
    return reversedStr;
};

console.log(reverseString("string"));

// 11. Write a function capitalizeWords(sentence) that turns "hello there friend" into "Hello There Friend".

function capitalizeWords(sentence){
    var splitted = sentence.split(" ");
    var res = "";
    for (const word of splitted){
        res += word.charAt(0).toUpperCase() + word.slice(1) + " ";
    }
    return res;
}

capitalizeWords("hello there friend");

// 12. Extract the domain (without protocol and path) from a URL string like "https://example.com/path/to/page" (result: example.com) using indexOf + slice.

console.log("https://example.com/path/to/page".split("//")[1].split("/")[0]);

// 13. Implement a simple substring search function naiveIndexOf(haystack, needle) that returns first index or -1 (do not call built-in indexOf inside the loop).

function naiveIndexOf(haystack, needle){
    if (needle === "") return 0; 

    for (var i = 0; i <= haystack.length - needle.length; i++) {
        var found = true;

        for (var j = 0; j < needle.length; j++) {
            if (haystack[i + j] !== needle[j]) {
                found = false;
                break;
            }
        }

        if (found) return i; 
    }

    return -1; 
}

console.log(naiveIndexOf("hello world", "world")); 
// 6
console.log(naiveIndexOf("hello world", "lo"));     
// 3

// 14. Buggy code: var s = 'hello'; if (s.toUpperCase = 'HELLO') { console.log('match'); }  // Fix and explain issue.

var s = 'hello';
if (s.toUpperCase() == 'HELLO'){
    console.log('match');
}

// There were multiple issues:
// 1- s.toUpperCase is a method not attribute, so, s.toUpperCase()
// 2- s.toUpperCase = 'HELLO' is assignement statement not equality check, so, s.toUpperCase() === 'HELLO'

// 15. Create an array of the numbers 1..5, then push 6 and unshift 0.

var arr = [1,2,3,4,5];
arr.push(6);
arr.unshift(0);
console.log(arr);
//  [0, 1, 2, 3, 4, 5, 6]

// 16. Remove the last element and store it. Remove the first element and store it.

arr.pop();
arr.shift(0);
console.log(arr);
//   [1, 2, 3, 4, 5]


// 17. Use slice to copy the first 3 elements of [10,20,30,40,50] into a new array.

var A = [10,20,30,40,50];
var newA = A.slice(0,3);
console.log(newA);
// [10, 20, 30]

// 18. Use splice on [1,2,3,4,5] to remove 3 and 4 and insert 'a','b'. Result should be [1,2,'a','b',5].

var a =  [1,2,3,4,5];
a.splice(2,2,"a","b");
console.log(a);
//  [1, 2, 'a', 'b', 5]

// 19. Demonstrate the difference between slice and splice on the same starting array (show original after each).

// splice is an in-place method which alter the object itself.
// slice on the other hand does not change the object itself rather create/return a new object.


// 20. Create a sparse array by assigning index 7 on a fresh [] then log length.

var newArr = [];
newArr[7] = "test";
console.log(newArr.length);
// (8) [empty × 7, 'test']

// 21. Write a function compact(array) that returns a new array without falsy values (manual loop, no filter).

function compact(array){
    var newArr = []
    for (const item of array){
        if ( item !== undefined && item !== null && item !== false && item !== 0 && item !== "" && !isNaN(item) ){
            newArr.push(item);
        }
    }
    return newArr;
}
console.log(compact([7, "test", "", false, 9]));
// [7, 9]

// 22. Implement a manual array clone deepClone1D(a) for a 1D array without using slice/concat .

function deepClone1D(a){
    var newa = []
    for (var i=0; i<a.length; i++){
        newa.push(a[i])
    }
    return newa;
}

var a = [1, 2, 3, 5];
var x = deepClone1D(a);
x[4] = "s";
console.log(x); 
// [1, 2, 3, 5, 's']
console.log(a); 
// [1, 2, 3, 5]


// 23. Map [1,2,3] to their squares using map.

[1,2,3].map(function(num){
    return Math.pow(num,2);
});

// 24. Filter [5,10,15,20] to keep values >= 12.

[5,10,15,20].filter(function(num){
    return num >= 12;
});

// 25. Reduce [2,4,6] to product.

[2,4,6].reduce(function(acc, num){
    return acc *= num;
});

// 26. Implement arraySum(a) using reduce; then implement arraySumLoop(a) using a for loop. Confirm outputs equal.

function arraySum(a){
    return a.reduce(function(acc,num){return acc += num});
};
console.log(arraySum([2,4,6]));

function arraySumLoop(a){
    var sum = 0;
    for (var i=0; i<a.length; i++){
        sum += a[i];
    }
    return sum;
}
console.log(arraySumLoop([2,4,6]));

// 27. Given ['Ali','Sara','Kareem'] produce ['A','S','K'] (first letters) without using map (use for loop).

var lst = ['Ali','Sara','Kareem'];
var res = [];
for (const word of lst){
    res.push(word.charAt(0));
}
console.log(res);

// 28. Implement unique(a) returning new array with duplicates removed (no ES6 Set). Complexity target: O(n^2) acceptable; comment how to improve.

function unique(a){
    var res = [];
    for (var i = 0; i < a.length; i++) {
        var seen = false;
        for (var j = 0; j < res.length; j++) {
            if (a[i] === res[j]) {
                seen = true;
                break;
            }
        }
        if (!seen) {
            res.push(a[i]);
        }
    }
    return res;
}
console.log(unique([1,2,2,3,4,5,3]));
// [1, 2, 3, 4, 5]


// 29. Flatten one level: flatten1([1,[2,3],[4],5]) => [1,2,3,4,5] without using concat inside a loop (manual pushing and detection of Array).

function flatten1(arr){
    var res = []
    for (var i=0; i<arr.length; i++){
        if (Array.isArray(arr[i])){
            for (var j=0; j<arr[i].length; j++){
                res.push(arr[i][j]);
            }
        }
        else{
            res.push(arr[i]);
        }
    }
    return res
}

console.log(flatten1([1,[2,3],[4],5]));

// 31. Create object person with name and age; add a new property city after creation.

var person = {
    name: "MZ",
    age: 24
};
person["city"] = "Cairo";
console.log(person);

// 32. Access a property via bracket notation with a dynamic key variable.

var prop = "city";
person[prop];


// 33. Write function countKeys(obj) returning number of own enumerable properties (use for-in).

function countKeys(obj){
    var num = 0;
    for (k in obj){
        num += 1;
    }
    return num;
}

countKeys(person);
//  3

// 39. List (as comments) 5 different values that coerce to false in ES5.

//  false, 0, null, nan, undefined

// 40. safeToBoolean(v): return true only if v is strictly true, 'true', 1, or '1'; else false.

function safeToBoolean(v){
    if (v === true || v ==='true'|| v == 1 || v == '1') return true;
    else return false; 
}

safeToBoolean(true)
// true
safeToBoolean('true')
// true
safeToBoolean(1)
// true
safeToBoolean('1')
// true
safeToBoolean(2121)
// false

// 41. Create a Date for Jan 1, 2025 00:00 local.

var localDate = new Date(2025, 0, 1, 0, 0);
console.log(localDate);

// 42. Get the current year from new Date().

new Date().getFullYear();

// 43. Write function daysBetween(d1, d2) returning whole day difference (ignore DST intricacies; ms/(1000*60*60*24)).

function daysBetween(d1, d2){
    var date1 = new Date(d1);
    var date2 = new Date(d2);

    var oneDayInMilliseconds = 1000 * 60 * 60 * 24;
    var diffInMilliseconds = date2.getTime() - date1.getTime();
    var diffInDays = Math.round(diffInMilliseconds / oneDayInMilliseconds);

    return diffInDays;
}
daysBetween("2025-08-21", "2025-12-01");
// 102

// 44. Generate a random integer 1..100.

parseInt(Math.random() * 100); 

// 45. Round 4.567 to nearest integer, round down, and round up (three results).

console.log(Math.round(4.567));
console.log(Math.ceil(4.567));
console.log(Math.floor(4.567));

// 46. randomIntArray(n, min, max): return array of length n with random ints (loop + push).

function randomIntArray(n, min, max){

    var arr = [];
    for (var i=0; i<n; i++){
        arr.push(parseInt(Math.random() * max/min));
    }
    return arr;
}

randomIntArray(5,1,10);
// [8, 1, 8, 1, 1]
randomIntArray(5,1,10);
// [9, 5, 2, 1, 3]


// 56. parsePriceList(str): Given "Apple:2.50;Orange:1.75;Banana:3" return object {Apple:2.5, Orange:1.75, Banana:3} (strings to numbers).

function parsePriceList(str) {
    var items = str.split(";")
    var obj = items.reduce((acc, word) => {
        var fruit = word.split(':')[0]; 
        var price = word.split(':')[1]; 
        acc[fruit] = parseFloat(price); 
        return acc;
      }, {});
      
    return obj;
    
}
console.log(parsePriceList("Apple:2.50;Orange:1.75;Banana:3"));
// {Apple: 2.5, Orange: 1.75, Banana: 3}

// 57. filterAndSortNumbers(mixedArray): keep only finite numbers then sort ascending (provide sample input and output). Use a numeric compare fn.

function filterAndSortNumbers(mixedArray){
    
    var numbers = [];
    for (var i = 0; i < mixedArray.length; i++) {
        var value = mixedArray[i];
        if (typeof value === "number" && isFinite(value)) {
            numbers.push(value);
        }
    }

    for (var i = 0; i < numbers.length - 1; i++) {
        for (var j = 0; j < numbers.length - 1 - i; j++) {
            if (numbers[j] > numbers[j + 1]) {
                var temp = numbers[j];
                numbers[j] = numbers[j + 1];
                numbers[j + 1] = temp;
            }
        }
    }

    return numbers;
}

console.log(filterAndSortNumbers([5, 2, 9, 1, 5, 6])); 
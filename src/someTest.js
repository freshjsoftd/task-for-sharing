'use strict';
/* let numb = 8899;
let strNumb = String(numb);
const arrStrNumb = strNumb.split('');
console.log(arrStrNumb);
let current = 0;
arrStrNumb.forEach((el) => {
    current += Number(el);
});
console.log(current);
if (current % 17 === 0) {
    console.log(current);
} else {
    console.log(`${numb} is a wrong number`);
} */
// banana array
/* const obj = {
    value: 42,
    getValue: function () {
        return this.value;
    },
    // getValue: () => {
    //     return this.value;
    // },
};

const getValue = obj.getValue;
console.log(getValue());
console.log(obj.getValue()); */

/* outer:
for (let i = 2; i <= 100; i++) {
    for (let j = 2; j <= Math.sqrt(i); j++) {
        if (i % j === 0) {
            continue outer;
        }
    }
    console.log(i);
} */

// function vs arrow function
/* 
// without constructor
function Sum(a, b){
    this.a = a;
    this.b = b;
    return this.a + this.b;
}

const arrowSum = (a, b) => a + b;

const summ = new Sum(10, 20)
console.log(summ)

// const arrowSumm = new arrowSum()

// without this
const obj30 = {
    a: 10,
    b: 20,
    say() {
        console.log(this.a + this.b)
    }
}

const obj40 = {
    a: 30,
    b: 40,
}

const obj50 = {
    a: 40,
    b: 50,
}

function showThis(){
    console.log(this)
}

// obj30.say.apply(obj40);

const boundShowThis = obj30.say.bind(obj50);

boundShowThis();

// showThis();

// new showThis();

showThis.call([1,2,3])
showThis.call(obj30)
 */
// Фазы обработки кода движком V8
// SyntaxErrors
/* let greeting = 'Hello'
console.log(greeting)

greeting = .'Hi' //SyntaxError: : Unexpected token '.' */
// Early errors in strict mode
/* console.log('Howday')

saySomething('Hello', 'Hi')

function saySomething(greeting, greeting){
    'use strict';
    console.log(greeting)
} */
// Hoisting
/* function saySomething(){
    let greeting = 'Hello'
    {
        greeting = 'Howday' //Here is error
        let greeting = 'Hi'

        console.log(greeting)
    }
}

saySomething() */
// Substitution substring another one substring
// Method #1
/* 
function replaceSubstring(str, subStr,replace){
    return str.split(subStr).join(replace)
}

let testString = 'Hi everybody everybody everybody'
let testSubStr = 'body'
let testReplacement = 'one'

console.log(replaceSubstring(testString, testSubStr, testReplacement)) 
 */
// Method #2
/* 
function replaceSubstring(str, subStr, replace) {
    let result = '';
    for (let i = 0; i < str.length; i++) {
        if (str.substring(i, i + subStr.length) === subStr) {
            result += replace;
            i += subStr.length - 1;
        } else {
            result += str[i];
        }
    }
    return result;
}

// let testString = 'Hi everybody everybody everybody';
// const testSubStr = 'body';
// const testReplacement = 'one';

console.log(replaceSubstring(testString, testSubStr, testReplacement));
 */
//  Карирование
/* 
function sum(n){
    console.log(n)
    return function (a) {
        return sum(a + n)
    }
}

// console.log(sum(5))
sum(5)(10)(12)(45)(100)
 */



// Create unique array from custom array
const fruits = ['kiwi', 'kiwi', 'apple', 'orange', 'banana', 'kiwi', 'orange', 'banana', 'melon']
// Var #1
/* 
const uniqueFruits = fruits.filter((fruit, i, arr) => {
    return arr.indexOf(fruit) === i
})

console.log(uniqueFruits)
 */

// Var #2

/* const uniqueFruits = Array.from(new Set(fruits).keys())

// or

const uniqueFruits2 = [...new Set(fruits)]

console.log(uniqueFruits)
console.log(uniqueFruits2)

// Replace some elements in array

const newFruits = fruits.join(',').replace(/kiwi/g, 'peach').split(',')

console.log(newFruits) */

// =========================
// Deep copy for object
/* 
const original = {
  name: "John",
  address: { city: "London" }
};

const copy = structuredClone(original);

const equalObj = original

copy.address.city = "Paris";

console.log(original.address.city);

console.log(original === copy)

console.log(original === equalObj)

function deepClone(obj) {
  if (obj === null || typeof obj !== "object") return obj;

  if (Array.isArray(obj)) {
    return obj.map(item => deepClone(item));
  }

  const copy = {};
  for (let key in obj) {
    copy[key] = deepClone(obj[key]);
  }

  return copy;
}

const newCopy = deepClone(original)

console.log(newCopy)

console.log(original === newCopy)
 */

// 

const user = {
    name: 'John',
    age: 25,
    address: {
        city: 'London',
        location: {
            long: {
                geo: 123
            }
        }
    }
}

const {address: {location: {long: geo}}} = user
console.log(geo)

// const mixObj = Object.assign(String, Number)

// console.log(mixObj)

const numbers = [1,2,3]
const strings = ['a', 'b', 'c', 'd']
let num = 1
numbers[10] = 11
console.log(numbers)
console.log(strings[(num += 1)])

// ==========================
const fruits5 = ['banana', 'apple', 'peanuts']

if(fruits5.indexOf('banana')){
    console.log('I eat banana')
}else {
    console.log('I don`t eat banana')
}

// console.log(ianBrav)
// console.log(window.ianBrav)
console.log(window)
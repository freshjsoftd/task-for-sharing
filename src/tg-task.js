'use strict'
// Arr push task
/* 
const arr1 = [1, 2, 3]
const arr2 = [...arr1]
const arr3 = arr1

arr1.push(4)
arr2.pop()

console.log(arr1)
console.log(arr2)
console.log(arr3) 
*/

// Alice or light
/* 
const user = {
    profile: {
        name: 'Alice',
    }
};

console.log(user.profile?.name ?? 'Unknown')
console.log(user.settings?.theme ?? 'light')
console.log(user.settings?.theme ?? null ?? 'default')
 */
// Async promise task #1
/* 
async function getData() {
    return await Promise.resolve('I do it!');
}

const data = getData();
console.log(data);
 */

// Class Person task
/* 
class Person{
  constructor(name){
    this.name = name
  }
}

const user = new Person('Bob');
console.log(typeof user)
 */
// checkAge task
/* 
function checkAge(age){
  if(age < 18){
    const message = 'Sorry, you\'re too young!' 
  }else{
    const message = 'You`re old enough!'
  }
  return message;
}

console.log(checkAge(21))
 */
// default parameters
/* 
function getConfig({host = 'localhost', port = 3000} = {}){
    return `${host}: ${port}`;
}

console.log(getConfig())
console.log(getConfig({host: 'example.com'}))
console.log(getConfig({port: 8080, host: 'test.com'}))
 */

// Modify Array
/* 
// debugger
const modArray = [1, 2, 3];

function modifyArray(arr) {
    arr.push(4);
    console.log(arr);
    arr = [10, 20];
    console.log(arr);
    arr.push(30);
    console.log(arr);
}

modifyArray(modArray);
console.log(modArray);

// [1, 2, 3, 4];
// [10, 20, 30];
// [1, 2, 3];
 */

// function with nums
/* 
function numbs(a, b){
  if(a > b) {
    console.log('a is bigger')
  }else{
    console.log('b is bigger')
  }
  return 
  a + b;
}

console.log(numbs(5, 3))
console.log(numbs(3, 5))
 */

// Каррирование
/* 
const add = (a) => (b) => (c) => {
    console.log(a, b, c);
    return a + b + c;
};

add(4)(5)(6)
 */

// Function double
/* 
const x = 5;

function double(x) {
  x = x * 2
}

double(x)
console.log(x)
console.log(double(x))
 */

// Closure with multiply
/* 
function multiply(a) {
    return function (b) {
        return a * b;
    };
}

const multByTwo = multiply(2);
const result = multByTwo(3);

console.log(result);
console.log(multByTwo);
 */

// Compare members
/* 
function compareMembers(person1, person2 = person){
  if(person1 !== person2){
    console.log('Not the same')
  }else{
    console.log('The same')
  }
}

const person = {name: 'Bill'}

compareMembers(person)
 */

// Random value
/* 
const randomValue = 21;

function getValue(){
  console.log(typeof randomValue)
  const randomValue = 'Hi everybody';
}

getValue()
 */
// arguments in strict mode
/* 
function test(a, b){
  arguments[0] = 100;
  for(let item of arguments){
    console.log(item)
  }
  console.log(a)
}

test(1, 2)
 */
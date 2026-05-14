'use strict';

// Data
let arr1 = ["1", "2", "3", "4", "5", "6", "7"];
let arr2 = ["a", "b", "c"];

function exchangeWith(arrOne, arrTwo) {
  arrOne.reverse();
  arrTwo.reverse();
  [arrOne, arrTwo] = [arrTwo, arrOne];
  return [arrOne, arrTwo];
} 

const result = exchangeWith(arr1, arr2);
console.log(result[0])
console.log(result[1])


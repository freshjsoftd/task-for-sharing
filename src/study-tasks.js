// Task#1 Password generator
// Password rules:
// Password must contain only digits and letters in uppercase or lowercase
// symbols numbers must be from 6 to 15
// ========================================================================
// Junior solution

    function passwordGen() {
    const lowerCase = 'abcdefghjiklmnopqrstuvwxyz';
    const upperCase = 'ABCDEFGHJIKLMNOPQRSTUVWXYZ';
    const numbers = '1234567890';
    const passwordArr = [];
    const randomLength = Math.floor(Math.random() * (15 - 6 + 1)) + 6;
    console.log(randomLength)
    const randomLowerCase = lowerCase[Math.floor(Math.random() * lowerCase.length)];
    const randomUpperCase = upperCase[Math.floor(Math.random() * upperCase.length)];
    const randomNumber = numbers[Math.floor(Math.random() * numbers.length)];
    passwordArr.push(randomLowerCase, randomUpperCase, randomNumber);
    for (let i = 3; i < randomLength; i++) {
        const someSymbols = lowerCase + upperCase + numbers;
        const randomSymbol =
            someSymbols[Math.floor(Math.random() * someSymbols.length)];
        passwordArr.push(randomSymbol);
    }
    return passwordArr.join('');
}

console.log(passwordGen()) 
console.log(passwordGen()) 
console.log(passwordGen()) 
console.log(passwordGen()) 

// ========================================================================
// Middle solution
/* 
    function passwordGen() {
    const lowerCase = 'abcdefghjiklmnopqrstuvwxyz';
    const upperCase = lowerCase.toUpperCase();
    const numbers = '1234567890';
    const someSymbols = lowerCase + upperCase + numbers;
    const passwordArr = new Array(getRandomInt(6, 15)).fill(null);
    const generatedPassword = passwordArr.map(
        () => someSymbols[getRandomInt(0, someSymbols.length)],
    );
    console.log(generatedPassword)
    const pass = generatedPassword.join('');
    if (
        checkPassword(pass, lowerCase) &&
        checkPassword(pass, upperCase) &&
        checkPassword(pass, numbers)
    ) {
        return pass;
    }
    return passwordGen();
}

function checkPassword(pass, source) {
    for (let i = 0; i < source.length; i++) {
        const char = source[i];
        if (pass.includes(char)) {
            return pass.includes(char);
        }
    }
    return false;
}

function getRandomInt(min = 0, max = 1) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

console.log(passwordGen())
 */
// ========================================================================
// Senior solution
/* 
const crypto = require('crypto'); //native module from Node.js

function passwordGen() {
    const pass = crypto
        .createHash('sha256')
        .update(Math.random().toString())
        .digest('base64')
        // .replace(/[+\/=]/g, '')
        .slice(0, getRandomInt(6, 20));

    if (/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[^\W_]{6,15}$/.test(pass)) {
        return pass;
    }
    return passwordGen();
}
function getRandomInt(min = 0, max = 1) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

console.log(passwordGen());
console.log(passwordGen());
console.log(passwordGen());
 */
// ========================================================================
// ========================================================================

// Task#2 Smile counter
// Rules for a smiling face:
// Every smile face must contain a valid pair of eyes. Valid eyes - ":" or ";"
// Every smile face must contain a valid smiling mouth - ")" or "D"
// Smile face can contain a nose between eyes and mouth. Valid nose "-" or "~"
// Nose is optional
// Examples of valid smiley faces ":)", ":D", ";~D", ":-)", ":~)".
// Examples of invalid smiley faces ";(", ":>", ";}", ":=D".
// =======================================================================
const faces = [';-)', ':>D', ':~D', 'll:-)', ';-}', ':D', ':-D'];
const correctFaces = [
    ':)',
    ';)',
    ':-)',
    ';-)',
    ':D',
    ';D',
    ':-D',
    ';-D',
    ':~D',
    ';~D',
    ';~)',
    ':~)',
];
// ========================================================================
// Junior solution
/* 
function countSmiles(arr) {
    const eyes = [':', ';'];
    const mouth = [')', 'D'];
    const noses = ['-', '~'];
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
        const face = arr[i];
        if (face.length >=4 || face.length <= 1) continue;
        else if (
            face.length === 2 &&
            eyes.includes(face[0]) &&
            mouth.includes(face[1])
        ) count +=1;
        else if (face.length === 3 &&
            eyes.includes(face[0]) &&
            noses.includes(face[1]) && 
            mouth.includes(face[2])) count +=1;
            
    }
    return count;
}

console.log(countSmiles(faces))
 */
// Midlle solution
/* 
function countSmiles(arr) {
    const eyes = [':', ';'];
    const mouth = [')', 'D'];
    const noses = ['-', '~'];
    return arr.filter((face) => {
        let faceLength = face.length;
        switch (faceLength) {
            case 2:
                return eyes.includes(face[0]) && mouth.includes(face[1]);
            case 3:
                return (
                    eyes.includes(face[0]) &&
                    noses.includes(face[1]) &&
                    mouth.includes(face[2])
                );
            default:
                return false;
        }}).length;
}

console.log(countSmiles(correctFaces));
 */
// Senior solution
/* 
function countSmiles(arr) {
    const regexp = /^[;:][~-]?[)D]$/;
    return arr.filter((face) => regexp.test(face)).length;
}

console.log(countSmiles(correctFaces));
 */
// ========================================================================
// Task#3 Numbers sequence checker
// Rules for a sequences:
// Return 0 if unodered [3,5,10,2,2,15,7]
// Return 1 if strictly increasing [3,5,10,15,20, 25]
// Return 2 if not decreasing [3,5,10,10,15,20,20]
// Return 3 if strictly decreasing [20,17,13,10,5,3]
// Return 4 if not increasing [20,17,17,10,5,5]
// Return 5 if constant [2,2,2,2,2,2]
// Junior solution
/* 
function seqCheck(arr) {
    if (arr.every((num) => num === arr[0])) return 5;
    if (arr.slice(1).every((num, i) => num > arr[i])) return 1;
    if (arr.slice(1).every((num, i) => num >= arr[i])) return 2;
    if (arr.slice(1).every((num, i) => num < arr[i])) return 3;
    if (arr.slice(1).every((num, i) => num <= arr[i])) return 4;
    return 0
}
console.log(seqCheck([3,5,10,15,20,25]))
 */
// Midlle solution
/* 
function seqCheck(arr=[]) {
    const signs = arr.slice(1).map((num, i) => Math.sign(num - arr[i]))
    const signsSet = new Set(signs)
    console.log(signs)
    console.log(signsSet)
    if((signsSet.size === 3) || (signsSet.size === 2 && !signsSet.has(0))) return 0;
    if(signsSet.size === 2) return signsSet.has(1) ? 2 : 4;
    if(signsSet.size === 1 && signsSet.has(0)) return 5;
    if(signsSet.size === 1) return signsSet.has(1) ? 1 : 3;
}
console.log(seqCheck([3,5,10,2,2,15,7]))
 */
// Senior solution
/* 
function seqCheck(arr=[]) {
    return mask[
        arr.slice(1).
        reduce((acc, num, i) => acc | (1 << Math.sign(num -arr[i]) + 1), 0)];
}

const mask = {
    0b010: 5,
    0b001: 3,
    0b100: 1,
    0b011: 4,
    0b110: 2,
    0b101: 0,
    0b111: 0
}


console.log(seqCheck([3,5,10,2,2,15,7]))
 */
// =====================================================
// Task#4 Nice-Naughty
// If Nice >= Naughty, child get present from Santa
// Test data (static)
const yearData = {
    January: {
        1: 'Nice',
        2: 'Naughty',
        3: 'Nice',
        4: 'Naughty',
        5: 'Nice',
        6: 'Nice',
        7: 'Naughty',
        8: 'Naughty',
        9: 'Nice',
        10: 'Naughty',
        11: 'Nice',
        12: 'Naughty',
        13: 'Nice',
        14: 'Nice',
        15: 'Naughty',
        16: 'Naughty',
        17: 'Nice',
        18: 'Naughty',
        19: 'Nice',
        20: 'Nice',
        21: 'Naughty',
        22: 'Naughty',
        23: 'Nice',
        24: 'Naughty',
        25: 'Nice',
        26: 'Naughty',
        27: 'Nice',
        28: 'Nice',
        29: 'Naughty',
        30: 'Nice',
        31: 'Naughty',
    },
    February: {
        1: 'Naughty',
        2: 'Nice',
        3: 'Naughty',
        4: 'Naughty',
        5: 'Naughty',
        6: 'Naughty',
        7: 'Nice',
        8: 'Naughty',
        9: 'Nice',
        10: 'Naughty',
        11: 'Nice',
        12: 'Naughty',
        13: 'Nice',
        14: 'Naughty',
        15: 'Nice',
        16: 'Nice',
        17: 'Naughty',
        18: 'Nice',
        19: 'Naughty',
        20: 'Nice',
        21: 'Naughty',
        22: 'Nice',
        23: 'Naughty',
        24: 'Nice',
        25: 'Naughty',
        26: 'Nice',
        27: 'Naughty',
        28: 'Nice',
    },
    March: {
        1: 'Naughty',
        2: 'Nice',
        3: 'Naughty',
        4: 'Nice',
        5: 'Nice',
        6: 'Naughty',
        7: 'Nice',
        8: 'Naughty',
        9: 'Nice',
        10: 'Naughty',
        11: 'Nice',
        12: 'Naughty',
        13: 'Nice',
        14: 'Nice',
        15: 'Naughty',
        16: 'Nice',
        17: 'Naughty',
        18: 'Nice',
        19: 'Naughty',
        20: 'Nice',
        21: 'Naughty',
        22: 'Nice',
        23: 'Naughty',
        24: 'Nice',
        25: 'Naughty',
        26: 'Nice',
        27: 'Naughty',
        28: 'Nice',
        29: 'Naughty',
        30: 'Nice',
        31: 'Naughty',
    },
    April: {
        1: 'Nice',
        2: 'Naughty',
        3: 'Nice',
        4: 'Naughty',
        5: 'Nice',
        6: 'Naughty',
        7: 'Nice',
        8: 'Naughty',
        9: 'Nice',
        10: 'Naughty',
        11: 'Nice',
        12: 'Naughty',
        13: 'Nice',
        14: 'Naughty',
        15: 'Nice',
        16: 'Naughty',
        17: 'Nice',
        18: 'Naughty',
        19: 'Nice',
        20: 'Naughty',
        21: 'Nice',
        22: 'Naughty',
        23: 'Nice',
        24: 'Naughty',
        25: 'Nice',
        26: 'Naughty',
        27: 'Nice',
        28: 'Naughty',
        29: 'Nice',
        30: 'Naughty',
    },
    May: {
        1: 'Naughty',
        2: 'Nice',
        3: 'Naughty',
        4: 'Nice',
        5: 'Naughty',
        6: 'Nice',
        7: 'Naughty',
        8: 'Nice',
        9: 'Naughty',
        10: 'Nice',
        11: 'Naughty',
        12: 'Nice',
        13: 'Naughty',
        14: 'Nice',
        15: 'Naughty',
        16: 'Nice',
        17: 'Naughty',
        18: 'Nice',
        19: 'Naughty',
        20: 'Nice',
        21: 'Naughty',
        22: 'Nice',
        23: 'Naughty',
        24: 'Nice',
        25: 'Naughty',
        26: 'Nice',
        27: 'Naughty',
        28: 'Nice',
        29: 'Naughty',
        30: 'Nice',
        31: 'Naughty',
    },
    June: {
        1: 'Nice',
        2: 'Naughty',
        3: 'Nice',
        4: 'Naughty',
        5: 'Nice',
        6: 'Naughty',
        7: 'Nice',
        8: 'Naughty',
        9: 'Nice',
        10: 'Naughty',
        11: 'Nice',
        12: 'Naughty',
        13: 'Nice',
        14: 'Naughty',
        15: 'Nice',
        16: 'Naughty',
        17: 'Nice',
        18: 'Naughty',
        19: 'Nice',
        20: 'Naughty',
        21: 'Nice',
        22: 'Naughty',
        23: 'Nice',
        24: 'Naughty',
        25: 'Nice',
        26: 'Naughty',
        27: 'Nice',
        28: 'Naughty',
        29: 'Nice',
        30: 'Naughty',
    },
    July: {
        1: 'Naughty',
        2: 'Nice',
        3: 'Naughty',
        4: 'Nice',
        5: 'Naughty',
        6: 'Nice',
        7: 'Naughty',
        8: 'Nice',
        9: 'Naughty',
        10: 'Nice',
        11: 'Naughty',
        12: 'Nice',
        13: 'Naughty',
        14: 'Nice',
        15: 'Naughty',
        16: 'Nice',
        17: 'Naughty',
        18: 'Nice',
        19: 'Naughty',
        20: 'Nice',
        21: 'Naughty',
        22: 'Nice',
        23: 'Naughty',
        24: 'Nice',
        25: 'Naughty',
        26: 'Nice',
        27: 'Naughty',
        28: 'Nice',
        29: 'Naughty',
        30: 'Nice',
        31: 'Naughty',
    },
    August: {
        1: 'Nice',
        2: 'Naughty',
        3: 'Nice',
        4: 'Naughty',
        5: 'Nice',
        6: 'Naughty',
        7: 'Nice',
        8: 'Naughty',
        9: 'Nice',
        10: 'Naughty',
        11: 'Nice',
        12: 'Naughty',
        13: 'Nice',
        14: 'Naughty',
        15: 'Nice',
        16: 'Naughty',
        17: 'Nice',
        18: 'Naughty',
        19: 'Nice',
        20: 'Naughty',
        21: 'Nice',
        22: 'Naughty',
        23: 'Nice',
        24: 'Naughty',
        25: 'Nice',
        26: 'Naughty',
        27: 'Nice',
        28: 'Naughty',
        29: 'Nice',
        30: 'Naughty',
        31: 'Nice',
    },
    September: {
        1: 'Naughty',
        2: 'Nice',
        3: 'Naughty',
        4: 'Nice',
        5: 'Naughty',
        6: 'Nice',
        7: 'Naughty',
        8: 'Nice',
        9: 'Naughty',
        10: 'Nice',
        11: 'Naughty',
        12: 'Nice',
        13: 'Naughty',
        14: 'Nice',
        15: 'Naughty',
        16: 'Nice',
        17: 'Naughty',
        18: 'Nice',
        19: 'Naughty',
        20: 'Nice',
        21: 'Naughty',
        22: 'Nice',
        23: 'Naughty',
        24: 'Nice',
        25: 'Naughty',
        26: 'Nice',
        27: 'Naughty',
        28: 'Nice',
        29: 'Naughty',
        30: 'Nice',
    },
    October: {
        1: 'Nice',
        2: 'Naughty',
        3: 'Nice',
        4: 'Naughty',
        5: 'Nice',
        6: 'Naughty',
        7: 'Nice',
        8: 'Naughty',
        9: 'Nice',
        10: 'Naughty',
        11: 'Nice',
        12: 'Naughty',
        13: 'Nice',
        14: 'Naughty',
        15: 'Nice',
        16: 'Naughty',
        17: 'Nice',
        18: 'Naughty',
        19: 'Nice',
        20: 'Naughty',
        21: 'Nice',
        22: 'Naughty',
        23: 'Nice',
        24: 'Naughty',
        25: 'Nice',
        26: 'Naughty',
        27: 'Nice',
        28: 'Naughty',
        29: 'Nice',
        30: 'Naughty',
        31: 'Nice',
    },
    November: {
        1: 'Naughty',
        2: 'Nice',
        3: 'Naughty',
        4: 'Nice',
        5: 'Naughty',
        6: 'Nice',
        7: 'Naughty',
        8: 'Nice',
        9: 'Naughty',
        10: 'Nice',
        11: 'Naughty',
        12: 'Nice',
        13: 'Naughty',
        14: 'Nice',
        15: 'Naughty',
        16: 'Nice',
        17: 'Naughty',
        18: 'Nice',
        19: 'Naughty',
        20: 'Nice',
        21: 'Naughty',
        22: 'Nice',
        23: 'Naughty',
        24: 'Nice',
        25: 'Naughty',
        26: 'Nice',
        27: 'Naughty',
        28: 'Nice',
        29: 'Naughty',
        30: 'Nice',
    },
    December: {
        1: 'Nice',
        2: 'Naughty',
        3: 'Nice',
        4: 'Naughty',
        5: 'Nice',
        6: 'Naughty',
        7: 'Nice',
        8: 'Naughty',
        9: 'Nice',
        10: 'Naughty',
        11: 'Nice',
        12: 'Naughty',
        13: 'Nice',
        14: 'Naughty',
        15: 'Nice',
        16: 'Naughty',
        17: 'Nice',
        18: 'Naughty',
        19: 'Nice',
        20: 'Naughty',
        21: 'Nice',
        22: 'Naughty',
        23: 'Nice',
        24: 'Naughty',
        25: 'Nice',
        26: 'Naughty',
        27: 'Nice',
        28: 'Naughty',
        29: 'Nice',
        30: 'Naughty',
        31: 'Nice',
    },
};
// Test data dynamic

function generateYearObject() {
  const months = {
    January: 31,
    February: 28,
    March: 31,
    April: 30,
    May: 31,
    June: 30,
    July: 31,
    August: 31,
    September: 30,
    October: 31,
    November: 30,
    December: 31,
  };

  const result = {};

  // Generate random choise
  const getRandomValue = () => (Math.random() < 0.5 ? "Naughty" : "Nice");

  for (const [month, days] of Object.entries(months)) {
    result[month] = {};
    for (let day = 1; day <= days; day++) {
      result[month][String(day)] = getRandomValue();
    }
  }

  return result;
}

const yearDynamicData = generateYearObject();
// console.log(yearDynamicData);
// Junior solution
// =================================
/* 
function checkBehavior(data){
    let nice = 0;
    let naughty = 0;
    for(const month in data){
        const monthData = data[month];
        for(const day in monthData){
            const result = monthData[day];
            if(result === 'Nice') nice++;
            else if(result === 'Naughty') naughty++;
        }
    }
    return nice >= naughty ? 'Nice' : 'Naughty'
}
 */
// Middle solution
// =================================
/* 
function checkBehavior(data) {
    let nice = 0;
    let naughty = 0;
    const month = Object.keys(data);
    for (let i = 0; i < month.length; i++) {
        const monthData = data[month[i]];
        const monthValues = Object.values(monthData);
        nice += monthValues.filter(
            (value) => value === 'Nice'
        ).length
        naughty += monthValues.filter(
            (value) => value === 'Naughty'
        ).length
    }
    return nice >= naughty ? 'Nice' : 'Naughty'
}
 */
// Senior solution
// =================================

function checkBehavior(data) {
    return JSON.stringify(data)
        .match(/Nice|Naughty/g)
        .reduce((acc, str) => acc + (str === 'Nice' ? 1 : -1), 0) >= 0
        ? 'Nice'
        : 'Naughty';
}

console.log(checkBehavior(generateYearObject()))
console.log(checkBehavior(yearData))

// =================================
// Task #5 Summ min of nested arrays
// Data
const arrayOfArrays = [
    [3, 5, 10, 8],
    [10, 40, 15, 30],
    [20, 140, 60, 93],
]

// Junior solution
const sumOfMin1 = (arr) => {
    const mins = [];
    for (let i = 0; i < arr.length; i++) {
        const nestedArray = arr[i];
        const min = Math.min(...nestedArray);
        mins.push(min);
    }

    let result = 0;
    for (let j = 0; j < mins.length; j++) {
        result += mins[j];
    }
    return result;
}

console.log(sumOfMin1(arrayOfArrays))

// Middle solution
const sumOfMin2 = (arr) => {
    const mins = arr.map((nestedArray) => nestedArray.sort((a, b) => a - b)[0]);
    return mins.reduce((acc, num) => acc + num);
}

console.log(sumOfMin2(arrayOfArrays))
// Senior solution
const sumOfMin3 = (arr) => arr.reduce((acc, nestedArray) => acc + Math.min(...nestedArray), 0);

console.log(sumOfMin3(arrayOfArrays))
// =================================
// Task #6 Flip and cut first symbol, again
// Нужно перевернуть строку, зафиксировать 1-й символ
// а остальные перевернуть и снова орезать 1-й символ и зафиксировать его и т.д.
// Например: Javascript
// Результат: tJpaivracs

// Junior solution
function flipNum(n){
    let result = '';
    let remaining = n;
    for(let i = 0; i < n.length; i++){
        remaining = remaining.split('').reverse().join('');
        result += remaining[0];
        remaining = remaining.slice(1);     
    }
    return result;
}

console.log(flipNum('Javascript'))

// Middle solution
const flipNum2 = (n) => {
    let result = '';
    for(let left = 0; left < n.length / 2; left++){
        const right = n.length - left -1;
        result += n[right];
        if(left !== right){
            result += n[left];
        }
    }
    return result;
}

console.log(flipNum2('Javascript'))

// Senior solution

const flipNum3 = (n) => 
    n.length < 2 ? n : n.slice(-1) + n[0] + flipNum3(n.slice(1, -1));


console.log(flipNum3('Javascript'))
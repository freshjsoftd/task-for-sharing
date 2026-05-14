'use strict';

// Data
const symbols = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const checkSum = (str) => {
    const regExp = /^(?: .*$|.*[a-z!?@%#&*()\[\]].*|.* )$/;
    if (regExp.test(str)) {
        return 0;
    }
    if (str.length === 1) {
        return symbols.indexOf(str);
    }
    return str
        .split('')
        .reduce(
            (acc, curr, index) => acc + symbols.indexOf(curr) * (index + 1),
            0,
        );
};

console.log(checkSum('MID CENTRAL'));

'use strict';
/* 
    QuickSum
    Вычисление контрольной суммы для строки
    1.  Если строка содержит строчные буквы, спецсимволы или пробелы 
        в начале/конце → возвращается 0
    2.  Если строка содержит один сивол - возвращается его
        позиция в исходной таблице.
    3.  Во всех остальных случаях для каждого символа строки его 
        позиция в исходной таблице умножается на порядковый номер
        в строке и возврашается сумма этих значений
*/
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

'use strict';

const animals = [
    {
        name: 'Cat',
        legsNumber: 4,
    },
    {
        name: 'Dog',
        legsNumber: 4,
    },
    {
        name: 'Eagle',
        legsNumber: 2,
    },
    {
        name: 'Sparrow',
        legsNumber: 2,
    },
    {
        name: 'Octopus',
        legsNumber: 8,
    },
    {
        name: 'Centipede',
        legsNumber: 40,
    },
    {
        name: 'Spider',
        legsNumber: 6,
    },
    {
        name: 'Human',
        legsNumber: 2,
    },
];

// Sort animals by legs numbers and names
const sortAnimals = (array) => {
    if (array.length === 0) return array;
    const arr = Array.from(array);
    return arr.sort((a, b) => {
        if (a.legsNumber === b.legsNumber) return a.name.localeCompare(b.name);
        return b.legsNumber - a.legsNumber;
    });
};

console.log(animals);
console.log(sortAnimals(animals));
console.log(sortAnimals([]));
console.log(animals);


// Node REPL

// type coercion
// strict equality

// Rule1: always use const per defauly unless it needs to change, then use let

// const is constant in the assignment

const luckyNumber = 4;

console.log(luckyNumber);

// JS Data types
// String, Boolean, Number, BigInt Object, Symbol, null, undefined

const person = /*Object.freeze */ {
    //key-value pair
    name: "Andreas"
}

person.name = "Gustav"

person.age = 2039438;

console.log(person);

const people = [];

people.push("Victor");

console.log(people);

people.push(person);

console.log(people);

// ASI (Automatic semicolon insertion)
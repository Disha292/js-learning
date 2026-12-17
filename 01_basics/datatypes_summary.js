// PRIMITIVE DATATYPES
// 7 types : String , Number, BigInt, Boolean, null, Symbol, undefined
// JS is dynamic type language


const score = 100;
const scoreValue = 93.4;
const isLoggedIn = false;
const temperature = null;
let userEmail; // undefined
let name = "Disha";
const id = Symbol('123');
const anotherId = Symbol('123');

console.log(id === anotherId);

const bigNumber = 1234567890198098970809n;

// REFERENCE TYPE || NON PRIMITIVE TYPE
// 3 types : Arrays , Objects, Functions

const heros = ["Shaktiman", "Nagraaj", "Doga"];

let myObj = {
    name: "satyam",
    age: 24,
}

const myFunction = function(){
    console.log("Hello World!");
    
}

console.log(typeof(myFunction));
console.log(typeof(temperature));
console.log(typeof(bigNumber));
console.log(typeof(heros));
console.log(typeof(id));

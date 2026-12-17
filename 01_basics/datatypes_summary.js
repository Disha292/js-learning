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


// ++++++++++++++++++++++++++++++MEMORIES+++++++++++++++++++++++++++++++++

// Stack Memory and Heap Memory

// Stack memory is used in primitive datatypes
// It gives a copy of the variable


// Heap memory is used in non primitive datatypes
// It gives the reference of the variable that means original value

let myYoutubeName = "Baby Vriyu";

let anotherName = myYoutubeName;
anotherName = "Nira Makeovers";

console.log(myYoutubeName);
console.log(anotherName);

let userOne = {
    email : "user@google.com",
    upi : "user@ybl",
}

let userTwo = userOne;

userTwo.email = "disha@google.com";

console.log(userOne.email);
console.log(userTwo.email);



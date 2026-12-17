let score = undefined;

console.log(typeof score);
console.log(typeof(score));

let valueInNumber = Number(score);
console.log(typeof(valueInNumber));
console.log(valueInNumber); //NOT a NUMBER

// NOTES
// 33 => 33
// 33abc => NAN but typeof Nan is number only
// null => 0
// undefined => NAN
// boolean => 0 or 1
// string => NAN

let isLoggedIn = 1;

let booleanIsLoggedIn = Boolean(isLoggedIn);
console.log(typeof(booleanIsLoggedIn));
console.log(booleanIsLoggedIn);

// 1 => true; 0 => false;
// "" => false
// "satyam" => true

let someNumber = 33;

let stringNumber = String(someNumber);
console.log(typeof(stringNumber)); // string datatype
console.log(stringNumber); // give number 33


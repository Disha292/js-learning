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

// *****************************OPERATIONS*******************************

let value = 3;
let negVal = -value;
console.log(negVal);

console.log(2+2);
console.log(2-2);
console.log(2*2);
console.log(2**3);
console.log(2/3);
console.log(2%3);

let str1 = "satyam";
let str2 = " disha";

let str3 = str1 + str2;
console.log(str3);

console.log(1 + "2"); // 12
console.log("1" + 2); //12
console.log("1" + 2 + 2); //122
console.log(1 + 2 + "2"); //32

console.log((3 + 4) * 5 % 3); // Not recommended without proper paranthesis.

console.log(+true);
console.log(+"");
// Both are not recommended

let num1 , num2 , num3;

num1 = num2 = num3 = 2 + 2; //not recommended, decrease readability
 console.log(num2);

 let gameCounter = 100;
 gameCounter++;
 ++gameCounter;
 console.log(gameCounter);
 
const name = "Satyam";
const repoCount = 50;
console.log(name + " " + repoCount + " Value"); // bad syntax for concat

console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);


// ANOTHER WAY TO DECLARE STRING

const gameName = new String('Satyam-Singh-com')
console.log(gameName[0]);
console.log(gameName.__proto__);

console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt('2'));
console.log(gameName.indexOf('t'));

const newString = gameName.substring(-11, 4)
console.log(newString);

const anotherString = gameName.slice(-11, 4)
console.log(anotherString);

const newStringOne = "     Satyam         ";
console.log(newStringOne);
console.log(newStringOne.trim());


const url = "https://satyam.com/satyam%20singh"

console.log(url.replace('%20', '-'));

console.log(url.includes('satyam'));

console.log(gameName.split('-'));


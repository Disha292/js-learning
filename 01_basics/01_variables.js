const accountId = 29030209;
let accountEmail = "dishap292@gmail.com";
var accountPassword = "12345"; //prefer not to use var, because of issue in block scope.
accountCity = "Noida";
let accountState;

// accountId = 2; //chnging the constant variable is not allowed
console.log(accountId);

accountEmail = "dp292@gmail.com";
accountPassword = "67890";
accountCity = "Delhi";

console.table([accountId, accountEmail, accountPassword, accountCity, accountState]);
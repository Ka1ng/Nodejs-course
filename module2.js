const obj = require("./module1");
const {myName, myAge} = require("./module1"); // Object Destructuring
console.log(obj.myName, obj.myAge)
console.log(myName, myAge)
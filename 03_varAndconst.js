//var datatype values can be changed in the code shows no error
//const datatype value is fixed and cannot be changed shows typeerror

console.log("Var type");
var a=10;
console.log(a);
a=20;  //value of a is changed
console.log(a);
a=30;
console.log(a);

console.log("const type");
const b=10;
console.log(b);
b=19;   //TypeError: Assignment to constant variable. shoes this error
console.log(b)

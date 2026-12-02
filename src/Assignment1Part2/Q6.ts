let value1: any = 10;
let value2: any = "10";
console.log(value1 == value2);   // true
console.log(value1 === value2);  // false
console.log(value1 != value2);   // false
console.log(value1 !== value2);  // true
let num1: number = 10;
let num2: number = 20;
console.log(num1 > num2);   // false
console.log(num1 < num2);   // true
console.log(num1 >= 10);    // true
console.log(num2 <= 20);    // true
// The == operator compares values after allowing type conversion. The === operator compares both value and type. Strict equality === is normally preferred.

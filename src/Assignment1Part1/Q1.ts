// a. 
// var can be reassigned and has function scope. 
// let can be reassigned and has block scope. 
// const has block scope and cannot be reassigned after it is given a value.

// b and c. Employee variables:
let employeeName: string = "Zayd";
let age: number = 25;
let salary: number = 35000;
let department: string = "QA";
let isEmployed: boolean = true;
console.log(employeeName, age, salary, department, isEmployed);

// d. A let variable can be changed, but a const variable cannot be reassigned.
let employeeAge: number = 25;
employeeAge = 26; // Allowed
const companyName: string = "ABC Ltd";
// companyName = "XYZ Ltd"; // Error: const cannot be reassigned

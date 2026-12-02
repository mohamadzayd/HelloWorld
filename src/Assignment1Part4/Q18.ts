let employees: string[] = ["Zayd", "John", "Sarah", "Kevin", "Emma"];
// 1. Print all employee names
employees.forEach((employee: string) => console.log(employee));
// 2. Add two new names
employees.push("David", "Sophia");
// 3. Remove the last employee
employees.pop();
// 4. Print the total number of employees
console.log("Total employees:", employees.length);
// 5. Check whether a particular employee exists
let employeeToFind: string = "Sarah";
console.log(employees.includes(employeeToFind));

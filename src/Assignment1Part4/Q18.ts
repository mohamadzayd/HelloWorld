let employees: string[] = ["Zayd", "John", "Sarah", "Kevin", "Emma"];

// 1. Print all emp name
employees.forEach((employee: string) => console.log(employee));

// 2. Add 2 new names
employees.push("David", "Sophia");

// 3. Remove last employee
employees.pop();

// 4. Print total No of emp
console.log("Total employees:", employees.length);

// 5. Check if employee exists
let employeeToFind: string = "Sarah";
console.log(employees.includes(employeeToFind));

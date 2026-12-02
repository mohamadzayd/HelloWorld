type Employee = {
    employeeId: number;
    name: string;
    department: string;
    salary: number;
};
let employees: Employee[] = [
    { employeeId: 101, name: "John", department: "QA", salary: 30000 },
    { employeeId: 102, name: "Sarah", department: "Development", salary: 45000 },
    { employeeId: 103, name: "Kevin", department: "QA", salary: 35000 },
    { employeeId: 104, name: "Emma", department: "HR", salary: 28000 },
    { employeeId: 105, name: "David", department: "Development", salary: 50000 }
];
// 1. Print all employee names
employees.forEach((employee: Employee) => console.log(employee.name));
// 2. Employees earning more than 30,000
let highSalaryEmployees: Employee[] = employees.filter(
    (employee: Employee) => employee.salary > 30000
);
console.log(highSalaryEmployees);
// 3. Employees in the QA department
let qaEmployees: Employee[] = employees.filter(
    (employee: Employee) => employee.department === "QA"
);
console.log(qaEmployees);
// 4. Total salary
let totalSalary: number = 0;
for (let employee of employees) {
    totalSalary += employee.salary;
}
console.log("Total salary:", totalSalary); // 188000
// 5. Employee with the highest salary
let highestPaidEmployee: Employee = employees[0];
for (let employee of employees) {
    if (employee.salary > highestPaidEmployee.salary) {
        highestPaidEmployee = employee;
    }
}
console.log("Highest-paid employee:", highestPaidEmployee);

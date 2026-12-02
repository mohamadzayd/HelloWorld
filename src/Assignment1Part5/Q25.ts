function printEmployee(
    name: string,
    department: string,
    designation?: string
): void {
    console.log("Name:", name);
    console.log("Department:", department);
    if (designation !== undefined) {
        console.log("Designation:", designation);
    }
}
printEmployee("Zayd", "QA");
printEmployee("Sarah", "Development", "Software Engineer");

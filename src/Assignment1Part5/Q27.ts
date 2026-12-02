let student: {
    studentId: number;
    name: string;
    age: number;
    marks: number;
    passed: boolean;
} = {
    studentId: 101,
    name: "Zayd",
    age: 22,
    marks: 75,
    passed: true
};
console.log(student.studentId);
console.log(student.name);
console.log(student.age);
console.log(student.marks);
console.log(student.passed);
student.marks = 85;
student.passed = student.marks >= 50;
console.log("Updated marks:", student.marks);

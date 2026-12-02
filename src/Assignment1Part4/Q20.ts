let marks: number[] = [70, 85, 90, 65, 45, 95];
let total: number = 0;
let passed: number = 0;
let failed: number = 0;
let passingMarks: number[] = [];
for (let mark of marks) {
    total += mark;
    if (mark >= 50) {
        passed++;
        passingMarks.push(mark);
    } else {
        failed++;
    }
}
let average: number = total / marks.length;
console.log("Total:", total);               // 450
console.log("Average:", average);           // 75
console.log("Passed:", passed);             // 5
console.log("Failed:", failed);             // 1
console.log("Passing marks:", passingMarks);

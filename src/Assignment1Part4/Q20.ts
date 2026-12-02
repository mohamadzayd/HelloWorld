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
    } 
    else {
        failed++;
    }
}

let average: number = total / marks.length;

console.log("Total:", total);               
console.log("Average:", average);           
console.log("Passed:", passed);             
console.log("Failed:", failed);             
console.log("Passing marks:", passingMarks);

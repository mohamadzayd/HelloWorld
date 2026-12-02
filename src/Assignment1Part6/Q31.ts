let numbers: number[] = [10, 50, 20, 40, 50, 30];
let largest: number | undefined;
let secondLargest: number | undefined;

for (let number of numbers) {
    if (largest === undefined || number > largest) {
        secondLargest = largest;
        largest = number;
    } 
    else if (
        number !== largest &&
        (secondLargest === undefined || number > secondLargest)
    ) {
        secondLargest = number;
    }
}
if (secondLargest === undefined) {
    console.log("No second-largest distinct value");
} 
else {
    console.log("Second largest:", secondLargest); // 40
}

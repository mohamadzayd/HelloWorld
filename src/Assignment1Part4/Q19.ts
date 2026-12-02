let numbers: number[] = [10, 45, 2, 89, 34, 7, 100, 23];
let largest: number = numbers[0];
let smallest: number = numbers[0];

for (let number of numbers) {
    if (number > largest) {
        largest = number;
    }
    
    if (number < smallest) {
        smallest = number;
    }
}

console.log("Largest:", largest);   // 100
console.log("Smallest:", smallest); // 2

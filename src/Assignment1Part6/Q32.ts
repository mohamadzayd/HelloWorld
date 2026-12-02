let numbers: number[] = [1, 2, 2, 3, 4, 4, 5, 5, 6];
let uniqueNumbers: number[] = [];

for (let number of numbers) {
    if (!uniqueNumbers.includes(number)) {
        uniqueNumbers.push(number);
    }
}

console.log(uniqueNumbers); // [1, 2, 3, 4, 5, 6]

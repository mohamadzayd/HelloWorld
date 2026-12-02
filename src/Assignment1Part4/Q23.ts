let numbers: number[] = [1, 2, 3, 4, 2, 5, 3, 6, 1];
let seen: number[] = [];
let duplicates: number[] = [];

for (let number of numbers) {
    if (seen.includes(number)) {
        if (!duplicates.includes(number)) {
            duplicates.push(number);
        }
    } 
    else {
        seen.push(number);
    }
}

console.log("Duplicates:", duplicates); // [2, 3, 1]

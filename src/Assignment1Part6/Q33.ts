let text: string = "automation";
let frequency: { [key: string]: number } = {};

for (let character of text.toLowerCase()) {
    if (character === " ") {
        continue;
    }

    if (frequency[character] !== undefined) {
        frequency[character]++;
    } 
    else {
        frequency[character] = 1;
    }
}

for (let character in frequency) {
    console.log(`${character}: ${frequency[character]}`);
}
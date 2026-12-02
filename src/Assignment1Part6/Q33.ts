let text: string = "automation";
let frequency: { [key: string]: number } = {};
for (let character of text.toLowerCase()) {
    if (character === " ") {
        continue;
    }
    if (frequency[character] !== undefined) {
        frequency[character]++;
    } else {
        frequency[character] = 1;
    }
}
for (let character in frequency) {
    console.log(`${character}: ${frequency[character]}`);
}
// For automation, the counts are: a = 2, u = 1, t = 2, o = 2, m = 1, i = 1, and n = 1.

let text: string = "Automation";
let vowelCount: number = 0;
for (let character of text.toLowerCase()) {
    if (
        character === "a" || character === "e" ||
        character === "i" || character === "o" ||
        character === "u"
    ) {
        vowelCount++;
    }
}
console.log("Number of vowels:", vowelCount); // 6

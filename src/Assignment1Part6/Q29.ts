let text: string = "Madam";
let normalizedText: string = text.toLowerCase();
let reversedText: string = "";
for (let i: number = normalizedText.length - 1; i >= 0; i--) {
    reversedText += normalizedText[i];
}
if (normalizedText === reversedText) {
    console.log("Palindrome");
} else {
    console.log("Not a palindrome");
}
// This solution treats uppercase and lowercase letters as equivalent by using toLowerCase().

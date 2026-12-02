let num1: number = 25;
let num2: number = 70;
let num3: number = 40;
let largest: number;

if (num1 >= num2 && num1 >= num3) {
    largest = num1;
} 
else if (num2 >= num1 && num2 >= num3) {
    largest = num2;
} 
else {
    largest = num3;
}

console.log("Largest number:", largest);

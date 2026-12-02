let number: number = 5;
let factorial: number = 1;

if (number < 0) {
    console.log("Factorial is not defined for negative numbers");
} 
else {
    for (let i: number = 1; i <= number; i++) {
        factorial *= i;
    }
    
    console.log("Factorial:", factorial); // 120
}

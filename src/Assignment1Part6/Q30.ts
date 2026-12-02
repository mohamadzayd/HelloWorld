let number: number = 17;
let isPrime: boolean = true;

if (number <= 1) {
    isPrime = false;
} 
else {
    for (let i: number = 2; i <= Math.sqrt(number); i++) {
        if (number % i === 0) {
            isPrime = false;
            break;
        }
    }
}

if (isPrime) {
    console.log(`${number} is prime`);
} 
else {
    console.log(`${number} is not prime`);
}

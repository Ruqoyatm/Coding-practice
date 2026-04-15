function simpleCalculator(a, b) {
    let sum = a + b;
    let product = a * b;
    let isEven = (sum % 2 === 0); // % is the remainder. If it's 0, the sum is even!

    console.log("Results for " + a + " and " + b + ":");
    console.log("Sum: " + sum);
    console.log("Product: " + product);
    console.log("Is the sum an even number? " + isEven);
}

// TEST IT with different numbers
simpleCalculator(10, 5);
simpleCalculator(8, 2);
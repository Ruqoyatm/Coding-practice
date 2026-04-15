// Coercion: JavaScript automatically changing types to make math/logic work.

// 1. Addition with a String
let shipName = "Stellar Voyager";
console.log(shipName + 5); 
// StellarVoyager5

// 2. Math with a Boolean (The "true is 1" rule)
let currentFuel = 2;
let enginesOn = 3;
console.log(currentFuel + enginesOn); 
// 

// 3. Division with Strings
console.log("300" / "10"); 
// 30

// 4. Loose vs Strict Equality
console.log(true == 1);  // true
console.log(true === 1); // true cuz if js sees math with boolean it change the true to 1

// 5. The "NaN" Case
console.log(shipName - 10); 
// Not a number
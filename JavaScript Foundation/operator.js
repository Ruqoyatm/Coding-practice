//  Write expressions using arithmetic, comparison & logical operators
let shipWeight = 5000;
let cargoWeight = 2000;
let fuelLevel = 100; 

// 1. Arithmetic (+): Calculating the total
// We add the two weights together.
let totalWeight = shipWeight + cargoWeight;
// totalWeight is now 7000

// 2. Comparison (<=): Checking against the 7000 limit
// We check if the weight is safe. It results in true or false.
let isLightEnough = totalWeight <= 7000;
// isLightEnough is true (because 7000 is equal to 7000)

// 3. Logical (The Decision Step)
// We use && (AND) to make sure BOTH conditions are met.
let readyToLaunch = isLightEnough && fuelLevel > 75;
// It checks: (true) && (100 > 75 is true)
// So readyToLaunch is true!

console.log("Mission Status: " + readyToLaunch);
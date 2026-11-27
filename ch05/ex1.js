const planGB = 10;
const usedGB = 8.5;
const percentUsed = (usedGB / planGB) * 100;
if (percentUsed > 100) {
  console.log("You're over your limit. Extra charges apply.");
} else if (percentUsed >= 80) {
  console.log(`Heads up: you've used ${percentUsed}% of your data.`);
} else {
  console.log("You're fine.");
}

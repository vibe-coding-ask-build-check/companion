let money = 1000;
const growthRate = 0.07;
let years = 0;
while (money < 2000) {
  money = money * (1 + growthRate);
  years = years + 1;
}
console.log(`Doubled in ${years} years: $${money.toFixed(2)}`);

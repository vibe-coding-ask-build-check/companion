let cardBalance = 900;
const payment = 150;
let months = 0;
while (cardBalance > 0) {
  cardBalance = cardBalance - payment;
  months = months + 1;
}
console.log(`Paid off in ${months} months.`);

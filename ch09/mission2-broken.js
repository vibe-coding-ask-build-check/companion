function splitBill(total, people) {
  return total / people;
}
const share = splitBil(90, 3);
console.log(`Each person pays $${share.toFixed(2)}`);

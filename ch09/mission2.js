function splitBill(total, people) {
  return total / people;
}
const share = splitBill(90, 3);
console.log(`Each person pays $${share.toFixed(2)}`);

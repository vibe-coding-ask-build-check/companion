function splitBill(total, people, tipPercent = 18) {
  return (total + total * tipPercent / 100) / people;
}
console.log(splitBill(100, 2).toFixed(2));
console.log(splitBill(100, 2, 25).toFixed(2));

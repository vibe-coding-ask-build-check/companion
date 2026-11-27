function splitBill(total, people, tipPercent) {
  return (total + total * tipPercent / 100) / people;
}
console.log(splitBill(84, 4, 20));
console.log(splitBill(84, 0, 20));
console.log(splitBill(-84, 4, 20));
console.log(splitBill("abc", 4, 20));
console.log(splitBill("84", 4, 20));
console.log(splitBill(84, 2.5, 20));

function splitBill(total, people, tipPercent) {
  const tip = total * tipPercent / 100;
  const grandTotal = total + tip;
  const each = grandTotal / people;
  return each;
}

const dinner = splitBill(84, 4, 20);
console.log(`Dinner: $${dinner.toFixed(2)} each`);
console.log(`Brunch: $${splitBill(120, 3, 15).toFixed(2)} each`);

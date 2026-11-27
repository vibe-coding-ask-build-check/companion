function check(label, actual, expected) {
  if (actual === expected) {
    console.log(`✅ ${label}`);
  } else {
    console.log(`❌ ${label}: expected ${expected}, got ${actual}`);
  }
}
function splitBill(total, people, tipPercent) {
  return (total + total * tipPercent / 100) / people;
}
check("normal dinner", splitBill(84, 4, 20), 25.2);
check("uneven split rounds to cents", splitBill(100, 3, 0), 33.33);
check("zero people", splitBill(84, 0, 20), "People must be a whole number, 1 or more.");

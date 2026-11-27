// Splits a bill (plus tip) evenly between people.
// Returns the amount each person pays, or an error message if the inputs don't make sense.
function splitBill(total, people, tipPercent) {
  total = Number(total);
  people = Number(people);
  tipPercent = Number(tipPercent);

  if (Number.isNaN(total) || Number.isNaN(people) || Number.isNaN(tipPercent)) {
    return "Please enter numbers only.";
  }
  if (total <= 0) {
    return "The bill must be more than $0.";
  }
  if (people < 1 || !Number.isInteger(people)) {
    return "People must be a whole number, 1 or more.";
  }
  if (tipPercent < 0 || tipPercent > 100) {
    return "Tip must be between 0% and 100%.";
  }

  const grandTotal = total + total * tipPercent / 100;
  return Math.round((grandTotal / people) * 100) / 100;
}

console.log(splitBill(84, 4, 20));
console.log(splitBill(84, 0, 20));
console.log(splitBill(-84, 4, 20));
console.log(splitBill("abc", 4, 20));
console.log(splitBill("84", 4, 20));
console.log(splitBill(84, 2.5, 20));
console.log(splitBill(100, 3, 0));

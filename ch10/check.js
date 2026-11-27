// A tiny tester: compares what you got with what you expected.
function check(label, actual, expected) {
  if (actual === expected) {
    console.log(`✅ ${label}`);
  } else {
    console.log(`❌ ${label}: expected ${expected}, got ${actual}`);
  }
}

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

check("normal dinner", splitBill(84, 4, 20), 25.2);
check("no tip", splitBill(100, 4, 0), 25);
check("uneven split rounds to cents", splitBill(100, 3, 0), 33.33);
check("text from a form", splitBill("84", "4", "20"), 25.2);
check("zero people", splitBill(84, 0, 20), "People must be a whole number, 1 or more.");
check("negative bill", splitBill(-84, 4, 20), "The bill must be more than $0.");
check("letters", splitBill("abc", 4, 20), "Please enter numbers only.");
check("silly tip", splitBill(84, 4, 500), "Tip must be between 0% and 100%.");

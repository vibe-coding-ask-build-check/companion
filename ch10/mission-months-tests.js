function check(label, actual, expected) {
  if (actual === expected) {
    console.log(`✅ ${label}`);
  } else {
    console.log(`❌ ${label}: expected ${expected}, got ${actual}`);
  }
}

// Hardened version: refuses inputs that would loop forever
function monthsToGoal(goal, perMonth) {
  if (perMonth <= 0) {
    return "Saving amount must be more than $0.";
  }
  let saved = 0;
  let months = 0;
  while (saved < goal) {
    saved = saved + perMonth;
    months = months + 1;
  }
  return months;
}

check("normal goal", monthsToGoal(1500, 200), 8);
check("exact fit", monthsToGoal(1000, 250), 4);
check("one big month", monthsToGoal(1500, 1500), 1);
check("goal already met", monthsToGoal(0, 200), 0);
check("saving nothing", monthsToGoal(100, 0), "Saving amount must be more than $0.");
check("saving negative", monthsToGoal(100, -50), "Saving amount must be more than $0.");

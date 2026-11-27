function check(label, actual, expected) {
  if (actual === expected) {
    console.log(`✅ ${label}`);
  } else {
    console.log(`❌ ${label}: expected ${expected}, got ${actual}`);
  }
}

const hourlyRate = 18.50;
const shifts = [];

// Adds a shift, refusing hours that don't make sense
function addShift(day, hours) {
  hours = Number(hours);
  if (Number.isNaN(hours) || hours <= 0 || hours > 24) {
    return `Hours for ${day} must be more than 0 and no more than 24.`;
  }
  shifts.push({ day: day, hours: hours });
  return `Added ${hours} hours on ${day}.`;
}

function totalHours() {
  let total = 0;
  for (const shift of shifts) {
    total = total + shift.hours;
  }
  return total;
}

function weeklyPay() {
  return Math.round(totalHours() * hourlyRate * 100) / 100;
}

console.log(addShift("Monday", 6));
console.log(addShift("Wednesday", "8"));
console.log(addShift("Saturday", 4.5));
console.log(addShift("Sunday", -3));
console.log(addShift("Friday", "lots"));
console.log(`Total: ${totalHours()} hours, $${weeklyPay().toFixed(2)}`);

check("total hours", totalHours(), 18.5);
check("weekly pay", weeklyPay(), 342.25);

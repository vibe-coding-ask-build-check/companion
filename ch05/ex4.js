// Change this to any date you were paid (year, month - 1, day)
const knownPayday = new Date(2026, 0, 9); // Friday, January 9, 2026

const today = new Date();
today.setHours(0, 0, 0, 0);

let next = new Date(knownPayday);
while (next < today) {
  next.setDate(next.getDate() + 14);
}

const daysLeft = Math.round((next - today) / (1000 * 60 * 60 * 24));
console.log(`Next payday: ${next.toDateString()}`);
console.log(`Days to go: ${daysLeft}`);

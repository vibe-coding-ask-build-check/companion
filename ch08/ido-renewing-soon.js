// Returns how many days until a given day of the month comes round again.
// "today" is passed in so the function can be tested with any date.
function daysUntil(dayOfMonth, today) {
  const start = new Date(today);
  start.setHours(0, 0, 0, 0);
  let next = new Date(start.getFullYear(), start.getMonth(), dayOfMonth);
  if (next < start) {
    next = new Date(start.getFullYear(), start.getMonth() + 1, dayOfMonth);
  }
  return Math.round((next - start) / (1000 * 60 * 60 * 24));
}

const subscriptions = [
  { name: "Music app", price: 11.99, renewsOn: 3 },
  { name: "Streaming service", price: 16.49, renewsOn: 12 },
  { name: "Gym", price: 29.99, renewsOn: 1 },
  { name: "Cloud storage", price: 2.99, renewsOn: 20 }
];

// Test date: November 29, 2026 (month numbers start at 0, so 10 = November)
const today = new Date(2026, 10, 29);

for (const sub of subscriptions) {
  const days = daysUntil(sub.renewsOn, today);
  const warning = days <= 3 ? "  <-- renews soon!" : "";
  console.log(`${sub.name}: renews in ${days} days${warning}`);
}

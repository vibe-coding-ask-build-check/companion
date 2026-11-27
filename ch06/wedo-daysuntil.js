function daysUntil(dayOfMonth) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let next = new Date(today.getFullYear(), today.getMonth(), dayOfMonth);
  if (next < today) {
    next = new Date(today.getFullYear(), today.getMonth() + 1, dayOfMonth);
  }
  return Math.round((next - today) / (1000 * 60 * 60 * 24));
}

console.log(`Payday in ${daysUntil(15)} days`);
console.log(`Rent due in ${daysUntil(1)} days`);
console.log(`Phone bill in ${daysUntil(22)} days`);

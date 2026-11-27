function grossPay(rate, hours) {
  return rate * hours;
}
function afterDeductions(amount) {
  return amount * 0.8; // made-up 20% deductions
}
function leftAfterRent(rate, hours, weeklyRent) {
  const takeHome = afterDeductions(grossPay(rate, hours));
  return takeHome - weeklyRent;
}
console.log(`Left after rent: $${leftAfterRent(18.5, 32, 185).toFixed(2)}`);

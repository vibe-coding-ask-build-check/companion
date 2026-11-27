function yearlyPay(hourlyRate, hoursPerWeek = 40) {
  return hourlyRate * hoursPerWeek * 52;
}
console.log(yearlyPay(20));
console.log(yearlyPay(20, 25));

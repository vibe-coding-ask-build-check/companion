const hourlyRate = 18.50;
let hoursThisWeek = 32;
const deductionRate = 0.20; // a made-up 20% for practice, not real tax advice

let grossPay = hourlyRate * hoursThisWeek;
let takeHome = grossPay * (1 - deductionRate);

console.log(`Gross pay: $${grossPay.toFixed(2)}`);
console.log(`Take-home (estimate): $${takeHome.toFixed(2)}`);

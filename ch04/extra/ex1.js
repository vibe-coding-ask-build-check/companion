const hourlyRate = 18.50;
let hoursThisWeek = 40;
const deductionRate = 0.20;
let grossPay = hourlyRate * hoursThisWeek;
let takeHome = grossPay * (1 - deductionRate);
console.log(`Gross pay: $${grossPay.toFixed(2)}`);
console.log(`Take-home (estimate): $${takeHome.toFixed(2)}`);

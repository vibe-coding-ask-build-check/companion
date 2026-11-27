const prices = [11.99, 16.49, 29.99];
const total = prices.reduce((runningTotal, price) => runningTotal + price, 0);
console.log(total.toFixed(2));

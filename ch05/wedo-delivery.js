const orderTotal = 28.50;
const hour = 23;
let deliveryFee = 4.99;

if (orderTotal >= 35) {
  deliveryFee = 0;
}
if (hour >= 22) {
  deliveryFee = deliveryFee + 2;
}
console.log(`Delivery fee: $${deliveryFee.toFixed(2)}`);

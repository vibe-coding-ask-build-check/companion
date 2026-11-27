// Adds up the prices of every subscription that costs less than the limit.
function totalUnderLimit(subscriptions, priceLimit) {
  let total = 0;
  for (const sub of subscriptions) {
    if (sub.price < priceLimit) {
      total = total + sub.price;
    }
  }
  return total;
}

const subscriptions = [
  { name: "Music app", price: 11.99 },
  { name: "Gym", price: 29.99 },
  { name: "Cloud storage", price: 2.99 }
];
console.log(totalUnderLimit(subscriptions, 15));

const subscriptions = [
  { name: "Music app", price: 11.99, renewsOn: 3 },
  { name: "Streaming service", price: 16.49, renewsOn: 12 },
  { name: "Gym", price: 29.99, renewsOn: 1 },
  { name: "Cloud storage", price: 2.99, renewsOn: 20 }
];

let monthlyTotal = 0;
for (const sub of subscriptions) {
  console.log(`${sub.name}: $${sub.price} (renews on day ${sub.renewsOn})`);
  monthlyTotal = monthlyTotal + sub.price;
}

console.log(`Monthly total: $${monthlyTotal.toFixed(2)}`);
console.log(`Yearly total: $${(monthlyTotal * 12).toFixed(2)}`);

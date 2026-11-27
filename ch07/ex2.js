const subscriptions = [
  { name: "Music app", price: 11.99 },
  { name: "Streaming service", price: 16.49 },
  { name: "Gym", price: 29.99 },
  { name: "Cloud storage", price: 2.99 }
];
let priciest = subscriptions[0];
for (const sub of subscriptions) {
  if (sub.price > priciest.price) {
    priciest = sub;
  }
}
console.log(`Most expensive: ${priciest.name} at $${priciest.price}`);

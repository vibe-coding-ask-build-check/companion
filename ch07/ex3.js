const subscriptions = [
  { name: "Music app", price: 11.99 },
  { name: "Streaming service", price: 16.49 },
  { name: "Gym", price: 29.99 },
  { name: "Cloud storage", price: 2.99 }
];
console.log("Under $15:");
for (const sub of subscriptions) {
  if (sub.price < 15) {
    console.log(`- ${sub.name}`);
  }
}

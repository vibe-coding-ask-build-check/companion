const subscriptions = [
  { name: "Music app", price: 11.99 },
  { name: "Streaming service", price: 16.49 },
  { name: "Gym", price: 29.99 },
  { name: "Cloud storage", price: 2.99 }
];
const cheap = subscriptions.filter((sub) => sub.price < 15);
const names = subscriptions.map((sub) => sub.name);
console.log(cheap.length);
console.log(names);

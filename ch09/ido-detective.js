const subscriptions = [
  { name: "Music app", price: "11.99" },
  { name: "Streaming service", price: "16.49" },
  { name: "Gym", price: "29.99" }
];
let monthlyTotal = 0;
for (const sub of subscriptions) {
  console.log("Adding:", sub.price, typeof sub.price);
  monthlyTotal = monthlyTotal + sub.price;
  console.log("Total so far:", monthlyTotal);
}

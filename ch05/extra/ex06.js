const bill = 60;
for (let percent = 10; percent <= 25; percent += 5) {
  const tip = bill * percent / 100;
  console.log(`${percent}% tip: $${tip.toFixed(2)}`);
}

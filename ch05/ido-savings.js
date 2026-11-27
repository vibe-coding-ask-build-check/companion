const goal = 1500;
const perMonth = 200;
let saved = 0;
let month = 0;

while (saved < goal) {
  month = month + 1;
  saved = saved + perMonth;
  console.log(`Month ${month}: $${saved} saved`);
}
console.log(`Goal reached in ${month} months.`);

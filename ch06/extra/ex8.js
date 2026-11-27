function monthsToGoal(goal, perMonth) {
  let saved = 0;
  let months = 0;
  while (saved < goal) {
    saved = saved + perMonth;
    months = months + 1;
  }
  return months;
}
console.log(monthsToGoal(1500, 200));
console.log(monthsToGoal(5000, 350));

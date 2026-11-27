const balance = 220;
const price = 179.99;
const rentDueSoon = true;

if (price > balance) {
  console.log("Can't afford it. Walk away.");
} else if (rentDueSoon) {
  console.log("You can, but rent's due. Wait until payday.");
} else {
  console.log("Go for it. Treat yourself.");
}

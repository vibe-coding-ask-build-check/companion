let battery = 97;

if (battery < 20) {
  console.log("Low Power Mode: on");
} else if (battery > 95) {
  console.log("Fully charged. Unplug me");
} else {
  console.log("All good");
}

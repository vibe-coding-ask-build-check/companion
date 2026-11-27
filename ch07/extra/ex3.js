const playlist = ["Midnight Drive", "Paper Planes", "Slow Burn", "Gold Rush"];
let number = 1;
for (const song of playlist) {
  console.log(`${number}. ${song}`);
  number = number + 1;
}

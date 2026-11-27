const workoutLog = [
  { exercise: "Push-ups", sets: 3, reps: 12 },
  { exercise: "Squats", sets: 4, reps: 10 },
  { exercise: "Plank (seconds)", sets: 3, reps: 45 }
];

for (const entry of workoutLog) {
  const total = entry.sets * entry.reps;
  console.log(`${entry.exercise}: ${entry.sets} x ${entry.reps} = ${total}`);
}
console.log(`Exercises logged: ${workoutLog.length}`);

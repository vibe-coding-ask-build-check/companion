const workoutLog = [
  { exercise: "Push-ups", sets: 3, reps: 12 },
  { exercise: "Squats", sets: 4, reps: 10 },
  { exercise: "Lunges", sets: 3, reps: 8 }
];
let totalReps = 0;
for (const entry of workoutLog) {
  totalReps = totalReps + entry.sets * entry.reps;
}
console.log(`Total reps today: ${totalReps}`);

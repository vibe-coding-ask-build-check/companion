const workoutLog = [
  { exercise: "Push-ups", sets: 3, reps: 12 },
  { exercise: "Squats", sets: 4, reps: 10 }
];
let totalReps = 0;
for (let i = 0; i <= workoutLog.length; i++) {
  totalReps = totalReps + workoutLog[i].sets * workoutLog[i].reps;
}
console.log(`Total reps: ${totalReps}`);

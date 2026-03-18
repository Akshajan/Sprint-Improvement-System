export interface UserMetrics {
  age: number;
  weight: number;
  height: number;
  avgDistance: number;
  runTime: string;
  calories: number;
  speedKm: number;
  foodDaily: string;
  currentWorkout: string;
  workoutTime: string;
  best100m: number;
  goal100m: number;
}

function calculateLifestyleScore(metrics: UserMetrics) {
  let score = 50;

  // Running habits
  if (metrics.avgDistance > 3) score += 10;
  if (metrics.avgDistance > 6) score += 10;
  if (metrics.calories > 300) score += 10;
  if (metrics.speedKm > 10) score += 10;
  
  // Basic Diet & Routine checks (rough heuristics based on string length/effort)
  if (metrics.foodDaily.length > 20) score += 5;
  if (metrics.currentWorkout.length > 20) score += 5;
  
  return Math.min(score, 100);
}

export function generateKeralaDietPlan(metrics: UserMetrics) {
  const isMorningWorkout = metrics.workoutTime.toLowerCase().includes("morning");
  
  const complexCarbRichBreakfast = "Puttu with Kadala Curry, or Idiyappam with Egg Roast/Light Fish Curry. Essential for glycogen replenishment.";
  const lightDinner = "Appam with Vegetable Stew, Millet Dosa, or Brown Rice with Dal. High protein, complex carb for overnight recovery.";
  
  return {
    preWorkout: isMorningWorkout ? "Oats Upma, or Ragi Dosa for sustained energy." : "Brown Rice or Matta Rice with Fish Curry and Thoran/Avial.",
    postWorkout: isMorningWorkout ? complexCarbRichBreakfast : lightDinner,
    breakfast: isMorningWorkout ? complexCarbRichBreakfast : "Oats Upma, or Ragi Dosa.",
    midMorningSnack: "Banana or Tender Coconut Water.",
    lunch: "Brown Rice or Matta Rice with Fish Curry and Thoran/Avial. Alternatively, Kappa (Tapioca) with Fish Curry.",
    eveningSnack: "Pazham Pori (in moderation) or Steamed Banana with a protein/carb smoothie.",
    dinner: isMorningWorkout ? lightDinner : "Appam with Vegetable Stew or Chicken/Mutton Stew.",
    guidance: "Focus on complex carbs, lean proteins, and hydration. Replace salts with coconut water. Avoid deep-fried snacks before intense training."
  };
}

export function generateWorkoutPlan(metrics: UserMetrics) {
  const isBeginner = metrics.best100m > 13.5;
  
  if (isBeginner) {
    return {
      level: "Beginner",
      focus: "Building technique, coordination, and basic speed safely.",
      schedule: [
        { day: "Day 1", type: "Track - Speed/Acceleration", plan: "Warm-up & Drills. 3x30m Acceleration runs at 80-90%. 4x50m Short Sprints at 75-85%." },
        { day: "Day 2", type: "Strength/Plyometrics", plan: "Bodyweight exercises (Push-ups, planks, squats, lunges). Rocket jumps (20 reps), step-ups." },
        { day: "Day 3", type: "Track - Technique/Light Sprints", plan: "Warm-up & Drills. 6x60m light strides at 70% effort focusing on form." },
        { day: "Day 4", type: "Active Recovery", plan: "Light activity or rest." },
        { day: "Day 5", type: "Strength/Core", plan: "Core exercises (planks, V-ups)." },
        { day: "Day 6", type: "Rest", plan: "Complete Rest." },
        { day: "Day 7", type: "Rest", plan: "Complete Rest." },
      ]
    };
  } else {
    return {
      level: "Intermediate",
      focus: "Refining technique, increasing max velocity, and speed endurance.",
      schedule: [
        { day: "Day 1", type: "Track - Acceleration/Max Velocity", plan: "Advanced Drills. Block starts 3x40m at 95-100%. 3x60m fly max velocity." },
        { day: "Day 2", type: "Strength & Power", plan: "Heavy lifting (squats, power cleans). Advanced plyometrics (bounds, depth jumps)." },
        { day: "Day 3", type: "Track - Speed Endurance", plan: "3x150m at 90% max effort with 6-8 mins rest." },
        { day: "Day 4", type: "Active Recovery", plan: "Light cardio, mobility work." },
        { day: "Day 5", type: "Track - Mixed/Technical", plan: "Shorter acceleration. Drive phase and arm mechanics focus." },
        { day: "Day 6", type: "Strength/Core/Plyometrics", plan: "Lighter lifting, core work, jumps." },
        { day: "Day 7", type: "Rest", plan: "Complete Rest." },
      ]
    };
  }
}

export function generateStretchingRoutine() {
  return {
    dynamic: [
      { name: "High Knees", duration: "30-60s", target: "Glutes, hip flexors, hamstrings" },
      { name: "Butt Kicks", duration: "30-60s", target: "Quads, hip flexors" },
      { name: "Leg Swings", duration: "10-15 per leg", target: "Hips, glutes, hamstrings" },
      { name: "Lunge to Rotation", duration: "10 per side", target: "Spine, hips" }
    ],
    static: [
      { name: "Quadriceps Stretch", duration: "30-60s", target: "Quads" },
      { name: "Hamstring Stretch", duration: "30-60s", target: "Hamstrings" },
      { name: "Calf Stretch", duration: "30-60s", target: "Calves" },
      { name: "Hip Flexor Stretch", duration: "30-60s", target: "Hip flexors" },
      { name: "The Scorpion", duration: "30-60s per side", target: "Lower back, hips" },
    ]
  };
}

export function generateFullRecommendation(metrics: UserMetrics) {
  const score = calculateLifestyleScore(metrics);
  let feedback = null;
  let keepCurrent = false;

  // Impossible Speed Guardrail (Usain Bolt WR is 9.58)
  if (metrics.best100m < 9.58 || metrics.goal100m < 9.58) {
    feedback = "Note: A 100m sprint under 9.58s is faster than the world record (Usain Bolt). We've generated a rigorous plan assuming elite human limits (e.g., aiming for sub-10s), but please ensure your timing gates are accurate!";
  }

  // Keep current routine if they are already doing phenomenal
  if (score >= 85) {
    keepCurrent = true;
  }

  return {
    score,
    feedback,
    keepCurrent,
    diet: generateKeralaDietPlan(metrics),
    workout: generateWorkoutPlan(metrics),
    stretching: generateStretchingRoutine()
  };
}

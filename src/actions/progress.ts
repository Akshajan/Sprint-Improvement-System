"use server";

import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { generateFullRecommendation } from "@/lib/recommendationEngine";
import { redirect } from "next/navigation";

export async function saveProgress(formData: FormData) {
  const session = await getSession();
  if (!session?.userId) {
    redirect("/login");
  }

  const age = parseInt(formData.get("age") as string);
  const weight = parseFloat(formData.get("weight") as string);
  const height = parseFloat(formData.get("height") as string);
  const avgDistance = parseFloat(formData.get("avgDistance") as string);
  const runTime = formData.get("runTime") as string;
  const calories = parseInt(formData.get("calories") as string);
  const speedKm = parseFloat(formData.get("speedKm") as string);
  const foodDaily = formData.get("foodDaily") as string;
  const currentWorkout = formData.get("currentWorkout") as string;
  const workoutTime = formData.get("workoutTime") as string;
  const best100m = parseFloat(formData.get("best100m") as string);
  const goal100m = parseFloat(formData.get("goal100m") as string);

  const metrics = { age, weight, height, avgDistance, runTime, calories, speedKm, foodDaily, currentWorkout, workoutTime, best100m, goal100m };
  const recommendation = generateFullRecommendation(metrics);

  const entry = await prisma.progressEntry.create({
    data: {
      userId: session.userId,
      age,
      weight,
      height,
      avgDistance,
      runTime,
      calories,
      speedKm,
      foodDaily,
      currentWorkout,
      workoutTime,
      best100m,
      goal100m,
      recommendation: JSON.stringify(recommendation),
    },
  });

  redirect(`/results/${entry.id}`);
}

export async function getProgressHistory() {
  const session = await getSession();
  if (!session?.userId) {
    return [];
  }

  const entries = await prisma.progressEntry.findMany({
    where: { userId: session.userId },
    orderBy: { createdAt: 'desc' },
  });

  return entries;
}

export async function getProgressEntry(id: string) {
  const session = await getSession();
  if (!session?.userId) {
    return null;
  }

  const entry = await prisma.progressEntry.findUnique({
    where: { id, userId: session.userId },
  });

  return entry;
}

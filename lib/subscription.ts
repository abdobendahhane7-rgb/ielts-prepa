import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";

export async function getCurrentUserSubscription() {
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  const subscription = await prisma.subscription.findUnique({
    where: {
      userId: user.id,
    },
  });

  return subscription;
}

export async function hasActivePremiumAccess() {
  const subscription = await getCurrentUserSubscription();

  if (!subscription) {
    return false;
  }

  return (
    subscription.plan === "PREMIUM" &&
    subscription.status === "ACTIVE"
  );
}

export async function requirePremiumAccess() {
  const hasAccess = await hasActivePremiumAccess();

  if (!hasAccess) {
    redirect("/pricing");
  }
}
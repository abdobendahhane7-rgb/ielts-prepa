import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth-token")?.value;

  if (!token) {
    return null;
  }

  const session = await prisma.session.findUnique({
    where: {
      sessionToken: token,
    },
    include: {
      user: {
        include: {
          subscription: true,
        },
      },
    },
  });

  if (!session) {
    return null;
  }

  return session.user;
}

export async function requireUser() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}

export async function requirePremiumUser() {
  const user = await requireUser();

  if (user.email === process.env.ADMIN_EMAIL) {
    redirect("/admin/dashboard");
  }

  if (
    !user.subscription ||
    user.subscription.plan !== "PREMIUM" ||
    user.subscription.status !== "ACTIVE"
  ) {
    redirect("/pricing");
  }

  return user;
}

export async function requireStudentUser() {
  const user = await requireUser();

  if (user.email === process.env.ADMIN_EMAIL) {
    redirect("/admin/dashboard");
  }

  return user;
}

export async function requireAdmin() {
  const user = await requireUser();

  if (user.email !== process.env.ADMIN_EMAIL) {
    redirect("/dashboard");
  }

  return user;
}

export async function isAdminUser() {
  const user = await getCurrentUser();

  if (!user) return false;

  return user.email === process.env.ADMIN_EMAIL;
}
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get("auth-token")?.value;

    if (!sessionToken) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const session = await prisma.session.findUnique({
      where: {
        sessionToken,
      },
      include: {
        user: true,
      },
    });

    if (!session || session.user.email !== process.env.ADMIN_EMAIL) {
      return NextResponse.json({ error: "Forbidden." }, { status: 403 });
    }

    const { userId, action } = await req.json();

    if (!userId || !action) {
      return NextResponse.json(
        { error: "Missing required fields." },
        { status: 400 }
      );
    }

    if (action === "activate-premium") {
      await prisma.subscription.update({
        where: {
          userId,
        },
        data: {
          plan: "PREMIUM",
          status: "ACTIVE",
        },
      });
    }

    if (action === "set-free") {
      await prisma.subscription.update({
        where: {
          userId,
        },
        data: {
          plan: "FREE",
          status: "INACTIVE",
        },
      });
    }

    return NextResponse.json(
      { message: "User subscription updated successfully." },
      { status: 200 }
    );
  } catch (error) {
    console.error("ADMIN_UPDATE_PLAN_ERROR:", error);

    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}
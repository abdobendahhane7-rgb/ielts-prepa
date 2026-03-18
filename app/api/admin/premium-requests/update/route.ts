import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";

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

    const { requestId, userId, action } = await req.json();

    if (!requestId || !userId || !action) {
      return NextResponse.json(
        { error: "Missing required fields." },
        { status: 400 }
      );
    }

    if (action === "approve") {
      await prisma.premiumRequest.update({
        where: {
          id: requestId,
        },
        data: {
          status: "APPROVED",
        },
      });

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

    if (action === "reject") {
      await prisma.premiumRequest.update({
        where: {
          id: requestId,
        },
        data: {
          status: "REJECTED",
        },
      });
    }

    return NextResponse.json({ message: "Request updated successfully." });
  } catch (error) {
    console.error("ADMIN_PREMIUM_UPDATE_ERROR:", error);

    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}
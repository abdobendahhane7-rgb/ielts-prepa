import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";

export async function POST() {
  try {
    const cookieStore = await cookies();

    const sessionToken = cookieStore.get("auth-token")?.value;

    if (sessionToken) {
      await prisma.session.deleteMany({
        where: {
          sessionToken: sessionToken,
        },
      });
    }

    cookieStore.delete("auth-token");

    return NextResponse.json(
      { message: "Logged out successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Logout error:", error);

    return NextResponse.json(
      { error: "Logout failed" },
      { status: 500 }
    );
  }
}
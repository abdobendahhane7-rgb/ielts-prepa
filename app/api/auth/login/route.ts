import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { email, password, deviceId } = await req.json();

    if (!email || !password || !deviceId) {
      return NextResponse.json(
        { error: "Email, password, and device ID are required." },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: {
        email,
      },
      include: {
        subscription: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    // Single device lock
    if (!user.authorizedDeviceId) {
      await prisma.user.update({
        where: { id: user.id },
        data: {
          authorizedDeviceId: deviceId,
          deviceLockedAt: new Date(),
        },
      });
    } else if (user.authorizedDeviceId !== deviceId) {
      return NextResponse.json(
        {
          error:
            "This account is already linked to another device. Please contact support.",
        },
        { status: 403 }
      );
    }

    const sessionToken = crypto.randomUUID();

    await prisma.session.create({
      data: {
        sessionToken,
        userId: user.id,
      },
    });

    const response = NextResponse.json(
      {
        message: "Login successful.",
        user: {
          id: user.id,
          fullName: user.fullName,
          email: user.email,
        },
      },
      { status: 200 }
    );

    response.cookies.set("auth-token", sessionToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("LOGIN_ERROR:", error);

    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}
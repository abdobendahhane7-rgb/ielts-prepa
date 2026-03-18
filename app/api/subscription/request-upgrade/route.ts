import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get("auth-token")?.value;

    if (!sessionToken) {
      return NextResponse.json(
        { error: "Unauthorized." },
        { status: 401 }
      );
    }

    const session = await prisma.session.findUnique({
      where: {
        sessionToken,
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
      return NextResponse.json(
        { error: "Invalid session." },
        { status: 401 }
      );
    }

    const { paymentMethod, paymentReference, receiptUrl, note } = await req.json();

    if (!paymentMethod || !paymentReference) {
      return NextResponse.json(
        { error: "Payment method and payment reference are required." },
        { status: 400 }
      );
    }

    console.log("REQUEST BODY:", {
      paymentMethod,
      paymentReference,
      receiptUrl,
      note,
    });

    const existingPendingRequest = await prisma.premiumRequest.findFirst({
      where: {
        userId: session.user.id,
        status: "PENDING",
      },
    });

    if (existingPendingRequest) {
      return NextResponse.json(
        { error: "You already have a pending premium request." },
        { status: 409 }
      );
    }

    const premiumRequest = await prisma.premiumRequest.create({
      data: {
        userId: session.user.id,
        paymentMethod,
        paymentReference,
        receiptUrl: receiptUrl || null,
        note: note || null,
        status: "PENDING",
      },
    });

    return NextResponse.json(
      {
        message: "Upgrade request submitted successfully.",
        request: premiumRequest,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("REQUEST_UPGRADE_ERROR:", error);

    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";

export async function POST(req: Request) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { error: "Unauthorized." },
        { status: 401 }
      );
    }

    const { testTitle, score, totalQuestions, answers } = await req.json();

    if (
      !testTitle ||
      typeof score !== "number" ||
      typeof totalQuestions !== "number" ||
      !answers
    ) {
      return NextResponse.json(
        { error: "All listening submission fields are required." },
        { status: 400 }
      );
    }

    const submission = await prisma.listeningSubmission.create({
      data: {
        userId: currentUser.id,
        testTitle,
        score,
        totalQuestions,
        answersJson: JSON.stringify(answers),
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Listening submitted successfully.",
        submission,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("LISTENING_SUBMIT_ERROR:", error);

    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}
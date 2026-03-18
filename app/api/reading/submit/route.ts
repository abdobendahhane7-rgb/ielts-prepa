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

    const { passageTitle, score, totalQuestions, answers } = await req.json();

    if (
      !passageTitle ||
      typeof score !== "number" ||
      typeof totalQuestions !== "number" ||
      !answers
    ) {
      return NextResponse.json(
        { error: "All reading submission fields are required." },
        { status: 400 }
      );
    }

    const submission = await prisma.readingSubmission.create({
      data: {
        userId: currentUser.id,
        passageTitle,
        score,
        totalQuestions,
        answersJson: JSON.stringify(answers),
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Reading submitted successfully.",
        submission,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("READING_SUBMIT_ERROR:", error);

    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}
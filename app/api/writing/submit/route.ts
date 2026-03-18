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

    const { taskType, prompt, response, wordCount } = await req.json();

    if (!taskType || !prompt || !response || !wordCount) {
      return NextResponse.json(
        { error: "All writing fields are required." },
        { status: 400 }
      );
    }

    const submission = await prisma.writingSubmission.create({
      data: {
        userId: currentUser.id,
        taskType,
        prompt,
        response,
        wordCount,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Writing submitted successfully.",
        submission,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("WRITING_SUBMIT_ERROR:", error);

    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}
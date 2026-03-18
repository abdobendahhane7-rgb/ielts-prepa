import { NextResponse } from "next/server";
import { GoogleGenAI, Type } from "@google/genai";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { error: "Unauthorized." },
        { status: 401 }
      );
    }

    const { submissionId } = await req.json();

    if (!submissionId) {
      return NextResponse.json(
        { error: "Submission ID is required." },
        { status: 400 }
      );
    }

    const submission = await prisma.writingSubmission.findUnique({
      where: {
        id: submissionId,
      },
    });

    if (!submission) {
      return NextResponse.json(
        { error: "Writing submission not found." },
        { status: 404 }
      );
    }

    if (submission.userId !== currentUser.id) {
      return NextResponse.json(
        { error: "Forbidden." },
        { status: 403 }
      );
    }

    await prisma.writingSubmission.update({
      where: { id: submission.id },
      data: {
        aiStatus: "PROCESSING",
      },
    });

    const prompt = `
You are an IELTS Writing examiner.

Evaluate the following IELTS writing response and return a structured JSON result.

Task Type: ${submission.taskType}

Prompt:
${submission.prompt}

Student Response:
${submission.response}

Instructions:
- Estimate an IELTS band score from 0 to 9.
- Give concise but useful feedback.
- Evaluate:
  1. Task Achievement / Task Response
  2. Coherence and Cohesion
  3. Lexical Resource
  4. Grammatical Range and Accuracy
- Provide:
  - overallBand
  - summaryFeedback
  - strengths (array)
  - improvements (array)
  - correctedSample (short improved version, not too long)

Be fair, realistic, and professional.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overallBand: {
              type: Type.NUMBER,
            },
            summaryFeedback: {
              type: Type.STRING,
            },
            strengths: {
              type: Type.ARRAY,
              items: {
                type: Type.STRING,
              },
            },
            improvements: {
              type: Type.ARRAY,
              items: {
                type: Type.STRING,
              },
            },
            correctedSample: {
              type: Type.STRING,
            },
          },
          required: [
            "overallBand",
            "summaryFeedback",
            "strengths",
            "improvements",
            "correctedSample",
          ],
        },
      },
    });

    const text = response.text ?? "";
    const parsed = JSON.parse(text);

    const updatedSubmission = await prisma.writingSubmission.update({
      where: {
        id: submission.id,
      },
      data: {
        aiBandScore: parsed.overallBand,
        aiFeedback: JSON.stringify({
          summaryFeedback: parsed.summaryFeedback,
          strengths: parsed.strengths,
          improvements: parsed.improvements,
        }),
        aiCorrectedSample: parsed.correctedSample,
        aiStatus: "COMPLETED",
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "AI correction completed successfully.",
        result: parsed,
        submission: updatedSubmission,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("AI_WRITING_CORRECTION_ERROR:", error);

    return NextResponse.json(
      { error: "Failed to generate AI correction." },
      { status: 500 }
    );
  }
}
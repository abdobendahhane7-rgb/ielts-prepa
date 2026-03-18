import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { submissionId } = await req.json();

    if (!submissionId) {
      return NextResponse.json({ error: "Missing submissionId" }, { status: 400 });
    }

    const submission = await prisma.speakingSubmission.findUnique({
      where: { id: submissionId },
    });

    if (!submission) {
      return NextResponse.json({ error: "Submission not found" }, { status: 404 });
    }

    // ⚠️ TEMP: fake transcript (حتى نديرو real speech-to-text)
    const fakeTranscript = `
    I think teachers are very important today because they help students understand complex topics.
    Also they guide students and motivate them to succeed in life.
    `;

    // ⚠️ AI evaluation (Gemini / OpenAI)
    const aiResponse = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content:
              "You are an IELTS speaking examiner. Give band score and feedback.",
          },
          {
            role: "user",
            content: `
Evaluate this IELTS speaking answer:

${fakeTranscript}

Return JSON:
{
  "band": number,
  "feedback": "string"
}
`,
          },
        ],
      }),
    });

    const data = await aiResponse.json();

    const content = data.choices?.[0]?.message?.content;

    let parsed;

    try {
      parsed = JSON.parse(content);
    } catch {
      parsed = {
        band: 6,
        feedback: content || "Feedback unavailable",
      };
    }

    await prisma.speakingSubmission.update({
      where: { id: submissionId },
      data: {
        aiTranscript: fakeTranscript,
        aiBandScore: parsed.band,
        aiFeedback: parsed.feedback,
        aiStatus: "COMPLETED",
      },
    });

    return NextResponse.json({
      success: true,
      band: parsed.band,
      feedback: parsed.feedback,
    });
  } catch (error) {
    console.error("SPEAKING_AI_ERROR:", error);

    return NextResponse.json(
      { error: "AI speaking evaluation failed" },
      { status: 500 }
    );
  }
}
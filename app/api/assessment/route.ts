import { NextResponse } from "next/server";
import { extractUserTags, matchJobs } from "@/lib/assessment/engine";
import type { AssessmentAnswer } from "@/lib/assessment/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const answers: AssessmentAnswer[] = body.answers;

    const userTags = extractUserTags(answers);
    const results = matchJobs(userTags);

    return NextResponse.json({ results, userTags });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to process assessment" },
      { status: 500 }
    );
  }
}

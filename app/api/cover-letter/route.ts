import { NextResponse } from "next/server";
import { generateCoverLetter } from "@/lib/profile-tools";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      targetRole?: string;
      companyName?: string;
      resumeDetails?: string;
      jobDescription?: string;
    };

    if (!body.targetRole?.trim() || !body.companyName?.trim()) {
      return NextResponse.json(
        { error: "Add a target role and company name." },
        { status: 400 },
      );
    }

    return NextResponse.json(
      generateCoverLetter({
        targetRole: body.targetRole.trim(),
        companyName: body.companyName.trim(),
        resumeDetails: body.resumeDetails?.trim() ?? "",
        jobDescription: body.jobDescription?.trim() ?? "",
      }),
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to generate this cover letter right now." },
      { status: 500 },
    );
  }
}

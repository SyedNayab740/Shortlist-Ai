import { NextResponse } from "next/server";
import { analyzeResume } from "@/lib/resume-scoring";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const resume = formData.get("resume");
    const targetRole =
      formData.get("targetRole")?.toString().trim() || "target role";
    const pastedText = formData.get("resumeText")?.toString().trim() ?? "";

    if (!(resume instanceof File) && !pastedText) {
      return NextResponse.json(
        { error: "Upload a resume file or paste resume text." },
        { status: 400 },
      );
    }

    const fileName = resume instanceof File ? resume.name : "Pasted resume";
    const fileText =
      resume instanceof File && resume.type.startsWith("text/")
        ? await resume.text()
        : "";
    const resumeText = `${pastedText}\n${fileText}`.trim();

    const analysis = analyzeResume({
      fileName,
      targetRole,
      resumeText:
        resumeText ||
        `${fileName} ${targetRole} experience skills impact metrics projects education`,
    });

    return NextResponse.json(analysis);
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to analyze this resume.",
      },
      { status: 500 },
    );
  }
}

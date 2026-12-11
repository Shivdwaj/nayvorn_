import { NextResponse } from "next/server";

interface ContactPayload {
  fullName?: string;
  workEmail?: string;
  organization?: string;
  role?: string;
  inquiryType?: string;
  message?: string;
  requestType?: "contact" | "demo";
  website?: string; // Honeypot spam trap
  formAgeMs?: number;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Basic spam protection: hidden honeypot field & instantaneous bot submit check
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json(
        { ok: false, error: "Submission rejected by spam protection." },
        { status: 400 }
      );
    }

    if (typeof body.formAgeMs === "number" && body.formAgeMs < 1200) {
      return NextResponse.json(
        { ok: false, error: "Please take a moment to review your inquiry before submitting." },
        { status: 400 }
      );
    }

    const fullName = body.fullName?.trim() ?? "";
    const workEmail = body.workEmail?.trim() ?? "";
    const organization = body.organization?.trim() ?? "";
    const inquiryType = body.inquiryType?.trim() ?? "";
    const message = body.message?.trim() ?? "";
    const isDemo = body.requestType === "demo";

    const fieldErrors: Record<string, string> = {};

    if (fullName.length < 2) {
      fieldErrors.fullName = "Please enter your full name.";
    }
    if (!EMAIL_RE.test(workEmail)) {
      fieldErrors.workEmail = "Please enter a valid work email address.";
    }
    if (organization.length < 2) {
      fieldErrors.organization = "Please enter your organization name.";
    }
    if (!inquiryType) {
      fieldErrors.inquiryType = "Please select an area of interest.";
    }
    if (message.length < 15) {
      fieldErrors.message =
        "Please provide at least 15 characters describing your environment or goals.";
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        { ok: false, error: "Validation failed.", fieldErrors },
        { status: 400 }
      );
    }

    const prefix = isDemo ? "NV-DEMO" : "NV";
    return NextResponse.json(
      {
        ok: true,
        referenceId: `${prefix}-${Date.now().toString(36).toUpperCase()}`,
        message: isDemo
          ? "Your NetrIQ demonstration request has been received. Our team will follow up directly via email to coordinate."
          : "Your inquiry has been received by the Nayvorn team. We will review your request and follow up promptly.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

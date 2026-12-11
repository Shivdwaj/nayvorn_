"use client";

import React, { useState, useRef, useEffect } from "react";
import { CheckCircle2, Loader2, AlertCircle, Send } from "lucide-react";

interface FormValues {
  fullName: string;
  workEmail: string;
  organization: string;
  role: string;
  inquiryType: string;
  message: string;
  website: string; // Honeypot field
}

interface ContactFormProps {
  mode?: "contact" | "demo";
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm({ mode = "contact" }: ContactFormProps) {
  const isDemo = mode === "demo";
  const mountedAtRef = useRef<number>(0);

  useEffect(() => {
    mountedAtRef.current = Date.now();
  }, []);

  const initialValues: FormValues = {
    fullName: "",
    workEmail: "",
    organization: "",
    role: "",
    inquiryType: isDemo
      ? "Full NetrIQ Platform Demonstration"
      : "NetrIQ Platform Briefing",
    message: "",
    website: "",
  };

  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedInfo, setSubmittedInfo] = useState<{
    ref: string;
    message: string;
  } | null>(null);

  const validate = (): Partial<Record<keyof FormValues, string>> => {
    const next: Partial<Record<keyof FormValues, string>> = {};
    if (values.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    if (!EMAIL_RE.test(values.workEmail.trim())) {
      next.workEmail = "Please provide a valid work email address.";
    }
    if (values.organization.trim().length < 2) {
      next.organization = "Please enter your organization name.";
    }
    if (!values.inquiryType.trim()) {
      next.inquiryType = "Please choose an area of interest.";
    }
    if (values.message.trim().length < 15) {
      next.message =
        "Please include at least 15 characters about your network or security goals.";
    }
    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    setSubmitError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const clientErrors = validate();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          requestType: mode,
          formAgeMs: Date.now() - mountedAtRef.current,
        }),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setSubmitError(
          data.error || "Unable to submit inquiry. Please verify your details."
        );
        return;
      }

      setSubmittedInfo({
        ref: data.referenceId || "RECEIVED",
        message:
          data.message ||
          "Your request has been submitted to the Nayvorn team.",
      });
      setValues(initialValues);
      setErrors({});
    } catch {
      setSubmitError(
        "A network error occurred while submitting your request. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedInfo) {
    return (
      <div className="border border-[#000000]/20 bg-[#fff5e1] p-8 sm:p-12 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center bg-[#8b0d1a] text-[#fff5e1]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-normal text-[#000000]">
          {isDemo ? "Demonstration Request Received" : "Inquiry Received"}
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#4a1b20]">
          {submittedInfo.message}
        </p>
        <div className="mt-5 inline-flex items-center border border-[#8b0d1a]/30 bg-[#f6e8ce] px-4 py-2 font-mono text-xs font-semibold text-[#8b0d1a]">
          {`REFERENCE ID: ${submittedInfo.ref}`}
        </div>
        <div className="mt-7">
          <button
            type="button"
            onClick={() => {
              mountedAtRef.current = Date.now();
              setSubmittedInfo(null);
            }}
            className="bg-[#8b0d1a] px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-[#fff5e1] hover:bg-[#000000]"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-[#000000]/20 bg-[#fff5e1] p-6 sm:p-8 space-y-5"
    >
      <div className="border-b border-[#8b0d1a]/20 pb-4">
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-normal text-[#000000]">
          {isDemo ? "Request a NetrIQ Demonstration" : "Contact Nayvorn"}
        </h2>
        <p className="mt-1 text-sm text-[#5c2a30]">
          {isDemo
            ? "Tell us about your telemetry stack and operational priorities so our team can tailor a technical walkthrough."
            : "Share your security architecture goals or ask a question for the Nayvorn team."}
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-center gap-2.5 border border-[#8b0d1a] bg-[#8b0d1a]/10 px-4 py-3 text-sm text-[#8b0d1a]"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-[#8b0d1a]" />
          <span>{submitError}</span>
        </div>
      )}

      {/* Hidden Honeypot Spam Trap */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={handleChange}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2d090d]"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={values.fullName}
            onChange={handleChange}
            placeholder="Alex Morgan"
            aria-invalid={Boolean(errors.fullName)}
            className="mt-2 w-full border border-[#8b0d1a]/30 bg-[#f6e8ce]/60 px-4 py-3 text-sm text-[#000000] placeholder:text-[#8a5d62] focus:border-[#8b0d1a] focus:bg-[#fff5e1] focus:outline-none"
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs font-medium text-[#8b0d1a]">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="workEmail"
            className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2d090d]"
          >
            Work Email *
          </label>
          <input
            id="workEmail"
            name="workEmail"
            type="email"
            value={values.workEmail}
            onChange={handleChange}
            placeholder="alex@organization.com"
            aria-invalid={Boolean(errors.workEmail)}
            className="mt-2 w-full border border-[#8b0d1a]/30 bg-[#f6e8ce]/60 px-4 py-3 text-sm text-[#000000] placeholder:text-[#8a5d62] focus:border-[#8b0d1a] focus:bg-[#fff5e1] focus:outline-none"
          />
          {errors.workEmail && (
            <p className="mt-1.5 text-xs font-medium text-[#8b0d1a]">{errors.workEmail}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="organization"
            className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2d090d]"
          >
            Organization *
          </label>
          <input
            id="organization"
            name="organization"
            type="text"
            value={values.organization}
            onChange={handleChange}
            placeholder="Organization name"
            aria-invalid={Boolean(errors.organization)}
            className="mt-2 w-full border border-[#8b0d1a]/30 bg-[#f6e8ce]/60 px-4 py-3 text-sm text-[#000000] placeholder:text-[#8a5d62] focus:border-[#8b0d1a] focus:bg-[#fff5e1] focus:outline-none"
          />
          {errors.organization && (
            <p className="mt-1.5 text-xs font-medium text-[#8b0d1a]">{errors.organization}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="role"
            className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2d090d]"
          >
            Role / Team
          </label>
          <input
            id="role"
            name="role"
            type="text"
            value={values.role}
            onChange={handleChange}
            placeholder="e.g., SOC Lead, Network Security"
            className="mt-2 w-full border border-[#8b0d1a]/30 bg-[#f6e8ce]/60 px-4 py-3 text-sm text-[#000000] placeholder:text-[#8a5d62] focus:border-[#8b0d1a] focus:bg-[#fff5e1] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="inquiryType"
          className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2d090d]"
        >
          Area of Interest *
        </label>
        <select
          id="inquiryType"
          name="inquiryType"
          value={values.inquiryType}
          onChange={handleChange}
          className="mt-2 w-full border border-[#8b0d1a]/30 bg-[#f6e8ce]/60 px-4 py-3 text-sm text-[#000000] focus:border-[#8b0d1a] focus:bg-[#fff5e1] focus:outline-none"
        >
          {isDemo ? (
            <>
              <option value="Full NetrIQ Platform Demonstration">
                Full NetrIQ Platform Demonstration
              </option>
              <option value="Sensor Trust & Suricata/Zeek Ingestion Demo">
                Sensor Trust &amp; Suricata/Zeek Ingestion Demo
              </option>
              <option value="ARC & Staged Containment Walkthrough">
                ARC &amp; Staged Containment Walkthrough
              </option>
              <option value="SOC / MSSP Technical Evaluation">
                SOC / MSSP Technical Evaluation
              </option>
              <option value="Adversarial Testing & Lab Evaluation">
                Adversarial Testing &amp; Lab Evaluation
              </option>
            </>
          ) : (
            <>
              <option value="NetrIQ Platform Briefing">NetrIQ Platform Briefing</option>
              <option value="Sensor Trust & Telemetry Architecture">
                Sensor Trust &amp; Telemetry Architecture
              </option>
              <option value="ARC & Staged Containment Discussion">
                ARC &amp; Staged Containment Discussion
              </option>
              <option value="SOC / MSSP Partnership Inquiry">
                SOC / MSSP Partnership Inquiry
              </option>
              <option value="Research & Adversarial Testing">
                Research &amp; Adversarial Testing
              </option>
            </>
          )}
        </select>
        {errors.inquiryType && (
          <p className="mt-1.5 text-xs font-medium text-[#8b0d1a]">{errors.inquiryType}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="message"
          className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2d090d]"
        >
          {isDemo ? "Environment & Demo Objectives *" : "Project or Environment Context *"}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={handleChange}
          placeholder="Tell us about your network environment, telemetry stack (e.g., Suricata, Zeek), or questions for our team..."
          aria-invalid={Boolean(errors.message)}
          className="mt-2 w-full border border-[#8b0d1a]/30 bg-[#f6e8ce]/60 px-4 py-3 text-sm text-[#000000] placeholder:text-[#8a5d62] focus:border-[#8b0d1a] focus:bg-[#fff5e1] focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1.5 text-xs font-medium text-[#8b0d1a]">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2.5 bg-[#8b0d1a] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#fff5e1] transition-all hover:bg-[#000000] disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Submitting Request...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>
              {isDemo ? "Request NetrIQ Demonstration" : "Send Message to Nayvorn"}
            </span>
          </>
        )}
      </button>
    </form>
  );
}

// Configure your deployed Google Apps Script Web App URL in `.env` as VITE_APPS_SCRIPT_URL
// or paste it directly as the fallback string below.
export const APPS_SCRIPT_URL =
  import.meta.env.VITE_APPS_SCRIPT_URL ||
  "";

export type FormType = "early_access" | "brand" | "franchise";

export interface EarlyAccessPayload {
  formType: "early_access";
  fullName: string;
  whatsappNumber: string;
  email: string;
  city: string;
  interests: string[];
}

export interface BrandApplicationPayload {
  formType: "brand";
  brandName: string;
  contactNameAndDesignation: string;
  phoneNumber: string;
  email: string;
  websiteOrInstagram: string;
  productCategory: string;
  otherCategory?: string;
  hearAboutUs: string;
  additionalNotes: string;
}

export interface FranchiseApplicationPayload {
  formType: "franchise";
  fullName: string;
  phoneNumber: string;
  email: string;
  cityTerritory: string;
  investmentBudget: string;
  hearAboutUs: string;
  additionalNotes: string;
}

export type AnyFormPayload =
  | EarlyAccessPayload
  | BrandApplicationPayload
  | FranchiseApplicationPayload;

export interface SubmissionResult {
  ok: boolean;
  message: string;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

export function sanitizePhoneDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  // Strip leading 91 if 12 digits, keep last 10 digits for Indian numbers when possible
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

/**
 * Submits form JSON payload to Google Apps Script Web App using `text/plain`
 * so browsers treat it as a simple CORS request (no OPTIONS preflight required).
 */
export async function submitFormToAppsScript(
  payload: AnyFormPayload,
): Promise<SubmissionResult> {
  if (!APPS_SCRIPT_URL) {
    return {
      ok: false,
      message:
        "Google Apps Script URL is not configured yet. Please add VITE_APPS_SCRIPT_URL in .env or src/lib/formSubmission.ts.",
    };
  }

  try {
    const response = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify({
        ...payload,
        submittedAt: new Date().toISOString(),
        sourcePage: window.location.pathname,
      }),
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    if (data?.status === "error") {
      return {
        ok: false,
        message: data.message || "Something went wrong while submitting the form.",
      };
    }

    return {
      ok: true,
      message: data?.message || "Form submitted successfully!",
    };
  } catch (error) {
    console.error("Form submission error:", error);
    return {
      ok: false,
      message:
        "Unable to submit right now. Please try again or reach out at info@theconsciouslife.in.",
    };
  }
}

import { DIRECTORY_STATES, type DirectoryState } from "./directory";

/**
 * Address used on every "Open in email app" claim link.
 *
 * Change the fallback here, or set NEXT_PUBLIC_CONTACT_EMAIL, and the
 * mailto links follow. One place only.
 *
 * The form does not send mail by itself. It keeps a copy in the browser
 * under `hunting-australia-listing-claims` and opens the visitor's email
 * app. POST /api/claim-listing accepts the same payload so a mail hook
 * (Resend, Formspree, or similar) can be added later. If that route is
 * missing — a static export, for example — the confirmation still shows.
 */
export const CLAIM_CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "listings@huntingaustralia.com.au";

export const CLAIM_STORAGE_KEY = "hunting-australia-listing-claims";

export const LISTING_TYPES = ["Gun shop", "Shooting range"] as const;
export const REQUEST_TYPES = ["Claim existing listing", "Update details", "Add a new listing"] as const;

export type ListingType = (typeof LISTING_TYPES)[number];
export type RequestType = (typeof REQUEST_TYPES)[number];

export type ClaimSubmission = {
  listingId: string | null;
  listingName: string;
  listingType: ListingType;
  state: DirectoryState;
  requestType: RequestType;
  yourName: string;
  role: string;
  email: string;
  phone: string;
  message: string;
};

export type ClaimField = "listingName" | "listingType" | "state" | "requestType" | "yourName" | "email";

export type ClaimErrors = Partial<Record<ClaimField, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isListingType(value: string): value is ListingType {
  return (LISTING_TYPES as readonly string[]).includes(value);
}

function isRequestType(value: string): value is RequestType {
  return (REQUEST_TYPES as readonly string[]).includes(value);
}

function isDirectoryState(value: string): value is DirectoryState {
  return (DIRECTORY_STATES as readonly string[]).includes(value);
}

/** Field errors for a claim. An empty object means the submission can be stored. */
export function validateClaim(input: unknown): ClaimErrors {
  const errors: ClaimErrors = {};
  if (!input || typeof input !== "object") {
    return {
      listingName: "Enter the listing name.",
      yourName: "Enter your name.",
      email: "Enter a valid email address.",
    };
  }
  const value = input as Record<string, unknown>;
  const listingName = typeof value.listingName === "string" ? value.listingName.trim() : "";
  const yourName = typeof value.yourName === "string" ? value.yourName.trim() : "";
  const email = typeof value.email === "string" ? value.email.trim() : "";

  if (!listingName) errors.listingName = "Enter the listing name.";
  if (typeof value.listingType !== "string" || !isListingType(value.listingType)) {
    errors.listingType = "Choose a listing type.";
  }
  if (typeof value.state !== "string" || !isDirectoryState(value.state)) {
    errors.state = "Choose a state or territory.";
  }
  if (typeof value.requestType !== "string" || !isRequestType(value.requestType)) {
    errors.requestType = "Choose a request type.";
  }
  if (!yourName) errors.yourName = "Enter your name.";
  if (!EMAIL.test(email)) errors.email = "Enter a valid email address.";
  return errors;
}

export function claimMailto(claim: ClaimSubmission): string {
  const subject = `${claim.requestType}: ${claim.listingName} (${claim.state})`;
  const lines = [
    `Listing: ${claim.listingName}`,
    claim.listingId ? `Listing id: ${claim.listingId}` : null,
    `Type: ${claim.listingType}`,
    `State: ${claim.state}`,
    `Request: ${claim.requestType}`,
    `Name: ${claim.yourName}`,
    `Role: ${claim.role || "Not given"}`,
    `Email: ${claim.email}`,
    `Phone: ${claim.phone || "Not given"}`,
    "",
    claim.message || "No extra details.",
  ].filter((line): line is string => line !== null);
  const subjectQuery = encodeURIComponent(subject);
  const bodyQuery = encodeURIComponent(lines.join("\n"));
  return `mailto:${CLAIM_CONTACT_EMAIL}?subject=${subjectQuery}&body=${bodyQuery}`;
}

export function rememberClaim(claim: ClaimSubmission): boolean {
  if (typeof window === "undefined") return false;
  try {
    const raw = window.localStorage.getItem(CLAIM_STORAGE_KEY);
    const list = raw ? (JSON.parse(raw) as unknown[]) : [];
    const next = Array.isArray(list) ? list : [];
    next.push({ ...claim, savedAt: new Date().toISOString() });
    window.localStorage.setItem(CLAIM_STORAGE_KEY, JSON.stringify(next));
    return true;
  } catch {
    return false;
  }
}

/**
 * Store the claim on this device, then tell /api/claim-listing if it is there.
 * A missing route, a static host, or a network error still counts as saved:
 * the caller shows the mailto confirmation either way.
 */
export async function submitClaim(claim: ClaimSubmission): Promise<"server" | "device"> {
  rememberClaim(claim);
  try {
    const response = await fetch("/api/claim-listing", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(claim),
      signal: AbortSignal.timeout(4000),
    });
    if (response.ok) return "server";
  } catch {
    // Offline, timed out, or the route is not on this host.
  }
  return "device";
}

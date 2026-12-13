import {
  EVENT_CATEGORIES,
  EVENT_STATES,
  EVENTS_CONTACT_EMAIL,
  type EventCategory,
  type EventState,
  type HuntingEvent,
} from "@/data/events";

const MONTHS_SHORT = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"] as const;

const MONTHS_LONG = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

export const EVENT_SUBMISSIONS_STORAGE_KEY = "hunting-australia-event-submissions";

export type EventSubmissionDraft = {
  title: string;
  category: string;
  state: string;
  location: string;
  startDate: string;
  endDate: string;
  organiser: string;
  websiteUrl: string;
  email: string;
  summary: string;
};

export type EventSubmissionErrors = Partial<Record<keyof EventSubmissionDraft, string>>;

export type StoredEventSubmission = {
  id: string;
  title: string;
  category: EventCategory;
  state: EventState;
  location: string;
  startDate: string;
  endDate?: string;
  organiser: string;
  websiteUrl?: string;
  email: string;
  summary: string;
  submittedAt: string;
};

export type EventFilter = {
  query: string;
  state: "All" | EventState;
  category: "All" | EventCategory;
};

export function isEventCategory(value: string): value is EventCategory {
  return (EVENT_CATEGORIES as readonly string[]).includes(value);
}

export function isEventState(value: string): value is EventState {
  return (EVENT_STATES as readonly string[]).includes(value);
}

export function parseISODate(iso: string): Date {
  const match = ISO_DATE.exec(iso);
  if (!match) throw new Error(`Invalid date: ${iso}`);
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    throw new Error(`Invalid date: ${iso}`);
  }
  return date;
}

export function isISODate(value: string): boolean {
  try {
    parseISODate(value);
    return true;
  } catch {
    return false;
  }
}

/** Local calendar day, so an event on the 17th stays the 17th in any time zone. */
export function formatEventDate(startDate: string, endDate?: string): string {
  const start = parseISODate(startDate);
  if (!endDate || endDate === startDate) {
    return `${start.getDate()} ${MONTHS_SHORT[start.getMonth()]} ${start.getFullYear()}`;
  }
  const end = parseISODate(endDate);
  const sameMonth = start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear();
  if (sameMonth) {
    return `${start.getDate()}–${end.getDate()} ${MONTHS_SHORT[start.getMonth()]} ${start.getFullYear()}`;
  }
  if (start.getFullYear() === end.getFullYear()) {
    return `${start.getDate()} ${MONTHS_SHORT[start.getMonth()]} – ${end.getDate()} ${MONTHS_SHORT[end.getMonth()]} ${start.getFullYear()}`;
  }
  return `${start.getDate()} ${MONTHS_SHORT[start.getMonth()]} ${start.getFullYear()} – ${end.getDate()} ${MONTHS_SHORT[end.getMonth()]} ${end.getFullYear()}`;
}

export function eventMonthKey(startDate: string): string {
  return startDate.slice(0, 7);
}

export function eventMonthLabel(startDate: string): string {
  const date = parseISODate(startDate);
  return `${MONTHS_LONG[date.getMonth()]} ${date.getFullYear()}`;
}

export function isUpcoming(event: { startDate: string; endDate?: string }, today = new Date()): boolean {
  const lastDay = parseISODate(event.endDate ?? event.startDate);
  const todayDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return lastDay >= todayDate;
}

export function eventMatchesQuery(
  event: Pick<HuntingEvent, "title" | "location" | "organiser" | "summary">,
  query: string,
): boolean {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  return [event.title, event.location, event.organiser, event.summary].join("\n").toLowerCase().includes(needle);
}

export function filterEvents(source: readonly HuntingEvent[], filter: EventFilter): HuntingEvent[] {
  return source.filter((event) => {
    if (filter.state !== "All" && event.state !== filter.state) return false;
    if (filter.category !== "All" && event.category !== filter.category) return false;
    return eventMatchesQuery(event, filter.query);
  });
}

export function groupEventsByMonth<T extends { startDate: string }>(
  source: readonly T[],
): { key: string; label: string; events: T[] }[] {
  const groups: { key: string; label: string; events: T[] }[] = [];
  for (const event of source) {
    const key = eventMonthKey(event.startDate);
    const last = groups[groups.length - 1];
    if (last && last.key === key) last.events.push(event);
    else groups.push({ key, label: eventMonthLabel(event.startDate), events: [event] });
  }
  return groups;
}

export function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function validateEventSubmission(draft: EventSubmissionDraft): EventSubmissionErrors {
  const errors: EventSubmissionErrors = {};
  if (!draft.title.trim()) errors.title = "Enter the event name.";
  if (!isEventCategory(draft.category)) errors.category = "Choose a category.";
  if (!isEventState(draft.state)) errors.state = "Choose a state or territory.";
  if (!draft.location.trim()) errors.location = "Enter the venue, suburb or town.";

  if (!draft.startDate.trim()) errors.startDate = "Enter a start date.";
  else if (!isISODate(draft.startDate)) errors.startDate = "Enter a real start date.";

  if (draft.endDate.trim()) {
    if (!isISODate(draft.endDate)) errors.endDate = "Enter a real end date.";
    else if (isISODate(draft.startDate) && draft.endDate < draft.startDate) {
      errors.endDate = "End date must be on or after the start date.";
    }
  }

  if (!draft.organiser.trim()) errors.organiser = "Enter the organiser or club name.";

  if (draft.websiteUrl.trim() && !isHttpUrl(draft.websiteUrl.trim())) {
    errors.websiteUrl = "Enter a full web address, starting with https://.";
  }

  const email = draft.email.trim();
  if (!email) errors.email = "Enter a contact email so the listing can be checked.";
  else if (!EMAIL_PATTERN.test(email)) errors.email = "Enter a full email address.";

  if (!draft.summary.trim()) errors.summary = "Enter a short description.";
  return errors;
}

export function toStoredEventSubmission(
  draft: EventSubmissionDraft,
  id: string,
  submittedAt: string,
): StoredEventSubmission {
  if (!isEventCategory(draft.category) || !isEventState(draft.state) || !isISODate(draft.startDate)) {
    throw new Error("Submission failed validation.");
  }
  const endDate = draft.endDate.trim();
  const websiteUrl = draft.websiteUrl.trim();
  return {
    id,
    title: draft.title.trim(),
    category: draft.category,
    state: draft.state,
    location: draft.location.trim(),
    startDate: draft.startDate,
    endDate: endDate ? endDate : undefined,
    organiser: draft.organiser.trim(),
    websiteUrl: websiteUrl ? websiteUrl : undefined,
    email: draft.email.trim(),
    summary: draft.summary.trim(),
    submittedAt,
  };
}

export function isStoredEventSubmission(value: unknown): value is StoredEventSubmission {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  if (typeof record.id !== "string" || record.id.length === 0) return false;
  if (typeof record.title !== "string" || record.title.trim().length === 0) return false;
  if (typeof record.category !== "string" || !isEventCategory(record.category)) return false;
  if (typeof record.state !== "string" || !isEventState(record.state)) return false;
  if (typeof record.location !== "string" || record.location.trim().length === 0) return false;
  if (typeof record.startDate !== "string" || !isISODate(record.startDate)) return false;
  if (record.endDate !== undefined && (typeof record.endDate !== "string" || !isISODate(record.endDate))) return false;
  if (typeof record.organiser !== "string" || record.organiser.trim().length === 0) return false;
  if (record.websiteUrl !== undefined && typeof record.websiteUrl !== "string") return false;
  if (typeof record.email !== "string" || record.email.trim().length === 0) return false;
  if (typeof record.summary !== "string" || record.summary.trim().length === 0) return false;
  if (typeof record.submittedAt !== "string" || record.submittedAt.length === 0) return false;
  return true;
}

export function readEventSubmissions(raw: string | null): StoredEventSubmission[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isStoredEventSubmission);
  } catch {
    return [];
  }
}

export function submissionMailto(
  submission: Pick<
    StoredEventSubmission,
    "title" | "category" | "state" | "location" | "startDate" | "endDate" | "organiser" | "websiteUrl" | "email" | "summary"
  >,
  to = EVENTS_CONTACT_EMAIL,
): string {
  const subject = `Event submission: ${submission.title}`;
  const body = [
    "Hunting Australia event submission",
    "",
    `Event name: ${submission.title}`,
    `Category: ${submission.category}`,
    `State / territory: ${submission.state}`,
    `Venue: ${submission.location}`,
    `Start date: ${submission.startDate}`,
    `End date: ${submission.endDate ?? ""}`,
    `Organiser: ${submission.organiser}`,
    `Website: ${submission.websiteUrl ?? ""}`,
    `Contact email (verification only, not for publication): ${submission.email}`,
    "",
    "Description:",
    submission.summary,
  ].join("\n");
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

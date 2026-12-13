import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { EVENT_CATEGORIES, EVENT_STATES, EVENTS_CONTACT_EMAIL, events } from "../src/data/events";
import {
  filterEvents,
  formatEventDate,
  groupEventsByMonth,
  isUpcoming,
  readEventSubmissions,
  submissionMailto,
  toStoredEventSubmission,
  validateEventSubmission,
  type EventSubmissionDraft,
} from "../src/lib/events";

const root = path.join(import.meta.dirname, "..");

test("catalogue has 35 verified events in date order", () => {
  assert.equal(events.length, 35);
  const slugs = new Set(events.map((event) => event.slug));
  assert.equal(slugs.size, 35);
  for (let index = 1; index < events.length; index += 1) {
    assert.ok(events[index].startDate >= events[index - 1].startDate);
  }
  assert.equal(events[0].startDate, "2026-12-17");
  assert.equal(events.at(-1)?.startDate, "2027-10-15");
});

test("every event uses a known category, state and https listing", () => {
  for (const event of events) {
    assert.ok((EVENT_CATEGORIES as readonly string[]).includes(event.category), event.slug);
    assert.ok((EVENT_STATES as readonly string[]).includes(event.state), event.slug);
    assert.match(event.slug, /^[a-z0-9-]+$/);
    assert.ok(event.title.trim().length > 0);
    assert.ok(event.location.trim().length > 0);
    assert.ok(event.summary.trim().length > 0);
    assert.ok(event.organiser.trim().length > 0);
    assert.match(event.websiteUrl, /^https:\/\//);
    assert.match(event.startDate, /^\d{4}-\d{2}-\d{2}$/);
    if (event.endDate) assert.ok(event.endDate >= event.startDate, event.slug);
  }
});

test("date badges match the field-guide format", () => {
  assert.equal(formatEventDate("2026-12-17"), "17 DEC 2026");
  assert.equal(formatEventDate("2027-01-30", "2027-01-31"), "30–31 JAN 2027");
  assert.equal(formatEventDate("2026-12-30", "2027-01-03"), "30 DEC 2026 – 3 JAN 2027");
  assert.equal(formatEventDate("2027-04-30", "2027-05-02"), "30 APR – 2 MAY 2027");
  const adelaide = events.find((event) => event.slug === "adelaide-arms-collectibles-fair-jan-2027");
  assert.ok(adelaide);
  assert.equal(formatEventDate(adelaide.startDate, adelaide.endDate), "30–31 JAN 2027");
  const christmas = events.find((event) => event.slug === "ada-northern-yorke-quarry-rifles-christmas-cheer-2026");
  assert.ok(christmas);
  assert.equal(formatEventDate(christmas.startDate, christmas.endDate), "17 DEC 2026");
});

test("search and filters use title, place, organiser and summary", () => {
  const warrnambool = filterEvents(events, { query: "Warrnambool", state: "All", category: "All" });
  assert.deepEqual(
    warrnambool.map((event) => event.slug),
    ["north-warrnambool-summer-by-the-sea-2027"],
  );

  const byOrganiser = filterEvents(events, { query: "western australian arms", state: "All", category: "All" });
  assert.ok(byOrganiser.length >= 2);
  assert.ok(byOrganiser.every((event) => event.state === "WA"));

  const tas = filterEvents(events, { query: "", state: "TAS", category: "All" });
  assert.ok(tas.length >= 1);
  assert.ok(tas.every((event) => event.state === "TAS"));

  const training = filterEvents(events, { query: "", state: "VIC", category: "Training & Safety" });
  assert.ok(training.length >= 1);
  assert.ok(training.every((event) => event.category === "Training & Safety" && event.state === "VIC"));

  const none = filterEvents(events, {
    query: "no-such-quarry-name",
    state: "NT",
    category: "Gun Show & Swap Meet",
  });
  assert.equal(none.length, 0);

  const groups = groupEventsByMonth(events);
  assert.equal(groups[0]?.label, "December 2026");
  assert.equal(groups[0]?.key, "2026-12");
  assert.ok((groups[0]?.events.length ?? 0) >= 2);
});

test("an event stays upcoming through its end date", () => {
  const sample = { startDate: "2026-12-30", endDate: "2027-01-03" };
  assert.equal(isUpcoming(sample, new Date(2026, 11, 30)), true);
  assert.equal(isUpcoming(sample, new Date(2027, 0, 3)), true);
  assert.equal(isUpcoming(sample, new Date(2027, 0, 4)), false);
  assert.equal(events.filter((event) => isUpcoming(event, new Date(2026, 11, 13))).length, 35);
});

test("submission validation, local preview parsing and mailto", () => {
  const draft: EventSubmissionDraft = {
    title: "  Club open day ",
    category: "Club Meet & Open Day",
    state: "VIC",
    location: "  Sample range, Ballarat ",
    startDate: "2027-06-01",
    endDate: "",
    organiser: " Sample Club ",
    websiteUrl: "",
    email: "secretary@example.com",
    summary: " A morning on the range. ",
  };
  assert.deepEqual(validateEventSubmission(draft), {});
  const stored = toStoredEventSubmission(draft, "id-1", "2026-12-13T00:00:00.000Z");
  assert.equal(stored.title, "Club open day");
  assert.equal(stored.location, "Sample range, Ballarat");
  assert.equal(stored.organiser, "Sample Club");
  assert.equal(stored.summary, "A morning on the range.");
  assert.equal(stored.endDate, undefined);
  assert.equal(stored.websiteUrl, undefined);
  assert.equal(stored.email, "secretary@example.com");

  const invalid = validateEventSubmission({
    ...draft,
    title: " ",
    category: "",
    state: "NZ",
    location: "",
    startDate: "",
    endDate: "2027-05-01",
    organiser: "",
    websiteUrl: "not a url",
    email: "secretary",
    summary: " ",
  });
  assert.ok(invalid.title);
  assert.ok(invalid.category);
  assert.ok(invalid.state);
  assert.ok(invalid.location);
  assert.ok(invalid.startDate);
  assert.equal(invalid.endDate, undefined);
  assert.ok(invalid.organiser);
  assert.ok(invalid.websiteUrl);
  assert.ok(invalid.email);
  assert.ok(invalid.summary);

  const range = validateEventSubmission({ ...draft, startDate: "2027-06-02", endDate: "2027-06-01" });
  assert.equal(range.endDate, "End date must be on or after the start date.");

  const sameDay = validateEventSubmission({ ...draft, endDate: "2027-06-01" });
  assert.equal(sameDay.endDate, undefined);

  const read = readEventSubmissions(JSON.stringify([stored, { title: "broken" }, "nope"]));
  assert.equal(read.length, 1);
  assert.equal(read[0]?.id, "id-1");
  assert.deepEqual(readEventSubmissions("not-json"), []);
  assert.deepEqual(readEventSubmissions(null), []);

  const href = submissionMailto(stored);
  assert.ok(href.startsWith(`mailto:${EVENTS_CONTACT_EMAIL}?`));
  assert.match(decodeURIComponent(href), /Event name: Club open day/);
  assert.match(decodeURIComponent(href), /secretary@example.com/);
  assert.match(decodeURIComponent(href), /verification only/);
  if (!process.env.NEXT_PUBLIC_EVENTS_EMAIL) {
    assert.equal(EVENTS_CONTACT_EMAIL, "events@huntingaustralia.com.au");
  }
});

test("events is linked from the header, footer and page metadata", () => {
  const header = fs.readFileSync(path.join(root, "src/components/Header.tsx"), "utf8");
  const footer = fs.readFileSync(path.join(root, "src/components/Footer.tsx"), "utf8");
  const page = fs.readFileSync(path.join(root, "src/app/events/page.tsx"), "utf8");
  assert.match(header, /href: "\/events", label: "Events"/);
  assert.match(footer, /href="\/events">Events/);
  assert.match(page, /title: "Events"/);
  assert.match(page, /openGraph/);
  assert.match(page, /Upcoming Australian shooting competitions/);
});

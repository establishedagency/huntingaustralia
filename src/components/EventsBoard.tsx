"use client";

import { cloneElement, isValidElement, type FormEvent, type ReactElement, type ReactNode, useEffect, useState } from "react";
import {
  EVENT_CATEGORIES,
  EVENT_STATES,
  events,
  type EventCategory,
  type EventState,
  type HuntingEvent,
} from "@/data/events";
import { states } from "@/lib/states";
import {
  EVENT_SUBMISSIONS_STORAGE_KEY,
  filterEvents,
  formatEventDate,
  groupEventsByMonth,
  isUpcoming,
  readEventSubmissions,
  submissionMailto,
  toStoredEventSubmission,
  validateEventSubmission,
  type EventSubmissionDraft,
  type EventSubmissionErrors,
  type StoredEventSubmission,
} from "@/lib/events";

const emptyDraft: EventSubmissionDraft = {
  title: "",
  category: "",
  state: "",
  location: "",
  startDate: "",
  endDate: "",
  organiser: "",
  websiteUrl: "",
  email: "",
  summary: "",
};

function stateName(code: EventState): string {
  return states.find((state) => state.short === code)?.name ?? code;
}

function countLabel(count: number): string {
  return count === 1 ? "1 event" : `${count} events`;
}

function matchLabel(count: number): string {
  return count === 1 ? "1 event matches" : `${count} events match`;
}

export function EventsBoard() {
  const [query, setQuery] = useState("");
  const [stateFilter, setStateFilter] = useState<"All" | EventState>("All");
  const [categoryFilter, setCategoryFilter] = useState<"All" | EventCategory>("All");
  const [draft, setDraft] = useState<EventSubmissionDraft>(emptyDraft);
  const [errors, setErrors] = useState<EventSubmissionErrors>({});
  const [submissions, setSubmissions] = useState<StoredEventSubmission[]>([]);
  const [highlightId, setHighlightId] = useState<string | null>(null);
  const [storedOnDevice, setStoredOnDevice] = useState(true);

  useEffect(() => {
    setSubmissions(readEventSubmissions(window.localStorage.getItem(EVENT_SUBMISSIONS_STORAGE_KEY)));
  }, []);

  useEffect(() => {
    if (!highlightId) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("pending-review")?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
    document.getElementById("pending-review-heading")?.focus({ preventScroll: true });
  }, [highlightId]);

  const calendar = events.filter((event) => isUpcoming(event));
  const filtered = filterEvents(calendar, { query, state: stateFilter, category: categoryFilter });
  const groups = groupEventsByMonth(filtered);
  const forStateCounts = filterEvents(calendar, { query, state: "All", category: categoryFilter });
  const forCategoryCounts = filterEvents(calendar, { query, state: stateFilter, category: "All" });
  const filtersActive = query.trim() !== "" || stateFilter !== "All" || categoryFilter !== "All";

  function resetFilters() {
    setQuery("");
    setStateFilter("All");
    setCategoryFilter("All");
  }

  function updateDraft<K extends keyof EventSubmissionDraft>(key: K, value: EventSubmissionDraft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateEventSubmission(draft);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0];
      const fieldId = first ? `event-${first}` : "";
      document.getElementById(fieldId)?.focus();
      return;
    }

    const id = globalThis.crypto?.randomUUID?.() ?? `submission-${Date.now()}`;
    const submission = toStoredEventSubmission(draft, id, new Date().toISOString());
    const next = [submission, ...submissions];
    setSubmissions(next);
    try {
      window.localStorage.setItem(EVENT_SUBMISSIONS_STORAGE_KEY, JSON.stringify(next));
      setStoredOnDevice(true);
    } catch {
      setStoredOnDevice(false);
    }
    setDraft(emptyDraft);
    setErrors({});
    setHighlightId(submission.id);
  }

  return (
    <>
      <section className="section events-page" style={{ paddingTop: 36 }}>
        <div className="wrap">
          <div className="page-title">
            <p className="kicker">Calendar</p>
            <h1>Events</h1>
            <p className="lede">
              Shooting competitions, gun shows and swap meets, hunting and outdoor expos, club open days, and training.
              Times, tickets and entry rules sit with the organiser. Check the official listing before you travel.
            </p>
            <div className="actions">
              <a className="btn btn-line" href="#submit-event">
                Add your own event
              </a>
            </div>
          </div>

          <aside className="notice">
            <p>
              This is a field guide, not a permit. A listing does not authorise a firearm, a venue, or the day. Community
              submissions are reviewed before they are added to the national calendar.
            </p>
          </aside>

          {submissions.length > 0 ? (
            <PendingSubmissions
              submissions={submissions}
              highlightId={highlightId}
              storedOnDevice={storedOnDevice}
            />
          ) : null}

          <form className="event-filters" role="search" onSubmit={(event) => event.preventDefault()}>
            <div className="event-search-row">
              <div className="event-field">
                <label htmlFor="event-search">Search</label>
                <input
                  id="event-search"
                  className="event-control"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Name, place, organiser or description"
                  autoComplete="off"
                />
              </div>
              <button className="btn btn-line" type="button" onClick={resetFilters} disabled={!filtersActive}>
                Reset filters
              </button>
            </div>

            <div>
              <p className="event-filter-label" id="event-state-label">
                State / territory
              </p>
              <div className="event-chip-row" role="group" aria-labelledby="event-state-label">
                <FilterChip
                  pressed={stateFilter === "All"}
                  count={forStateCounts.length}
                  label="All"
                  onClick={() => setStateFilter("All")}
                />
                {EVENT_STATES.map((code) => {
                  const count = forStateCounts.filter((item) => item.state === code).length;
                  return (
                    <FilterChip
                      key={code}
                      pressed={stateFilter === code}
                      count={count}
                      label={code}
                      accessibleLabel={`${stateName(code)}, ${countLabel(count)}`}
                      onClick={() => setStateFilter(code)}
                    />
                  );
                })}
              </div>
            </div>

            <div>
              <p className="event-filter-label" id="event-category-label">
                Category
              </p>
              <div className="event-chip-row" role="group" aria-labelledby="event-category-label">
                <FilterChip
                  pressed={categoryFilter === "All"}
                  count={forCategoryCounts.length}
                  label="All"
                  onClick={() => setCategoryFilter("All")}
                />
                {EVENT_CATEGORIES.map((category) => (
                  <FilterChip
                    key={category}
                    pressed={categoryFilter === category}
                    count={forCategoryCounts.filter((item) => item.category === category).length}
                    label={category}
                    onClick={() => setCategoryFilter(category)}
                  />
                ))}
              </div>
            </div>
          </form>

          <p className="event-count" aria-live="polite">
            {filtersActive ? matchLabel(filtered.length) : `${countLabel(calendar.length)} on the calendar`}
          </p>

          {filtered.length === 0 ? (
            <div className="event-empty" role="status">
              {filtersActive ? (
                <>
                  <h2 className="event-heading">No matching events</h2>
                  <p>Nothing in the calendar matches that search and those filters.</p>
                  <button className="btn btn-line" type="button" onClick={resetFilters}>
                    Reset filters
                  </button>
                </>
              ) : (
                <>
                  <h2 className="event-heading">No upcoming events</h2>
                  <p>The verified calendar has nothing still ahead. A club can send the next one below.</p>
                </>
              )}
            </div>
          ) : (
            groups.map((group) => (
              <section key={group.key} aria-labelledby={`month-${group.key}`}>
                <h2 id={`month-${group.key}`} className="group-label">
                  {group.label}
                </h2>
                <div className="event-list">
                  {group.events.map((item) => (
                    <EventCard key={item.slug} event={item} />
                  ))}
                </div>
              </section>
            ))
          )}
        </div>
      </section>

      <section id="submit-event" className="section pattern-band events-submit-band">
        <div className="wrap">
          <div className="event-submit">
            <p className="kicker">Clubs and organisers</p>
            <h2 className="event-heading">Add your own event</h2>
            <p className="lede">
              Send an upcoming shooting event, gun show, swap meet, hunting expo, open day or training course. It is
              checked before it goes on the national calendar. Your contact email is for verification only and is not
              published.
            </p>
            <form className="event-form-grid" noValidate onSubmit={onSubmit}>
              <Field id="event-title" label="Event name" error={errors.title} className="event-span">
                <input
                  id="event-title"
                  className="event-control"
                  name="title"
                  value={draft.title}
                  onChange={(event) => updateDraft("title", event.target.value)}
                  aria-required="true"
                  aria-invalid={Boolean(errors.title)}
                  autoComplete="off"
                />
              </Field>

              <Field id="event-category" label="Category" error={errors.category}>
                <select
                  id="event-category"
                  className="event-control"
                  name="category"
                  value={draft.category}
                  onChange={(event) => updateDraft("category", event.target.value)}
                  aria-required="true"
                  aria-invalid={Boolean(errors.category)}
                >
                  <option value="">Select a category</option>
                  {EVENT_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </Field>

              <Field id="event-state" label="State / territory" error={errors.state}>
                <select
                  id="event-state"
                  className="event-control"
                  name="state"
                  value={draft.state}
                  onChange={(event) => updateDraft("state", event.target.value)}
                  aria-required="true"
                  aria-invalid={Boolean(errors.state)}
                >
                  <option value="">Select a state or territory</option>
                  {EVENT_STATES.map((code) => (
                    <option key={code} value={code}>
                      {stateName(code)} ({code})
                    </option>
                  ))}
                </select>
              </Field>

              <Field
                id="event-location"
                label="Venue / suburb & town"
                error={errors.location}
                className="event-span"
              >
                <input
                  id="event-location"
                  className="event-control"
                  name="location"
                  value={draft.location}
                  onChange={(event) => updateDraft("location", event.target.value)}
                  aria-required="true"
                  aria-invalid={Boolean(errors.location)}
                  autoComplete="off"
                />
              </Field>

              <Field id="event-startDate" label="Start date" error={errors.startDate}>
                <input
                  id="event-startDate"
                  className="event-control"
                  name="startDate"
                  type="date"
                  value={draft.startDate}
                  onChange={(event) => updateDraft("startDate", event.target.value)}
                  aria-required="true"
                  aria-invalid={Boolean(errors.startDate)}
                />
              </Field>

              <Field id="event-endDate" label="End date" hint="Optional. Leave blank for a one-day event." error={errors.endDate}>
                <input
                  id="event-endDate"
                  className="event-control"
                  name="endDate"
                  type="date"
                  value={draft.endDate}
                  min={draft.startDate || undefined}
                  onChange={(event) => updateDraft("endDate", event.target.value)}
                  aria-invalid={Boolean(errors.endDate)}
                />
              </Field>

              <Field id="event-organiser" label="Organiser / club name" error={errors.organiser}>
                <input
                  id="event-organiser"
                  className="event-control"
                  name="organiser"
                  value={draft.organiser}
                  onChange={(event) => updateDraft("organiser", event.target.value)}
                  aria-required="true"
                  aria-invalid={Boolean(errors.organiser)}
                  autoComplete="organization"
                />
              </Field>

              <Field id="event-websiteUrl" label="Official website or info URL" hint="Optional" error={errors.websiteUrl}>
                <input
                  id="event-websiteUrl"
                  className="event-control"
                  name="websiteUrl"
                  type="url"
                  inputMode="url"
                  placeholder="https://"
                  value={draft.websiteUrl}
                  onChange={(event) => updateDraft("websiteUrl", event.target.value)}
                  aria-invalid={Boolean(errors.websiteUrl)}
                  autoComplete="url"
                />
              </Field>

              <Field
                id="event-email"
                label="Contact email"
                hint="For verification only. Not published on the calendar."
                error={errors.email}
                className="event-span"
              >
                <input
                  id="event-email"
                  className="event-control"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={draft.email}
                  onChange={(event) => updateDraft("email", event.target.value)}
                  aria-required="true"
                  aria-invalid={Boolean(errors.email)}
                />
              </Field>

              <Field id="event-summary" label="Short description" error={errors.summary} className="event-span">
                <textarea
                  id="event-summary"
                  className="event-control"
                  name="summary"
                  rows={5}
                  value={draft.summary}
                  onChange={(event) => updateDraft("summary", event.target.value)}
                  aria-required="true"
                  aria-invalid={Boolean(errors.summary)}
                />
              </Field>

              <div className="event-span actions">
                <button className="btn btn-rust" type="submit">
                  Submit event for review
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

function FilterChip({
  pressed,
  count,
  label,
  accessibleLabel,
  onClick,
}: {
  pressed: boolean;
  count: number;
  label: string;
  accessibleLabel?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className="event-chip"
      aria-pressed={pressed}
      aria-label={accessibleLabel}
      onClick={onClick}
    >
      <span>{label}</span>
      <span className="event-chip-count">{count}</span>
    </button>
  );
}

function EventCard({ event }: { event: HuntingEvent }) {
  return (
    <article className="event-card">
      <p className="event-date-badge">{formatEventDate(event.startDate, event.endDate)}</p>
      <div>
        <div className="event-pills">
          <span className="event-pill event-pill-state">{event.state}</span>
          <span className="event-pill">{event.category}</span>
        </div>
        <h3>{event.title}</h3>
        <p className="event-place">{event.location}</p>
        <p className="event-organiser">Organiser: {event.organiser}</p>
        <p className="event-summary">{event.summary}</p>
        <a className="event-official" href={event.websiteUrl} target="_blank" rel="noopener noreferrer">
          Official details
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </article>
  );
}

function PendingSubmissions({
  submissions,
  highlightId,
  storedOnDevice,
}: {
  submissions: StoredEventSubmission[];
  highlightId: string | null;
  storedOnDevice: boolean;
}) {
  const highlighted = submissions.find((item) => item.id === highlightId) ?? submissions[0];
  return (
    <section id="pending-review" className="event-pending" aria-labelledby="pending-review-heading">
      <h2 id="pending-review-heading" className="event-heading" tabIndex={-1}>
        Pending review (your submission)
      </h2>
      {highlightId ? (
        <div className="notice" role="status">
          <p>
            {storedOnDevice
              ? "Saved on this device. Community submissions are reviewed before they are added to the national calendar."
              : "This browser did not keep a copy. Send it by email so it can be reviewed. Community submissions are reviewed before they are added to the national calendar."}
          </p>
          {highlighted ? (
            <p>
              <a className="btn btn-line" href={submissionMailto(highlighted)}>
                Send via email
              </a>
            </p>
          ) : null}
        </div>
      ) : (
        <p className="event-pending-note">
          Saved on this device only. Community submissions are reviewed before they are added to the national calendar.
        </p>
      )}
      <div className="event-list">
        {submissions.map((submission) => (
          <article key={submission.id} className="event-card event-card-pending">
            <p className="event-date-badge">{formatEventDate(submission.startDate, submission.endDate)}</p>
            <div>
              <div className="event-pills">
                <span className="event-pill event-pill-pending">Your submission</span>
                <span className="event-pill event-pill-state">{submission.state}</span>
                <span className="event-pill">{submission.category}</span>
              </div>
              <h3>{submission.title}</h3>
              <p className="event-place">{submission.location}</p>
              <p className="event-organiser">Organiser: {submission.organiser}</p>
              <p className="event-summary">{submission.summary}</p>
              <div className="actions">
                {submission.websiteUrl ? (
                  <a
                    className="event-official"
                    href={submission.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Official details
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : null}
                <a className="btn btn-line" href={submissionMailto(submission)}>
                  Send via email
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  hint,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  const errorId = `${id}-error`;
  const hintId = hint ? `${id}-hint` : undefined;
  const describedBy = [hintId, error ? errorId : undefined].filter(Boolean).join(" ") || undefined;
  const control =
    describedBy && isValidElement(children)
      ? cloneElement(children as ReactElement<{ "aria-describedby"?: string }>, { "aria-describedby": describedBy })
      : children;
  return (
    <div className={className ? `event-field ${className}` : "event-field"}>
      <label htmlFor={id}>{label}</label>
      {hint ? (
        <p id={hintId} className="event-hint">
          {hint}
        </p>
      ) : null}
      {control}
      {error ? (
        <p id={errorId} className="event-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import {
  CLAIM_CONTACT_EMAIL,
  LISTING_TYPES,
  REQUEST_TYPES,
  claimMailto,
  submitClaim,
  validateClaim,
  type ClaimErrors,
  type ClaimSubmission,
  type ListingType,
  type RequestType,
} from "@/lib/claims";
import { DIRECTORY_STATES } from "@/lib/directory";

export type ClaimDraft = {
  listingId: string | null;
  listingName: string;
  listingType: ListingType;
  state: string;
  requestType: RequestType;
  /** Card claims keep name, type and state fixed. The page banner leaves them editable. */
  lockIdentity: boolean;
};

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input:not([disabled]), select, [tabindex]:not([tabindex="-1"])';

export function ClaimDialog({ draft, onClose }: { draft: ClaimDraft; onClose: () => void }) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const [listingName, setListingName] = useState(draft.listingName);
  const [listingType, setListingType] = useState<ListingType>(draft.listingType);
  const [state, setState] = useState(draft.state);
  const [requestType, setRequestType] = useState<RequestType>(draft.requestType);
  const [yourName, setYourName] = useState("");
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<ClaimErrors>({});
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState<ClaimSubmission | null>(null);

  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      previous?.focus();
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.querySelector<HTMLElement>("[data-claim-initial]")?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab" || !dialog) return;
      const nodes = [...dialog.querySelectorAll<HTMLElement>(FOCUSABLE)];
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [sent]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const candidate = {
      listingId: draft.listingId,
      listingName: listingName.trim(),
      listingType,
      state,
      requestType,
      yourName: yourName.trim(),
      role: role.trim(),
      email: email.trim(),
      phone: phone.trim(),
      message: message.trim(),
    };
    const nextErrors = validateClaim(candidate);
    setErrors(nextErrors);
    const firstInvalid = (Object.keys(nextErrors) as (keyof ClaimErrors)[])[0];
    if (firstInvalid) {
      dialogRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setBusy(true);
    await submitClaim(candidate as ClaimSubmission);
    setBusy(false);
    setSent(candidate as ClaimSubmission);
  }

  return (
    <div
      className="claim-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="claim-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
      >
        {sent ? (
          <div className="claim-confirm">
            <h2 id={titleId} tabIndex={-1} data-claim-initial>
              Request saved
            </h2>
            <p>
              A copy is stored on this device. Open your email app to send it to {CLAIM_CONTACT_EMAIL}. Nothing is
              delivered until that email is sent.
            </p>
            <div className="claim-actions">
              <a className="btn btn-charcoal" href={claimMailto(sent)}>
                Open in email app
              </a>
              <button type="button" className="btn btn-line" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate>
            <div className="claim-dialog-head">
              <h2 id={titleId}>{draft.lockIdentity ? "Claim this listing" : "Submit a listing"}</h2>
              <button type="button" className="claim-close" onClick={onClose} aria-label="Close">
                Close
              </button>
            </div>
            <p className="claim-intro">
              {draft.lockIdentity
                ? "Tell the site owner you look after this listing. The name, type and state come from the card."
                : "Claim a listing that is missing, or send corrected details. You can edit the name, type and state."}
            </p>

            {draft.lockIdentity ? (
              <dl className="claim-identity">
                <div>
                  <dt>Listing</dt>
                  <dd>{listingName}</dd>
                </div>
                <div>
                  <dt>Type</dt>
                  <dd>{listingType}</dd>
                </div>
                <div>
                  <dt>State</dt>
                  <dd>{state}</dd>
                </div>
              </dl>
            ) : (
              <div className="claim-fields">
                <label>
                  Listing name
                  <input
                    name="listingName"
                    data-claim-initial
                    value={listingName}
                    onChange={(event) => setListingName(event.target.value)}
                    autoComplete="organization"
                    aria-invalid={errors.listingName ? true : undefined}
                    aria-describedby={errors.listingName ? "claim-error-listingName" : undefined}
                  />
                  {errors.listingName ? (
                    <span id="claim-error-listingName" className="claim-error">
                      {errors.listingName}
                    </span>
                  ) : null}
                </label>
                <label>
                  Listing type
                  <select
                    name="listingType"
                    value={listingType}
                    onChange={(event) => setListingType(event.target.value as ListingType)}
                  >
                    {LISTING_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  State or territory
                  <select
                    name="state"
                    value={state}
                    onChange={(event) => setState(event.target.value)}
                    aria-invalid={errors.state ? true : undefined}
                    aria-describedby={errors.state ? "claim-error-state" : undefined}
                  >
                    <option value="">Select a state</option>
                    {DIRECTORY_STATES.map((code) => (
                      <option key={code} value={code}>
                        {code}
                      </option>
                    ))}
                  </select>
                  {errors.state ? (
                    <span id="claim-error-state" className="claim-error">
                      {errors.state}
                    </span>
                  ) : null}
                </label>
              </div>
            )}

            <div className="claim-fields">
              <label>
                Request type
                <select
                  name="requestType"
                  data-claim-initial={draft.lockIdentity ? "" : undefined}
                  value={requestType}
                  onChange={(event) => setRequestType(event.target.value as RequestType)}
                >
                  {REQUEST_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Your name
                <input
                  name="yourName"
                  value={yourName}
                  onChange={(event) => setYourName(event.target.value)}
                  autoComplete="name"
                  aria-invalid={errors.yourName ? true : undefined}
                  aria-describedby={errors.yourName ? "claim-error-yourName" : undefined}
                />
                {errors.yourName ? (
                  <span id="claim-error-yourName" className="claim-error">
                    {errors.yourName}
                  </span>
                ) : null}
              </label>
              <label>
                Role
                <input
                  name="role"
                  value={role}
                  onChange={(event) => setRole(event.target.value)}
                  autoComplete="organization-title"
                  placeholder="Owner, manager, club secretary"
                />
              </label>
              <label>
                Email address
                <input
                  name="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  inputMode="email"
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? "claim-error-email" : undefined}
                />
                {errors.email ? (
                  <span id="claim-error-email" className="claim-error">
                    {errors.email}
                  </span>
                ) : null}
              </label>
              <label>
                <span>
                  Phone <span className="claim-optional">optional</span>
                </span>
                <input
                  name="phone"
                  type="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  autoComplete="tel"
                />
              </label>
              <label>
                <span>
                  Message <span className="claim-optional">optional</span>
                </span>
                <textarea
                  name="message"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  rows={4}
                  placeholder="What should be updated, or how you are connected to this listing."
                />
              </label>
            </div>

            <div className="claim-actions">
              <button type="submit" className="btn btn-charcoal" disabled={busy}>
                {busy ? "Saving…" : "Save request"}
              </button>
              <button type="button" className="btn btn-line" onClick={onClose}>
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

import assert from "node:assert/strict";
import test from "node:test";
import {
  CLAIM_CONTACT_EMAIL,
  claimMailto,
  validateClaim,
  type ClaimSubmission,
} from "../src/lib/claims";

const valid: ClaimSubmission = {
  listingId: "example-metro-counter",
  listingName: "Example Metro Counter",
  listingType: "Gun shop",
  state: "VIC",
  requestType: "Claim existing listing",
  yourName: "Alex Example",
  role: "Owner",
  email: "alex@example.com.au",
  phone: "",
  message: "Placeholder claim for the form.",
};

test("claim validation accepts a complete request and rejects the required gaps", () => {
  assert.deepEqual(validateClaim(valid), {});
  const missing = validateClaim({
    listingName: "  ",
    listingType: "Tackle shop",
    state: "NZ",
    requestType: "Delete",
    yourName: "",
    email: "not-an-email",
  });
  assert.equal(missing.listingName, "Enter the listing name.");
  assert.equal(missing.listingType, "Choose a listing type.");
  assert.equal(missing.state, "Choose a state or territory.");
  assert.equal(missing.requestType, "Choose a request type.");
  assert.equal(missing.yourName, "Enter your name.");
  assert.equal(missing.email, "Enter a valid email address.");
  assert.equal(validateClaim(null).email, "Enter a valid email address.");
});

test("update and new-listing requests are valid claim types", () => {
  assert.deepEqual(validateClaim({ ...valid, requestType: "Update details", listingType: "Shooting range", state: "WA" }), {});
  assert.deepEqual(validateClaim({ ...valid, requestType: "Add a new listing", listingId: null, phone: "0400 000 000" }), {});
});

test("mailto is addressed to the configured contact and carries the claim", () => {
  assert.equal(CLAIM_CONTACT_EMAIL.includes("@"), true);
  const href = claimMailto(valid);
  assert.ok(href.startsWith(`mailto:${CLAIM_CONTACT_EMAIL}?`));
  const decoded = decodeURIComponent(href);
  assert.match(decoded, /Claim existing listing/);
  assert.match(decoded, /Example Metro Counter/);
  assert.match(decoded, /Gun shop/);
  assert.match(decoded, /alex@example.com.au/);
  assert.match(decoded, /example-metro-counter/);
  assert.equal(href.includes("\n"), false);
});

import { validateClaim, type ClaimSubmission } from "@/lib/claims";

/**
 * Accepts a listing claim. Mail is not sent from here.
 * The browser keeps a local copy and offers a mailto link to CLAIM_CONTACT_EMAIL.
 * Replace the body of this handler to hand the payload to Resend, Formspree, or similar.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "The request was not valid JSON." }, { status: 400 });
  }

  const errors = validateClaim(body);
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, errors }, { status: 400 });
  }

  const claim = body as ClaimSubmission;
  console.info(
    JSON.stringify({
      event: "listing-claim",
      requestType: claim.requestType,
      listingType: claim.listingType,
      state: claim.state,
      listingId: claim.listingId,
    }),
  );

  return Response.json({ ok: true });
}

"use client";

import { useState } from "react";
import { ClaimDialog, type ClaimDraft } from "@/components/ClaimDialog";
import { type ListingType } from "@/lib/claims";

export function ClaimListingButton({
  listingId,
  listingName,
  listingType,
  state,
}: {
  listingId: string;
  listingName: string;
  listingType: ListingType;
  state: string;
}) {
  const [claim, setClaim] = useState<ClaimDraft | null>(null);
  return (
    <>
      <button
        type="button"
        className="btn btn-line claim-button"
        onClick={() =>
          setClaim({ listingId, listingName, listingType, state, requestType: "Claim existing listing", lockIdentity: true })
        }
      >
        Claim this listing
      </button>
      {claim ? <ClaimDialog draft={claim} onClose={() => setClaim(null)} /> : null}
    </>
  );
}

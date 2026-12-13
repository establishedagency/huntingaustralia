"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { ClaimDialog, type ClaimDraft } from "@/components/ClaimDialog";
import { type ListingType } from "@/lib/claims";
import {
  emptyFilters,
  filterDirectory,
  filtersAreActive,
  phoneHref,
  resultCountLabel,
  type DirectoryCard,
  type DirectoryFilterState,
  type FilterGroup,
} from "@/lib/directory";

export function Directory({
  cards,
  groups,
  singular,
  plural,
  searchPlaceholder,
  listingType,
}: {
  cards: readonly DirectoryCard[];
  groups: readonly FilterGroup[];
  singular: string;
  plural: string;
  searchPlaceholder: string;
  listingType: ListingType;
}) {
  const searchId = useId();
  const [filters, setFilters] = useState<DirectoryFilterState>(() => emptyFilters(groups));
  const [claim, setClaim] = useState<ClaimDraft | null>(null);
  const shown = useMemo(() => filterDirectory(cards, filters), [cards, filters]);
  const active = filtersAreActive(filters);
  const hasExamples = cards.some((card) => card.isExample);
  const count = resultCountLabel(shown.length, cards.length, singular, plural);

  function toggle(groupId: string, option: string) {
    setFilters((current) => {
      const chosen = current.selected[groupId] ?? [];
      const next = chosen.includes(option) ? chosen.filter((item) => item !== option) : [...chosen, option];
      return { ...current, selected: { ...current.selected, [groupId]: next } };
    });
  }

  function clearOption(groupId: string, option: string) {
    setFilters((current) => ({
      ...current,
      selected: {
        ...current.selected,
        [groupId]: (current.selected[groupId] ?? []).filter((item) => item !== option),
      },
    }));
  }

  function reset() {
    setFilters(emptyFilters(groups));
  }

  const pills: { key: string; label: string; onRemove: () => void }[] = [];
  const query = filters.query.trim();
  if (query) {
    pills.push({
      key: "query",
      label: `Search: ${query}`,
      onRemove: () => setFilters((current) => ({ ...current, query: "" })),
    });
  }
  for (const group of groups) {
    for (const option of filters.selected[group.id] ?? []) {
      pills.push({
        key: `${group.id}:${option}`,
        label: option,
        onRemove: () => clearOption(group.id, option),
      });
    }
  }

  function openCardClaim(card: DirectoryCard) {
    setClaim({
      listingId: card.id,
      listingName: card.name,
      listingType,
      state: card.state,
      requestType: "Claim existing listing",
      lockIdentity: true,
    });
  }

  function openNewClaim() {
    setClaim({
      listingId: null,
      listingName: "",
      listingType,
      state: "",
      requestType: "Add a new listing",
      lockIdentity: false,
    });
  }

  return (
    <div className="directory">
      {hasExamples ? (
        <aside className="notice">
          <p>
            Listings badged Example listing are placeholders so search and filters can be tried. They are not
            businesses, ranges, addresses or phone numbers. Replace them in the data file before relying on this
            directory.
          </p>
        </aside>
      ) : null}

      <div className="claim-banner">
        <p>Own a gun shop or range? Claim or submit your listing.</p>
        <button type="button" className="btn btn-line" onClick={openNewClaim}>
          Claim or submit your listing
        </button>
      </div>

      <form
        className="directory-panel"
        role="search"
        onSubmit={(event) => event.preventDefault()}
      >
        <div className="directory-panel-inner">
          <label className="directory-search" htmlFor={searchId}>
            <span>Search</span>
            <input
              id={searchId}
              type="search"
              value={filters.query}
              placeholder={searchPlaceholder}
              onChange={(event) => setFilters((current) => ({ ...current, query: event.target.value }))}
            />
          </label>

          {groups.map((group) => (
            <fieldset key={group.id} className="directory-group">
              <legend>{group.label}</legend>
              <div className="chip-row">
                {group.options.map((option) => {
                  const pressed = (filters.selected[group.id] ?? []).includes(option);
                  return (
                    <button
                      key={option}
                      type="button"
                      className="chip"
                      aria-pressed={pressed}
                      onClick={() => toggle(group.id, option)}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>
      </form>

      <div className="directory-status">
        <p className="directory-count" aria-live="polite">
          {count}
        </p>
        <div className="directory-status-actions">
          {pills.length > 0 ? (
            <ul className="pill-row">
              {pills.map((pill) => (
                <li key={pill.key}>
                  <button
                    type="button"
                    className="filter-pill"
                    onClick={pill.onRemove}
                    aria-label={`Remove ${pill.label}`}
                  >
                    <span>{pill.label}</span>
                    <span className="filter-pill-x" aria-hidden="true">
                      ×
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
          <button type="button" className="btn btn-line directory-reset" onClick={reset} disabled={!active}>
            Reset filters
          </button>
        </div>
      </div>

      {shown.length === 0 ? (
        <div className="directory-empty">
          <p>
            {cards.length === 0
              ? `No ${plural} have been added yet. They will show here once they are in the data file.`
              : `No ${plural} match these filters.`}
          </p>
          {cards.length > 0 ? (
            <button type="button" className="btn btn-line" onClick={reset}>
              Reset filters
            </button>
          ) : null}
        </div>
      ) : (
        <ul className="directory-results">
          {shown.map((card) => (
            <li key={card.id}>
              <article className="listing-card">
                <div className="listing-card-top">
                  <h2>{card.href ? <Link href={card.href}>{card.name}</Link> : card.name}</h2>
                  <div className="listing-badges">
                    <span className="state-badge">{card.state}</span>
                    {card.isExample ? <span className="example-badge">Example listing</span> : null}
                  </div>
                </div>
                <p className="meta">
                  {card.suburb} {card.postcode}
                </p>
                {card.region ? <p className="listing-region">{card.region}</p> : null}
                <dl className="listing-facts">
                  <div>
                    <dt>Address</dt>
                    <dd>{card.address || <span className="listing-missing">Not listed</span>}</dd>
                  </div>
                  {card.facts.map((fact) => (
                    <div key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                  <div>
                    <dt>Phone</dt>
                    <dd>
                      {card.phone ? (
                        <a href={phoneHref(card.phone)}>{card.phone}</a>
                      ) : (
                        <span className="listing-missing">Not listed</span>
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt>Website</dt>
                    <dd>
                      {card.website && /^https?:\/\//i.test(card.website) ? (
                        <a href={card.website} target="_blank" rel="noopener noreferrer">
                          Website
                        </a>
                      ) : (
                        <span className="listing-missing">Not listed</span>
                      )}
                    </dd>
                  </div>
                </dl>
                {card.tags.length > 0 ? (
                  <div>
                    <p className="listing-tag-label">{card.tagLabel}</p>
                    <ul className="tag-list">
                      {card.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {card.notes ? <p className="listing-notes">{card.notes}</p> : null}
                {card.href ? (
                  <p className="listing-more">
                    <Link href={card.href}>Full listing and sources</Link>
                  </p>
                ) : null}
                <button type="button" className="btn btn-line claim-button" onClick={() => openCardClaim(card)}>
                  Claim this listing
                </button>
              </article>
            </li>
          ))}
        </ul>
      )}
      {claim ? <ClaimDialog key={`${claim.listingId ?? "new"}-${claim.requestType}`} draft={claim} onClose={() => setClaim(null)} /> : null}
    </div>
  );
}

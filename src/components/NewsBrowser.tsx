"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { NewsCard } from "@/components/NewsCard";
import {
  NEWS_STATES,
  filterNews,
  newsCategoryList,
  parseNewsState,
  stateCounts,
  type NewsArticle,
  type NewsState,
} from "@/data/news";

type Filters = {
  state: NewsState | "ALL";
  category: string;
  query: string;
};

function NewsIndex({
  articles,
  filters,
  onChange,
}: {
  articles: readonly NewsArticle[];
  filters: Filters;
  onChange?: (next: Filters) => void;
}) {
  const counts = useMemo(() => stateCounts(articles), [articles]);
  const visible = useMemo(
    () => filterNews(articles, { state: filters.state, category: filters.category, query: filters.query }),
    [articles, filters],
  );
  const countLabel = visible.length === 1 ? "1 report" : `${visible.length} reports`;

  return (
    <div className="news-tools">
      <div>
        <p className="news-label" id="news-state-label">
          State or territory
        </p>
        <div className="news-tabs" role="tablist" aria-labelledby="news-state-label">
          <button
            type="button"
            role="tab"
            aria-selected={filters.state === "ALL"}
            className="news-tab"
            onClick={() => onChange?.({ ...filters, state: "ALL" })}
          >
            All ({articles.length})
          </button>
          {NEWS_STATES.map((code) => (
            <button
              key={code}
              type="button"
              role="tab"
              aria-selected={filters.state === code}
              className="news-tab"
              onClick={() => onChange?.({ ...filters, state: code })}
            >
              {code} ({counts[code]})
            </button>
          ))}
        </div>
      </div>

      <div className="news-tools-row">
        <div>
          <p className="news-label" id="news-category-label">
            Category
          </p>
          <div className="news-cats" role="group" aria-labelledby="news-category-label">
            <button
              type="button"
              className="news-cat"
              aria-pressed={filters.category === "All"}
              onClick={() => onChange?.({ ...filters, category: "All" })}
            >
              All
            </button>
            {newsCategoryList.map((category) => (
              <button
                key={category}
                type="button"
                className="news-cat"
                aria-pressed={filters.category === category}
                onClick={() => onChange?.({ ...filters, category })}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        <form className="news-search-form" role="search" onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="news-search">Search</label>
          <input
            id="news-search"
            type="search"
            value={filters.query}
            placeholder="Title, summary, source or text"
            onChange={(event) => onChange?.({ ...filters, query: event.target.value })}
          />
        </form>
      </div>

      <p className="news-count" aria-live="polite">
        {countLabel}
      </p>

      {visible.length === 0 ? (
        <p className="news-empty">No reports match those filters.</p>
      ) : (
        <div className="news-grid">
          {visible.map((article) => (
            <NewsCard key={article.slug} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}

export function NewsBrowserFallback({ articles }: { articles: readonly NewsArticle[] }) {
  return <NewsIndex articles={articles} filters={{ state: "ALL", category: "All", query: "" }} />;
}

export function NewsBrowser({ articles }: { articles: readonly NewsArticle[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const state = parseNewsState(searchParams.get("state"));
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  function onChange(next: Filters) {
    setCategory(next.category);
    setQuery(next.query);
    if (next.state !== state) {
      const params = new URLSearchParams(searchParams.toString());
      if (next.state === "ALL") params.delete("state");
      else params.set("state", next.state);
      const qs = params.toString();
      router.replace(qs ? `/news?${qs}` : "/news", { scroll: false });
    }
  }

  return <NewsIndex articles={articles} filters={{ state, category, query }} onChange={onChange} />;
}

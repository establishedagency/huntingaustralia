import assert from "node:assert/strict";
import test from "node:test";
import {
  NEWS_STATES,
  articleMatchesQuery,
  filterNews,
  formatNewsDate,
  getNewsArticle,
  newsArticles,
  newsByDate,
  newsCategories,
  parseNewsState,
  relatedNews,
  stateCounts,
  stateGuidePath,
} from "../src/data/news";

test("news dataset has 24 articles, three per state", () => {
  assert.equal(newsArticles.length, 24);
  const counts = stateCounts();
  for (const state of NEWS_STATES) assert.equal(counts[state], 3, state);
});

test("every article has four paragraphs, a source and a unique slug", () => {
  const slugs = new Set<string>();
  for (const article of newsArticles) {
    assert.equal(article.body.length, 4, article.slug);
    for (const paragraph of article.body) assert.ok(paragraph.trim().length > 40, article.slug);
    assert.match(article.publishedAt, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(article.sourceUrl, /^https:\/\//);
    assert.ok(article.sourceName.trim().length > 0);
    assert.ok(article.stateName.trim().length > 0);
    assert.ok(!slugs.has(article.slug), article.slug);
    slugs.add(article.slug);
  }
});

test("categories come from the dataset and dates sort newest first", () => {
  assert.deepEqual(newsCategories(), [
    "Seasons & Licensing",
    "Game Management",
    "Public Land",
    "Pest Control",
    "Firearms & Policy",
  ]);
  assert.equal(formatNewsDate("2026-12-10"), "10 Dec 2026");
  assert.equal(formatNewsDate("2026-06-03"), "3 Jun 2026");
  const sorted = newsByDate();
  assert.equal(sorted[0]?.publishedAt, "2026-12-10");
  for (let index = 1; index < sorted.length; index += 1) {
    const previous = sorted[index - 1];
    const current = sorted[index];
    assert.ok(previous.publishedAt >= current.publishedAt);
    if (previous.publishedAt === current.publishedAt) {
      assert.ok(previous.slug.localeCompare(current.slug, "en-AU") <= 0);
    }
  }
});

test("search, state filters and related articles stay inside the dataset", () => {
  const duck = getNewsArticle("vic-duck-season-2026-bag-limit");
  assert.ok(duck);
  assert.equal(articleMatchesQuery(duck, "Game Management Authority"), true);
  assert.equal(articleMatchesQuery(duck, "nine-bird"), true);
  assert.equal(articleMatchesQuery(duck, "no-such-phrase"), false);
  const victorian = filterNews(newsByDate(), { state: "VIC" });
  assert.equal(victorian.length, 3);
  assert.ok(victorian.every((article) => article.state === "VIC"));
  assert.equal(parseNewsState("vic"), "VIC");
  assert.equal(parseNewsState("nope"), "ALL");
  const related = relatedNews(duck);
  assert.equal(related.length, 2);
  assert.ok(related.every((article) => article.state === "VIC" && article.slug !== duck.slug));
  assert.equal(stateGuidePath("NSW"), "/states/nsw");
});

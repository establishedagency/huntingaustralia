import seed from "./news-seed.json";

export const NEWS_STATES = ["VIC", "NSW", "QLD", "SA", "WA", "TAS", "NT", "ACT"] as const;

export type NewsState = (typeof NEWS_STATES)[number];

export type NewsArticle = {
  slug: string;
  state: NewsState;
  stateName: string;
  title: string;
  summary: string;
  publishedAt: string;
  category: string;
  body: readonly [string, string, string, string];
  sourceName: string;
  sourceUrl: string;
};

type SeedArticle = {
  slug: string;
  state: string;
  stateName: string;
  title: string;
  summary: string;
  publishedAt: string;
  category: string;
  body: string[];
  sourceName: string;
  sourceUrl: string;
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

const seedArticles: readonly SeedArticle[] = seed;

function isNewsState(value: string): value is NewsState {
  return (NEWS_STATES as readonly string[]).includes(value);
}

function toArticle(item: SeedArticle): NewsArticle {
  if (!isNewsState(item.state)) {
    throw new Error(`Unknown news state: ${item.state}`);
  }
  if (item.body.length !== 4) {
    throw new Error(`News article ${item.slug} must have four paragraphs`);
  }
  const [first, second, third, fourth] = item.body;
  return {
    slug: item.slug,
    state: item.state,
    stateName: item.stateName,
    title: item.title,
    summary: item.summary,
    publishedAt: item.publishedAt,
    category: item.category,
    body: [first, second, third, fourth],
    sourceName: item.sourceName,
    sourceUrl: item.sourceUrl,
  };
}

export const newsArticles: readonly NewsArticle[] = seedArticles.map(toArticle);

export function newsCategories(articles: readonly NewsArticle[] = newsArticles): string[] {
  const seen: string[] = [];
  for (const article of articles) {
    if (!seen.includes(article.category)) seen.push(article.category);
  }
  return seen;
}

export const newsCategoryList: readonly string[] = newsCategories();

export function newsByDate(articles: readonly NewsArticle[] = newsArticles): NewsArticle[] {
  return [...articles].sort((a, b) => {
    if (a.publishedAt === b.publishedAt) return a.slug.localeCompare(b.slug, "en-AU");
    return a.publishedAt < b.publishedAt ? 1 : -1;
  });
}

export function getNewsArticle(slug: string): NewsArticle | undefined {
  return newsArticles.find((article) => article.slug === slug);
}

export function relatedNews(article: NewsArticle): NewsArticle[] {
  return newsByDate(
    newsArticles.filter((item) => item.state === article.state && item.slug !== article.slug),
  );
}

export function stateGuidePath(state: NewsState): string {
  return `/states/${state.toLowerCase()}`;
}

export function formatNewsDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;
  const month = MONTHS[Number(match[2]) - 1];
  if (!month) return isoDate;
  return `${Number(match[3])} ${month} ${match[1]}`;
}

export function stateCounts(articles: readonly NewsArticle[] = newsArticles): Record<NewsState, number> {
  const counts = Object.fromEntries(NEWS_STATES.map((state) => [state, 0])) as Record<NewsState, number>;
  for (const article of articles) counts[article.state] += 1;
  return counts;
}

export function parseNewsState(value: string | null | undefined): NewsState | "ALL" {
  if (!value) return "ALL";
  const code = value.trim().toUpperCase();
  return isNewsState(code) ? code : "ALL";
}

export function articleMatchesQuery(article: NewsArticle, query: string): boolean {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  const haystack = [article.title, article.summary, article.sourceName, ...article.body].join("\n").toLowerCase();
  return haystack.includes(needle);
}

export function filterNews(
  articles: readonly NewsArticle[],
  options: { state?: NewsState | "ALL"; category?: string; query?: string },
): NewsArticle[] {
  const state = options.state ?? "ALL";
  const category = options.category && options.category !== "All" ? options.category : "All";
  const query = options.query ?? "";
  return articles.filter((article) => {
    if (state !== "ALL" && article.state !== state) return false;
    if (category !== "All" && article.category !== category) return false;
    return articleMatchesQuery(article, query);
  });
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { NewsBrowser, NewsBrowserFallback } from "@/components/NewsBrowser";
import { newsArticles, newsByDate } from "@/data/news";

export const metadata: Metadata = {
  title: "News",
  description:
    "National Australian hunting news: licensing, seasons, game management and public-land access, with a primary source on every report.",
  alternates: { canonical: "/news" },
};

export default function NewsPage() {
  const articles = newsByDate(newsArticles);

  return (
    <>
      <header className="news-hero pattern-band">
        <div className="wrap page-title">
          <p className="kicker">National feed</p>
          <h1>News</h1>
          <p className="lede">
            Hunting, licensing, seasons and public-land access from every Australian state and territory. Each
            report names its publisher. The notice on that site is the rule.
          </p>
        </div>
      </header>
      <section className="section news-index">
        <div className="wrap">
          <Suspense fallback={<NewsBrowserFallback articles={articles} />}>
            <NewsBrowser articles={articles} />
          </Suspense>
        </div>
      </section>
    </>
  );
}

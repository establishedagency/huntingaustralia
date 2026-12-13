import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NewsCard } from "@/components/NewsCard";
import { formatNewsDate, getNewsArticle, newsArticles, relatedNews, stateGuidePath } from "@/data/news";
import { OG_IMAGE } from "@/lib/media";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return newsArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getNewsArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: `/news/${article.slug}` },
    openGraph: {
      type: "article",
      publishedTime: article.publishedAt,
      url: `/news/${article.slug}`,
      siteName: "Hunting Australia",
      locale: "en_AU",
      images: [OG_IMAGE],
    },
  };
}

export default async function NewsArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const article = getNewsArticle(slug);
  if (!article) notFound();
  const related = relatedNews(article);

  return (
    <>
      <article className="section news-detail">
        <div className="wrap">
          <nav className="news-crumb" aria-label="Breadcrumb">
            <Link href="/news">News</Link>
            <span aria-hidden="true">/</span>
            <Link href={`/news?state=${article.state}`}>{article.state}</Link>
          </nav>
          <div className="news-article">
            <div className="news-card-meta">
              <span className="news-pill news-pill-state">{article.state}</span>
              <span className="news-pill news-pill-cat">{article.category}</span>
              <time dateTime={article.publishedAt}>{formatNewsDate(article.publishedAt)}</time>
            </div>
            <h1>{article.title}</h1>
            {article.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <aside className="news-source">
              <h2>Primary source</h2>
              <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer">
                {article.sourceName}
              </a>
              <p>Opens the publisher’s page in a new tab. This guide did not issue the notice.</p>
            </aside>
          </div>
        </div>
      </article>
      <section className="section news-related">
        <div className="wrap">
          <h2 className="group-label">More from {article.stateName}</h2>
          <div className="news-grid">
            {related.map((item) => (
              <NewsCard key={item.slug} article={item} heading="h3" />
            ))}
          </div>
          <p className="news-exit">
            <Link href="/news">All news</Link>
            <span aria-hidden="true"> · </span>
            <Link href={stateGuidePath(article.state)}>{article.stateName} guide</Link>
          </p>
        </div>
      </section>
    </>
  );
}

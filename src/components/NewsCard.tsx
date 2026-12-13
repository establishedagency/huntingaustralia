import Link from "next/link";
import { formatNewsDate, type NewsArticle } from "@/data/news";

export function NewsCard({
  article,
  heading = "h2",
}: {
  article: NewsArticle;
  heading?: "h2" | "h3";
}) {
  const Title = heading;

  return (
    <article className="news-card">
      <div className="news-card-meta">
        <span className="news-pill news-pill-state">{article.state}</span>
        <span className="news-pill news-pill-cat">{article.category}</span>
        <time dateTime={article.publishedAt}>{formatNewsDate(article.publishedAt)}</time>
      </div>
      <Title>
        <Link href={`/news/${article.slug}`}>{article.title}</Link>
      </Title>
      <p>{article.summary}</p>
      <p className="news-source-name">{article.sourceName}</p>
    </article>
  );
}

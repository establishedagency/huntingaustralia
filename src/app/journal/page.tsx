import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/Photo";
import { blogPhoto } from "@/lib/media";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Journal",
  description: "Notes on licensing, public-land access, seasons, deer stalking and firearm safety.",
};

export default function JournalPage() {
  return (
    <section className="section" style={{ paddingTop: 36 }}>
      <div className="wrap">
        <div className="page-title">
          <p className="kicker">Notes</p>
          <h1>Journal</h1>
          <p className="lede">Five pieces. They are written to be read before a map, and to send you to the authority that publishes the map.</p>
        </div>
        <div className="post-grid">
          {posts.map((post) => (
            <Link key={post.slug} href={`/journal/${post.slug}`} className="post-card">
              <Photo photo={blogPhoto(post.slug)} alt={post.alt} sizes="(max-width: 760px) 100vw, 33vw" />
              <div>
                <p className="meta">{post.kicker}</p>
                <h2>{post.title}</h2>
                <p>{post.standfirst}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

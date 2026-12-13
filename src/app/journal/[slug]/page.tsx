import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Banner } from "@/components/Banner";
import { blogPhoto } from "@/lib/media";
import { getPost, posts } from "@/lib/posts";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.standfirst,
    openGraph: { images: [{ url: blogPhoto(post.slug).src, alt: post.alt }] },
  };
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <>
      <Banner
        photo={blogPhoto(post.slug)}
        alt={post.alt}
        eyebrow={post.kicker}
        title={post.title}
        lede={post.standfirst}
        priority
      />
      <section className="section">
        <div className="wrap prose">
          {post.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            <Link href="/journal">All notes</Link>
            {" · "}
            <Link href="/licensing">Licences</Link>
            {" · "}
            <Link href="/areas">Areas</Link>
          </p>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "../../components/header";
import { PageText, PhotoColumn } from "../../components/motion";
import { urls } from "../../lib/data";
import { formatDate } from "../../lib/date";
import { getPosts } from "../../lib/posts";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPosts().find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    openGraph: {
      type: "article",
      title: post.title,
      publishedTime: post.date,
      images: post.photo ? [post.photo] : undefined,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const posts = getPosts();
  const i = posts.findIndex((p) => p.slug === slug);
  if (i === -1) notFound();
  const post = posts[i];
  const older = posts[i + 1];

  const text = (
    <PageText>
      <div className={post.photo ? "md:ml-[36%]" : ""}>
        <div className="mx-auto max-w-[680px] px-6 py-12 md:py-16">
          <Header />
          <main className="mt-20 md:mt-28">
            <article>
              <h1 className="text-balance text-[36px] font-medium leading-[1.15] md:text-[44px]">
                {post.title}
              </h1>
              <time dateTime={post.date} className="mt-4 block text-muted">
                {formatDate(post.date)}
              </time>
              <div className="prose mt-12" dangerouslySetInnerHTML={{ __html: post.html }} />
            </article>
            <footer className="mt-20 space-y-3 border-t border-rule pt-8">
              <p>
                <a
                  href={`${urls.email}?subject=${encodeURIComponent(post.title)}`}
                  className="link"
                >
                  Write to me about this
                </a>
              </p>
              {older && (
                <p className="text-muted">
                  Before this:{" "}
                  <Link href={`/writing/${older.slug}`} className="link text-ink">
                    {older.title}
                  </Link>
                </p>
              )}
            </footer>
          </main>
        </div>
      </div>
    </PageText>
  );

  if (!post.photo) return text;

  return (
    <>
      <PhotoColumn className="h-[50svh] md:w-[36%]">
        <Image
          src={post.photo}
          alt={post.photoAlt ?? ""}
          fill
          priority
          // Same as on the home page, so the browser already has the file when it glides over
          sizes="(max-width: 768px) 100vw, 54vw"
          className="object-cover"
        />
      </PhotoColumn>
      {text}
    </>
  );
}

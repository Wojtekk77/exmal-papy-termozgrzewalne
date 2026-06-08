import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, PhoneCall } from "lucide-react";
import { PostCard } from "@/components/PostCard";
import { getPostBySlug, getPostSlugs, getRelatedPosts } from "@/lib/posts";
import { absoluteUrl, phoneHref, siteConfig } from "@/lib/site";

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Wpis nie znaleziony"
    };
  }

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: absoluteUrl(`/blog/${post.slug}`)
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: absoluteUrl(`/blog/${post.slug}`),
      type: "article",
      publishedTime: post.date,
      images: [
        {
          url: absoluteUrl(siteConfig.images.hero),
          width: 1800,
          height: 1200,
          alt: "Dekarz pracujący na dachu podczas krycia"
        }
      ]
    }
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post.slug);

  return (
    <main>
      <article>
        <header className="bg-stone-950 px-4 py-14 text-white sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <Link
              href="/blog"
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-stone-300 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Wróć do bloga
            </Link>
            <p className="mb-4 inline-flex rounded-lg bg-red-700 px-3 py-2 text-sm font-bold">
              {post.category}
            </p>
            <h1 className="break-words text-3xl font-black leading-tight sm:text-5xl">{post.title}</h1>
            <p className="mt-5 text-lg leading-8 text-stone-300">{post.description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-stone-300">
              <span className="inline-flex items-center gap-2">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                {new Intl.DateTimeFormat("pl-PL", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric"
                }).format(new Date(post.date))}
              </span>
              <span>{post.readingTime}</span>
            </div>
          </div>
        </header>

        <div className="px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div
              className="article-content rounded-lg border border-stone-200 bg-white p-6 shadow-sm shadow-stone-950/5 sm:p-8"
              dangerouslySetInnerHTML={{ __html: post.contentHtml }}
            />
          </div>
        </div>
      </article>

      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-4xl gap-5 rounded-lg bg-red-700 p-6 text-white sm:p-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="text-2xl font-black">Chcesz omówić swój dach?</h2>
            <p className="mt-3 text-sm leading-6 text-red-50">
              Zadzwoń i umów bezpłatne oględziny w Białymstoku lub okolicy.
            </p>
          </div>
          <a
            href={phoneHref}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-black text-red-800 transition hover:bg-stone-100"
          >
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            {siteConfig.phoneDisplay}
          </a>
        </div>
      </section>

      <section className="border-t border-stone-200 bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-black text-stone-950">Powiązane poradniki</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {relatedPosts.map((relatedPost) => (
              <PostCard key={relatedPost.slug} post={relatedPost} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import type { PostMeta } from "@/lib/posts";

type PostCardProps = {
  post: PostMeta;
};

export function PostCard({ post }: PostCardProps) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-stone-200 bg-white p-5 shadow-sm shadow-stone-950/5">
      <div className="mb-4 flex flex-wrap items-center gap-3 text-xs font-semibold text-stone-500">
        <span className="rounded-lg bg-stone-100 px-3 py-1 text-stone-700">{post.category}</span>
        <span className="inline-flex items-center gap-1">
          <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
          {new Intl.DateTimeFormat("pl-PL", {
            day: "2-digit",
            month: "long",
            year: "numeric"
          }).format(new Date(post.date))}
        </span>
      </div>
      <h3 className="text-xl font-black leading-snug text-stone-950">
        <Link href={`/blog/${post.slug}`} className="hover:text-red-800">
          {post.title}
        </Link>
      </h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-stone-700">{post.description}</p>
      <Link
        href={`/blog/${post.slug}`}
        className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-red-800 hover:text-stone-950"
      >
        Czytaj poradnik
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </article>
  );
}

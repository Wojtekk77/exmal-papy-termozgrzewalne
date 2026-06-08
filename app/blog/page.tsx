import type { Metadata } from "next";
import { PostCard } from "@/components/PostCard";
import { SectionHeading } from "@/components/SectionHeading";
import { getAllPosts } from "@/lib/posts";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog o papie termozgrzewalnej i dachach płaskich",
  description:
    "Poradnik EXMAL: papa termozgrzewalna, docieplanie dachów, dachy płaskie i lokalne wskazówki dla Białegostoku oraz okolic.",
  alternates: {
    canonical: absoluteUrl("/blog")
  }
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main>
      <section className="bg-stone-950 px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-bold uppercase text-red-300">Poradnik</p>
          <h1 className="max-w-4xl break-words text-3xl font-black leading-tight sm:text-5xl">
            Blog o papie termozgrzewalnej, dociepleniach i dachach płaskich
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-stone-300">
            Praktyczne artykuły dla osób z Białegostoku i okolic, które planują krycie dachu
            papą, docieplenie lub sprawdzenie przecieków.
          </p>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Najnowsze wpisy"
            description="Treści są pisane prostym językiem, ale wyjaśniają najważniejsze techniczne pojęcia przed rozmową o wycenie."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

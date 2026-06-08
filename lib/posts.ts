import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkHtml from "remark-html";

const postsDirectory = path.join(process.cwd(), "content", "blog");

export type PostMeta = {
  title: string;
  description: string;
  date: string;
  slug: string;
  category: string;
};

export type BlogPost = PostMeta & {
  contentHtml: string;
  readingTime: string;
};

function estimateReadingTime(content: string) {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 180));
  return `${minutes} min czytania`;
}

function assertPostMeta(data: Record<string, unknown>, fileName: string): PostMeta {
  const requiredFields = ["title", "description", "date", "slug", "category"];

  for (const field of requiredFields) {
    if (typeof data[field] !== "string" || data[field].length === 0) {
      throw new Error(`Missing required frontmatter field "${field}" in ${fileName}`);
    }
  }

  return {
    title: data.title as string,
    description: data.description as string,
    date: data.date as string,
    slug: data.slug as string,
    category: data.category as string
  };
}

export const getAllPosts = cache((): PostMeta[] => {
  const fileNames = fs.readdirSync(postsDirectory);

  return fileNames
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => {
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data } = matter(fileContents);

      return assertPostMeta(data, fileName);
    })
    .sort((first, second) => (first.date < second.date ? 1 : -1));
});

export function getPostSlugs() {
  return getAllPosts().map((post) => post.slug);
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const fileNames = fs.readdirSync(postsDirectory).filter((fileName) => fileName.endsWith(".md"));

  for (const fileName of fileNames) {
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);
    const meta = assertPostMeta(data, fileName);

    if (meta.slug !== slug) {
      continue;
    }

    const processedContent = await remark().use(remarkGfm).use(remarkHtml).process(content);

    return {
      ...meta,
      contentHtml: processedContent.toString(),
      readingTime: estimateReadingTime(content)
    };
  }

  return null;
}

export function getRelatedPosts(slug: string, limit = 3) {
  return getAllPosts()
    .filter((post) => post.slug !== slug)
    .slice(0, limit);
}

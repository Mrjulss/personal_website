import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import type { Row } from "../components/row-list";
import { formatDate } from "./date";

const dir = path.join(process.cwd(), "content/posts");

export interface Post {
  slug: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  /** Path under /public, e.g. /posts/lake.jpg */
  photo?: string;
  photoAlt?: string;
  html: string;
}

function read(file: string): (Post & { draft: boolean }) | null {
  const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
  const draft = data.draft === true;
  if (draft && process.env.NODE_ENV === "production") return null;
  const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date);
  if (!data.title || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error(`content/posts/${file} needs a title and a date like 2027-01-10`);
  }
  return {
    slug: file.replace(/\.md$/, ""),
    title: String(data.title),
    date,
    photo: data.photo,
    photoAlt: data.photoAlt,
    draft,
    html: marked.parse(content, { async: false }),
  };
}

/** All posts, newest first. Files starting with an underscore are ignored. */
export function getPosts(): Post[] {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map(read)
    .filter((p): p is NonNullable<typeof p> => p !== null)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function toRow({ slug, title, date, photo }: Post): Row {
  return { href: `/writing/${slug}`, title, note: formatDate(date), photo };
}

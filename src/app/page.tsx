import Summit from "./components/summit";
import { projects } from "./lib/data";
import { getPosts, toRow } from "./lib/posts";

const RECENT = 4;

export default function Home() {
  const posts = getPosts();

  return (
    <Summit
      writing={posts.slice(0, RECENT).map(toRow)}
      total={posts.length}
      projects={projects
        .filter((p) => p.home)
        .map(({ slug, title, period, short }) => ({
          href: `/projects#${slug}`,
          title,
          note: period,
          preview: short,
        }))}
    />
  );
}

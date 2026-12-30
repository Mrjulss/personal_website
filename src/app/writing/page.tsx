import type { Metadata } from "next";
import RowList from "../components/row-list";
import TextPage from "../components/text-page";
import { getPosts, toRow } from "../lib/posts";

export const metadata: Metadata = {
  title: "Writing",
  description: "Something new every second Sunday, written by Julian Sibbing without AI.",
};

export default function WritingPage() {
  const posts = getPosts();

  return (
    <TextPage title="Writing" current="/writing">
      <p className="mb-12 text-muted">
        Something new every second Sunday, written by me and without AI. You can follow along by{" "}
        <a href="/feed.xml" className="link">
          RSS
        </a>
        .
      </p>
      {posts.length > 0 ? <RowList rows={posts.map(toRow)} /> : <p>The first one is on its way.</p>}
    </TextPage>
  );
}

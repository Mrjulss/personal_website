import type { Metadata } from "next";
import TextPage from "../components/text-page";
import { projects } from "../lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description: "Web platforms, machine learning tools and university projects by Julian Sibbing.",
};

export default function ProjectsPage() {
  return (
    <TextPage title="Projects" current="/projects">
      <ul className="space-y-10">
        {projects.map((p) => (
          <li key={p.slug} id={p.slug} className="scroll-mt-12">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6">
              <h2 className="font-medium">
                {p.href ? (
                  <a href={p.href} className="link">
                    {p.title}
                  </a>
                ) : (
                  p.title
                )}
              </h2>
              <span className="text-muted">{p.period}</span>
            </div>
            <p className="mt-2 text-muted">{p.description}</p>
          </li>
        ))}
      </ul>
    </TextPage>
  );
}

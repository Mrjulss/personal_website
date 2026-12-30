import type { Metadata } from "next";
import TextPage from "../components/text-page";
import {
  achievements,
  education,
  experience,
  skillGroups,
  email,
  urls,
  volunteering,
} from "../lib/data";

export const metadata: Metadata = {
  title: "CV",
  description: "Work, education and skills of Julian Sibbing.",
};

function Entry({
  title,
  place,
  period,
  notes,
}: {
  title: string;
  place: string;
  period: string;
  notes: string[];
}) {
  return (
    <li>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6">
        <h3 className="font-medium">{title}</h3>
        <span className="text-muted">{period}</span>
      </div>
      <p>{place}</p>
      <ul className="mt-2 space-y-1 text-muted">
        {notes.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </li>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-16">
      <h2 className="mb-6 text-[24px] font-medium">{title}</h2>
      {children}
    </section>
  );
}

export default function CvPage() {
  return (
    <TextPage title="CV" current="/cv">
      <p className="flex flex-wrap gap-x-6 gap-y-3">
        <a href={urls.email} className="link">
          {email}
        </a>
        <a href={urls.cv} className="link">
          Open as PDF
        </a>
      </p>

      <Section title="Work">
        <ul className="space-y-9">
          {experience.map((e) => (
            <Entry
              key={e.company + e.period}
              title={e.role}
              place={`${e.company}, ${e.location}`}
              period={e.period}
              notes={e.bullets}
            />
          ))}
        </ul>
      </Section>

      <Section title="Education">
        <ul className="space-y-9">
          {education.map((e) => (
            <Entry
              key={e.school + e.period}
              title={e.degree}
              place={`${e.school}, ${e.location}`}
              period={e.period}
              notes={e.details}
            />
          ))}
        </ul>
      </Section>

      <Section title="Awards and volunteering">
        <ul className="space-y-2">
          {[...achievements, ...volunteering].map((v) => (
            <li key={v}>{v}</li>
          ))}
        </ul>
      </Section>

      <Section title="Skills">
        <dl className="space-y-2">
          {skillGroups.map((g) => (
            <div key={g.label} className="sm:grid sm:grid-cols-[180px_1fr]">
              <dt className="text-muted">{g.label}</dt>
              <dd>{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </TextPage>
  );
}

import Link from "next/link";

const pages = [
  { href: "/writing", label: "Writing" },
  { href: "/projects", label: "Projects" },
  { href: "/cv", label: "CV" },
];

export default function Header({ current }: { current?: string }) {
  return (
    <header className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
      <Link href="/" className="font-medium">
        Julian Sibbing
      </Link>
      <nav aria-label="Main" className="flex gap-6">
        {pages.map((page) =>
          page.href === current ? (
            <span key={page.href} aria-current="page" className="text-muted">
              {page.label}
            </span>
          ) : (
            <Link key={page.href} href={page.href} className="link">
              {page.label}
            </Link>
          ),
        )}
      </nav>
    </header>
  );
}

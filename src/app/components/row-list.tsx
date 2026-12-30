"use client";

import Link from "next/link";

export interface Row {
  href: string;
  title: string;
  /** Shown on the right, such as a date */
  note: string;
  /** Takes the place of the note when someone points at the row */
  preview?: string;
  /** Path under /public, slides in on the home page */
  photo?: string;
}

export default function RowList({
  rows,
  onPoint,
}: {
  rows: Row[];
  onPoint?: (row: Row | null) => void;
}) {
  return (
    <ul onMouseLeave={() => onPoint?.(null)} className="row-list -my-1.5">
      {rows.map((row) => (
        <li key={row.href}>
          <Link
            href={row.href}
            onMouseEnter={() => onPoint?.(row)}
            onFocus={() => onPoint?.(row)}
            onBlur={() => onPoint?.(null)}
            className="row flex flex-wrap items-baseline justify-between gap-x-6 py-1.5"
          >
            <span className="link">{row.title}</span>
            <span className={`text-muted ${row.preview ? "row-swap" : ""}`}>
              <span>{row.note}</span>
              {row.preview && <span>{row.preview}</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

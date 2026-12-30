/// <reference types="react/canary" />
import { ViewTransition } from "react";

/**
 * The photo column. Every page with a photo uses the same name, so moving
 * between two of them glides the photo from one place to the other.
 *
 * Both boundaries must be the outermost element of a page: React only plays
 * enter and exit when no other element sits above them.
 */
export function PhotoColumn({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  return (
    <ViewTransition name="photo" share="photo" enter="page" exit="page" default="none">
      <div
        className={`relative overflow-hidden md:fixed md:left-0 md:top-0 md:h-screen ${className}`}
      >
        {children}
      </div>
    </ViewTransition>
  );
}

/** The text of a page: the old one fades out, then the new one fades in. */
export function PageText({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
}

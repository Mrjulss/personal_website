"use client";

import Image from "next/image";
import Link from "next/link";
import { email, urls } from "../lib/data";
import { PageText, PhotoColumn } from "./motion";
import { PhotoStack, usePhotoStack } from "./photo-stack";
import RowList, { type Row } from "./row-list";

export default function Summit({
  writing,
  total,
  projects,
}: {
  /** The latest posts */
  writing: Row[];
  /** How many posts there are altogether */
  total: number;
  projects: Row[];
}) {
  const { layers, show, settle } = usePhotoStack();

  return (
    <>
      <PhotoColumn className="h-[62svh] md:w-[54%]">
        <Image
          src="/main.jpeg"
          alt="Julian sitting on a rocky ridge on the Zugspitze, above the clouds"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 54vw"
          className="object-cover object-[50%_100%]"
        />
        {/* Pointing at a post slides in the photo that belongs to it */}
        <PhotoStack
          photos={writing.flatMap((row) => row.photo ?? [])}
          layers={layers}
          settle={settle}
        />
      </PhotoColumn>

      <PageText>
        <main className="flex flex-col md:ml-[54%] md:min-h-screen justify-between gap-12 px-6 py-12 md:px-14 md:py-16">
          <div>
            <h1 className="font-medium">Julian Sibbing</h1>
            <p className="mt-2 max-w-[25em] text-muted">
              I build software at the intersection of engineering, machine learning and product.
              Right now I do that at Lio in Munich, as a Forward Deployed AI Engineer.
            </p>
          </div>

          {/* Until there is something to read, the projects come first */}
          <div className={`flex gap-12 ${writing.length > 0 ? "flex-col" : "flex-col-reverse"}`}>
            <section>
              <h2 className="mb-4 font-medium">Writing, every second Sunday</h2>
              {writing.length > 0 ? (
                <RowList rows={writing} onPoint={(row) => show(row?.photo)} />
              ) : (
                <p className="text-muted">The first one is on its way.</p>
              )}
              {total > writing.length && (
                <p className="mt-4">
                  <Link href="/writing" className="link">
                    All {total} posts
                  </Link>
                </p>
              )}
            </section>

            <section>
              <h2 className="mb-4 font-medium">Projects</h2>
              <RowList rows={projects} />
            </section>
          </div>

          <div>
            <p className="mb-3">
              <a href={urls.email} className="link">
                {email}
              </a>
            </p>
            <nav aria-label="Main" className="flex flex-wrap gap-x-6 gap-y-3">
              <Link href="/projects" className="link">
                All projects
              </Link>
              <Link href="/cv" className="link">
                CV
              </Link>
              <a href={urls.github} className="link">
                GitHub
              </a>
              <a href={urls.linkedin} className="link">
                LinkedIn
              </a>
            </nav>
          </div>
        </main>
      </PageText>
    </>
  );
}

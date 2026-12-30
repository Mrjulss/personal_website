# juliansibbing.de

Next.js and Tailwind CSS. Run it with `npm install` and `npm run dev`.

## Publishing a post

1. Copy `content/posts/_template.md` to `content/posts/my-title.md`. The file name becomes the address: `/writing/my-title`.
2. Set the title and date, then write below the second `---` in Markdown.
3. Optional: put a photo in `public/posts/` and name it in `photo`. It stands beside the post, and slides in on the home page when someone points at the title. Upright or square photos fit best, at least 1600 pixels tall. Delete the two photo lines to leave it out.
4. Delete `draft: true`, commit, and deploy.

Drafts show up in `npm run dev` only. Posts are read when the site is built, so a new post needs a new build. A post goes live as soon as it is built, whatever its date says.

Projects and CV entries live in `src/app/lib/data.ts`. A project with `home: true` is listed on the home page, and its `short` line appears when someone points at it. Keep that under about 36 characters. Until the first post is out, projects come before writing.

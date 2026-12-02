# StepNone

Start from **Step None** to **Step One**, pacing step by step to build robustness fundamental.

Jannarong Panpetch's profile at <https://jaynmfs.github.io>: a React site (Next.js, exported as
plain HTML, CSS and JavaScript) that GitHub Pages serves as static files.

## Change the content

Everything the site shows is in [`src/content/profile.ts`](src/content/profile.ts): the name,
headline, introduction, contact button, links and the blocks below them. It makes two pages: the
profile (`/`) and the work timeline (`/work-experience/`).

- `header` starts a section. With `timeline: true`, the dated entries under it make the work
  timeline, and the heading gets a "View timeline" link.
- `entry` is a job, a school or a project: `title`, `organization`, `start` and `end` (a month,
  `'2024-03'`, or a year, `'2015'`; no `end` means "present"), `meta` (the kind of contract, a
  grade), `description` and `tags`. The period shows to the left on wide screens and above the
  title on phones.
- `text` is a card with an optional title and text.
- `contact` is a button; `preferredContactId` picks the one beside the introduction.
- `social` lists LinkedIn, GitHub and other links, shown under the contact button.

From 1,024px wide the profile has two columns. The contact button, the links and "On this page"
(a link to each `header`, plus the work timeline) sit on the right and stay in view while the page
scrolls; the section being read is marked in that list. Narrower screens keep one column, with the
contact button and links under the introduction and no section list.

In `description` and `text`, each line is a paragraph and lines starting with `•` form a list. A
list item that starts with a short label and a colon, such as `• Languages: Thai, English`, shows
the label in bold.

`{years}` in the headline or introduction becomes the full years since `careerStart`
(`'2019-08'`): 7 in December 2026, 8 from August 2027. Each visitor's browser works it out from
that day's date and counts up to it, so it changes without a new build. Link previews and search
results show the number from the last build.

Hoodie, the mascot in the bottom right corner of every page, is drawn in
[`src/components/mascot.tsx`](src/components/mascot.tsx) after the hooded figure in the photo,
with `>_<` for a face, whose `_` mouth blinks like a terminal cursor. It is 96px wide (56px on
phones), its face turns towards the mouse, and a click opens a short message with the email
button's link and "Back to top"; its mouth then moves for about two seconds as if it were saying
the message. It floats and blinks for about four seconds after the page opens, then rests, so
nothing keeps moving beside the text; it moves again on hover, on keyboard focus and while its
message is open. Visitors who ask for reduced motion see no movement, and print leaves it out. Its
look is in [`src/components/mascot.css`](src/components/mascot.css).

The photo is [`public/images/avatar.jpg`](public/images/avatar.jpg). The colours are at the top of
[`src/app/globals.css`](src/app/globals.css), with the contrast each pair was checked for.

## Run it

Needs Node 24 and pnpm 12 (`corepack enable` installs the pnpm version in `package.json`).

```bash
pnpm install
pnpm dev          # http://localhost:3000, reloads on change
pnpm build        # writes the site to out/
pnpm preview      # serves out/ at http://localhost:3210 the way GitHub Pages does
pnpm typecheck
pnpm format       # or format:check
```

## Publish

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) checks and builds every push and pull
request, and publishes `main` to GitHub Pages. In the repository's **Settings → Pages → Build and
deployment**, set **Source** to **GitHub Actions** (once). With the old setting, "Deploy from a
branch", Pages would publish the source files instead of the built site.

## Earlier versions

The HTML and CSS CV of 2025 stays at `/archive/cv/`, kept out of search results and unchanged
apart from asset paths. Its styles, script and images are in `public/assets/`. The first StepNone
page and the old timeline were removed in December 2026; they are in the Git history.

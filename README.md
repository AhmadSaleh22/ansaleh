# Ahmad Saleh — personal site

React 19, TypeScript, Vite, Tailwind CSS 4, Motion, React Router. Content lives in files under `src/content/`, so updating the site never means touching components.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static files in dist/
```

## Structure

```
src/content/   work/*.md, notes/*.md, showcase.ts, projects.ts, books.ts, site.ts
src/components/  Gallery, Bio, Library, Prose, ...
src/pages/     Home, WorkIndex, WorkPage, NotePage, NotFound
src/styles/    global.css  (design tokens, dark mode, prose rules)
public/        fonts, books/, work/, notes/ (images and videos)
```

## Add a note

1. Copy `src/content/notes/_example.md` to e.g. `src/content/notes/watch-them-work.md`. The file name becomes the address `/notes/watch-them-work`.
2. Fill in `title`, `date` (YYYY-MM-DD) and an optional `summary`, then write below.
3. `##` is a section title (accent red), `###` a grey sub-label.
4. Images and videos: put them in `public/notes/` and write `![Caption](/notes/file.jpg)` (`.mp4` and `.webm` work too). They break out to 880px, or to 1080px with the title `"wide"`: `![Caption](/work/rofqa/slide-03.webp "wide")`.

Files starting with `_` are ignored. The Notes section appears on the home page once one note exists. Note numbers follow date order, oldest first.

## Add a case study

Each file in `src/content/work/` is one gallery frame and one page at `/work/<file-name>`. Copy an existing file. Front matter: `order` (position in the gallery), `title`, `company`, `role`, `period`, and `figure` / `figureLabel` (the result shown in a frame that has no media yet).

Add `summary: …` to set the page's description for search engines and link previews.

All case studies are listed at `/work`, with filters for products, websites and work at companies.

## Add an interactive case study

A case study with real screens gets a viewer instead of a single image: tabs for each screen, a browser and a phone side by side, English and Arabic, light and dark, and the presentation slides with a full-screen view.

1. Write the case study as usual in `src/content/work/<slug>.md`.
2. Put the images in `public/work/<slug>/`: full-page captures (`d-<screen>.webp` for desktop, `m-<screen>.webp` for the phone, with `-en` / `-ar` when there are two languages), app screens, and `slide-01.webp` onwards.
3. Add an entry with the same `slug` to `src/content/showcase.ts`: facts (role, team, stack, live link), the figures under the viewer, the screens and their one-line notes, and the slides.
4. Add each new image to `src/content/showcase-media.json`: its width, height and the colour along its top edge (`dark` is true when that colour is dark, so the phone's status bar turns white). Add `"capped": true` to a full-page capture that stops before the end of the page.

A screen can be a scrollable page (`page`), a phone app screen (`app`), or a scroll-driven page captured frame by frame (`scrub`), which the viewer plays with a slider. Add `hero: { src, alt }` to show one board at full width under the header, before the viewer. The category in `showcase.ts` (`product` or `website`) sets its filter on `/work`; case studies without an entry count as work at companies.

## Add a gallery image or video

Put the file in `public/work/` and add one line to the case study's front matter:

```
cover: /work/syntax.jpg      # image, ideally 1600×1000 (16:10)
video: /work/syntax.mp4      # optional; muted, looping, autoplays (not with reduced motion)
```

If both are set, `cover` becomes the video poster. The same media shows at the top of the case-study page.

## Experience

The Experience list on the home page comes from `src/content/experience.ts`. Keep it in step with the CV.

## Add a project to the gallery

Projects live in `src/content/projects.ts`. Give one a `frame` and it also appears in the Work gallery after the case studies, linking to its GitHub repo. A project with `caseStudy: '<slug>'` links to that case study instead and leaves the gallery to it:

```ts
frame: { title: '…', stack: 'Next.js, NestJS', image: '/work/serveo-home.jpg' }
```

Use `anchor: 'end'` for Arabic (RTL) screenshots so the right side stays in view.

## Add a book and its notes

Each book is a Markdown file in `src/content/books/`, and it gets its own page at `/library/<file-name>`. Copy `_example.md` (files starting with `_` are ignored), fill in `title`, `author`, `cover` (an image in `public/books/`), `order` and an optional `status` such as Reading or Finished, then write your notes and what you learned below the top block. `##` and `###` headings, lists, quotes and images all work. Until you write notes, the page says they're coming.

## Other content

Bio, title, links and place: `src/content/site.ts`.

## Design tokens

Defined at the top of `src/styles/global.css` (light and dark). Inter is self-hosted from `public/fonts/` and preloaded, with a metric-matched fallback to avoid layout shift.

## Hosting

It is a single-page app, so the host must serve `index.html` for every path. `public/_redirects` does this on Netlify-style hosts.

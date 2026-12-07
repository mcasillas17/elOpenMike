# Writing and publishing posts

Posts are written in Notion and published automatically. You never touch git.

## Publishing

1. Add a row to the **Blog** database in Notion.
2. Write the post in the page body.
3. Fill in **Excerpt**, **Published** (date), and **Tags**.
4. Set **Status** → **Published**.

It goes live on the next twice-daily sync. To publish immediately, open the repo's
**Actions → Sync content from Notion → Run workflow** button; that cuts it to
about 5 minutes (the CI and deploy floor).

The site derives an article's **Updated** date from Notion's last-edited time;
there is no extra property to maintain. It only shows the revision label when
that day differs from **Published**. The article's related-reading section is
also automatic: posts sharing the most tags are preferred, with newer matches
first. Accurate, focused tags therefore improve both topic archives and what a
reader sees next.

### Linking an article to projects

Optionally add a **Multi-select** property named **Projects** to the Blog
database. Select the exact public project title or its URL slug: for example,
**Knights of the Round Table** or `coding-skills`, **Watchslinger** or
`watchslinger`, and **TuringAgent** or `turingagent`. The public catalog in
`src/data/projects.ts` is the source of truth; private repository names and
partial titles are not references.

Leading/trailing whitespace and letter case are ignored. References keep the
selection order, and title/slug aliases of the same project appear only once.
The generated frontmatter stores canonical slugs, for example
`projects: ["coding-skills", "watchslinger"]`, after the five existing fields.
Leave the selection empty, or omit the property altogether, for an unrelated
article: no `projects` line is generated and legacy output stays unchanged.

Unknown references, malformed selections, and a **Projects** property of any
other type fail that post's sync rather than being silently dropped. The
existing file is preserved; `--check` fails, and diagnostics identify the
field without repeating rejected author values. At most 100 selections are
accepted before deduplication.

Local-to-Notion migration uses the same normalization and validation. A post
with references requires an existing **Projects** multi-select column; the
preflight stops before creating pages if it is missing or misconfigured and
never adds columns automatically. Resumed drafts have their project references
checked along with their other metadata, including clearing them when the local
post removes them. Already-published pages retain the migration's existing
skip behavior; edit those references in Notion, the publishing source of truth.

## Formatting on your phone

You never type markdown. Use Notion's own formatting — these shortcuts convert
as you type.

| You want | Type | Or |
| --- | --- | --- |
| Section heading | `## ` + space | `/h2` |
| Sub-heading | `### ` + space | `/h3` |
| Bullet list | `- ` + space | `/bullet` |
| Numbered list | `1. ` + space | `/number` |
| **Bold** | `**text**` | select → toolbar |
| *Italic* | `*text*` | select → toolbar |
| `inline code` | `` `text` `` | select → toolbar → code |
| Code block | ` ``` ` | `/code` |
| Task list | `[] ` + space | `/to-do` |
| Quote | `> ` + space | `/quote` |
| Callout | — | `/callout` |
| Expandable detail | — | `/toggle` |
| Divider | `---` | `/divider` |
| Image | — | `/image`, or paste from the camera roll |
| Table | — | `/table` |
| Link | paste a URL over selected text | select → toolbar → link |

Notion's Heading 1/2/3 render on the site as h2/h3/h4 — the post title is
already the page's h1.

## Building a richer article

Write with native Notion blocks, not HTML, React, or component names. The sync
preserves the block types and the site gives them a shared editorial treatment.
You do not edit the generated files in `content/blog/`.

| In Notion | On the website |
| --- | --- |
| Headings | Chapters with permalinks; articles with at least four H1/H2 blocks get a reading guide. |
| Callout | A distinct note panel, preserving the emoji and formatted content. Red, orange, or yellow callouts use the warning treatment. |
| Quote | A pull quote, separate from the callout treatment. |
| Image with caption | A captioned figure with an Expand control, zoom, and an original-image link. |
| Code with caption | A labelled code example with syntax highlighting and a copy control. |
| Toggle list | A native expandable disclosure, including its nested blocks. |
| Bookmark or link preview | A lightweight reference block using your label and link, without fetching external previews. |

For a **before/after comparison**, place two code blocks next to each other and
set their Notion captions to **Before** and **After**, in that order. The labels
are case-insensitive; no other caption text is inferred as a comparison. Any
paragraph between the blocks keeps them separate. Comparisons stack on smaller
screens, and each example retains its own copy button.

For a **diagram**, upload a PNG, JPEG, WebP, GIF, or supported still AVIF through
Notion's image block. Add a caption that explains what the reader should notice.
The site does not generate diagrams from prose or execute diagram code. Existing
image download and format protections still apply.

The reading guide comes from the same generated heading IDs as the permalinks,
so duplicate headings and formatted titles stay in sync. It is open beside the
article on wide screens and collapsible above the text on smaller screens.
Headings inside toggle lists, callouts, and quotes are omitted from the guide.
Short notes do not get a guide or reading-progress indicator. Toggleable heading
blocks retain their normal heading and visible children; use a toggle list when
the content should be optional.

Use only the blocks the argument needs. A useful pattern is a clear question,
an explanation or diagram, a practical example, the caveats, and the sources.
There is no mandatory section template.

### Local layout specimen

Run `ARTICLE_PREVIEW=1 pnpm dev` and open `/preview/article` to see a synthetic
Notion page go through the actual converter and renderer. It includes a diagram,
before/after code, callouts, a nested toggle, a table, and a reference.
It is not a published post and never enters the blog list, RSS feed, or sitemap.
The route is disabled by default. Leave `ARTICLE_PREVIEW` unset in deployment;
for a local production preview, set it when running `pnpm build`.

## Markdown characters are literal

Only Notion's own formatting becomes formatting. Anything you type as plain
text stays plain text on the site: a paragraph beginning `# ` is a paragraph
that begins with a hash, `---` typed as prose is three hyphens rather than a
rule, and `[label](url)` pasted as text shows the brackets instead of becoming
a link. Use the toolbar (or the shortcuts above) when you want the formatting.

That holds inside a heading too, including at the end of one: a heading typed
as "Ship it #" keeps its hash, and keeps its own anchor link rather than
sharing one with a heading called "Ship it".

A line break you put inside one block stays inside it. Shift+enter in a
heading, a second paragraph inside a bullet, a caption typed over two lines and
a table cell with two lines all publish as the one block you wrote — the words
after the break never become a block of their own on the site.

The one exception is a bare URL in prose, which is still turned into a link —
the same thing Notion does when you paste one.

## What it produces

A Notion page with an H1 "A minimal tool", a paragraph, and a TypeScript code
block becomes:

````mdx
---
title: "Grounding agents"
date: "2026-08-03"
excerpt: "Why retrieval beats prompt-stuffing."
tags: ["AI"]
updated: "2026-08-03"
---

## A minimal tool

Here's the shape of a grounded tool call — note the `topK` limit.

```ts
const hits = await index.search(q, { topK: 5 });
```
````

Properties become frontmatter; blocks become the body. Notion's code-block
language becomes the fence language, so syntax highlighting and the reader's
language label are automatic. Every code block also gets a copy button on the
site. Set the most specific language Notion offers so highlighting and the
label are useful.

Section headings receive a permalink beside them, so keep headings short and
descriptive enough to make sense when somebody follows a deep link. Images
scale to the article width; their captions remain visible, and captioned figures
can be expanded. Wide tables and long code lines scroll inside their own containers on
small screens instead of widening the page. Task-list checkboxes publish as a
read-only snapshot of their Notion state.

## What to avoid

These remain unsupported and are **skipped with a warning**. Do not place
content intended for publication inside them:

- Synced blocks
- Databases embedded in a page
- Buttons
- Column layouts

Sub-pages nested under a post are also skipped, which makes them a safe place
for outlines and research notes.

Every one of those warnings names the block it came from — its type and its
Notion block id — because the sync's log is public and a warning about a
block's *content* deliberately says nothing about that content. A link the
converter refuses (`javascript:`, `data:`, and anything else that runs code
rather than going somewhere) is reported by its scheme alone: not its host, its
path, its query or its fragment, any of which can carry a token somebody pasted
into a link. The link is kept in the post as plain text; only the log is quiet.

A very long title is worth avoiding for one more reason: the slug becomes the
name of `content/blog/<slug>.mdx` and of the post's image directory, and a
filename cannot exceed 255 bytes. A title that slugifies past that is refused
before anything is written — set a shorter `Slug` on the page.

## Images

Upload images into the page (`/image`, or paste from the camera roll) rather
than linking them from an arbitrary site. The sync only downloads images served
by Notion itself — its signed S3 URLs, `file.notion.so`, `www.notion.so/image/`
— plus `images.unsplash.com`, which Notion's own image picker uses. Anything
else is refused by host, because a blindly fetched URL turns the sync runner
into a request-forwarding proxy for whatever the URL points at.

Under `amazonaws.com` only S3's own endpoint shapes are allowed — a bucket's
virtual-hosted regional name, the legacy dash spelling of it, the path-style
regional endpoint and the legacy global one. `.amazonaws.com` on its own is not
a service but the whole of AWS, so an API Gateway stage, an EC2 instance's
public name, a Lambda URL, a queue or a database endpoint is refused like any
other host: every one of them is a public address the runner would otherwise
have fetched on behalf of whoever wrote the link.

Images larger than 10 MB are refused too; the post keeps whatever it had on
disk and the run reports the failure. Every image also runs under two
deadlines: a total budget for the whole download, and a shorter idle one that
is reset by each piece of progress — the address resolving, a redirect
answering, a chunk of the body arriving. A host that accepts the connection and
then goes quiet is therefore one failed post rather than a workflow that sits
on a runner until the job times out with nothing written. Image failures name
only a generic reason: the public log never repeats a hostname, IP or DNS
result, credentials, path, query, or fragment from the rejected URL or one of
its redirects.

Only five formats are published: PNG, JPEG, GIF, WebP and AVIF. The type the
server declares has to be one of them *and* the bytes have to actually be that
format, so a GIF served as `image/png` is refused rather than renamed, and the
extension written to disk comes from the format that was proved rather than
from the header that was read.

Proved means read all the way through, not sniffed. A magic prefix is eight
bytes anybody can write in front of anything, so the whole file is walked in the
terms its own format is defined in — PNG's chunks, JPEG's marker segments, GIF's
blocks, WebP's RIFF chunks, AVIF's boxes. Every structure has to fit inside the
file, the file has to stop where the format says it stops (at `IEND`, at `EOI`,
at the GIF trailer, at the last byte the RIFF header accounts for), and the
picture it declares has to be a size a picture can be. A truncated download, a
signature with a document behind it, a length that does not match the bytes, or
anything stapled to the end of a real image is refused — as a category, with
nothing about the bytes.

For AVIF that walk is a box tree, and every level of it has to tile its parent
exactly, so a document hidden in the space a box's size claims and no child
accounts for is refused the same way one stapled to the end of the file is. The
picture's own bytes have to be there too: a still AVIF keeps them in a top-level
`mdat` or in an `idat` inside the `meta` that describes them — which is a child
of `meta`, past the version and flags a full box writes, and never a box of its
own at the top of a file — and either way the box has to hold something. What is
deliberately *not* done is resolving the item locations: nothing here decodes,
and `iloc`'s extents only mean something to a decoder. A file that tiles at
every level, names itself a still picture and declares a possible size, but
points an item at nothing, is a broken image rather than a document wearing a
picture's extension — and it is the second of those this check exists to catch.

**A picture is bounded in pixels, not only in bytes.** A decompression bomb is a
small file: every dimension in every one of these formats is a number in a
header, and the pixels it asks for are conjured by whatever decodes it later — a
browser, a CDN, a thumbnailer. 65535 × 65535 is four gigapixels and sixteen
gigabytes decoded, written into a hundred-byte GIF header that sails through the
10 MB cap. So each side is bounded *and so is their product*: at most 40
megapixels, which is 160 MB decoded at the four bytes a decoder holds a pixel in
(`src/lib/notion/image-structure.ts`). Animations are checked one level further
down, because one small canvas can carry thousands of frames in a few kilobytes:
every frame's rectangle — GIF's image descriptors, APNG's `fcTL`, WebP's `ANMF`
— has to lie entirely inside the canvas it belongs to, there are at most 1024 of
them, and together they may not decode to more than 250 megapixels.

**An AVIF has to be a still picture.** `avis` is the brand of an AVIF image
*sequence* — many pictures and a track that plays them — and none of that is
walked: over a sequence the check proves the wrapper and says nothing about the
frames inside, so one declared size would stand for a thousand decodes. A
sequence is therefore refused rather than half-checked, on any brand it names
rather than only the major one, and so is a file carrying a movie's boxes
whatever its brands say. Export the frame you want as a still AVIF, or as a PNG.

**SVG is refused outright**, however it is labelled. A committed image is served
from the site's own origin, and an SVG is not a picture to a browser — it is a
document that runs script, so a stored one is same-origin XSS reachable by
following the very link the post carries. If you need a diagram, export it as a
PNG before uploading it.

## Known rough edge

Code blocks are painful to author on a phone — touch keyboards fight braces and
backticks, and setting the language means tapping into a dropdown. Draft prose
on mobile and add code from a laptop. Pasting copied code works fine on mobile.

## Project case studies

The four-project Casefile is deliberately simple. Project cards continue to
come from `src/data/projects.ts`; there are no filters or separate project CMS.
Only a flagship project needs the optional `caseStudy` object. It renders a
server-side detail-page narrative with these required fields:

- `problem` — the engineering problem, stated without audience, adoption, or
  performance claims that the public record cannot support.
- `whatIBuilt` — concrete implementation contributions. Use this neutral label
  unless public evidence establishes sole authorship.
- `constraints` — real technical, platform, privacy, safety, or delivery
  boundaries that shaped the work.
- `architecture` — a short `flowLabel` plus ordered `nodes`, each with a
  `title` and `detail`. These power the accessible code-native architecture and
  data-flow figure.
- `decisions` and `verification` — titled engineering tradeoffs and proof
  surfaces, each with a short implementation-grounded explanation.
- `status` and `lessons` — current state and next steps. Say what the source
  proves and name unfinished work plainly; do not imply a release, deployment,
  users, or performance result without public evidence.
- `evidence` — one or more public repository or documentation links. Each item
  has a readable `label`, a durable `href`, and a `detail` that identifies what
  the linked source proves.

The case-study page has one project-title `h1`; all case-study sections use
`h2`s, and source links remain ordinary keyboard-focusable anchors. Keep the
content static and data-driven so the detail route stays compatible with its
build-time `generateStaticParams` generation.

## Privacy

Video previews are local code-native facades. They do not contact YouTube or
load a remote thumbnail until a visitor explicitly selects **Play**; the
resulting privacy-enhanced player is lazy and sends no referrer.

Three independent gates decide what reaches the site:

1. **The integration connection.** The token can only read pages explicitly
   shared with it. Everything else in the workspace is invisible to it — not
   filtered out, genuinely unreadable.
2. **The database ID.** Only the Blog database is queried.
3. **Status.** Only `Published` rows are fetched.

Extra **properties** on the Blog database (personal notes, edit status) are
never read. **Body content is published in full**, so don't leave private
asides in the post itself.

Note that this repo is public: unpublishing removes a post from the site but
not from git history.

## Local commands

```bash
pnpm sync:notion          # pull published posts now
pnpm sync:notion --check  # exit 1 if a sync would change anything
```

`--check` covers images as well as posts: a post whose picture changed, or one
that no longer references an image it used to, counts as out of date even when
the `.mdx` file itself is byte-identical.

It also fails when the run **could not read** a post — an expired image link, a
page that changed mid-run, a host it refuses — even if nothing on disk would
change. A failed post's file is deliberately kept exactly as it is (see below),
which is indistinguishable from "nothing to do"; reporting that as "in sync"
would have CI vouch for content the run never actually saw. The failures are
listed by slug, and the exit code is 1.

A normal `pnpm sync:notion` is unaffected: it still isolates the failure, still
writes the posts that did sync, and still exits 0 so they are committed.

Requires `NOTION_TOKEN` and `NOTION_DATABASE_ID` in your environment.
`NOTION_DATA_SOURCE_ID` is optional and only needed if the database ever grows a
second data source — see "Which data source" below.

## Which data source

A Notion database is a container; its schema and its rows live in a **data
source**, and every read and write names one. An ordinary database has exactly
one, and both `pnpm sync:notion` and `pnpm migrate:to-notion` resolve it from
`NOTION_DATABASE_ID` — no extra variable, and both commands resolve it the same
way, so they always read and write the same rows.

If the database ever exposes more than one data source, neither command guesses:
the run stops, lists the **ids** of the sources it found, and asks for
`NOTION_DATA_SOURCE_ID`. It lists ids rather than names because a data source's
name is something somebody typed and these messages end up in a public Actions
log — and the id is what the variable is set to anyway. Set it to the id of the
source the blog publishes from. It is checked against
the database before anything is read, so an id belonging to another database
fails immediately rather than quietly publishing somebody else's rows.

## If a title will not sync

A **title** is what says which post a page is, and Notion trims one on the way
out: a title with a space, a tab or a newline on either end is not a title a
page can carry. Both commands refuse it by name — `title begins or ends with
whitespace` — and write nothing, rather than quietly publishing a title the
file does not say. Take the space off the end and run again.

## If one post fails to sync

A post whose images can't be downloaded — an expired link, a file over the
size cap, a host the sync refuses, a download that stalled — doesn't stop the
run any more. A post whose body Notion answered only partly (a block returned
as an id with no content) is the same kind of failure and is treated the same
way, because publishing that body would quietly drop the block from the post.
The rest of the blog syncs normally and the failure is reported per post:

- if the post is **already on disk**, its file and its images are left exactly
  as they are, so the live post keeps working;
- if the post has **never synced**, it is skipped and nothing is published.

Fix the image in Notion and the next run picks the post up. The run itself
still exits 0 so the posts that did sync are committed — but `--check` exits 1,
because a post it could not read is a post it cannot vouch for.

While any post is failing the sync also **stops removing files**. Nothing on
disk records which Notion page wrote which file, so a post whose slug changed
and then failed is indistinguishable from a post you unpublished — and one of
those two readings deletes live content. Unpublishing therefore takes effect on
the next run in which every post syncs cleanly.

## If a post changes mid-sync

A sync reads the list of published pages first and each page's body afterwards,
so a post can be unpublished or rewritten in the seconds between the two. Every
page's Status and version are therefore read a second time once its body has
loaded, and the post is only published if it is still **Published**, still out
of the trash, and still reports the same last-edited timestamp. Otherwise it is
reported like any other per-post failure — the file already on disk is left
alone and nothing new is published for it.

Notion has no way to say "read this page as of the version I already saw", so
the check narrows the window rather than closing it: an edit that lands after
that second read is picked up by the next scheduled sync (or a manual run). What it
does guarantee is that a body is never published on the strength of a status
read before the body was fetched.

## If two posts share a slug

Two published pages with the same **Slug** (or, with no Slug, the same title)
would publish to one url, and the file on disk cannot say which page it came
from. The run stops with `2 different Notion pages claim one slug (…)`, naming
the pages rather than the slug — every message the sync prints ends up in a
public Actions log, and a Slug is a value somebody typed into a property — and
writes nothing. Open the pages it names and give one of them its own Slug.

## If you edit a draft the migration left behind

The one-time migration into Notion (`pnpm migrate:to-notion`, see the README)
creates each page as a **Draft** and only promotes it once the whole post has
landed, so a run that was killed leaves drafts for the next run to finish.

If you edit one of those drafts in the meantime, the next run does not simply
publish what it finds:

- change its **Excerpt**, **Published** date or **Tags** and the run puts them
  back to what the file says, while the page is still a Draft. Those three are
  the post's frontmatter, and the migration is the thing writing them;
- change its **title** or **Slug** and the run stops and names the page. Those
  are what say which post the page is, and overwriting them would quietly turn
  one post's page into another's;
- write into the **body** and the run stops too, leaving the page exactly as you
  left it.

Publish the page yourself, give it another slug, or move it to the trash, then
run the migration again.

The same holds for a page the run has just published: if you set its Status
back, move it somewhere else, or trash it in that moment, the run reports what
it read and leaves the page exactly as you left it. It only ever sets a Status
back to **Draft** after a read has just shown the page is Published and is not
this post — never on a page it could not read.

## If Notion answers a listing only halfway

Notion returns long lists a page at a time: `has_more` says another page
exists, `next_cursor` says where it starts. A run stops with
`reported more results (has_more) but handed back no cursor to follow`, or
`handed back the cursor "..." a second time`, when those two disagree — and it
stops before anything is read, planned, written or deleted.

That matters because a short list looks like a complete one. Every post whose
row did not arrive claims no slug, and a file no post claims is a file the sync
removes; the migration would create a second page for the same post; a
half-read page body would look like a shorter draft to finish. None of that is
recoverable from here — the answer is incoherent rather than merely partial —
so the run refuses it. Re-run; it is a transient API fault, not a database
problem.

A row that is not a page is a different matter. A **wiki** database lists the
child databases underneath it beside its own rows, and those are skipped: they
were never posts and never claimed a file on disk. A row that says it *is* a
page and cannot be read as one stops the run for the same reason a short list
does — vanishing quietly is what unpublishes a post nobody touched.

## If the sync refuses to delete posts

A run that would remove more than half the posts stops with
`refusing to delete N of M post(s)` and writes nothing. That is almost always
a Notion-side change rather than something you meant:

- the **Status** property was renamed, or its **Published** option was;
- the integration lost access to the database.

Fix the database and re-run. If you really did unpublish that many posts at
once, confirm it with `pnpm sync:notion --allow-mass-delete`.

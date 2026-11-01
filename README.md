# Personal Website

A minimalist Next.js personal site for writing, projects, and public learning. Writing is sourced from Notion and fetched only on the server.

## Local Setup

Install dependencies:

```bash
npm install
```

Create a local environment file:

```bash
cp .env.local.example .env.local
```

Run the site:

```bash
npm run dev
```

## Notion CMS Setup

1. Go to [Notion integrations](https://www.notion.so/my-integrations).
2. Create a new internal integration.
3. Copy the integration secret into `.env.local` as `NOTION_TOKEN`.
4. Open the Notion database you want to use for writing.
5. Use the database menu to add a connection and share the database with your integration.
6. Copy the database ID from the database URL and add it to `.env.local` as `NOTION_DATABASE_ID`.

Example:

```bash
NOTION_TOKEN=secret_xxx
NOTION_DATABASE_ID=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

## Required Notion Database Properties

The writing database must include:

| Property | Type | Notes |
| --- | --- | --- |
| `Title` | Title | Post title |
| `Type` | Select | `Essay`, `Build Log`, or `Note` |
| `Status` | Select | `Draft` or `Published` |
| `Date` | Date | Used for sorting |
| `Slug` | Rich text | Used for `/writing/[slug]` |
| `Summary` | Rich text | Shown on indexes and post pages |
| `Tags` | Multi-select | Optional |
| `Canonical URL` | URL | Optional |
| `Featured` | Checkbox | Optional; normalized for future use |

Only pages with `Status = Published` are shown on the site.

## Writing Workflow

Create and edit posts in Notion. Set:

- `Status` to `Published`
- `Date` to the publication date
- `Slug` to a URL-safe value, for example `ai-infrastructure`
- `Type` to `Essay`, `Build Log`, or `Note`
- `Summary` to a one-sentence description

The site fetches published posts from Notion server-side. `NOTION_TOKEN` is never exposed to the browser.

## Publishing and Refresh Behavior

This is a Next.js app using server-side Notion fetching with Incremental Static Regeneration (ISR). It is not exported as static HTML, and Notion content is not build-time only.

`/writing` and `/writing/[slug]` are configured to revalidate every 300 seconds. After you publish or edit a Notion post, these pages refresh from Notion on requests after the cache expires. The first request may receive the previous version while regeneration runs. You do not need to commit to Git or redeploy Vercel for normal writing updates.

New published posts can appear on the Writing page automatically. New post detail pages under `/writing/[slug]` can also be generated after deployment, as long as the Notion page has `Status = Published` and a valid `Slug`. The homepage is a short personal introduction with a local image gallery and does not fetch Notion.

## Homepage Gallery

The homepage combines the selected Personal Letter layout with the original introduction: a Georgia serif role headline and system sans-serif paragraphs, using the intro and biography in `lib/site.ts`. It includes nine imagined garden scenes: three Japanese seasonal gardens, three space gardens, and three gardens with integrated technology.

The gallery supports horizontal scrolling, touch swipes, previous/next buttons, and the arrow, Home, and End keys when focused. It does not autoplay and respects reduced-motion preferences. Images have a fixed 2:1 frame and descriptive alternative text. Only the image counter and arrow buttons appear below the image; there are no visible names or credit lines. Only the first image is prioritized; the rest load lazily through Next.js Image.

Image order and alternative text are in `lib/gardens.ts`. Original generated PNGs and prompts are saved in `design/2026-11-personal/`. WebP assets are in `public/gardens/`. To regenerate optimized web copies after adding originals, run:

```bash
node scripts/prepare-gallery.mjs
```

The repository is connected to Vercel. Publish source changes through the GitHub/Vercel deployment workflow; the production site is https://samuelc.xyz. Updating gallery images or layout requires a deployment, while Notion writing updates use ISR.

## Supported Notion Blocks

The post renderer supports:

- Paragraphs
- Headings 1, 2, and 3
- Bulleted and numbered lists
- Quotes
- Dividers
- Images
- Code blocks

Unsupported block types are skipped gracefully.

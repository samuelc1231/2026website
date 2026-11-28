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

## Studies

The homepage preserves the original introduction: a Georgia serif role headline and system sans-serif paragraphs, using the intro and biography in `lib/site.ts`. The gallery shows ten selected images without a visible section or collection label, with a See all link below the image to `/studies`. Studies also appears in the main navigation alongside Writing and Projects.

`/studies` introduces the visual work with a short description and lists Droids, Gardens, Orbit, Ocean, Desert, Polar, Clouds, Otherworlds, and Technology as peer collections. Each collection opens directly at `/studies/[collection]`, for example `/studies/droids`, with its own gallery and a selectable thumbnail sheet when multiple images exist. There is no Architecture umbrella or additional theme-filter layer. The previous `/studies/architecture` address redirects to `/studies`. Relics is not included, and empty collections are hidden.

The Droids collection contains three speculative exploration concepts in jungle, lunar, and city environments. These are not claims of built hardware or validated capabilities. Original images and the complete prompts are saved in `design/2026-11-personal/droids/`; optimized WebP assets are in `public/studies/droids/`.

Both galleries support horizontal scrolling, touch swipes, previous/next buttons, and the arrow, Home, and End keys when focused. They do not autoplay and respect reduced-motion preferences. Images have a fixed 2:1 frame and descriptive alternative text. The homepage caption has See all, the image counter, and arrows; collection pages show the collection/theme instead of See all. There are no image names or credit lines. Only the first image is prioritized; the rest load lazily through Next.js Image.

Collection themes, image data, homepage selections, and new image alternative text are in `lib/studies.ts`. The original nine images and themes are in `lib/gardens.ts`. Add a theme to `collectionThemes` and images with that theme to introduce another collection; its archive entry and route use the same components. Original generated PNGs and prompts are saved in `design/2026-11-personal/`. WebP assets are in `public/gardens/` and the existing `public/studies/architecture/` asset directory (not a collection route). To regenerate optimized web copies after adding originals, run:

```bash
node scripts/prepare-gallery.mjs
node scripts/prepare-studies.mjs
```

The repository is connected to Vercel. Publish source changes through the GitHub/Vercel deployment workflow; the new production domain is https://www.samuel-cheng.com (https://samuel-cheng.com redirects to it). The existing https://samuelc.xyz domain is also attached to the project. Updating gallery images or layout requires a deployment, while Notion writing updates use ISR.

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

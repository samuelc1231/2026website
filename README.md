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

The homepage preserves the original introduction: a Georgia serif role headline and system sans-serif paragraphs, using the intro and biography in `lib/site.ts`. The gallery shows seven selected images without a visible section or collection label, with a See all link below the image to `/studies`. Studies also appears in the main navigation alongside Writing and Projects.

`/studies` is organized into two groups, Architecture and Worlds. The hierarchy and first three Worlds images were approved for publication on November 28, 2026. New image experiments, including the later wildlife close-ups and droid drafts, remain private until separately approved.

Architecture contains Gardens, Orbit, Ocean, Desert, Polar, Clouds, Otherworlds, and Technology. Worlds contains Canopy Wetlands, Cloud Escarpment, and Tidal Reef. Group indexes live at `/studies/[group]`; individual albums live at `/studies/[group]/[album]`, for example `/studies/worlds/canopy-wetlands`. The original flat theme links, such as `/studies/orbit`, redirect to their nested Architecture albums. Empty groups and Architecture collections are hidden.

Each individual image records `generation.date`, `generation.provider`, and an optional `generation.model` in `lib/studies.ts`. The gallery shows these beneath the image and updates them when the selected image changes. Dates come from saved prompts: the original nine garden images were generated on November 1, 2026; the five additional architectural scenes and three Worlds images were generated on November 28, 2026. The built-in OpenAI image tool did not expose the exact model version, so the caption explicitly says Model undisclosed. Do not infer a model ID from the chat model or a CLI default. Future images can specify any provider and the actual model name supplied by the creator, including Grok. The homepage remains unchanged and does not show this metadata.

The initial Droids collection was withdrawn at the owner's request. Its route, homepage entries, and public image assets are no longer published. Original concept images and prompts remain archived in `design/2026-11-personal/droids/`. Replacement designs must be reviewed privately and explicitly approved before publication.

Both galleries support horizontal scrolling, touch swipes, previous/next buttons, and the arrow, Home, and End keys when focused. They do not autoplay and respect reduced-motion preferences. Images have a fixed 2:1 frame and descriptive alternative text. The homepage caption has See all, the image counter, and arrows; collection pages show the collection/theme instead of See all. There are no image names or credit lines. Only the first image is prioritized; the rest load lazily through Next.js Image.

Groups, collection themes, image data, generation metadata, and homepage selections are in `lib/studies.ts`. The original nine images and themes are in `lib/gardens.ts`. Architecture themes are derived from `collectionThemes`; Worlds collections are listed in `worldCollections`. Add new groups to `studyGroups`. The same indexes and gallery routes serve every group. Original generated PNGs and prompts are saved in `design/2026-11-personal/`; the approved Worlds originals and prompts are in `design/2026-11-personal/worlds/`. Unapproved studies remain in locally Git-ignored preview directories. WebP assets are in `public/gardens/`, `public/studies/architecture/`, and `public/studies/worlds/`. To regenerate optimized web copies, run:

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

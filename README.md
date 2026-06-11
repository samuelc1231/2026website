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

Homepage recent writing, `/writing`, and `/writing/[slug]` are configured to revalidate every 300 seconds. After you publish or edit a Notion post, the site should refresh from Notion within about 1-5 minutes on the next request. You do not need to commit to Git or redeploy Vercel for normal writing updates.

New published posts can appear on the homepage and Writing page automatically. New post detail pages under `/writing/[slug]` can also be generated after deployment, as long as the Notion page has `Status = Published` and a valid `Slug`.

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

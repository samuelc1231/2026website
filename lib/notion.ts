import "server-only";

import { Client } from "@notionhq/client";
import { unstable_cache } from "next/cache";
import type {
  BlockObjectResponse,
  PageObjectResponse,
  PartialBlockObjectResponse,
  RichTextItemResponse
} from "@notionhq/client/build/src/api-endpoints";

export type WritingType = "Essay" | "Build Log" | "Note";
export type PostStatus = "Draft" | "Published";

export type PostSummary = {
  id: string;
  title: string;
  slug: string;
  type: WritingType;
  status: PostStatus;
  date: string;
  summary: string;
  featured: boolean;
  tags: string[];
  canonicalUrl?: string;
};

export type RenderableBlock = BlockObjectResponse & {
  children?: RenderableBlock[];
};

const token = process.env.NOTION_TOKEN;
const databaseId = process.env.NOTION_DATABASE_ID;
const notion = token ? new Client({ auth: token }) : null;
export const NOTION_REVALIDATE_SECONDS = 300;

export function getNotionSetupMessage() {
  if (token && databaseId) return null;

  const missing = [
    !token ? "NOTION_TOKEN" : null,
    !databaseId ? "NOTION_DATABASE_ID" : null
  ].filter(Boolean);

  return `Notion CMS is not configured yet. Add ${missing.join(" and ")} to your environment to load published writing from Notion.`;
}

function isFullPage(page: unknown): page is PageObjectResponse {
  return Boolean(
    page &&
      typeof page === "object" &&
      "object" in page &&
      page.object === "page" &&
      "properties" in page
  );
}

function plainText(richText: RichTextItemResponse[] = []) {
  return richText.map((item) => item.plain_text).join("");
}

function getProperty(page: PageObjectResponse, name: string) {
  const normalizedName = name.trim().toLowerCase();

  return (
    page.properties[name] ??
    Object.entries(page.properties).find(([propertyName]) => propertyName.trim().toLowerCase() === normalizedName)?.[1]
  );
}

function getTitle(page: PageObjectResponse) {
  const property = getProperty(page, "Title");
  return property?.type === "title" ? plainText(property.title) : "Untitled";
}

function getRichText(page: PageObjectResponse, name: string) {
  const property = getProperty(page, name);
  if (property?.type === "rich_text") return plainText(property.rich_text);
  if (property?.type === "title") return plainText(property.title);
  return "";
}

function getSelect(page: PageObjectResponse, name: string) {
  const property = getProperty(page, name);
  if (property?.type === "select") return property.select?.name ?? "";
  if (property?.type === "status") return property.status?.name ?? "";
  if (property?.type === "multi_select") return property.multi_select[0]?.name ?? "";
  if (property?.type === "rich_text") return plainText(property.rich_text);
  if (property?.type === "title") return plainText(property.title);
  return "";
}

function getStatus(page: PageObjectResponse, name: string) {
  const property = getProperty(page, name);
  if (property?.type === "status") return property.status?.name ?? "";
  if (property?.type === "select") return property.select?.name ?? "";
  return "";
}

function getDate(page: PageObjectResponse) {
  const property = getProperty(page, "Date");
  return property?.type === "date" ? property.date?.start ?? "" : "";
}

function getTags(page: PageObjectResponse) {
  const property = getProperty(page, "Tags");
  if (property?.type === "multi_select") return property.multi_select.map((tag) => tag.name);
  if (property?.type === "select") return property.select?.name ? [property.select.name] : [];
  if (property?.type !== "rich_text") return [];

  return plainText(property.rich_text)
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
}

function getUrl(page: PageObjectResponse, name: string) {
  const property = getProperty(page, name);
  return property?.type === "url" ? property.url ?? undefined : undefined;
}

function getCheckbox(page: PageObjectResponse, name: string) {
  const property = getProperty(page, name);
  return property?.type === "checkbox" ? property.checkbox : false;
}

function normalizeType(value: string): WritingType {
  const normalized = value.trim().toLowerCase().replace(/[-_]+/g, " ").replace(/\s+/g, " ");
  if (normalized === "essay" || normalized === "essays") return "Essay";
  if (normalized === "build log" || normalized === "build logs" || normalized === "buildlog") return "Build Log";
  if (normalized === "note" || normalized === "notes") return "Note";
  return "Essay";
}

function normalizeStatus(value: string): PostStatus {
  return value === "Draft" ? "Draft" : "Published";
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function normalizePost(page: PageObjectResponse): PostSummary {
  const title = getTitle(page);
  const slug = getRichText(page, "Slug") || slugify(title);

  return {
    id: page.id,
    title,
    slug,
    type: normalizeType(getSelect(page, "Type")),
    status: normalizeStatus(getStatus(page, "Status")),
    date: getDate(page),
    summary: getRichText(page, "Summary"),
    featured: getCheckbox(page, "Featured"),
    tags: getTags(page),
    canonicalUrl: getUrl(page, "Canonical URL")
  };
}

async function queryPublishedPagesFromNotion() {
  if (!notion || !databaseId) return [];

  const database = await notion.databases.retrieve({ database_id: databaseId });
  const statusProperty = database.properties.Status;
  const publishedFilter =
    statusProperty?.type === "status"
      ? ({
          property: "Status",
          status: {
            equals: "Published"
          }
        } as const)
      : ({
          property: "Status",
          select: {
            equals: "Published"
          }
        } as const);

  const pages: PageObjectResponse[] = [];
  let cursor: string | undefined;

  do {
    const response = await notion.databases.query({
      database_id: databaseId,
      filter: publishedFilter,
      sorts: [
        {
          property: "Date",
          direction: "descending"
        }
      ],
      start_cursor: cursor
    });

    for (const result of response.results) {
      if (isFullPage(result)) pages.push(result);
    }

    cursor = response.has_more ? response.next_cursor ?? undefined : undefined;
  } while (cursor);

  return pages;
}

const getCachedPublishedPages = unstable_cache(queryPublishedPagesFromNotion, ["notion-published-pages"], {
  revalidate: NOTION_REVALIDATE_SECONDS
});

export async function getPublishedPosts() {
  const pages = await getCachedPublishedPages();
  return pages.map(normalizePost).sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPostBySlug(slug: string) {
  const posts = await getPublishedPosts();
  const match = posts.find((post) => post.slug === slug);

  return match ?? null;
}

export async function getPostBlocks(pageId: string): Promise<RenderableBlock[]> {
  if (!notion) return [];

  const blocks: RenderableBlock[] = [];
  let cursor: string | undefined;

  do {
    const response = await notion.blocks.children.list({
      block_id: pageId,
      start_cursor: cursor
    });

    for (const block of response.results) {
      if (isFullBlock(block)) {
        const children = block.has_children ? await getPostBlocks(block.id) : undefined;
        blocks.push(children ? { ...block, children } : block);
      }
    }

    cursor = response.has_more ? response.next_cursor ?? undefined : undefined;
  } while (cursor);

  return blocks;
}

function isFullBlock(block: BlockObjectResponse | PartialBlockObjectResponse): block is BlockObjectResponse {
  return "type" in block;
}

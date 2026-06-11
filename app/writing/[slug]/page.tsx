import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NotionBlocks } from "@/components/NotionBlocks";
import { Notice } from "@/components/Notice";
import { formatDate } from "@/components/PostList";
import {
  getNotionSetupMessage,
  getPostBlocks,
  getPostBySlug,
  getPublishedPosts,
  type RenderableBlock
} from "@/lib/notion";

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 300;
export const dynamicParams = true;

export async function generateStaticParams() {
  try {
    const setupMessage = getNotionSetupMessage();
    if (setupMessage) return [];

    const posts = await getPublishedPosts();
    return posts.map((post) => ({ slug: post.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const setupMessage = getNotionSetupMessage();
  if (setupMessage) return { title: "Writing" };

  try {
    const post = await getPostBySlug(slug);
    if (!post) return { title: "Writing" };

    return {
      title: post.title,
      description: post.summary,
      alternates: post.canonicalUrl ? { canonical: post.canonicalUrl } : undefined
    };
  } catch {
    return { title: "Writing" };
  }
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const setupMessage = getNotionSetupMessage();

  if (setupMessage) {
    return (
      <article className="post">
        <Link className="back-link" href="/writing">
          Back to writing
        </Link>
        <header>
          <h1>Writing unavailable</h1>
        </header>
        <Notice message={setupMessage} />
      </article>
    );
  }

  const post = await getPostBySlug(slug);
  if (!post) notFound();

  let blocks: RenderableBlock[] = [];
  let blockError: string | null = null;

  try {
    blocks = await getPostBlocks(post.id);
  } catch (error) {
    console.error(error);
    blockError = "This post loaded, but the Notion page body could not be fetched.";
  }

  return (
    <article className="post">
      <Link className="back-link" href="/writing">
        Back to writing
      </Link>
      <header>
        <div className="post-meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{post.type}</span>
        </div>
        <h1>{post.title}</h1>
        {post.summary ? <p>{post.summary}</p> : null}
        {post.tags.length ? (
          <ul className="tag-list" aria-label="Tags">
            {post.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        ) : null}
      </header>
      <div className="post-body">
        {blockError ? <Notice title="Body unavailable" message={blockError} /> : <NotionBlocks blocks={blocks} />}
      </div>
    </article>
  );
}

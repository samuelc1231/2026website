import Link from "next/link";
import type { PostSummary, WritingType } from "@/lib/notion";

type PostListProps = {
  posts: PostSummary[];
};

export function formatDate(date: string) {
  if (!date) return "";

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(`${date}T00:00:00`));
}

export function PostList({ posts }: PostListProps) {
  if (!posts.length) return <p className="empty">No published writing yet.</p>;

  return (
    <div className="post-list">
      {posts.map((post) => (
        <article className="post-row" key={post.id}>
          <Link href={`/writing/${post.slug}`}>
            <div className="post-meta">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{post.type}</span>
            </div>
            <h3>{post.title}</h3>
            {post.summary ? <p>{post.summary}</p> : null}
            {post.tags.length ? (
              <ul className="tag-list" aria-label="Tags">
                {post.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            ) : null}
          </Link>
        </article>
      ))}
    </div>
  );
}

export function PostsByType({ posts, type, title }: { posts: PostSummary[]; type: WritingType; title: string }) {
  const matching = posts.filter((post) => post.type === type);
  if (!matching.length) return null;

  return (
    <section className="section writing-group">
      <h2>
        {title} <span>({matching.length})</span>
      </h2>
      <PostList posts={matching} />
    </section>
  );
}

import { Notice } from "@/components/Notice";
import { PostsByType } from "@/components/PostList";
import { getNotionSetupMessage, getPublishedPosts } from "@/lib/notion";

export const metadata = {
  title: "Writing",
  description: "Essays, build logs, and notes on emerging technology, venture capital, and company building."
};

export const revalidate = 300;

async function loadPosts() {
  try {
    return { posts: await getPublishedPosts(), error: null };
  } catch (error) {
    console.error(error);
    return {
      posts: [],
      error: "Writing could not be loaded from Notion. Check the database sharing, token, and property names."
    };
  }
}

export default async function WritingPage() {
  const setupMessage = getNotionSetupMessage();
  const { posts, error } = setupMessage ? { posts: [], error: null } : await loadPosts();

  return (
    <>
      <section className="page-title">
        <h1>Writing</h1>
        <p>Essays, build logs, and notes on emerging technology, venture capital, and the people building the future.</p>
      </section>

      {setupMessage ? <section className="section"><Notice message={setupMessage} /></section> : null}
      {error ? <section className="section"><Notice title="Writing unavailable" message={error} /></section> : null}

      {!setupMessage && !error ? (
        <>
          <PostsByType posts={posts} title="Essays" type="Essay" />
          <PostsByType posts={posts} title="Build Logs" type="Build Log" />
          <PostsByType posts={posts} title="Notes" type="Note" />
        </>
      ) : null}
    </>
  );
}

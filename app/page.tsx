import Link from "next/link";
import { Notice } from "@/components/Notice";
import { PostList } from "@/components/PostList";
import { ProjectList } from "@/components/ProjectList";
import { getNotionSetupMessage, getPublishedPosts } from "@/lib/notion";
import { site } from "@/lib/site";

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

export default async function HomePage() {
  const setupMessage = getNotionSetupMessage();
  const { posts, error } = setupMessage ? { posts: [], error: null } : await loadPosts();

  return (
    <>
      <section className="hero" id="home">
        <p className="lede">{site.intro[0]}</p>
        <p className="intro-copy">{site.intro[1]}</p>
      </section>

      <section className="section home-section latest">
        <h2>Writing</h2>
        {setupMessage ? <Notice message={setupMessage} /> : null}
        {error ? <Notice title="Writing unavailable" message={error} /> : null}
        {!setupMessage && !error ? <PostList posts={posts.slice(0, 3)} /> : null}
        <Link className="text-link" href="/writing">
          All writing
        </Link>
      </section>

      <section className="section home-section home-projects" id="projects">
        <h2>Projects</h2>
        <ProjectList />
        <Link className="text-link" href="/projects">
          All projects
        </Link>
      </section>

      <section className="section home-section home-about" id="about">
        <h2>About</h2>
        <p className="about-copy">{site.about}</p>
      </section>
    </>
  );
}

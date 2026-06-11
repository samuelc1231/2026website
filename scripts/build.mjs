import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dist = join(root, "dist");
const content = join(root, "content");
const blogDir = join(content, "blog");
const postOutputDir = "writing";

const site = JSON.parse(await readFile(join(content, "site.json"), "utf8"));

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function parseFrontmatter(source) {
  const match = source.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: source };

  const data = {};
  for (const line of match[1].split("\n")) {
    const [key, ...rest] = line.split(":");
    if (!key || rest.length === 0) continue;
    const raw = rest.join(":").trim();
    if (raw.startsWith("[") && raw.endsWith("]")) {
      data[key.trim()] = raw
        .slice(1, -1)
        .split(",")
        .map((item) => item.trim().replace(/^"|"$/g, ""))
        .filter(Boolean);
    } else {
      data[key.trim()] = raw.replace(/^"|"$/g, "");
    }
  }

  return { data, body: match[2].trim() };
}

function inlineMarkdown(text) {
  return escapeHtml(text)
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
}

function markdownToHtml(markdown) {
  const lines = markdown.split("\n");
  const html = [];
  let listOpen = false;

  function closeList() {
    if (listOpen) {
      html.push("</ul>");
      listOpen = false;
    }
  }

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      closeList();
      continue;
    }

    if (trimmed.startsWith("## ")) {
      closeList();
      html.push(`<h2>${inlineMarkdown(trimmed.slice(3))}</h2>`);
    } else if (trimmed.startsWith("# ")) {
      closeList();
      html.push(`<h1>${inlineMarkdown(trimmed.slice(2))}</h1>`);
    } else if (trimmed.startsWith("- ")) {
      if (!listOpen) {
        html.push("<ul>");
        listOpen = true;
      }
      html.push(`<li>${inlineMarkdown(trimmed.slice(2))}</li>`);
    } else {
      closeList();
      html.push(`<p>${inlineMarkdown(trimmed)}</p>`);
    }
  }

  closeList();
  return html.join("\n");
}

async function loadPosts() {
  const files = (await readdir(blogDir)).filter((file) => file.endsWith(".md"));
  const posts = [];

  for (const file of files) {
    const source = await readFile(join(blogDir, file), "utf8");
    const { data, body } = parseFrontmatter(source);
    const slug = file.replace(/\.md$/, "");
    posts.push({
      slug,
      title: data.title || slug,
      date: data.date || "",
      description: data.description || "",
      type: data.type || "Essay",
      tags: data.tags || [],
      html: markdownToHtml(body)
    });
  }

  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

function pageShell({ title, description, path = "", body }) {
  const nav = [
    { href: "/writing.html", label: "Writing" },
    { href: "/projects.html", label: "Projects" },
    { href: "/index.html#about", label: "About" }
  ];

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="${escapeHtml(description)}">
    <title>${escapeHtml(title)}</title>
    <link rel="stylesheet" href="/styles.css">
  </head>
  <body>
    <header class="site-header">
      <a class="brand" href="/index.html">${escapeHtml(site.name)}</a>
      <nav aria-label="Main navigation">
        ${nav.map((item) => `<a href="${item.href}">${item.label}</a>`).join("")}
      </nav>
    </header>
    <main>
      ${body}
    </main>
    <footer class="site-footer">
      <div>
        ${site.socials
          .map((social) => `<a href="${escapeHtml(social.url)}">${escapeHtml(social.label)}</a>`)
          .join("")}
        <a href="mailto:${escapeHtml(site.email)}">Email</a>
      </div>
    </footer>
  </body>
</html>`;
}

function formatDate(date) {
  if (!date) return "";
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(
    new Date(`${date}T00:00:00`)
  );
}

function postCard(post) {
  return `<article class="post-row">
    <a href="/${postOutputDir}/${post.slug}.html">
      <div class="post-meta">
        <span>${escapeHtml(post.type)}</span>
        <time datetime="${escapeHtml(post.date)}">${formatDate(post.date)}</time>
      </div>
      <div>
        <h3>${escapeHtml(post.title)}</h3>
        <p>${escapeHtml(post.description)}</p>
      </div>
    </a>
  </article>`;
}

function projectList() {
  return `<div class="project-list">
    ${site.projects
      .map(
        (project) => `<article class="project-row">
          <a href="${escapeHtml(project.url)}">
            <h3>${escapeHtml(project.title)}</h3>
            <p>${escapeHtml(project.description)}</p>
          </a>
        </article>`
      )
      .join("")}
  </div>`;
}

function postGroup(title, type, posts) {
  const matching = posts.filter((post) => post.type.toLowerCase() === type.toLowerCase());
  return `<section class="section writing-group">
    <h2>${escapeHtml(title)}</h2>
    ${
      matching.length
        ? `<div class="post-list">${matching.map(postCard).join("")}</div>`
        : `<p class="empty">No ${title.toLowerCase()} yet.</p>`
    }
  </section>`;
}

const posts = await loadPosts();
await rm(dist, { recursive: true, force: true });
await mkdir(join(dist, postOutputDir), { recursive: true });

const latestPosts = posts.slice(0, 3).map(postCard).join("");
await writeFile(
  join(dist, "index.html"),
  pageShell({
    title: `${site.name} - ${site.role}`,
    description: site.intro,
    body: `<section class="hero" id="home">
      ${site.intro
        .split("\n\n")
        .map((paragraph, index) => `<p class="${index === 0 ? "lede" : "intro-copy"}">${escapeHtml(paragraph)}</p>`)
        .join("")}
    </section>

    <section class="section latest">
      <h2>Recent Writing</h2>
      <div class="post-list">${latestPosts}</div>
      <a class="text-link" href="/writing.html">All writing</a>
    </section>

    <section class="section" id="projects">
      <h2>Projects</h2>
      ${projectList()}
      <a class="text-link" href="/projects.html">All projects</a>
    </section>

    <section class="section" id="about">
      <h2>About</h2>
      <p class="about-copy">${escapeHtml(site.about)}</p>
    </section>`
  })
);

await writeFile(
  join(dist, "writing.html"),
  pageShell({
    title: `Writing - ${site.name}`,
    description: "Essays, build logs, and notes on technology, venture capital, and company building.",
    path: "writing",
    body: `<section class="page-title">
      <h1>Writing</h1>
      <p>Essays, build logs, and notes on emerging technology, venture capital, and the people building the future.</p>
    </section>
    ${postGroup("Essays", "Essay", posts)}
    ${postGroup("Build Logs", "Build Log", posts)}
    ${postGroup("Notes", "Note", posts)}`
  })
);

await writeFile(
  join(dist, "projects.html"),
  pageShell({
    title: `Projects - ${site.name}`,
    description: "Projects and research tools by Samuel Cheng.",
    path: "projects",
    body: `<section class="page-title">
      <h1>Projects</h1>
      <p>Research tools, learning artifacts, and experiments around markets and technology.</p>
    </section>
    <section class="section project-page">${projectList()}</section>`
  })
);

for (const post of posts) {
  await writeFile(
    join(dist, postOutputDir, `${post.slug}.html`),
    pageShell({
      title: `${post.title} - ${site.name}`,
      description: post.description,
      path: "post",
      body: `<article class="post">
        <a class="back-link" href="/writing.html">Back to writing</a>
        <header>
          <div class="post-meta">
            <span>${escapeHtml(post.type)}</span>
            <time datetime="${escapeHtml(post.date)}">${formatDate(post.date)}</time>
          </div>
          <h1>${escapeHtml(post.title)}</h1>
          <p>${escapeHtml(post.description)}</p>
        </header>
        <div class="post-body">${post.html}</div>
      </article>`
    })
  );
}

await writeFile(
  join(dist, "blog.html"),
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=/writing.html"><title>Writing - ${escapeHtml(site.name)}</title></head><body><a href="/writing.html">Writing</a></body></html>`
);

await writeFile(join(dist, "styles.css"), await readFile(join(root, "src", "styles.css"), "utf8"));

console.log(`Built ${posts.length} posts into dist/`);

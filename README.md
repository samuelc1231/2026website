# Personal Website

A small static personal site and blog. Posts live in `content/blog` as Markdown files, and the generated site is written to `dist`.

## Write a Post

Create a file like:

```txt
content/blog/my-new-post.md
```

Use this format:

```md
---
title: "My New Post"
date: "2026-06-11"
description: "A short preview for the blog index."
tags: ["ai", "building"]
---

Write the post here.
```

## Build

```bash
npm run build
```

## Preview

```bash
npm run dev
```

Then open `http://localhost:4321`.

## Deploy Tonight

Deploy the `dist` folder to any static host. Netlify, Vercel, Cloudflare Pages, and GitHub Pages will all work.

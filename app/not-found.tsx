import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-title">
      <h1>Not found</h1>
      <p>This page does not exist or is not published.</p>
      <Link className="text-link" href="/writing">
        Back to writing
      </Link>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: `${site.name} - ${site.role}`,
    template: `%s - ${site.name}`
  },
  description: site.intro.join(" ")
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link className="brand" href="/">
            {site.name}
          </Link>
          <nav aria-label="Main navigation">
            <Link href="/writing">Writing</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/studies">Studies</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div>
            {site.socials.map((social) => (
              <a href={social.url} key={social.label}>
                {social.label}
              </a>
            ))}
            <a href={`mailto:${site.email}`}>Email</a>
          </div>
        </footer>
      </body>
    </html>
  );
}

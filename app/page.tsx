import Link from "next/link";
import { StudyGallery } from "@/components/StudyGallery";
import { site } from "@/lib/site";
import { homepageStudies } from "@/lib/studies";

export default function HomePage() {
  return (
    <section className="personal-home" aria-label="About Samuel Cheng">
      <div className="personal-copy">
        <h1 className="personal-headline">{site.intro[0]}</h1>
        <p>{site.intro[1]}</p>
        <p>{site.about}</p>
      </div>

      <div className="personal-contact" aria-label="Contact">
        {site.socials.filter((social) => social.url !== "#").map((social) => (
          <a key={social.label} href={social.url}>{social.label} <span aria-hidden="true">&#8599;</span></a>
        ))}
        <a href={`mailto:${site.email}`}>Email <span aria-hidden="true">&#8599;</span></a>
      </div>

      <div className="home-studies">
        <StudyGallery images={homepageStudies} label="Selected" seeAllHref="/studies" />
      </div>

      <footer className="personal-colophon">
        <span>{site.name}</span>
        <nav aria-label="Footer navigation">
          <Link href="/writing">Writing</Link>
          <Link href="/projects">Projects</Link>
          <a href={`mailto:${site.email}`}>Email</a>
        </nav>
      </footer>
    </section>
  );
}

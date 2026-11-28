import Image from "next/image";
import Link from "next/link";
import { studyCollections } from "@/lib/studies";

export const metadata = {
  title: "Studies",
  description: "Visual explorations of nature, technology, and imagined worlds by Samuel Cheng."
};

export default function StudiesPage() {
  return (
    <section className="studies-page" aria-labelledby="studies-title">
      <header className="studies-page-heading studies-index-heading">
        <h1 id="studies-title">Studies</h1>
        <p className="studies-intro">Visual explorations of nature, technology, and imagined worlds.</p>
      </header>
      <div className="study-collections">
        {studyCollections.map((collection, index) => (
          <Link className="study-collection-link" key={collection.slug} href={`/studies/${collection.slug}`}>
            <Image src={collection.images[0].src} alt={collection.images[0].alt} width={1600} height={800}
              sizes="(max-width: 620px) calc(100vw - 40px), 328px" priority={index === 0} />
            <div className="study-collection-caption">
              <h2>{collection.title}</h2>
              <span>{collection.images.length} {collection.images.length === 1 ? "study" : "studies"}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

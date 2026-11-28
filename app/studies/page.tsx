import { StudyIndex } from "@/components/StudyIndex";
import { studyGroups } from "@/lib/studies";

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
      <StudyIndex items={studyGroups.map((group) => ({
        href: `/studies/${group.slug}`,
        title: group.title,
        cover: group.collections[0].images[0],
        detail: `${group.collections.length} collections`
      }))} />
    </section>
  );
}

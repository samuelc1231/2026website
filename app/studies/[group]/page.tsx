import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { StudyIndex } from "@/components/StudyIndex";
import { architectureCollections, getStudyCollection, getStudyGroup, studyGroups } from "@/lib/studies";

type Props = { params: Promise<{ group: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [...studyGroups, ...architectureCollections].map(({ slug }) => ({ group: slug }));
}

export async function generateMetadata({ params }: Props) {
  const group = getStudyGroup((await params).group);
  return { title: group ? `${group.title} - Studies` : "Studies", description: group?.description };
}

export default async function StudyGroupPage({ params }: Props) {
  const slug = (await params).group;
  const group = getStudyGroup(slug);
  if (!group) {
    const previousCollection = getStudyCollection("architecture", slug);
    if (previousCollection) redirect(`/studies/architecture/${previousCollection.slug}`);
    notFound();
  }

  return (
    <section className="studies-page" aria-labelledby="group-title">
      <Link href="/studies" className="studies-link study-breadcrumb">Studies</Link>
      <header className="studies-page-heading studies-index-heading">
        <h1 id="group-title">{group.title}</h1>
        <p className="studies-intro">{group.description}</p>
      </header>
      <StudyIndex items={group.collections.map((collection) => ({
        href: `/studies/${group.slug}/${collection.slug}`,
        title: collection.title,
        cover: collection.images[0],
        detail: `${collection.images.length} ${collection.images.length === 1 ? "study" : "studies"}`,
        generation: collection.images.length === 1 ? collection.images[0].generation : undefined
      }))} />
    </section>
  );
}

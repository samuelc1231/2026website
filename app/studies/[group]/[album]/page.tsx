import Link from "next/link";
import { notFound } from "next/navigation";
import { StudyGallery } from "@/components/StudyGallery";
import { getStudyCollection, getStudyGroup, studyGroups } from "@/lib/studies";

type Props = { params: Promise<{ group: string; album: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return studyGroups.flatMap((group) => group.collections.map((collection) => ({
    group: group.slug,
    album: collection.slug
  })));
}

export async function generateMetadata({ params }: Props) {
  const { group, album } = await params;
  const collection = getStudyCollection(group, album);
  return { title: collection ? `${collection.title} - ${getStudyGroup(group)?.title} - Studies` : "Studies" };
}

export default async function StudyAlbumPage({ params }: Props) {
  const { group: groupSlug, album } = await params;
  const group = getStudyGroup(groupSlug);
  const collection = getStudyCollection(groupSlug, album);
  if (!group || !collection || collection.images.length === 0) notFound();

  return (
    <section className="studies-page" aria-labelledby="album-title">
      <nav className="study-breadcrumbs" aria-label="Breadcrumb">
        <Link href="/studies" className="studies-link">Studies</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/studies/${group.slug}`} className="studies-link">{group.title}</Link>
      </nav>
      <header className="studies-page-heading">
        <h1 id="album-title">{collection.title}</h1>
        <span className="study-total">{collection.images.length} {collection.images.length === 1 ? "study" : "studies"}</span>
      </header>
      <StudyGallery key={`${groupSlug}/${album}`} images={collection.images} label={collection.title} thumbnails showGeneration />
    </section>
  );
}

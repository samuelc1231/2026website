import Link from "next/link";
import { notFound } from "next/navigation";
import { StudyGallery } from "@/components/StudyGallery";
import { getStudyCollection, studyCollections } from "@/lib/studies";

type Props = { params: Promise<{ collection: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return studyCollections.filter((collection) => collection.images.length > 0).map(({ slug }) => ({ collection: slug }));
}

export async function generateMetadata({ params }: Props) {
  const collection = getStudyCollection((await params).collection);
  return { title: collection ? `${collection.title} - Studies` : "Studies" };
}

export default async function StudyCollectionPage({ params }: Props) {
  const collection = getStudyCollection((await params).collection);
  if (!collection || collection.images.length === 0) notFound();

  return (
    <section className="studies-page" aria-labelledby="collection-title">
      <Link href="/studies" className="studies-link study-breadcrumb">Studies</Link>
      <header className="studies-page-heading">
        <h1 id="collection-title">{collection.title}</h1>
        <span className="study-total">{collection.images.length} {collection.images.length === 1 ? "study" : "studies"}</span>
      </header>
      <StudyGallery images={collection.images} label={collection.title} thumbnails />
    </section>
  );
}

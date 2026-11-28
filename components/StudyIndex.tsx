import Image from "next/image";
import Link from "next/link";
import { StudyGenerationMeta } from "@/components/StudyGenerationMeta";
import type { StudyGeneration, StudyImage } from "@/lib/studies";

type StudyIndexItem = {
  href: string;
  title: string;
  cover: StudyImage;
  detail: string;
  generation?: StudyGeneration;
};

export function StudyIndex({ items }: { items: readonly StudyIndexItem[] }) {
  return (
    <div className="study-collections">
      {items.map((item, index) => (
        <Link className="study-collection-link" key={item.href} href={item.href}>
          <Image src={item.cover.src} alt={item.cover.alt} width={1600} height={800}
            sizes="(max-width: 620px) calc(100vw - 40px), 328px" priority={index === 0} />
          <div className="study-collection-caption">
            <h2>{item.title}</h2>
            <span>{item.detail}</span>
          </div>
          {item.generation && <StudyGenerationMeta generation={item.generation} />}
        </Link>
      ))}
    </div>
  );
}

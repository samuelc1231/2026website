import { gardens } from "@/lib/gardens";

export type StudyImage = {
  id: string;
  src: string;
  alt: string;
  theme: string;
};

export type StudyCollection = {
  slug: string;
  title: string;
  images: readonly StudyImage[];
};

const studyImages: readonly StudyImage[] = [
  ...gardens.map((garden) => ({
    id: garden.slug,
    src: `/gardens/${garden.slug}.webp`,
    alt: garden.alt,
    theme: garden.theme
  })),
  {
    id: "ocean",
    src: "/studies/architecture/ocean.webp",
    theme: "Ocean",
    alt: "Imagined underwater conservatory with curved glass, a quiet reading bench, and sunlight filtering through a kelp forest."
  },
  {
    id: "desert",
    src: "/studies/architecture/desert.webp",
    theme: "Desert",
    alt: "Imagined shaded stone courtyard with a reflecting pool overlooking a vast landscape of desert dunes."
  },
  {
    id: "polar",
    src: "/studies/architecture/polar.webp",
    theme: "Polar",
    alt: "Imagined botanical pavilion inside a glacier, with a garden looking out over a frozen fjord."
  },
  {
    id: "clouds",
    src: "/studies/architecture/clouds.webp",
    theme: "Clouds",
    alt: "Imagined suspended greenhouse with planted terraces and a skybridge above a sea of clouds."
  },
  {
    id: "otherworlds",
    src: "/studies/architecture/otherworlds.webp",
    theme: "Otherworlds",
    alt: "Imagined open pavilion beside an alien garden and still water, beneath a distant ringed planet."
  },
  {
    id: "droid-jungle",
    src: "/studies/droids/jungle.webp",
    theme: "Droids",
    alt: "Concept of a compact tracked exploration droid with a camera head on a fern-lined jungle trail beside a stream."
  },
  {
    id: "droid-space",
    src: "/studies/droids/space.webp",
    theme: "Droids",
    alt: "Concept of a six-wheeled lunar exploration droid with solar panels and a sensor head, with Earth above a rocky valley."
  },
  {
    id: "droid-city",
    src: "/studies/droids/city.webp",
    theme: "Droids",
    alt: "Concept of a compact four-wheeled exploration droid on rain-wet city paving beneath trees and a glass footbridge."
  }
];

const collectionThemes = ["Droids", "Gardens", "Orbit", "Ocean", "Desert", "Polar", "Clouds", "Otherworlds", "Technology"];

export const studyCollections: readonly StudyCollection[] = collectionThemes.map((theme) => ({
  slug: theme.toLowerCase(),
  title: theme,
  images: studyImages.filter((image) => image.theme === theme)
})).filter((collection) => collection.images.length > 0);

const homepageImageIds = new Set([
  "05-the-first-snow",
  "04-orbital-garden",
  "ocean",
  "desert",
  "polar",
  "clouds",
  "otherworlds",
  "droid-jungle",
  "droid-space",
  "droid-city"
]);

export const homepageStudies = studyImages.filter((image) => homepageImageIds.has(image.id));

export function getStudyCollection(slug: string) {
  return studyCollections.find((collection) => collection.slug === slug);
}

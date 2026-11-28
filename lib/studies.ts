import { gardens } from "@/lib/gardens";

export type StudyGeneration = {
  date: string;
  provider: string;
  model?: string;
};

export type StudyImage = {
  id: string;
  src: string;
  alt: string;
  theme: string;
  generation: StudyGeneration;
};

export type StudyCollection = {
  slug: string;
  title: string;
  images: readonly StudyImage[];
};

export type StudyGroup = {
  slug: string;
  title: string;
  description: string;
  collections: readonly StudyCollection[];
};

// Dates are documented in the saved prompts; the built-in tool did not expose model IDs.
const originalGeneration: StudyGeneration = { date: "2026-11-01", provider: "OpenAI" };
const recentGeneration: StudyGeneration = { date: "2026-11-28", provider: "OpenAI" };

const studyImages: readonly StudyImage[] = [
  ...gardens.map((garden) => ({
    id: garden.slug,
    src: `/gardens/${garden.slug}.webp`,
    alt: garden.alt,
    theme: garden.theme,
    generation: originalGeneration
  })),
  {
    id: "ocean",
    src: "/studies/architecture/ocean.webp",
    theme: "Ocean",
    generation: recentGeneration,
    alt: "Imagined underwater conservatory with curved glass, a quiet reading bench, and sunlight filtering through a kelp forest."
  },
  {
    id: "desert",
    src: "/studies/architecture/desert.webp",
    theme: "Desert",
    generation: recentGeneration,
    alt: "Imagined shaded stone courtyard with a reflecting pool overlooking a vast landscape of desert dunes."
  },
  {
    id: "polar",
    src: "/studies/architecture/polar.webp",
    theme: "Polar",
    generation: recentGeneration,
    alt: "Imagined botanical pavilion inside a glacier, with a garden looking out over a frozen fjord."
  },
  {
    id: "clouds",
    src: "/studies/architecture/clouds.webp",
    theme: "Clouds",
    generation: recentGeneration,
    alt: "Imagined suspended greenhouse with planted terraces and a skybridge above a sea of clouds."
  },
  {
    id: "otherworlds",
    src: "/studies/architecture/otherworlds.webp",
    theme: "Otherworlds",
    generation: recentGeneration,
    alt: "Imagined open pavilion beside an alien garden and still water, beneath a distant ringed planet."
  }
];

const collectionThemes = ["Gardens", "Orbit", "Ocean", "Desert", "Polar", "Clouds", "Otherworlds", "Technology"];

export const architectureCollections: readonly StudyCollection[] = collectionThemes.map((theme) => ({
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
  "otherworlds"
]);

export const homepageStudies = studyImages.filter((image) => homepageImageIds.has(image.id));

const worldCollections: readonly StudyCollection[] = [
  {
    slug: "canopy-wetlands",
    title: "Canopy Wetlands",
    images: [{
      id: "canopy-wetlands",
      src: "/studies/worlds/01-canopy-wetlands.webp",
      theme: "Canopy Wetlands",
      generation: recentGeneration,
      alt: "Imagined wetland forest with monumental trees and a family of fin-backed animals browsing reeds along a clear river."
    }]
  },
  {
    slug: "cloud-escarpment",
    title: "Cloud Escarpment",
    images: [{
      id: "cloud-escarpment",
      src: "/studies/worlds/02-cloud-escarpment.webp",
      theme: "Cloud Escarpment",
      generation: recentGeneration,
      alt: "Imagined alpine cliffs above clouds, with a membrane-winged animal resting on a ledge and two gliders soaring beyond."
    }]
  },
  {
    slug: "tidal-reef",
    title: "Tidal Reef",
    images: [{
      id: "tidal-reef",
      src: "/studies/worlds/03-tidal-reef.webp",
      theme: "Tidal Reef",
      generation: recentGeneration,
      alt: "Imagined clear tidal lagoon with ivory reef islands, pink fronds, and three plated amphibious animals grazing in the shallows."
    }]
  }
];

export const studyGroups: readonly StudyGroup[] = [
  {
    slug: "architecture",
    title: "Architecture",
    description: "Gardens, habitats, and imagined spaces shaped by technology.",
    collections: architectureCollections
  },
  {
    slug: "worlds",
    title: "Worlds",
    description: "Imagined ecosystems and the species that inhabit them.",
    collections: worldCollections
  }
].filter((group) => group.collections.length > 0);

export function getStudyGroup(slug: string) {
  return studyGroups.find((group) => group.slug === slug);
}

export function getStudyCollection(groupSlug: string, collectionSlug: string) {
  return getStudyGroup(groupSlug)?.collections.find((collection) => collection.slug === collectionSlug);
}

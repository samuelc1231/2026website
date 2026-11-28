import type { StudyGeneration } from "@/lib/studies";

export function StudyGenerationMeta({ generation, live = false }: { generation: StudyGeneration; live?: boolean }) {
  return (
    <p className="study-generation" aria-live={live ? "polite" : undefined} aria-atomic={live ? true : undefined}>
      <time dateTime={generation.date}>
        {new Intl.DateTimeFormat("en-US", {
          month: "short", day: "numeric", year: "numeric", timeZone: "UTC"
        }).format(new Date(`${generation.date}T00:00:00Z`))}
      </time>
      <span aria-hidden="true">&middot;</span>
      <span>{generation.provider}</span>
      <span aria-hidden="true">&middot;</span>
      <span>{generation.model ?? "Model undisclosed"}</span>
    </p>
  );
}

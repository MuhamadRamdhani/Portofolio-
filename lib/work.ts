import { lanes, type Lane } from "@/lib/history";

export function workParams(): { slug: string }[] {
  return lanes.map((l) => ({ slug: l.slug }));
}

export function findLane(slug: string): Lane | undefined {
  return lanes.find((l) => l.slug === slug);
}

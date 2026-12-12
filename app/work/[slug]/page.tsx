import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TopBar } from "@/components/TopBar";
import { WorkBody } from "@/components/work/WorkBody";
import { dict } from "@/lib/content";
import { findLane, workParams } from "@/lib/work";

export const dynamicParams = false;

export function generateStaticParams() {
  return workParams();
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const lane = findLane(params.slug);
  if (!lane) return {};
  const c = dict.en.lanes[lane.slug];
  return { title: c.title, description: c.one, alternates: { canonical: `/work/${lane.slug}` } };
}

export default function WorkPage({ params }: { params: { slug: string } }) {
  const lane = findLane(params.slug);
  if (!lane) notFound();
  return (
    <>
      <TopBar />
      <main>
        <WorkBody lane={lane} />
      </main>
    </>
  );
}

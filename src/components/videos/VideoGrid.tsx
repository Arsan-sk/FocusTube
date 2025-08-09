import { VideoCard } from "./VideoCard";
import type { Video } from "@/data/seed";

export function VideoGrid({ items }: { items: Video[] }) {
  return (
    <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 animate-fade-in">
      {items.map((v) => (
        <VideoCard key={v.id} v={v} />
      ))}
    </section>
  );
}

import { Header } from "@/components/layout/Header";
import { VideoGrid } from "@/components/videos/VideoGrid";
import { videos } from "@/data/seed";
import { getSet } from "@/lib/local";
import { useMemo, useState } from "react";

export default function WatchLater() {
  const [search, setSearch] = useState("");
  const items = useMemo(() => {
    const ids = getSet("watch_later");
    const q = search.toLowerCase();
    return videos
      .filter((v) => ids.has(v.id))
      .filter((v) => v.title.toLowerCase().includes(q) || v.channel.toLowerCase().includes(q));
  }, [search]);
  return (
    <div className="min-h-screen flex flex-col">
      <Header search={search} setSearch={setSearch} />
      <main className="max-w-screen-2xl w-full mx-auto px-4 py-6">
        <header className="mb-4">
          <h1 className="text-2xl font-semibold">Watch Later</h1>
        </header>
        <VideoGrid items={items} />
      </main>
    </div>
  );
}



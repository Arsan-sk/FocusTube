import { Header } from "@/components/layout/Header";
import { VideoGrid } from "@/components/videos/VideoGrid";
import { videos } from "@/data/seed";
import { getArray, pushArray } from "@/lib/local";
import { useEffect, useMemo, useState } from "react";
import { SidebarNav } from "@/components/layout/SidebarNav";

type HistoryItem = { videoId: string; viewedAt: number };
const KEY = "history";

export default function History() {
  const [search, setSearch] = useState("");
  const [items, setItems] = useState<HistoryItem[]>([]);
  useEffect(() => {
    setItems(getArray<HistoryItem>(KEY, []));
  }, []);
  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    const vids = new Map(videos.map((v) => [v.id, v] as const));
    return items
      .map((h) => vids.get(h.videoId))
      .filter(Boolean)
      .filter((v) => v!.title.toLowerCase().includes(q) || v!.channel.toLowerCase().includes(q)) as typeof videos;
  }, [items, search]);
  return (
    <div className="min-h-screen flex flex-col">
      <Header search={search} setSearch={setSearch} />
      <div className="flex-1 flex w-full max-w-screen-2xl mx-auto">
        <SidebarNav onSelectCategory={() => {}} />
        <main className="flex-1 px-4 py-6">
          <header className="mb-4">
            <h1 className="text-2xl font-semibold">History</h1>
          </header>
          <VideoGrid items={filtered} />
        </main>
      </div>
    </div>
  );
}

// helper for recording from other pages
export function recordHistory(videoId: string) {
  pushArray<HistoryItem>(KEY, { videoId, viewedAt: Date.now() }, 300);
}



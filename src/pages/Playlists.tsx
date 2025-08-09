import { Header } from "@/components/layout/Header";
import { VideoGrid } from "@/components/videos/VideoGrid";
import { videos } from "@/data/seed";
import { getArray, getSet, saveSet } from "@/lib/local";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SidebarNav } from "@/components/layout/SidebarNav";

export default function Playlists() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string>("Favorites");
  const allLists = (getArray<string>("playlist_names", ["Favorites"]) || ["Favorites"]).filter(Boolean);
  const items = useMemo(() => {
    const key = `playlist_${selected}`;
    const ids = getSet(key);
    const q = search.toLowerCase();
    return videos
      .filter((v) => ids.has(v.id))
      .filter((v) => v.title.toLowerCase().includes(q) || v.channel.toLowerCase().includes(q));
  }, [search, selected]);
  return (
    <div className="min-h-screen flex flex-col">
      <Header search={search} setSearch={setSearch} />
      <div className="flex-1 flex w-full max-w-screen-2xl mx-auto">
        <SidebarNav onSelectCategory={() => {}} />
        <main className="flex-1 px-4 py-6">
          <header className="mb-4">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-semibold">Playlist:</h1>
              <select value={selected} onChange={(e) => setSelected(e.target.value)} className="border rounded px-2 py-1">
                {allLists.map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
              <NewPlaylistForm onCreate={(name) => {
                const names = new Set(allLists);
                names.add(name);
                localStorage.setItem("playlist_names", JSON.stringify(Array.from(names)));
                setSelected(name);
              }} />
            </div>
          </header>
          <VideoGrid items={items} />
        </main>
      </div>
    </div>
  );
}

function NewPlaylistForm({ onCreate }: { onCreate: (name: string) => void }) {
  const [name, setName] = useState("");
  return (
    <div className="flex items-center gap-2">
      <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="New playlist name" className="h-8 w-48" />
      <Button size="sm" onClick={() => { const n = name.trim(); if (!n) return; onCreate(n); setName(""); }}>Create</Button>
    </div>
  );
}



import { Header } from "@/components/layout/Header";
import { VideoGrid } from "@/components/videos/VideoGrid";
import { videos } from "@/data/seed";
import { useState } from "react";
import { FocusModeBar } from "@/components/focus/FocusModeBar";
import { useFocusMode } from "@/components/focus/FocusModeProvider";
import { SidebarNav } from "@/components/layout/SidebarNav";

export default function Trending() {
  const [search, setSearch] = useState("");
  const { active, category } = useFocusMode();
  // For seed data, approximate trending by sorting by views desc
  const items = [...videos]
    .filter((v) => (active && category ? v.category === category : true))
    .filter((v) => v.title.toLowerCase().includes(search.toLowerCase()) || v.channel.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => b.views - a.views);
  return (
    <div className="min-h-screen flex flex-col">
      <Header search={search} setSearch={setSearch} />
      <FocusModeBar />
      <div className="flex-1 flex w-full max-w-screen-2xl mx-auto">
        <SidebarNav onSelectCategory={() => {}} />
        <main className="flex-1 px-4 py-6">
          <header className="mb-4">
            <h1 className="text-2xl font-semibold">Trending</h1>
            <p className="text-sm text-muted-foreground">Most viewed in seed data{active && category ? ` in ${category}` : ""}</p>
          </header>
          <VideoGrid items={items} />
        </main>
      </div>
    </div>
  );
}



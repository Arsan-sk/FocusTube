import { Header } from "@/components/layout/Header";
import { VideoGrid } from "@/components/videos/VideoGrid";
import { videos } from "@/data/seed";
import { useMemo, useState } from "react";
import { FocusModeBar } from "@/components/focus/FocusModeBar";
import { useFocusMode } from "@/components/focus/FocusModeProvider";
import { SidebarNav } from "@/components/layout/SidebarNav";

export default function SearchPage() {
  const [search, setSearch] = useState("");
  const { active, category } = useFocusMode();
  const items = useMemo(() => {
    const q = search.toLowerCase();
    return videos
      .filter((v) => (active && category ? v.category === category : true))
      .filter((v) =>
      v.title.toLowerCase().includes(q) ||
      v.channel.toLowerCase().includes(q) ||
      v.category.toLowerCase().includes(q)
    );
  }, [search]);
  const withSidebar = search.trim().length === 0;
  return (
    <div className="min-h-screen flex flex-col">
      <Header search={search} setSearch={setSearch} />
      <FocusModeBar />
      {withSidebar ? (
        <div className="flex-1 flex w-full max-w-screen-2xl mx-auto">
          <SidebarNav onSelectCategory={() => {}} />
          <main className="flex-1 px-4 py-6">
            <header className="mb-4">
              <h1 className="text-2xl font-semibold">Search</h1>
              <p className="text-sm text-muted-foreground">Filter by title, channel, or category{active && category ? ` in ${category}` : ""}</p>
            </header>
            <VideoGrid items={items} />
          </main>
        </div>
      ) : (
        <main className="flex-1 max-w-screen-2xl w-full mx-auto px-4 py-6">
          <header className="mb-4">
            <h1 className="text-2xl font-semibold">Search</h1>
            <p className="text-sm text-muted-foreground">Filter by title, channel, or category{active && category ? ` in ${category}` : ""}</p>
          </header>
          <VideoGrid items={items} />
        </main>
      )}
    </div>
  );
}



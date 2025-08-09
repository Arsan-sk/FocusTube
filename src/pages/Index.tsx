import { useMemo, useState } from "react";
import { Header } from "@/components/layout/Header";
import { SidebarNav } from "@/components/layout/SidebarNav";
import { VideoGrid } from "@/components/videos/VideoGrid";
import { videos } from "@/data/seed";
import { useFocusMode } from "@/components/focus/FocusModeProvider";
import { CATEGORIES } from "@/data/seed";
import { FocusModeBar } from "@/components/focus/FocusModeBar";

const Index = () => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const { active, category: focusCategory } = useFocusMode();

  const filtered = useMemo(() => {
    const byCategory = active && focusCategory ? focusCategory : selectedCategory || "";
    return videos.filter((v) => {
      const matchCat = byCategory ? v.category === byCategory : true;
      const q = search.toLowerCase();
      const matchSearch = q
        ? v.title.toLowerCase().includes(q) || v.channel.toLowerCase().includes(q)
        : true;
      return matchCat && matchSearch;
    });
  }, [active, focusCategory, selectedCategory, search]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header search={search} setSearch={setSearch} />
      <FocusModeBar />
      <div className="flex-1 flex w-full max-w-screen-2xl mx-auto">
        <SidebarNav onSelectCategory={(c) => setSelectedCategory(c || null)} />
        <main className="flex-1 px-4 py-6">
          <header className="mb-4">
            <h1 className="text-2xl font-semibold">Home</h1>
            <p className="text-sm text-muted-foreground">Browse recommended videos{active && focusCategory ? ` in ${focusCategory}` : ""}.</p>
          </header>
          <div className="flex gap-2 flex-wrap mb-4">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                className={`px-3 py-1.5 rounded-full border text-sm ${active && focusCategory === c ? 'bg-muted border-input' : 'hover:bg-muted/60'}`}
                onClick={() => setSelectedCategory(c)}
                disabled={active && focusCategory && focusCategory !== c}
                title={active && focusCategory && focusCategory !== c ? `Locked to ${focusCategory}` : ''}
              >
                {c}
              </button>
            ))}
          </div>
          <VideoGrid items={filtered} />
        </main>
      </div>
    </div>
  );
};

export default Index;

import { Header } from "@/components/layout/Header";
import { VideoGrid } from "@/components/videos/VideoGrid";
import { videos } from "@/data/seed";
import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { FocusModeBar } from "@/components/focus/FocusModeBar";
import { useFocusMode } from "@/components/focus/FocusModeProvider";
import { Button } from "@/components/ui/button";
import { getSet, saveSet } from "@/lib/local";

export default function Channel() {
  const { name } = useParams();
  const [search, setSearch] = useState("");
  const { active, category } = useFocusMode();
  const items = useMemo(() => {
    const q = search.toLowerCase();
    return videos
      .filter((v) => v.channel === name)
      .filter((v) => (active && category ? v.category === category : true))
      .filter((v) => v.title.toLowerCase().includes(q));
  }, [name, search]);
  if (!name) return null;
  const subs = getSet("subs");
  const subscribed = subs.has(name);
  return (
    <div className="min-h-screen flex flex-col">
      <Header search={search} setSearch={setSearch} />
      <FocusModeBar />
      <main className="max-w-screen-2xl w-full mx-auto px-4 py-6">
        <header className="mb-4">
          <h1 className="text-2xl font-semibold">{name}</h1>
          <div className="flex items-center gap-2">
            <p className="text-sm text-muted-foreground">Channel videos{active && category ? ` in ${category}` : ""}</p>
            <Button
              size="sm"
              variant={subscribed ? "secondary" : "outline"}
              onClick={() => {
                const s = getSet("subs");
                if (s.has(name)) s.delete(name); else s.add(name);
                saveSet("subs", s);
              }}
            >
              {subscribed ? "Subscribed" : "Subscribe"}
            </Button>
          </div>
        </header>
        <VideoGrid items={items} />
      </main>
    </div>
  );
}



import { Header } from "@/components/layout/Header";
import { VideoGrid } from "@/components/videos/VideoGrid";
import { videos } from "@/data/seed";
import { getSet } from "@/lib/local";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { SidebarNav } from "@/components/layout/SidebarNav";

export default function Subscriptions() {
  const [search, setSearch] = useState("");
  const items = useMemo(() => {
    const subs = getSet("subs");
    const q = search.toLowerCase();
    return videos
      .filter((v) => subs.has(v.channel))
      .filter((v) => v.title.toLowerCase().includes(q) || v.channel.toLowerCase().includes(q));
  }, [search]);
  return (
    <div className="min-h-screen flex flex-col">
      <Header search={search} setSearch={setSearch} />
      <div className="flex-1 flex w-full max-w-screen-2xl mx-auto">
        <SidebarNav onSelectCategory={() => {}} />
        <main className="flex-1 px-4 py-6">
          <header className="mb-4">
            <h1 className="text-2xl font-semibold">Subscriptions</h1>
            <p className="text-sm text-muted-foreground">Manage who you follow in channel pages.
              {" "}<Link className="underline" to="/trending">Discover trending</Link>
            </p>
          </header>
          <VideoGrid items={items} />
        </main>
      </div>
    </div>
  );
}



import { CATEGORIES } from "@/data/seed";
import { useFocusMode } from "@/components/focus/FocusModeProvider";
import { toast } from "@/hooks/use-toast";
import { NavLink } from "react-router-dom";
import { Home, Flame, User, CirclePlay, List, History } from "lucide-react";

export function SidebarNav({ onSelectCategory }: { onSelectCategory: (c: string | null) => void }) {
  const { active, category, mode } = useFocusMode();

  const handleClick = (c: string) => {
    if (active && category && c !== category) {
      if (mode === "strict") {
        toast({ title: "Focus Mode", description: `Locked to ${category}` });
        return;
      }
      const ok = window.confirm(`Switch to ${c}? This ends Focus Mode.`);
      if (!ok) return;
    }
    onSelectCategory(c);
  };

  return (
    <nav className="w-60 shrink-0 border-r hidden md:block">
      <div className="p-4 space-y-6">
        <div>
          <h2 className="text-xs font-semibold text-muted-foreground px-3 mb-2">Main</h2>
          <ul className="space-y-1">
            <li>
              <NavLink to="/" className={({ isActive }) => `flex items-center gap-2 px-3 py-2 rounded ${isActive ? 'bg-muted border border-input' : 'hover:bg-muted/60'}`}>
                <Home className="size-4" /> Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/subscriptions" className={({ isActive }) => `flex items-center gap-2 px-3 py-2 rounded ${isActive ? 'bg-muted border border-input' : 'hover:bg-muted/60'}`}>
                <CirclePlay className="size-4" /> Subscriptions
              </NavLink>
            </li>
            <li>
              <NavLink to="/trending" className={({ isActive }) => `flex items-center gap-2 px-3 py-2 rounded ${isActive ? 'bg-muted border border-input' : 'hover:bg-muted/60'}`}>
                <Flame className="size-4" /> Trending
              </NavLink>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-semibold text-muted-foreground px-3 mb-2">You</h2>
          <ul className="space-y-1">
            <li>
              <NavLink to="/playlists" className={({ isActive }) => `flex items-center gap-2 px-3 py-2 rounded ${isActive ? 'bg-muted border border-input' : 'hover:bg-muted/60'}`}>
                <List className="size-4" /> Playlists
              </NavLink>
            </li>
            <li>
              <NavLink to="/history" className={({ isActive }) => `flex items-center gap-2 px-3 py-2 rounded ${isActive ? 'bg-muted border border-input' : 'hover:bg-muted/60'}`}>
                <History className="size-4" /> History
              </NavLink>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-semibold text-muted-foreground px-3 mb-2">Categories</h2>
          <ul className="space-y-1">
            <li>
              <button className="w-full text-left px-3 py-2 rounded hover:bg-muted/60" onClick={() => handleClick("")}>All</button>
            </li>
            {CATEGORIES.map((c) => (
              <li key={c}>
                <button
                  className={`w-full text-left px-3 py-2 rounded hover:bg-muted/60 ${active && category === c ? "bg-muted border border-input" : ""}`}
                  onClick={() => handleClick(c)}
                >
                  {c}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

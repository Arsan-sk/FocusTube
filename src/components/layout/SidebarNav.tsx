import { NavLink } from "react-router-dom";
import { CATEGORIES } from "@/data/seed";
import { useFocusMode } from "@/components/focus/FocusModeProvider";
import { toast } from "@/hooks/use-toast";

export function SidebarNav({ onSelectCategory }: { onSelectCategory: (c: string | null) => void }) {
  const { active, category, mode } = useFocusMode();

  const handleClick = (c: string) => {
    if (active && category && c !== category) {
      if (mode === "strict") {
        toast({ title: "Focus Mode", description: `Locked to ${category}` });
        return;
      }
      // feasible: allow but warn
      const ok = window.confirm(`Switch to ${c}? This ends Focus Mode.`);
      if (!ok) return;
    }
    onSelectCategory(c);
  };

  return (
    <nav className="w-60 shrink-0 border-r hidden md:block">
      <div className="p-4">
        <h2 className="text-sm font-semibold mb-3">Categories</h2>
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
    </nav>
  );
}

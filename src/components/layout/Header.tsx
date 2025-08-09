import { FocusModeDialog } from "@/components/focus/FocusModeDialog";
import { Input } from "@/components/ui/input";
import { Search, PlayCircle, BarChart3, Moon, Sun } from "lucide-react";
import { Link } from "react-router-dom";
import { useTheme } from "next-themes";

export function Header({ search, setSearch }: { search: string; setSearch: (v: string) => void }) {
  const { theme, setTheme } = useTheme();
  return (
    <header className="w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-screen-2xl mx-auto px-4 h-14 flex items-center gap-3">
        <a href="/" className="flex items-center gap-2 font-bold text-lg">
          <span className="text-[hsl(var(--primary))]"><PlayCircle className="size-6" aria-hidden="true" /></span>
          FocusTube
        </a>
        <div className="flex-1 flex justify-center">
          <div className="w-full max-w-2xl relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" aria-hidden="true" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search"
              className="rounded-full pl-10"
              aria-label="Search videos"
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/analytics" className="text-sm inline-flex items-center gap-1 px-2 py-1 rounded hover:bg-muted/60">
            <BarChart3 className="size-4" /> Analytics
          </Link>
          <button
            className="text-sm inline-flex items-center gap-1 px-2 py-1 rounded hover:bg-muted/60"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
            Theme
          </button>
          <FocusModeDialog />
        </div>
      </div>
    </header>
  );
}

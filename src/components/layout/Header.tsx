import { FocusModeDialog } from "@/components/focus/FocusModeDialog";
import { Input } from "@/components/ui/input";
import { Search, PlayCircle } from "lucide-react";

export function Header({ search, setSearch }: { search: string; setSearch: (v: string) => void }) {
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
          <FocusModeDialog />
        </div>
      </div>
    </header>
  );
}

import { Button } from "@/components/ui/button";
import { useFocusMode } from "./FocusModeProvider";

function msToClock(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(total / 60).toString().padStart(2, "0");
  const s = (total % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export function FocusModeBar() {
  const { active, category, mode, remainingMs, requestEndFocus } = useFocusMode();
  if (!active) return null;

  return (
    <aside className="w-full bg-accent/60 border-b animate-fade-in">
      <div className="max-w-screen-2xl mx-auto px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="px-2 py-1 text-xs rounded bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border">Focus</span>
          <p className="text-sm">Category: <span className="font-medium">{category}</span></p>
          <p className="text-sm">Time left: <span className="font-mono">{msToClock(remainingMs)}</span></p>
          <p className="text-xs text-muted-foreground">Mode: {mode}</p>
        </div>
        <Button variant="outline" size="sm" onClick={requestEndFocus}>End</Button>
      </div>
    </aside>
  );
}

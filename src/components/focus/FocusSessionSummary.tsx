import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useFocusMode } from "./FocusModeProvider";

function msToHuman(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const parts = [] as string[];
  if (h) parts.push(`${h}h`);
  if (m) parts.push(`${m}m`);
  parts.push(`${s}s`);
  return parts.join(" ");
}

export function FocusSessionSummary() {
  const { lastSummary, clearSummary } = useFocusMode();
  const open = Boolean(lastSummary);

  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) clearSummary(); }}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Focus Session Summary</DialogTitle>
          <DialogDescription>Great job staying focused.</DialogDescription>
        </DialogHeader>
        {lastSummary && (
          <div className="space-y-2 py-2">
            <p className="text-sm">Category: <span className="font-medium">{lastSummary.category}</span></p>
            <p className="text-sm">Mode: <span className="capitalize">{lastSummary.mode}</span></p>
            <p className="text-sm">Duration: <span className="font-mono">{msToHuman(lastSummary.durationMs)}</span></p>
            <p className="text-xs text-muted-foreground">Ended: {lastSummary.endedBy}</p>
          </div>
        )}
        <DialogFooter>
          <Button onClick={clearSummary}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

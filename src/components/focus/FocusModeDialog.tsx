import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useFocusMode } from "./FocusModeProvider";
import { CATEGORIES } from "@/data/seed";
import { Target, Lock } from "lucide-react";

export function FocusModeDialog() {
  const { startFocus, active } = useFocusMode();

  const [mode, setMode] = useState<"strict" | "feasible">("feasible");
  const [duration, setDuration] = useState<string>("30");
  const [category, setCategory] = useState<string>(CATEGORIES[0]);
  const [open, setOpen] = useState(false);

  const onStart = () => {
    const minutes = Number(duration) || 30;
    startFocus({ mode, minutes, category });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={active ? "secondary" : "success"}>
          {active ? "Adjust Focus" : "Focus Mode"}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="text-center space-y-2">
          <div className="mx-auto size-10 rounded-full bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] grid place-items-center">
            <Target className="size-5" />
          </div>
          <DialogTitle className="text-2xl">Activate Focus Mode</DialogTitle>
          <DialogDescription>
            Lock your content to a specific category and avoid distractions
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-2">
          <div className="space-y-3">
            <Label>Focus Mode Type</Label>
            <RadioGroup value={mode} onValueChange={(v) => setMode(v as any)} className="grid grid-cols-2 gap-3">
              <label
                htmlFor="strict"
                className={`rounded-lg border p-4 cursor-pointer transition-colors ${mode === "strict" ? "border-[hsl(var(--success))] bg-[hsl(var(--success))]/10" : "hover:bg-accent"}`}
              >
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="strict" id="strict" />
                  <span className="font-medium flex items-center gap-1"> <Lock className="size-4" /> Strict</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Cannot exit early</p>
              </label>
              <label
                htmlFor="feasible"
                className={`rounded-lg border p-4 cursor-pointer transition-colors ${mode === "feasible" ? "border-[hsl(var(--success))] bg-[hsl(var(--success))]/10" : "hover:bg-accent"}`}
              >
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="feasible" id="feasible" />
                  <span className="font-medium flex items-center gap-1"> <Lock className="size-4" /> Feasible</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Can exit with warning</p>
              </label>
            </RadioGroup>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <Button variant={duration === "30" ? "secondary" : "outline"} onClick={() => setDuration("30")}>30m</Button>
            <Button variant={duration === "60" ? "secondary" : "outline"} onClick={() => setDuration("60")}>1h</Button>
            <div className="flex items-center gap-2">
              <Input type="number" min={5} max={240} value={duration} onChange={(e) => setDuration(e.target.value)} aria-label="Custom minutes" className="rounded-md" />
              <span className="text-sm text-muted-foreground">min</span>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Category</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter>
          <Button onClick={onStart}>Start</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "@/hooks/use-toast";

export type FocusModeType = "strict" | "feasible";

export type FocusSession = {
  active: boolean;
  mode: FocusModeType;
  category: string | null;
  endTime: number | null; // epoch ms
  startedAt: number | null;
};

export type StartFocusOptions = {
  mode: FocusModeType;
  minutes: number;
  category: string;
};

export type FocusHistoryEntry = {
  mode: FocusModeType;
  category: string;
  startedAt: number;
  endedAt: number;
  durationMs: number;
  endedBy: "completed" | "manual";
};

export type FocusContextType = FocusSession & {
  remainingMs: number;
  startFocus: (opts: StartFocusOptions) => void;
  requestEndFocus: () => void; // obey mode
  forceEndFocus: () => void; // used by timer completion
  lastSummary: FocusHistoryEntry | null;
  clearSummary: () => void;
};

const FocusModeContext = createContext<FocusContextType | undefined>(undefined);

export function useFocusMode() {
  const ctx = useContext(FocusModeContext);
  if (!ctx) throw new Error("useFocusMode must be used within FocusModeProvider");
  return ctx;
}

export function FocusModeProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<FocusSession>({
    active: false,
    mode: "feasible",
    category: null,
    endTime: null,
    startedAt: null,
  });

  const [remainingMs, setRemainingMs] = useState(0);
  const intervalRef = useRef<number | null>(null);

  const [lastSummary, setLastSummary] = useState<FocusHistoryEntry | null>(null);

  // Restore persisted session on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem("focus_session");
      if (!raw) return;
      const saved = JSON.parse(raw) as FocusSession;
      if (!saved || !saved.active || !saved.endTime) return;
      // If session already expired, finalize as completed
      if (Date.now() >= saved.endTime) {
        setSession({ active: false, mode: "feasible", category: null, endTime: null, startedAt: null });
        return;
      }
      setSession(saved);
    } catch {}
  }, []);

  const saveHistory = (entry: FocusHistoryEntry) => {
    try {
      const key = "focus_history";
      const existing = JSON.parse(localStorage.getItem(key) || "[]") as FocusHistoryEntry[];
      localStorage.setItem(key, JSON.stringify([entry, ...existing].slice(0, 200)));
    } catch {}
  };

  const endSession = (reason: "completed" | "manual") => {
    setSession((prev) => {
      if (!prev.active || !prev.startedAt || !prev.category) {
        return { active: false, mode: "feasible", category: null, endTime: null, startedAt: null };
      }
      const endedAt = Date.now();
      const entry: FocusHistoryEntry = {
        mode: prev.mode,
        category: prev.category,
        startedAt: prev.startedAt,
        endedAt,
        durationMs: Math.max(0, endedAt - prev.startedAt),
        endedBy: reason,
      };
      saveHistory(entry);
      setLastSummary(entry);
      return { active: false, mode: "feasible", category: null, endTime: null, startedAt: null };
    });
    if (reason === "completed") {
      toast({ title: "Focus session completed", description: "Great job! View your summary." });
    } else {
      toast({ title: "Focus Mode ended", description: "Session saved to history." });
    }
  };

  // tick remaining time
  useEffect(() => {
    if (!session.active || !session.endTime) {
      setRemainingMs(0);
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    const tick = () => {
      const now = Date.now();
      const remaining = Math.max(0, session.endTime! - now);
      setRemainingMs(remaining);
      if (remaining <= 0) {
        endSession("completed");
      }
    };

    tick();
    intervalRef.current = window.setInterval(tick, 1000);
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.active, session.endTime]);

  // Persist session changes
  useEffect(() => {
    try {
      localStorage.setItem("focus_session", JSON.stringify(session));
    } catch {}
  }, [session]);

  const startFocus = (opts: StartFocusOptions) => {
    const end = Date.now() + opts.minutes * 60_000;
    setSession({
      active: true,
      mode: opts.mode,
      category: opts.category,
      endTime: end,
      startedAt: Date.now(),
    });
    toast({
      title: `Focus Mode: ${opts.mode === "strict" ? "Strict" : "Feasible"}`,
      description: `Locked to ${opts.category} for ${opts.minutes} min`,
    });
  };

  const forceEndFocus = () => {
    setSession({ active: false, mode: "feasible", category: null, endTime: null, startedAt: null });
  };

  const requestEndFocus = () => {
    if (!session.active) return;
    if (session.mode === "strict") {
      toast({
        title: "Strict Mode active",
        description: "You cannot exit until the timer ends.",
      });
      return;
    }
    // feasible mode
    const confirmEnd = window.confirm("End Focus Mode early?");
    if (confirmEnd) {
      endSession("manual");
    }
  };

  const value = useMemo<FocusContextType>(
    () => ({
      ...session,
      remainingMs,
      startFocus,
      requestEndFocus,
      forceEndFocus,
      lastSummary,
      clearSummary: () => setLastSummary(null),
    }),
    [session, remainingMs, lastSummary]
  );

  return <FocusModeContext.Provider value={value}>{children}</FocusModeContext.Provider>;
}

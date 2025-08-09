import { useEffect, useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  AreaChart,
  Area,
} from "recharts";

type FocusHistoryEntry = {
  mode: "strict" | "feasible";
  category: string;
  startedAt: number;
  endedAt: number;
  durationMs: number;
  endedBy: "completed" | "manual";
};

function minutes(ms: number) {
  return Math.round(ms / 60000);
}

const COLORS = ["#10b981", "#6366f1", "#f59e0b", "#ef4444", "#14b8a6", "#8b5cf6", "#06b6d4"]; // tailwind palette

export default function Analytics() {
  const [history, setHistory] = useState<FocusHistoryEntry[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("focus_history");
      setHistory(raw ? (JSON.parse(raw) as FocusHistoryEntry[]) : []);
    } catch {
      setHistory([]);
    }
  }, []);

  const { totalSessions, completedSessions, totalMinutes, categoryData, modeData, timeline } = useMemo(() => {
    const totalSessions = history.length;
    const completedSessions = history.filter((h) => h.endedBy === "completed").length;
    const totalMinutes = Math.round(history.reduce((sum, h) => sum + h.durationMs, 0) / 60000);

    const categoryMap = new Map<string, { name: string; count: number; minutes: number }>();
    for (const h of history) {
      const item = categoryMap.get(h.category) || { name: h.category, count: 0, minutes: 0 };
      item.count += 1;
      item.minutes += h.durationMs / 60000;
      categoryMap.set(h.category, item);
    }
    const categoryData = Array.from(categoryMap.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);

    const modeCounts = { strict: 0, feasible: 0 } as Record<"strict" | "feasible", number>;
    for (const h of history) modeCounts[h.mode] += 1;
    const modeData = [
      { mode: "strict", count: modeCounts.strict },
      { mode: "feasible", count: modeCounts.feasible },
    ];

    const byDay = new Map<string, number>();
    for (const h of history) {
      const day = new Date(h.startedAt).toISOString().slice(0, 10);
      byDay.set(day, (byDay.get(day) || 0) + h.durationMs / 60000);
    }
    const daysSorted = Array.from(byDay.entries())
      .map(([date, mins]) => ({ date, mins: Math.round(mins) }))
      .sort((a, b) => (a.date < b.date ? -1 : 1));

    return { totalSessions, completedSessions, totalMinutes, categoryData, modeData, timeline: daysSorted };
  }, [history]);

  return (
    <div className="min-h-screen flex flex-col">
      <main className="max-w-screen-2xl w-full mx-auto px-4 py-6 space-y-6">
        <header className="space-y-1">
          <h1 className="text-2xl font-semibold">Focus Analytics</h1>
          <p className="text-sm text-muted-foreground">Your recent Focus Mode sessions</p>
        </header>

        <section className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="p-4">
              <div className="text-sm text-muted-foreground">Sessions</div>
              <div className="text-2xl font-semibold">{totalSessions}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-sm text-muted-foreground">Completed</div>
              <div className="text-2xl font-semibold flex items-center gap-2">
                {completedSessions}
                <Badge variant="secondary">{totalSessions ? Math.round((completedSessions / totalSessions) * 100) : 0}%</Badge>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-sm text-muted-foreground">Total Focused</div>
              <div className="text-2xl font-semibold">{totalMinutes} min</div>
            </CardContent>
          </Card>
        </section>

        <Tabs defaultValue="categories">
          <TabsList>
            <TabsTrigger value="categories">Top Categories</TabsTrigger>
            <TabsTrigger value="modes">Mode Usage</TabsTrigger>
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
          </TabsList>
          <TabsContent value="categories">
            <Card>
              <CardContent className="p-4 h-[320px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={categoryData} dataKey="count" nameKey="name" outerRadius={110} label>
                      {categoryData.map((_, idx) => (
                        <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: any, _name, entry: any) => [`${value} sessions`, entry.payload.name]} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="modes">
            <Card>
              <CardContent className="p-4 h-[320px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={modeData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="mode" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#10b981" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="timeline">
            <Card>
              <CardContent className="p-4 h-[320px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={timeline}>
                    <defs>
                      <linearGradient id="colorMins" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip formatter={(v: any) => [`${v} min`, "Focused"]} />
                    <Area type="monotone" dataKey="mins" stroke="#6366f1" fillOpacity={1} fill="url(#colorMins)" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}



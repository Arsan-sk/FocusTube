import { Card, CardContent } from "@/components/ui/card";
import { getThumbnailUrl, type Video } from "@/data/seed";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

export function VideoCard({ v }: { v: Video }) {
  const [likes, setLikes] = useState<number>(0);
  useEffect(() => {
    try {
      const map = JSON.parse(localStorage.getItem("likes_counts") || "{}") as Record<string, number>;
      setLikes(map[v.id] ?? 0);
    } catch {}
  }, [v.id]);
  return (
    <Link to={`/watch/${v.id}`} className="group block">
      <Card className="overflow-hidden hover-scale rounded-xl border">
        <div className="relative aspect-video overflow-hidden">
          <img
            src={getThumbnailUrl(v.id)}
            alt={`${v.title} thumbnail`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <span className="absolute bottom-2 right-2 text-xs px-1.5 py-0.5 bg-background/90 border rounded-md shadow-sm">
            {v.duration}
          </span>
        </div>
        <CardContent className="p-3">
          <h3 className="font-medium leading-snug line-clamp-2">{v.title}</h3>
          <Link to={`/channel/${encodeURIComponent(v.channel)}`} className="text-sm text-muted-foreground mt-1 hover:underline">
            {v.channel}
          </Link>
          <div className="text-xs text-muted-foreground mt-1">Likes: {likes}</div>
        </CardContent>
      </Card>
    </Link>
  );
}

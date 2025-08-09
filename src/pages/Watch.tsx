import { Link, useParams } from "react-router-dom";
import { videos } from "@/data/seed";
import { FocusModeBar } from "@/components/focus/FocusModeBar";
import { useFocusMode } from "@/components/focus/FocusModeProvider";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Comments } from "@/components/comments/Comments";
import { recordHistory } from "./History";

const Watch = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const video = videos.find((v) => v.id === id);
  const { active, mode, category, requestEndFocus } = useFocusMode();

  useEffect(() => {
    if (!video || !active || !category) return;
    if (video.category === category) return;
    if (mode === "strict") {
      alert(`Focus Mode is locked to ${category}. This video is ${video.category}.`);
      navigate(-1);
      return;
    }
    const ok = window.confirm(
      `This video is in ${video.category}, but Focus Mode is locked to ${category}. End Focus Mode to continue?`
    );
    if (!ok) {
      navigate(-1);
    } else {
      requestEndFocus();
    }
  }, [video, active, mode, category, navigate, requestEndFocus]);

  useEffect(() => {
    if (video) recordHistory(video.id);
  }, [video]);

  return (
    <div className="min-h-screen flex flex-col">
      <FocusModeBar />
      <main className="max-w-screen-2xl w-full mx-auto px-4 py-4">
        {video ? (
          <article className="space-y-3">
            <div className="aspect-video w-full rounded-lg overflow-hidden border">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${video.id}`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <h1 className="text-xl font-semibold">{video.title}</h1>
            <Link to={`/channel/${encodeURIComponent(video.channel)}`} className="text-muted-foreground hover:underline">
              {video.channel}
            </Link>
            <div className="flex items-center flex-wrap gap-2 pt-2">
              <SubscribeButton channel={video.channel} />
              <LikeButton id={video.id} />
              <DislikeButton id={video.id} />
              <WatchLaterPlaylistButton id={video.id} />
              <PlaylistButton id={video.id} />
              <ShareButton id={video.id} />
            </div>
            <Comments videoId={video.id} />
          </article>
        ) : (
          <p>Video not found.</p>
        )}
      </main>
    </div>
  );
};

export default Watch;

// LocalStorage helpers
function getSet(key: string): Set<string> {
  try {
    return new Set<string>(JSON.parse(localStorage.getItem(key) || "[]"));
  } catch {
    return new Set<string>();
  }
}
function saveSet(key: string, set: Set<string>) {
  localStorage.setItem(key, JSON.stringify(Array.from(set)));
}

function getCounts(key: string): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(key) || "{}") as Record<string, number>;
  } catch {
    return {};
  }
}
function saveCounts(key: string, map: Record<string, number>) {
  localStorage.setItem(key, JSON.stringify(map));
}


function LikeButton({ id }: { id: string }) {
  const [liked, setLiked] = useState<boolean>(getSet("likes").has(id));
  const [count, setCount] = useState<number>(getCounts("likes_counts")[id] ?? 0);
  useEffect(() => {
    setLiked(getSet("likes").has(id));
    setCount(getCounts("likes_counts")[id] ?? 0);
  }, [id]);
  return (
    <Button
      size="sm"
      variant={liked ? "secondary" : "outline"}
      onClick={() => {
        const likes = getSet("likes");
        const dislikes = getSet("dislikes");
        const likeCounts = getCounts("likes_counts");
        const dislikeCounts = getCounts("dislikes_counts");
        const currentlyLiked = likes.has(id);
        if (currentlyLiked) {
          likes.delete(id);
          likeCounts[id] = Math.max(0, (likeCounts[id] ?? 0) - 1);
        } else {
          likes.add(id);
          likeCounts[id] = (likeCounts[id] ?? 0) + 1;
          if (dislikes.has(id)) {
            dislikes.delete(id);
            dislikeCounts[id] = Math.max(0, (dislikeCounts[id] ?? 0) - 1);
            saveSet("dislikes", dislikes);
            saveCounts("dislikes_counts", dislikeCounts);
          }
        }
        saveSet("likes", likes);
        saveCounts("likes_counts", likeCounts);
        setLiked(likes.has(id));
        setCount(likeCounts[id] ?? 0);
      }}
    >
      Like{count ? ` ${count}` : ""}
    </Button>
  );
}

function DislikeButton({ id }: { id: string }) {
  const [disliked, setDisliked] = useState<boolean>(getSet("dislikes").has(id));
  const [count, setCount] = useState<number>(getCounts("dislikes_counts")[id] ?? 0);
  useEffect(() => {
    setDisliked(getSet("dislikes").has(id));
    setCount(getCounts("dislikes_counts")[id] ?? 0);
  }, [id]);
  return (
    <Button
      size="sm"
      variant={disliked ? "secondary" : "outline"}
      onClick={() => {
        const dislikes = getSet("dislikes");
        const likes = getSet("likes");
        const dislikeCounts = getCounts("dislikes_counts");
        const likeCounts = getCounts("likes_counts");
        const currentlyDisliked = dislikes.has(id);
        if (currentlyDisliked) {
          dislikes.delete(id);
          dislikeCounts[id] = Math.max(0, (dislikeCounts[id] ?? 0) - 1);
        } else {
          dislikes.add(id);
          dislikeCounts[id] = (dislikeCounts[id] ?? 0) + 1;
          if (likes.has(id)) {
            likes.delete(id);
            likeCounts[id] = Math.max(0, (likeCounts[id] ?? 0) - 1);
            saveSet("likes", likes);
            saveCounts("likes_counts", likeCounts);
          }
        }
        saveSet("dislikes", dislikes);
        saveCounts("dislikes_counts", dislikeCounts);
        setDisliked(dislikes.has(id));
        setCount(dislikeCounts[id] ?? 0);
      }}
    >
      Dislike{count ? ` ${count}` : ""}
    </Button>
  );
}

function WatchLaterPlaylistButton({ id }: { id: string }) {
  const key = `playlist_Watch Later`;
  const [saved, setSaved] = useState<boolean>(getSet(key).has(id));
  useEffect(() => setSaved(getSet(key).has(id)), [id]);
  return (
    <Button
      size="sm"
      variant={saved ? "secondary" : "outline"}
      onClick={() => {
        const s = getSet(key);
        if (s.has(id)) s.delete(id); else s.add(id);
        saveSet(key, s);
        const names = new Set<string>((JSON.parse(localStorage.getItem("playlist_names") || "null") as string[] | null) ?? ["Favorites"]);
        names.add("Watch Later");
        localStorage.setItem("playlist_names", JSON.stringify(Array.from(names)));
        setSaved(s.has(id));
      }}
    >
      {saved ? "In Watch Later" : "Watch Later"}
    </Button>
  );
}

function PlaylistButton({ id }: { id: string }) {
  const names = (JSON.parse(localStorage.getItem("playlist_names") || "null") as string[] | null) ?? ["Favorites"];
  return (
    <Button
      size="sm"
      variant="outline"
      onClick={() => {
        const name = prompt("Add to which playlist?", names[0] ?? "Favorites");
        if (!name) return;
        const key = `playlist_${name}`;
        const s = getSet(key);
        s.add(id);
        saveSet(key, s);
        const setNames = new Set(names);
        setNames.add(name);
        localStorage.setItem("playlist_names", JSON.stringify(Array.from(setNames)));
        alert(`Added to playlist: ${name}`);
      }}
    >
      Add to Playlist
    </Button>
  );
}

function SubscribeButton({ channel }: { channel: string }) {
  const key = "subs";
  const [subbed, setSubbed] = useState<boolean>(getSet(key).has(channel));
  useEffect(() => setSubbed(getSet(key).has(channel)), [channel]);
  return (
    <Button
      size="sm"
      variant={subbed ? "secondary" : "default"}
      onClick={() => {
        const s = getSet(key);
        if (s.has(channel)) s.delete(channel); else s.add(channel);
        saveSet(key, s);
        setSubbed(s.has(channel));
      }}
    >
      {subbed ? "Subscribed" : "Subscribe"}
    </Button>
  );
}

function ShareButton({ id }: { id: string }) {
  const url = `${location.origin}/watch/${id}`;
  return (
    <Button
      size="sm"
      variant="outline"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(url);
          alert("Link copied");
        } catch {
          prompt("Copy link:", url);
        }
      }}
    >
      Share
    </Button>
  );
}

import { Fragment, useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { getArray } from "@/lib/local";

type Comment = {
  id: string;
  videoId: string;
  author: string; // device-only
  text: string;
  createdAt: number;
  parentId?: string | null;
};

const KEY = "comments";

export function Comments({ videoId }: { videoId: string }) {
  const [text, setText] = useState("");
  const [nonce, setNonce] = useState(0);

  const comments = useMemo(() => {
    const all = getArray<Comment>(KEY, []);
    return all.filter((c) => c.videoId === videoId).sort((a, b) => a.createdAt - b.createdAt);
  }, [videoId, nonce]);

  const add = (parentId?: string | null) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const all = getArray<Comment>(KEY, []);
    const c: Comment = {
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      videoId,
      author: "You",
      text: trimmed,
      createdAt: Date.now(),
      parentId: parentId ?? null,
    };
    all.push(c);
    localStorage.setItem(KEY, JSON.stringify(all));
    setText("");
    setNonce((n) => n + 1);
  };

  const remove = (id: string) => {
    const all = getArray<Comment>(KEY, []);
    const next = all.filter((c) => c.id !== id);
    localStorage.setItem(KEY, JSON.stringify(next));
    setNonce((n) => n + 1);
  };

  return (
    <section className="mt-6">
      <h2 className="text-lg font-semibold mb-2">Comments</h2>
      <div className="flex gap-2 mb-3">
        <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a comment" />
        <Button onClick={() => add(null)}>Comment</Button>
      </div>
      <CommentThread comments={comments} onReply={(parentId, text) => {
        const all = getArray<Comment>(KEY, []);
        const c: Comment = {
          id: `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
          videoId,
          author: "You",
          text,
          createdAt: Date.now(),
          parentId,
        };
        all.push(c);
        localStorage.setItem(KEY, JSON.stringify(all));
        setNonce((n) => n + 1);
      }} onDelete={remove} />
    </section>
  );
}

function CommentThread({ comments, onReply, onDelete }: {
  comments: Comment[];
  onReply: (parentId: string, text: string) => void;
  onDelete: (id: string) => void;
}) {
  const roots = comments.filter((c) => !c.parentId);
  const childrenMap = new Map<string, Comment[]>();
  for (const c of comments) {
    if (!c.parentId) continue;
    const arr = childrenMap.get(c.parentId) || [];
    arr.push(c);
    childrenMap.set(c.parentId, arr);
  }
  const render = (list: Comment[], depth: number) => (
    <ul className={`space-y-3 ${depth > 0 ? 'ml-6' : ''}`}>
      {list.map((c) => (
        <li key={c.id} className="border rounded p-3">
          <div className="text-sm text-muted-foreground">{new Date(c.createdAt).toLocaleString()}</div>
          <p className="mt-1 whitespace-pre-wrap">{c.text}</p>
          <ReplyForm onSubmit={(text) => onReply(c.id, text)} />
          <div className="mt-2 flex gap-2">
            <Button size="sm" variant="outline" onClick={() => onDelete(c.id)}>Delete</Button>
          </div>
          {childrenMap.get(c.id) && render(childrenMap.get(c.id)!, depth + 1)}
        </li>
      ))}
    </ul>
  );
  return (
    <Fragment>
      {roots.length === 0 ? (
        <div className="text-sm text-muted-foreground">No comments yet.</div>
      ) : (
        render(roots, 0)
      )}
    </Fragment>
  );
}

function ReplyForm({ onSubmit }: { onSubmit: (text: string) => void }) {
  const [val, setVal] = useState("");
  return (
    <div className="flex gap-2 mt-3">
      <Input value={val} onChange={(e) => setVal(e.target.value)} placeholder="Reply" />
      <Button onClick={() => { if (val.trim()) { onSubmit(val.trim()); setVal(""); } }}>Reply</Button>
    </div>
  );
}



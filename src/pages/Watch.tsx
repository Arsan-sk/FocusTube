import { useParams } from "react-router-dom";
import { videos } from "@/data/seed";
import { FocusModeBar } from "@/components/focus/FocusModeBar";

const Watch = () => {
  const { id } = useParams();
  const video = videos.find((v) => v.id === id);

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
            <p className="text-muted-foreground">{video.channel}</p>
          </article>
        ) : (
          <p>Video not found.</p>
        )}
      </main>
    </div>
  );
};

export default Watch;

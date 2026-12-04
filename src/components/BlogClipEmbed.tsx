import type { BlogClip } from "../blogClipsData.ts";

export function BlogClipEmbed({ clip }: { clip: BlogClip }) {
  const startParam = clip.startSeconds ? `?start=${clip.startSeconds}` : "";
  const src = `https://www.youtube.com/embed/${clip.videoId}${startParam}`;

  return (
    <figure className="my-6">
      <div className="aspect-video w-full overflow-hidden rounded-lg">
        <iframe
          src={src}
          title={clip.title}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      {clip.caption && (
        <figcaption className="mt-2 text-sm opacity-80">
          {clip.caption}
        </figcaption>
      )}
    </figure>
  );
}

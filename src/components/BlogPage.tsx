import { useState } from "react";
import type { BlogClip, BlogPostItem, BlogShortPost } from "../blogMedia";
import { blogPostsData } from "../blogPostsData";

function isShortPost(post: BlogPostItem): post is BlogShortPost {
  return post.type === "short";
}

function PostClipItem({ clip }: { clip: BlogClip }) {
  const startParam = clip.startSeconds ? `?start=${clip.startSeconds}` : "";

  return (
    <figure className="mt-6 pt-4 border-t border-amber-100">
      <div className="aspect-video w-full max-w-xl mx-auto rounded-xl overflow-hidden border border-amber-200 bg-black">
        <iframe
          src={`https://www.youtube.com/embed/${clip.videoId}${startParam}`}
          title={clip.title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
        />
      </div>
      {clip.caption && (
        <figcaption className="mt-2 text-center font-alef text-sm text-gray-600">
          {clip.caption}
        </figcaption>
      )}
    </figure>
  );
}

export function BlogPage() {
  const [expandedIds, setExpandedIds] = useState<
    Record<string | number, boolean>
  >({});
  const [activeVideoId, setActiveVideoId] = useState<string | number | null>(
    null,
  );

  const togglePost = (id: string | number) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleShortVideo = (id: string | number) => {
    setActiveVideoId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="bg-amber-50/50 min-h-screen px-2 md:px-12 py-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="font-semibold text-3xl mt-4 mb-2 font-assistant text-amber-900">
          בלוג
        </h1>
        <div className="space-y-3 font-alef text-lg text-gray-700 leading-relaxed text-right">
          <p>
            מודה. פתחתי את הבלוג הזה קודם כל בשבילי כדי שיהיה לי מקום לשמור בו
            מחשבות, תובנות וסיכומים שלי מתוך הדרך הזו שאני עובר עם המוזיקה
            וההרצאות.
          </p>
          <p>
            אבל אני כותב מתוך מחשבה עליכם, שאולי תקראו את זה. אז אני מבטיח לנסות
            להיות מעניין.
          </p>
          <p>
            חוץ מזה, יש כאן דברים שלא נכנסו להרצאות שלי, ושאולי יהיו מעניינים
            לקרוא או לשמוע.
          </p>
        </div>
      </div>

      <div className="flex flex-col">
        {blogPostsData.map((post, index) => {
          const postKey = post.id || post.slug || index;

          if (isShortPost(post)) {
            const isPlaying = activeVideoId === postKey;

            return (
              <article
                key={postKey}
                style={{
                  contentVisibility: "auto",
                  containIntrinsicSize: "auto 320px",
                }}
              >
                <div className="bg-white border-2 border-amber-200 rounded-2xl shadow-sm p-5 md:p-6 transition-shadow hover:shadow-md">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-block text-xs font-semibold font-noto bg-amber-100 text-amber-900 border border-amber-300 px-2.5 py-0.5 rounded-md">
                      שורט וידאו · נגינה וסיפור
                    </span>
                    {post.url && (
                      <a
                        href={post.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-noto text-amber-700 hover:text-amber-900 underline"
                      >
                        לפתיחה ב-youTube ←
                      </a>
                    )}
                  </div>

                  <h2 className="text-right font-bold text-xl font-noto text-amber-900 mb-2">
                    {post.title}
                  </h2>

                  {post.caption && (
                    <p className="text-right font-alef text-base text-gray-700 mb-4">
                      {post.caption}
                    </p>
                  )}

                  <div className="max-w-xs mx-auto">
                    {isPlaying ? (
                      <div className="relative aspect-[9/16] w-full rounded-xl overflow-hidden border border-amber-200 bg-black">
                        <iframe
                          src={`https://www.youtube.com/embed/${post.videoId}?autoplay=1`}
                          title={post.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full"
                        />
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => toggleShortVideo(postKey)}
                        className="group relative aspect-[9/16] w-full rounded-xl overflow-hidden border border-amber-200 bg-amber-50 cursor-pointer block"
                      >
                        <img
                          src={`https://img.youtube.com/vi/${post.videoId}/hqdefault.jpg`}
                          alt={post.title}
                          loading="lazy"
                          className="w-full h-full object-cover object-center transition-transform group-hover:scale-105"
                        />
                        <span className="absolute inset-0 bg-black/25 group-hover:bg-black/35 flex items-center justify-center transition-colors">
                          <span className="bg-amber-900/90 text-amber-50 font-noto text-sm font-semibold px-4 py-2 rounded-full shadow">
                            ▶ הפעל סרטון
                          </span>
                        </span>
                      </button>
                    )}
                  </div>
                </div>

                {index < blogPostsData.length - 1 && (
                  <hr className="my-7 border-t-2 border-amber-200/70" />
                )}
              </article>
            );
          }

          const isExpanded = !!expandedIds[postKey];
          const paragraphs = post.paragraphs || [];
          const firstParagraph = paragraphs[0] || "";
          const restParagraphs = paragraphs.slice(1);
          const photos = post.photos || [];

          return (
            <article
              key={postKey}
              style={{
                contentVisibility: "auto",
                containIntrinsicSize: "auto 320px",
              }}
            >
              <div className="bg-white border-2 border-amber-200 rounded-2xl shadow-sm p-5 md:p-7 transition-shadow hover:shadow-md">
                <h2
                  onClick={() => togglePost(postKey)}
                  className="text-right font-bold text-2xl font-noto text-amber-900 hover:text-amber-700 cursor-pointer transition-colors"
                >
                  {post.title}
                </h2>

                {post.date && (
                  <p className="text-right text-sm text-amber-700 font-semibold font-noto mt-1 mb-4">
                    {post.date}
                  </p>
                )}

                {post.source?.label && (
                  <div className="mb-4 text-right font-noto text-sm">
                    <span className="inline-flex items-center gap-2 bg-amber-100/80 border border-amber-300 text-amber-900 px-3 py-1 rounded-lg font-medium">
                      <span>{post.source.label}</span>
                      {post.source.url && (
                        <a
                          href={post.source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline font-semibold text-amber-800 hover:text-amber-600"
                        >
                          לקריאת הטור המקורי ←
                        </a>
                      )}
                    </span>
                  </div>
                )}

                {photos.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-5 mb-5">
                    {photos.map((photo, imgIdx) => (
                      <div
                        key={imgIdx}
                        className="h-32 sm:h-36 md:h-40 overflow-hidden rounded-xl border border-amber-200 bg-amber-50"
                      >
                        <img
                          src={photo.src}
                          alt={photo.alt || post.title}
                          loading="lazy"
                          className="w-full h-full object-cover object-center"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {firstParagraph && (
                  <p className="text-justify leading-relaxed whitespace-pre-line font-alef text-base md:text-lg text-gray-800">
                    {firstParagraph}
                  </p>
                )}

                {isExpanded && (
                  <div className="mt-4 space-y-4">
                    {restParagraphs.map((para, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-justify leading-relaxed whitespace-pre-line font-alef text-base md:text-lg text-gray-800"
                      >
                        {para}
                      </p>
                    ))}

                    {(post.clips || [])
                      .filter((clip): clip is BlogClip => Boolean(clip))
                      .map((clip) => (
                        <PostClipItem key={clip.id} clip={clip} />
                      ))}
                  </div>
                )}

                <div className="mt-5 pt-3 border-t border-amber-100 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => togglePost(postKey)}
                    className="text-amber-700 hover:text-amber-900 font-semibold text-sm font-noto cursor-pointer transition-colors"
                  >
                    {isExpanded ? "סגור פוסט ↑" : "קרא את כל הפוסט ←"}
                  </button>
                </div>
              </div>

              {index < blogPostsData.length - 1 && (
                <hr className="my-7 border-t-2 border-amber-200/70" />
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

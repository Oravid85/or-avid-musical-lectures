/// <reference types="vite/client" />

// src/blogImages.ts
export interface BlogPhoto {
  src: string;
  alt?: string;
}

export interface BlogSource {
  label?: string;
  url?: string;
}

export interface BlogArticlePost {
  id: string;
  slug?: string;
  type?: "article" | "post";
  title: string;
  date?: string;
  source?: BlogSource;
  paragraphs?: string[];
  photos?: BlogPhoto[];
  clips?: (BlogClip | undefined)[];
  videoId?: never;
  caption?: never;
  url?: never;
}

export interface BlogShortPost {
  id: string;
  slug?: string;
  type: "short";
  title: string;
  videoId: string;
  caption?: string;
  url?: string;
  date?: never;
  source?: never;
  paragraphs?: never;
  photos?: never;
  clips?: never;
}

export type BlogPostItem = BlogArticlePost | BlogShortPost;

const imagesMap = import.meta.glob<string>(
  [
    "./assets/blogPictures/*.{jpg,jpeg,png,webp}",
    "./assets/lecturesPictures/*.{jpg,jpeg,png,webp}",
  ],
  {
    eager: true,
    import: "default",
  },
);

export function getBlogImage(fileName: string): string {
  const match = Object.entries(imagesMap).find(([path]) =>
    path.endsWith(`/${fileName}`),
  );
  return match ? match[1] : "";
}

export interface BlogClip {
  id: string;
  videoId: string;
  title: string;
  startSeconds?: number;
  caption?: string;
}

export const blogClips: BlogClip[] = [
  {
    id: "muki-okef-milemala",
    videoId: "00Ak1Y1OkL0",
    title: "מוקי - עוקף מלמעלה",
    startSeconds: 1,
    caption: 'מוקי – "עוקף מלמעלה" מילים: מוקי, לחן: מוקי, עיבוד: מוקי',
  },

  {
    id: "aris-mish-mash",
    videoId: "CjhWsNWLQOI",
    title: "אריס סאן - מיש מש",
    startSeconds: 0,
    caption: "מיש מש....",
  },
];

export function getBlogClip(id: string): BlogClip | undefined {
  return blogClips.find((clip) => clip.id === id);
}

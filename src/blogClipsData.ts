export interface BlogClip {
  id: string;
  videoId: string;
  title: string;
  startSeconds?: number;
  caption?: string;
}

export const mukiOkefMilemalaClip: BlogClip = {
  id: "muki-okef-milemala",
  videoId: "00Ak1Y1OkL0",
  title: "מוקי - עוקף מלמעלה (קליפ)",
  startSeconds: 0,
  caption: "השיר שממנו נולד לי הרעיון להרצאות לפני 25 שנים. ",
};

export const mishMash: BlogClip = {
  id: "aris-mish-mash",
  videoId: "CjhWsNWLQOI",
  title: "אריס סאן - מיש מש",
  startSeconds: 0,
  caption: "מיש מש.... ",
};

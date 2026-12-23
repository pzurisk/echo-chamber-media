// The films on the homepage, in order. Roles come from Billy (2026-12-22) and the
// YouTube descriptions. Dates and lengths are the real values from YouTube.
// Screens that get the vertical clips.
export const TALL_QUERY = "(max-width: 767px), (orientation: portrait)";

export interface Film {
  // YouTube id, or null for a film hosted on this site (then set file).
  id: string | null;
  file?: string;
  // Optional link to the same film on Instagram.
  instagram?: string;
  slug: string;
  title: string;
  kind: string;
  text: string;
  role: string;
  uploaded: string;
  duration: string;
}

export const HOME_FILMS: Film[] = [
  {
    id: null,
    file: "/films/titos.mp4",
    instagram: "https://www.instagram.com/echochambermediaco/reel/DhQq-JMoDGr/",
    slug: "titos",
    title: "Tito's",
    kind: "Spec product ad, 0:29",
    text: "One bottle. The rest happened in the edit. Tito's did not ask for this. Imagine if somebody did.",
    role: "Shot and edited",
    uploaded: "2026-12-22T12:00:00-08:00",
    duration: "PT29S",
  },
  {
    id: "QXUg9BVl2yo",
    slug: "chair",
    title: "The Chair",
    kind: "Short documentary, 1:42",
    text: "A tattoo artist on the Las Vegas Strip, and the strangers who sit down and tell her everything.",
    role: "Directed, shot and edited",
    uploaded: "2026-07-26T12:14:03-07:00",
    duration: "PT1M42S",
  },
  {
    id: "zFlXJVtnv-U",
    slug: "doritos",
    title: "The Interrogation",
    kind: "Doritos contest entry, 0:30",
    text: "Made for Crash the Super Bowl with 2MindsCinema. Secrets get spilled. So do the chips.",
    role: "Co-directed, built the set, lit it",
    uploaded: "2025-01-06T16:52:18-08:00",
    duration: "PT30S",
  },
  {
    id: "aOIj4laYYPU",
    slug: "yourway",
    title: "Your Way",
    kind: "Music video for Nas Da Realest, 4:12",
    text: "90s hip hop, one bike, and a ride across the city to the park.",
    role: "Directed, shot and edited",
    uploaded: "2026-09-28T12:00:18-07:00",
    duration: "PT4M12S",
  },
  {
    id: "EBKlELnI62E",
    slug: "goodman",
    title: "Mike Goodman for Nevada",
    kind: "Spec political ad, 0:58",
    text: "Not a paid campaign. I made it to show how a local race could look on screen.",
    role: "Directed, shot and edited",
    uploaded: "2026-06-22T13:24:25-07:00",
    duration: "PT58S",
  },
  {
    id: "qOGmWzNv0yw",
    slug: "hollowmute",
    title: "Hollow Mute",
    kind: "Live music video, 0:59",
    text: "Mosh Rattle, live on the patio at Evel Pie in downtown Las Vegas.",
    role: "Shot and edited",
    uploaded: "2026-12-22T14:14:06-08:00",
    duration: "PT59S",
  },
  {
    id: "UnqTEQxPWwo",
    slug: "alright",
    title: "Everything's Alright",
    kind: "Music video for The Naked City Underground, 4:35",
    text: "A man, a crown and a lot of hands. Made with Project Mayhem Productions.",
    role: "Directed, produced, built the set, lit it",
    uploaded: "2024-10-25T13:32:03-07:00",
    duration: "PT4M35S",
  },
  {
    id: "wGoX4MbAKCw",
    slug: "classified",
    title: "The Classified Mind",
    kind: "Short film, 8:04",
    text: "A man hunts for the truth inside his own head. Best Horror, Las Vegas Indie Film Festival. Best Short, Golden Nugget International Film Festival.",
    role: "Co-wrote, shot, edited, visual effects",
    uploaded: "2026-07-05T11:30:06-07:00",
    duration: "PT8M4S",
  },
];

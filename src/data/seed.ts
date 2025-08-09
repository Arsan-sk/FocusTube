export type Video = {
  id: string; // YouTube video id
  title: string;
  channel: string;
  category: string;
  views: number;
  publishedAt: string; // ISO date
  duration: string; // e.g., 12:34
};

export const CATEGORIES = [
  "Coding",
  "Music",
  "Science",
  "Education",
  "Design",
  "Gaming",
];

export const videos: Video[] = [
  {
    id: "HD13eq_Pmp8",
    title: "React Hooks in 15 Minutes",
    channel: "Code Mastery",
    category: "Coding",
    views: 245000,
    publishedAt: "2024-05-10T00:00:00.000Z",
    duration: "15:21",
  },
  {
    id: "f02mOEt11OQ",
    title: "Lofi Beats to Study To",
    channel: "Chillhop Radio",
    category: "Music",
    views: 1845000,
    publishedAt: "2023-11-02T00:00:00.000Z",
    duration: "2:00:00",
  },
  {
    id: "TnQ2VJk5Sdc",
    title: "The James Webb Space Telescope Explained",
    channel: "SpaceVision",
    category: "Science",
    views: 980000,
    publishedAt: "2024-01-20T00:00:00.000Z",
    duration: "12:47",
  },
  {
    id: "rHux0gMZ3Eg",
    title: "Tailwind CSS Crash Course",
    channel: "Dev Tutorials",
    category: "Coding",
    views: 560000,
    publishedAt: "2024-03-03T00:00:00.000Z",
    duration: "28:10",
  },
  {
    id: "ktvTqknDobU",
    title: "Imagine Dragons - Believer",
    channel: "ImagineDragonsVEVO",
    category: "Music",
    views: 2500000000,
    publishedAt: "2017-03-07T00:00:00.000Z",
    duration: "3:36",
  },
  {
    id: "H2v7Fvj2M3M",
    title: "Quantum Mechanics for Beginners",
    channel: "Science Simplified",
    category: "Science",
    views: 220000,
    publishedAt: "2024-02-14T00:00:00.000Z",
    duration: "18:02",
  },
  {
    id: "Ke90Tje7VS0",
    title: "React JS - Official Intro",
    channel: "React",
    category: "Education",
    views: 1200000,
    publishedAt: "2023-08-12T00:00:00.000Z",
    duration: "10:00",
  },
  {
    id: "VYOjWnS4cMY",
    title: "Childish Gambino - This Is America",
    channel: "DonaldGloverVEVO",
    category: "Music",
    views: 900000000,
    publishedAt: "2018-05-05T00:00:00.000Z",
    duration: "4:05",
  },
  {
    id: "H14bBuluwB8",
    title: "Design Basics: Color Theory",
    channel: "Creative School",
    category: "Design",
    views: 310000,
    publishedAt: "2024-04-18T00:00:00.000Z",
    duration: "22:45",
  },
];

export function getThumbnailUrl(id: string) {
  return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
}

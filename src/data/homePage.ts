/**
 * Fallback homepage content, used when the Homepage document in Sanity Studio
 * has no video set. Anything entered in Studio takes precedence.
 */
export const defaultPresidentVideo: {
  heading: string;
  description: string;
  videoUrl?: string;
  videoFileUrl?: string;
  posterUrl?: string;
} = {
  heading: 'A Message from ANS President Mark Peters',
  description:
    'American Nuclear Society President Mark Peters recorded this address for our Ohio Nuclear Workforce Panel during National Nuclear Science Week 2026.',
  videoFileUrl: '/uploads/videos/mark-peters-nuclear-week-2026.mp4',
  posterUrl: '/uploads/videos/mark-peters-nuclear-week-2026-poster.jpg',
};

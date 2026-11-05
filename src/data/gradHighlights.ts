/**
 * Graduate Student Highlights: the monthly video series, newest first.
 * A Featured Graduate Student set in Sanity Studio (Homepage), if it has a
 * name, is shown ahead of these. Optional fields (month, program,
 * description) appear under the video when filled in.
 */
export interface GradHighlight {
  name: string;
  month?: string;
  program?: string;
  description?: string;
  photoUrl?: string;
  videoUrl?: string;
  videoFileUrl?: string;
  posterUrl?: string;
  /** Phone-recorded (portrait) video. */
  vertical?: boolean;
}

export const gradHighlights: GradHighlight[] = [
  {
    name: 'Kassidy',
    videoFileUrl: '/uploads/videos/grad-highlight-kassidy.mp4',
    posterUrl: '/uploads/videos/grad-highlight-kassidy-poster.jpg',
    vertical: true,
  },
  {
    name: 'Grant Switzer',
    videoFileUrl: '/uploads/videos/grad-highlight-grant.mp4',
    posterUrl: '/uploads/videos/grad-highlight-grant-poster.jpg',
    vertical: true,
  },
  {
    name: 'Luke Shoen',
    videoFileUrl: '/uploads/videos/grad-highlight-luke.mp4',
    posterUrl: '/uploads/videos/grad-highlight-luke-poster.jpg',
    vertical: true,
  },
];

/**
 * Newsletter issues hosted as PDFs in /public/uploads/newsletters.
 * Issues added later in Sanity Studio (Newsletter type) are merged with these
 * on the /newsletter page, so new issues can go either here or in Studio.
 * issueDate is the month of the issue; only month and year are displayed.
 */
export interface NewsletterIssue {
  title: string;
  issueDate: string;
  summary?: string;
  link?: string;
  coverUrl?: string;
}

export const newsletters: NewsletterIssue[] = [
  {
    title: 'October 2026 Newsletter',
    issueDate: '2026-10-01',
    summary:
      'Nuclear Science Week panels and lab tours, a graduate student highlight on Grant Switzer, upcoming Oklo and FESTIM events, and a faculty spotlight on Dr. Mike Lisa.',
    link: '/uploads/newsletters/2026-10-october.pdf',
  },
  {
    title: 'September 2026 Newsletter',
    issueDate: '2026-09-01',
    summary:
      'Welcome back events, executive board elections, the first Graduate Student Highlight video, and a faculty spotlight on Dr. Raymond Cao.',
    link: '/uploads/newsletters/2026-09-september.pdf',
  },
  {
    title: 'May 2026 Newsletter',
    issueDate: '2026-05-01',
    summary: 'End-of-semester wrap-up and a faculty spotlight on Dr. Calvin Stewart.',
    link: '/uploads/newsletters/2026-05-may.pdf',
  },
  {
    title: 'April 2026 Newsletter',
    issueDate: '2026-04-01',
    summary:
      'Nuclear Night Under the Stars, a grad school info session, the NETS 2026 conference, and a faculty spotlight on Dr. Anne Co.',
    link: '/uploads/newsletters/2026-04-april.pdf',
  },
  {
    title: 'March 2026 Newsletter',
    issueDate: '2026-03-01',
    summary:
      'Perry Nuclear Power Plant tour, OpenMC workshop, the MeV Summer School, and a faculty spotlight on Dr. Richard Vasques.',
    link: '/uploads/newsletters/2026-03-march.pdf',
  },
  // January and February 2026 are held back until clean exports (the current
  // PDFs are Outlook printouts showing internal mailing-list addresses).
];

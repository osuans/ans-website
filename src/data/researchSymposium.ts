/**
 * Content for the OSU & AFIT ANS Research Symposium featured page
 * (/research-symposium).
 *
 * Everything on that page comes from here. Leave a field empty ('') until the
 * information is confirmed and the page shows a "coming soon" placeholder:
 *   - date / time / location: '' → "Coming soon"
 *   - interestFormUrl: '' → the button reads "Interest form opening soon"
 *   - agenda: [] → the agenda section is hidden
 */

export interface AgendaItem {
  time: string;
  activity: string;
  location?: string;
}

export interface Session {
  title: string;
  description: string;
}

export interface PastSymposium {
  edition: string;
  date: string;
  location: string;
  /** Link to the event page with the full program. */
  href: string;
}

export const SYMPOSIUM = {
  title: 'ANS Research Symposium',
  edition: '3rd Annual · OSU & AFIT',
  hosts: 'ANS Student Sections at The Ohio State University and the Air Force Institute of Technology',
  intro:
    'The ANS Research Symposium brings together the American Nuclear Society chapters at The Ohio State University and the Air Force Institute of Technology for a day of student research talks, posters, a keynote address, and a computational workshop. This year the symposium moves to the University of Dayton, between our two campuses, where graduate and undergraduate students from both institutions will present their work and connect with faculty, researchers, and industry, continuing a long partnership between OSU and AFIT in nuclear science and engineering.',

  date: 'February 12, 2027 (tentative)',
  time: 'Starts at 9:00 AM',
  location: 'University of Dayton, Dayton, OH',
  /** Shown under the details box, e.g. what meals are provided. */
  detailsNote: 'Breakfast and lunch are provided at no cost to attendees.',
  /** Form for presenters (oral or poster) and attendees. */
  interestFormUrl: 'https://forms.gle/feTdHjKWrd4sVW29A',
  /** Shown beside the interest form button, e.g. an abstract deadline. */
  interestFormNote: 'Fill out our short, non-committal interest survey (name, email, school, and program or role) to let us know you plan to attend or present.',

  sessions: [
    {
      title: 'Morning Research Presentations',
      description: 'After a 9:00 AM welcome from ANS, two parallel tracks of student talks run through late morning: full 15-minute presentations with 5 minutes of Q&A, and 10-minute short talks with 2 minutes of Q&A.',
    },
    {
      title: 'Lunch & Networking',
      description: 'Lunch with students, faculty, and researchers from OSU and AFIT.',
    },
    {
      title: 'Keynote Address',
      description: 'An afternoon keynote from an industry leader in nuclear energy. Speaker to be announced.',
    },
    {
      title: 'Computational Workshop & Posters',
      description: 'A hands-on computational workshop and an afternoon poster session showcasing student research.',
    },
  ] as Session[],

  /** The section is hidden while empty. */
  agendaTitle: 'Tentative Schedule',
  /** Shown under the agenda heading; set to '' once the schedule is final. */
  agendaNote: 'This schedule is still being planned and may change. Exact times and rooms will be posted here once confirmed.',
  agenda: [
    { time: '9:00 AM', activity: 'Welcome from ANS (5–10 minutes)' },
    {
      time: '~9:10 – 11:30 AM',
      activity: 'Research presentations in two parallel tracks: full talks (15 minutes + 5-minute Q&A) and short talks (10 minutes + 2-minute Q&A), with breaks between sessions',
    },
    { time: '~11:30 AM', activity: 'Lunch and networking' },
    { time: 'Afternoon', activity: 'Keynote address (speaker to be announced)' },
    { time: 'Afternoon', activity: 'Computational workshop' },
    { time: 'Afternoon', activity: 'Poster presentations' },
  ] as AgendaItem[],

  past: [
    {
      edition: '2nd ANS Research Symposium',
      date: 'February 19, 2026',
      location: 'Houston House, The 1874 Room and Grove Room',
      href: '/events/ans-at-osu-and-afit-symposium-on-nuclear-engineering',
    },
  ] as PastSymposium[],

  contactEmail: 'eng-ansstudentchapter@osu.edu',
};

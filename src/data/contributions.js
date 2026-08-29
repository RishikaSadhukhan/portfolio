// One entry per item in the "Areas I worked on" rail. Each entry drives both the
// selector and the panel on the right, so adding a contribution is a data edit.

export const contributions = [
  {
    id: 'booking-flow',
    title: 'Booking flow',
    meta: 'JOB SEEKER JOURNEY',
    barTitle: 'BOOKING FLOW / JOB SEEKER JOURNEY',
    kind: 'workflow',
    track: {
      label: 'JOB SEEKER',
      steps: [
        { n: '01', title: 'Build profile' },
        { n: '02', title: 'Find verified insiders' },
        { n: '03', title: 'Send structured request', highlight: true },
        { n: '04', title: 'Book 1-on-1 session' },
        { n: '05', title: 'Get resume reviewed' },
        { n: '06', title: 'Track referral' },
      ],
    },
    handoff: 'STRUCTURED REQUEST - THE HANDOFF',
    summary:
      'I contributed to the job seeker booking journey, shaping key steps from profile creation and insider discovery through structured requests, session booking, and referral tracking.',
    notes: [
      {
        tone: 'teal',
        text: 'Supabase tables for users, service listings, availability and bookings - role-based access keeps the two sides apart.',
      },
    ],
  },

  {
    id: 'professional-workflow',
    title: 'Professional workflow',
    meta: 'LISTINGS - PRICING - SLOTS',
    barTitle: 'PROFESSIONAL WORKFLOW / LISTINGS - PRICING - SLOTS',
    kind: 'workflow',
    track: {
      label: 'WORKING PROFESSIONAL - REFERRER',
      steps: [
        { n: '01', title: 'Complete referrer profile' },
        { n: '02', title: 'List services' },
        { n: '03', title: 'Set availability & rates' },
        { n: '04', title: 'Receive structured requests', highlight: true },
        { n: '05', title: 'Deliver referrals & sessions' },
        { n: '06', title: 'Get paid & build reputation' },
      ],
    },
    handoff: 'INCOMING REQUEST - WHERE THE TWO SIDES MEET',
    summary:
      'I contributed to the Working Professional experience, helping shape how professionals present services, manage pricing and availability, and receive structured requests from job seekers.',
    notes: [
      {
        tone: 'violet',
        text: 'The experience covers services such as referral requests, 1-on-1 sessions, resume reviews, and mock interviews, each with its own pricing and availability.',
      },
    ],
  },

  {
    id: 'career-landing',
    title: 'Career & Landing pages',
    meta: 'REACT - RESPONSIVE',
    barTitle: 'CAREER & LANDING PAGES / REACT - RESPONSIVE',
    kind: 'pages',
    pages: [
      {
        id: 'career',
        name: 'Career Page',
        role: 'DESIGNED & BUILT',
        did: [
          'Page design',
          'UI structure',
          'Responsive layout',
          'Responsive behaviour',
        ],
      },
      {
        id: 'landing',
        name: 'Landing Page',
        role: 'DESIGNED & BUILT',
        did: [
          'Page design',
          'Layout implementation',
          'Responsive behaviour',
          'Visual hierarchy',
        ],
      },
    ],
    summary:
      'I designed and built both pages in React, working through layout, structure, and responsive behaviour across breakpoints.',
  },

  {
    id: 'mission-page',
    title: 'Our Mission page',
    meta: 'DESIGNED & BUILT',
    barTitle: 'OUR MISSION PAGE / DESIGNED & BUILT',
    kind: 'mission',
    facts: [
      { label: 'DESIGN GOAL', value: 'Redesign the page experience' },
      { label: 'MY CONTRIBUTION', value: 'Redesigned and implemented key sections' },
      { label: 'FOCUS', value: 'Layout, responsiveness, visual hierarchy' },
    ],
    summary:
      'I redesigned and implemented key sections of the Our Mission page, focusing on layout, visual storytelling, responsive behaviour, and how the page reads across screen sizes.',
  },

  {
    id: 'qa-pass',
    title: 'QA pass',
    meta: '300+ MANUAL CHECKS PERFORMED',
    barTitle: 'QA PASS / 300+ MANUAL CHECKS PERFORMED',
    kind: 'qa',
    figure: { value: '300+', label: 'MANUAL CHECKS PERFORMED' },
    process: ['DISCOVER', 'REPRODUCE', 'DOCUMENT', 'VERIFY'],
    areas: [
      'User flows',
      'Booking workflows',
      'UI behaviour',
      'Responsive behaviour',
    ],
    summary:
      'I carried out manual QA across both user journeys before release, working through key flows, reproducing and documenting issues, and verifying fixes after changes. No automated test suite was involved.',
  },
];

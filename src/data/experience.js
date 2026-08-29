export const reffconnect = {
  company: 'ReffConnect',
  role: 'Software Development Engineer Intern',
  period: 'Jun 2026 - Present',
  panelTitle: 'TWO-SIDED REFERRAL WORKFLOW / JOB SEEKER + WORKING PROFESSIONAL',
  panelStatus: 'WORK',

  // Left rail of the workflow panel.
  owned: [
    { title: 'Booking flow', meta: 'JOB SEEKER - END TO END', active: true },
    { title: 'Professional workflow', meta: 'LISTINGS - PRICING - SLOTS' },
    { title: 'Career & Landing pages', meta: 'REACT - RESPONSIVE' },
    { title: 'Our Mission page', meta: 'DESIGNED & BUILT' },
    { title: 'QA pass', meta: '500+ CHECKS PERFORMED' },
  ],

  // The two tracks of the workflow diagram. `highlight` marks the handoff step.
  tracks: [
    {
      id: 'job-seeker',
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
    {
      id: 'professional',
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
  ],

  handoff: 'STRUCTURED REQUEST - THE HANDOFF',

  notes: [
    {
      tone: 'violet',
      text: 'Services a referrer lists - referral requests, 1-on-1 sessions, resume reviews and mock interviews - each carry their own availability and pricing.',
    },
    {
      tone: 'teal',
      text: 'Supabase tables for users, service listings, availability and bookings - role-based access keeps the two sides apart.',
    },
  ],

  // Panel footer, as in the warm-editorial layout.
  stats: [
    { value: '300+', label: 'MANUAL CHECKS PERFORMED' },
    { value: '3', label: 'PAGES DESIGNED & BUILT' },
    { value: '2', label: 'WORKFLOWS OWNED' },
  ],
};

export const threeSkill = {
  company: '3Skill',
  role: 'Full-Stack Developer Intern',
  period: 'May 2026 - Jul 2026',
  cards: [
    {
      id: 'group-work',
      label: 'Group work',
      title: 'Contributed across team projects',
      body: 'Contributed to shared group projects and development workflows, taking features through review and revision rather than building alone.',
    },
    {
      id: 'individual',
      label: 'Individual',
      title: 'Two full-stack applications, solo',
      body: 'Built two individual full-stack applications involving frontend, backend and database development - a Learning Management System and a Hospital Management System.',
    },
    {
      id: 'craft',
      label: 'Craft',
      title: 'Refactored toward reuse',
      body: 'Worked on structuring and organizing application components and code for better reuse where applicable, using CSS Grid and Flexbox layouts.',
    },
  ],
};

// Public demonstration data. Contact details are fictional; outcomes retain source attribution.
export const defaultData = {
  fullName: 'YOUR NAME', jobTitle: 'Web2 Community Manager',
  contact: { email: 'your.name@example.com', phone: '+00 000 000 0000', location: 'Your city, country' },
  socials: ['LinkedIn', 'X', 'Instagram', 'Facebook', 'Website', 'Other'].map(label => ({ label, enabled: label === 'LinkedIn', url: label === 'LinkedIn' ? 'https://www.linkedin.com/in/your-profile' : '' })),
  summary: 'Community manager experienced in growing engaged communities through thoughtful onboarding, retention programs, and content strategy. Combines social media and moderation leadership with live events, partnerships, and member support. Uses analytics, feedback, and regular reporting to improve the member experience and align community activity with business goals.',
  achievements: [
    { title: '5,000 active members', detail: 'Health Tech Academy: grew Circle.so from zero in six months.' },
    { title: '42% better retention', detail: 'Health Tech Academy: improved 30-day member retention.' },
    { title: '4 hours to 20 minutes', detail: 'PIRATEPETS: reduced community response time.' },
  ],
  experience: [
    { title: 'Community & Marketing Manager', employer: 'Health Tech Academy', location: 'Texas City, United States (remote)', dates: '10/2025 - 05/2026', bullets: [
      'Grew the Circle.so community from zero to 5,000 active users in six months through onboarding and engagement programs.',
      'Improved 30-day retention by 42% through structured onboarding and ongoing member engagement.',
      'Developed community and social content strategy; created Canva graphics and ran contests and AMAs.',
      'Tracked sprints in Jira, maintained KPI dashboards, and delivered weekly Confluence reports.',
      'Organized Zoom webinars to connect members with relevant learning and community conversations.'
    ] },
    { title: 'Community Team Lead/Marketer', employer: 'DaMeta1', location: 'UAE (on-site)', dates: '04/2024 - 10/2025', bullets: [
      'Developed the project blueprint and launch documentation, aligning content and channel strategy with launch priorities.',
      'Grew Discord from zero to 6,000 members and Telegram from zero to 38,000 members.',
      'Coordinated three KOL partners and developed ecosystem partnerships to support community reach.',
      'Supported the $2M+ seed round and presale campaign through community and marketing activity.',
      'Led eight moderators across four time zones, coordinating coverage and member support.'
    ] },
    { title: 'Lead Community Manager/Marketer', employer: 'OPUS.AI', location: 'Austin, United States (remote)', dates: '03/2023 - 04/2024', bullets: [
      'Grew Telegram to 12,000, Discord to 3,500, and X to 12,000 from prelaunch.',
      'Built a tiered engagement program and produced social posts, articles, and promotional material.',
      'Delivered 19 AMAs with 3,000+ participants and seven X Spaces generating 1,400+ followers.',
      'Managed a $50K community marketing budget and coordinated liaison work with stakeholders.',
      'Used community analytics to report performance and refine engagement activity.'
    ] },
    { title: 'Lead Community Manager', employer: 'Vingt.io', location: 'Canada (remote)', dates: '03/2022 - 02/2023', bullets: [
      'Grew Telegram to 14,000 and Discord to 8,000 members while expanding the X community.',
      'Ran AMAs, contests, campaigns, and retention programs to strengthen participation.',
      'Managed social and project communication and supported investor and partner outreach.',
      'Coordinated the community team to maintain consistent communication and member support.'
    ] },
    { title: 'Community Lead', employer: 'PIRATEPETS', location: 'Georgia (remote)', dates: '08/2021 - 03/2022', bullets: [
      'Reduced community response time from four hours to 20 minutes.',
      'Created educational and promotional content and delivered campaigns and contests.',
      'Managed daily moderation and reported member feedback to inform project decisions.'
    ] },
    { title: 'Community Manager', employer: 'AUTHENTIUM', location: 'United States (remote)', dates: '12/2020 - 08/2021', bullets: [
      'Increased engagement by 70% through announcements, campaigns, contests, and member interaction.',
      'Prepared weekly summaries of recurring member concerns to guide team follow-up.',
      'Supported growth of the online presence through consistent community communication.'
    ] },
  ],
  skills: [
    { title: 'Community strategy & operations', detail: 'Community growth, launch planning, channel strategy, operating rhythms' },
    { title: 'Onboarding, retention & moderation', detail: 'Member journeys, engagement programs, moderation, support' },
    { title: 'Social content & campaigns', detail: 'Content strategy, social posts, educational content, contests' },
    { title: 'Events & AMAs', detail: 'Live events, webinars, AMAs, X Spaces' },
    { title: 'Leadership & partnerships', detail: 'Moderator leadership, partner coordination, stakeholder liaison' },
    { title: 'Analytics & member feedback', detail: 'KPI dashboards, retention analysis, reporting, feedback summaries' },
  ],
  tools: [
    { title: 'Community', detail: 'Circle.so, Facebook Groups, LinkedIn Groups, Reddit' },
    { title: 'Social', detail: 'Meta Business Suite, Canva, Buffer' },
    { title: 'Operations', detail: 'Notion, Jira, Confluence, Zoom, Google Workspace' },
    { title: 'Support & CRM', detail: 'Zendesk, HubSpot CRM' },
    { title: 'Automation (example)', detail: 'n8n - editable example; confirm your own experience' },
    { title: 'Measurement', detail: 'GA4, native platform insights, surveys' },
  ],
  additional: [{ title: 'Ambassador', employer: 'SophiaVerse', location: 'US Ambassador; part-time volunteer', dates: '2022', bullets: ['Supported community campaigns, AMAs, ambassador activity, and product feedback.'] }],
  certifications: [
    { title: 'Google AI Essentials', detail: 'Google' }, { title: 'Jira Fundamentals', detail: 'Atlassian' },
    { title: 'HubSpot Content Marketing', detail: 'HubSpot Academy' }, { title: 'Claude & AI Workflows', detail: 'Anthropic AI Academy' },
  ],
  education: [
    { title: 'Bachelor of Business Administration, BBA in Marketing', detail: 'Comsats University | 02/2015 - 03/2019 | Sahiwal, Pakistan | Marketing' },
    { title: 'Master of Business Administration, MBA in Marketing', detail: 'GC University | 04/2019 - 05/2021 | Lahore, Pakistan | Marketing' },
  ],
};

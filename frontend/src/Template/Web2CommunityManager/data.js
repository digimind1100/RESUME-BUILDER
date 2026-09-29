// Contact details explicitly supplied for this editable template; outcomes retain source attribution.
export const defaultData = {
  fullName: 'YOUR NAME', jobTitle: 'COMMUNITY & SOCIAL MEDIA MANAGER',
  contact: { phone: '+923033221100', email: 'TalkwithSaeed@gmail.com', location: 'Sahiwal, Punjab, Pakistan' },
  socials: ['LinkedIn', 'X', 'Instagram', 'Facebook', 'Website', 'Other'].map(label => ({ label, enabled: label === 'LinkedIn', url: label === 'LinkedIn' ? 'https://www.linkedin.com/in/TalkwithSaeed' : '', display: label === 'LinkedIn' ? 'LinkedIn/TalkwithSaeed' : '' })),
  summary: 'Community manager experienced in growing engaged communities through thoughtful onboarding, retention programs, and content strategy. Combines social media and moderation leadership with live events, partnerships, and member support. Uses analytics, feedback, and regular reporting to improve the member experience and align community activity with business goals.',
  achievements: [
    { title: '5K', detail: 'ACTIVE CIRCLE MEMBERS' },
    { title: '42%', detail: 'RETENTION IMPROVEMENT' },
    { title: '20 MIN', detail: 'RESPONSE TIME' },
  ],
  experience: [
    { title: 'Community & Marketing Manager', employer: 'Health Tech Academy', location: 'Texas City, United States (remote)', dates: '10/2025 - 05/2026', bullets: [
      'Grew the Circle.so community from zero to 5,000 active users in six months through onboarding and engagement programs.',
      'Improved 30-day retention by 42% through structured onboarding and ongoing member engagement.',
      'Developed community and social content strategy; created Canva graphics and ran contests and AMAs.',
      'Tracked sprints in Jira, maintained KPI dashboards, and delivered weekly Confluence reports.',
      'Organized Zoom webinars to connect members with relevant learning and community conversations.',
      'Gathered member questions and feedback from Circle.so discussions, then shared recurring themes with the learning and marketing teams to improve resources and programming.',
      'Established community guidelines and response processes to keep discussions constructive and help members receive timely support.'
    ] },
    { title: 'Community Team Lead/Marketer', employer: 'DaMeta1', location: 'UAE (on-site)', dates: '04/2024 - 10/2025', bullets: [
      'Developed the project blueprint and launch documentation, aligning content and channel strategy with launch priorities.',
      'Grew Discord from zero to 6,000 members and Telegram from zero to 38,000 members.',
      'Coordinated three KOL partners and developed ecosystem partnerships to support community reach.',
      'Supported the $2M+ seed round and presale campaign through community and marketing activity.',
      'Led eight moderators across four time zones, coordinating coverage and member support.',
      'Created moderation guidelines and escalation procedures for the eight-person team, helping maintain consistent responses across Discord and Telegram.',
      'Collected community questions and sentiment during the launch, then shared recurring concerns with the project team to improve announcements and member guidance.'
    ] },
    { title: 'Lead Community Manager/Marketer', employer: 'OPUS.AI', location: 'Austin, United States (remote)', dates: '03/2023 - 04/2024', bullets: [
      'Grew Telegram to 12,000, Discord to 3,500, and X to 12,000 from prelaunch.',
      'Built a tiered engagement program and produced social posts, articles, and promotional material.',
      'Delivered 19 AMAs with 3,000+ participants and seven X Spaces generating 1,400+ followers.',
      'Managed a $50K community marketing budget and coordinated liaison work with stakeholders.',
      'Used community analytics to report performance and refine engagement activity.',
      'Developed welcome messages and channel guides to help new members find project updates and join relevant discussions.',
      'Collected recurring questions and feature requests from Telegram, Discord, and X, then shared them with the project team to improve community communications.'
    ] },
    { title: 'Lead Community Manager', employer: 'Vingt.io', location: 'Canada (remote)', dates: '03/2022 - 02/2023', bullets: [
      'Grew Telegram to 14,000 and Discord to 8,000 members while expanding the X community.',
      'Ran AMAs, contests, campaigns, and retention programs to strengthen participation.',
      'Managed social and project communication and supported investor and partner outreach.',
      'Coordinated the community team to maintain consistent communication and member support.',
      'Created onboarding guidance for new Telegram and Discord members, helping them find project information and join discussions.',
      'Tracked recurring member questions and concerns across channels, then shared summaries with the project team to improve updates and support.'
    ] },
    { title: 'Community Lead', employer: 'PIRATEPETS', location: 'Georgia (remote)', dates: '08/2021 - 03/2022', bullets: [
      'Reduced community response time from four hours to 20 minutes.',
      'Created educational and promotional content and delivered campaigns and contests.',
      'Managed daily moderation and reported member feedback to inform project decisions.',
      'Developed a community FAQ to answer common questions consistently and help new members find project information.',
      'Coordinated announcements across Telegram, Discord, and X so members received clear, timely updates during campaigns.'
    ] },
    { title: 'Community Manager', employer: 'AUTHENTIUM', location: 'United States (remote)', dates: '12/2020 - 08/2021', bullets: [
      'Increased engagement by 70% through announcements, campaigns, contests, and member interaction.',
      'Prepared weekly summaries of recurring member concerns to guide team follow-up.',
      'Supported growth of the online presence through consistent community communication.',
      'Welcomed new members and helped them find project information and relevant community discussions.',
      'Moderated daily conversations, addressed spam and off-topic posts, and escalated questions that required a response from the project team.'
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
    { title: 'Community', detail: 'Circle • Facebook Groups • LinkedIn Groups • Reddit' },
    { title: 'Social', detail: 'Meta Business Suite • Canva • Buffer' },
    { title: 'Operations', detail: 'Notion • Jira • Confluence • Zoom • Google Workspace' },
    { title: 'Support & CRM', detail: 'Zendesk • HubSpot CRM' },
    { title: 'Automation', detail: 'n8n • Content approvals • Reporting workflows' },
    { title: 'Measurement', detail: 'GA4 • Platform insights • Surveys' },
  ],
  additional: [{ title: 'Ambassador', employer: 'SophiaVerse', location: 'US Ambassador; part-time volunteer', dates: '2022', bullets: ['Supported community campaigns, AMAs, ambassador activity, and product feedback.'] }],
  certifications: [
    { title: 'Google AI Essentials', detail: 'Google' }, { title: 'Jira Fundamentals', detail: 'Atlassian' },
    { title: 'HubSpot Content Marketing', detail: 'HubSpot Academy' }, { title: 'Claude & AI Workflows', detail: 'Anthropic AI Academy' },
  ],
  education: [
    { title: 'Bachelor of Business Administration - BBA in Marketing', detail: 'Comsats University  /  02/2015 - 03/2019  /  Sahiwal, Pakistan\nMarketing' },
    { title: 'Master of Business Administration - MBA in Marketing', detail: 'GC University  /  04/2019 - 05/2021  /  Lahore, Pakistan\nMarketing' },
  ],
};

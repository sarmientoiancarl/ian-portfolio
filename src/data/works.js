const base = import.meta.env.BASE_URL

// What I do (table)
export const workRows = [
  {
    task: 'Task Management',
    details: 'Setting up boards, assigning tasks, tracking deadlines, and following up until done.',
    tools: 'Asana, Slack',
  },
  {
    task: 'Content Calendar',
    details: 'Planning, organizing, and scheduling content in one clear calendar.',
    tools: 'Notion',
  },
  {
    task: 'Email Organization',
    details: 'Sorting the inbox with labels and filters so important emails never get buried.',
    tools: 'Gmail',
  },
  {
    task: 'Calendar Management',
    details: 'Keeping meetings, reminders, and deadlines in place without conflicts.',
    tools: 'Google Calendar',
  },
  {
    task: 'Scheduling',
    details: 'Arranging appointments and meetings, with confirmations and follow-ups.',
    tools: 'Calendly, Google Calendar',
  },
  {
    task: 'Data Organization',
    details: 'Cleaning up and structuring files, spreadsheets, and records so they are easy to find.',
    tools: 'Google Drive, Google Sheets',
  },
  {
    task: 'Email Marketing',
    details: 'Preparing, scheduling, and sending email campaigns.',
    tools: 'Zoho Campaigns',
  },
  {
    task: 'Blog Creation',
    details: 'Writing, categorizing, and scheduling blog posts with SEO and readability checks.',
    tools: 'WordPress',
  },
  {
    task: 'Documentation',
    details: 'Writing down processes and updates so work stays consistent and easy to hand over.',
    tools: 'Notion, Google Docs',
  },
]

// Featured work (screenshots)
export const featuredWorks = [
  {
    title: 'Task Management',
    tool: 'Asana',
    text: 'A project board where every task has an owner, a due date, and a clear status, so nothing slips and progress is easy to check at a glance.',
    image: `${base}works/asana-task-management.png`,
    alt: 'Asana board showing organized tasks with owners and due dates',
  },
  {
    title: 'Content Calendar',
    tool: 'Notion',
    text: 'A content calendar that puts planning, scheduling, and publishing status in one place, so the whole content pipeline stays organized and consistent.',
    image: `${base}works/notion-content-calendar.png`,
    alt: 'Notion content calendar with scheduled posts',
  },
  {
    title: 'Email Organization',
    tool: 'Gmail',
    text: 'An inbox sorted with labels and filters, so priority emails stand out and routine messages are handled without clutter.',
    image: `${base}works/gmail-email-organization.png`,
    alt: 'Gmail inbox organized with labels and filters',
  },
  {
    title: 'Blog Creation',
    tool: 'WordPress',
    text: 'Blog posts written, categorized, and scheduled in advance, with SEO and readability checks so every post is ready before it goes live.',
    image: `${base}works/wordpress-blog-creation.png`,
    alt: 'WordPress posts list with scheduled blog posts, categories, and SEO scores',
  },
  {
    title: 'Email Management',
    tool: 'Gmail',
    text: 'A busy inbox kept under control with color-coded labels for every client, starred priorities, and quick follow-ups, so nothing gets missed.',
    image: `${base}works/gmail-email-management.png`,
    alt: 'Gmail inbox with color-coded client labels and starred emails',
  },
  {
    title: 'Data Organization',
    tool: 'Google Sheets',
    text: 'A billing tracker with monthly tabs, clear totals, and a summary at the top, so numbers are easy to review and always up to date.',
    image: `${base}works/google-sheets-data-organization.png`,
    alt: 'Google Sheets monthly billing tracker with summary and totals',
  },
  {
    title: 'Email Marketing Campaign',
    tool: 'Zoho Campaigns',
    text: 'Recurring email campaigns for clients and leads, scheduled on a fixed calendar so every audience gets consistent, on-time communication.',
    image: `${base}works/zoho-campaigns-email-marketing.png`,
    alt: 'Zoho Campaigns list of scheduled email marketing campaigns',
  },
{
    title: 'Calendar Management',
    tool: 'Google Calendar',
    text: 'A color-coded monthly calendar that tracks bookings, pickups, and returns at a glance, so schedules stay clear and nothing overlaps.',
    image: `${base}works/google-calendar-scheduling.png`,
    alt: 'Google Calendar month view with color-coded bookings',
  },
  {
    title: 'Records Tracking',
    tool: 'Google Sheets',
    text: 'A client records sheet with status dropdowns, dates, payments, and totals in one place, so every booking is easy to follow and update.',
    image: `${base}works/google-sheets-data-organization-2.png`,
    alt: 'Google Sheets client records tracker with status, dates, and payments',
  },
  {
    title: 'Booking Setup',
    tool: 'Calendly',
    text: 'A one-on-one intro call set up with Google Meet, buffer times, a short invitee form, and email reminders, so clients can book a slot without back-and-forth messages.',
    image: `${base}works/calendly-booking-setup.png`,
    alt: 'Calendly event type settings for a 30-minute intro call',
  },
]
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
]
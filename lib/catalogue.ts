export type Feature = [string, string, string, boolean?];
export const modules: Feature[] = [
  [
    "♧",
    "Student Management",
    "Student profiles, classes, sections, and guardian links.",
  ],
  ["♙", "Staff & Teachers", "Staff records and teaching responsibilities."],
  [
    "♡",
    "Guardian / Parent Records",
    "Family contacts and linked parent accounts.",
  ],
  [
    "▦",
    "QR Attendance Scanner",
    "Scan a student card to record arrival.",
    true,
  ],
  ["✓", "Manual Attendance", "Record daily attendance by class."],
  ["▤", "Fee Structures", "Configure tuition and other school charges."],
  [
    "▧",
    "Auto Invoice Generation",
    "Generate monthly fee invoices and challans.",
  ],
  [
    "↗",
    "Online Fee Payment",
    "Connect a production gateway for online checkout.",
    true,
  ],
  [
    "✓",
    "Payment Verification",
    "Review transactions and reconcile payment records.",
  ],
  ["▣", "Salary Payments", "Manage staff payroll and salary records."],
  ["▥", "Exams & Marks", "Organise examinations and student marks."],
  ["▧", "Report Cards (PDF)", "Prepare printable student result reports."],
  ["▦", "Timetable Builder", "Plan lessons and teaching schedules.", true],
  ["◇", "Announcements", "Share school notices and class updates."],
  ["♧", "Notifications Center", "Keep important school updates together."],
  [
    "◉",
    "WhatsApp Reminders",
    "Send manual links; automate with a configured provider.",
  ],
  [
    "♧",
    "Contacts Directory",
    "Find school, staff, and guardian contacts.",
    true,
  ],
  [
    "▣",
    "ID Card Builder",
    "Create printable student identification cards.",
    true,
  ],
  ["▧", "Leave Requests", "Manage leave applications and approvals."],
  ["▦", "Role-based Dashboards", "Give each role a focused workspace."],
  ["▯", "Mobile PWA", "Installable browser-app experience.", true],
  [
    "▥",
    "Reports & Analytics",
    "Review collections, balances, and school records.",
  ],
  [
    "◇",
    "Secure & Multi-tenant",
    "Role-based access and school-specific workspaces.",
  ],
  ["◎", "Bilingual Ready", "English and planned Urdu localisation.", true],
];
export const roles: Feature[] = [
  [
    "♙",
    "Super Admin",
    "Manage school settings, users, and the wider administration workflow.",
  ],
  [
    "♧",
    "Staff",
    "Keep student records, attendance, and everyday school operations organised.",
  ],
  [
    "▤",
    "Accountant",
    "Manage invoices, payments, receipts, balances, and financial reports.",
  ],
  [
    "▧",
    "Teacher",
    "Follow assigned classes, mark attendance, and share daily diary updates.",
  ],
  [
    "♡",
    "Parent",
    "View linked children, school updates, homework, attendance, and fees.",
  ],
  [
    "♙",
    "Student",
    "A planned personal space for schedules, results, and school notices.",
    true,
  ],
];

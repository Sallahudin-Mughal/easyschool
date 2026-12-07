# EasySchool — recording analysis

Reviewed source: `Screen Recording 2026-09-23 105232.mp4` (92.84 seconds). Visual review used frames across the full recording at two-second intervals, with full-size inspection of the registration page. This documents visible UI, not proof of the reference site's backend implementation.

## Observed journey

| Time | Visible content and behaviour |
| --- | --- |
| 00–08s | Grid-backed hero, gradient heading, dashboard illustration, attendance and fee-reminder floating cards, free-trial and feature links, school-name strip, four promotional metrics. |
| 08–12s | Three feature panels: QR attendance, PKR online fees, parent mobile app. |
| 12–21s | 24 modules arranged in four desktop columns. Hovered cards receive a tinted border/shadow. |
| 22–24s | Six role cards in three columns: Super Admin, Staff, Accountant, Teacher, Parent, Student. Student experience is described as coming. |
| 24–28s | Dark three-step setup section, testimonials, transition to pricing. |
| 28–40s | Trial, Starter, Standard, Premium and Enterprise pricing; Standard highlighted. Trial link points to `/register-school?plan=trial`. |
| 41–46s | Separate school-registration page. Trial is selected. Monthly/yearly billing controls, school details and school-admin account fields. User returns to the homepage without a visible submission. |
| 48–60s | Enterprise card and Contact Sales link; hovered destination indicates an email link. No contact form is shown. |
| 62–74s | FAQ items opened/closed. Installation, data security and online payment answers are visibly expanded in sequence. |
| 76–92s | Final trial/sales call to action, Pakistan city/service coverage tags and footer navigation. |

## Registration page: missing from the current local publicity site

1. Five selectable plans: Trial, Starter, Standard, Premium, Enterprise.
2. Billing choices: Monthly and Yearly, with a two-month saving advertised.
3. School name (required).
4. Subdomain (required), with a domain suffix and guidance allowing lowercase letters, digits and dashes.
5. City, province selector, address, school phone and school email.
6. Optional school logo file input; square image recommended, maximum 2 MB.
7. Admin full name (required), phone, email (required), password and confirm password (required).

The form's bottom, submission result, validation behaviour, subdomain availability checks, payment checkout and post-registration dashboard are not demonstrated. These must be designed and implemented, not treated as observed working reference features.

## Full advertised module catalogue

1. Student management
2. Staff and teachers
3. Guardian/parent records
4. QR attendance scanner
5. Manual attendance
6. Fee structures
7. Automatic invoice generation
8. Online fee payments (reference advertises JazzCash, EasyPaisa and bank transfer with proof upload)
9. Payment verification
10. Salary payments
11. Exams and marks
12. PDF report cards
13. Timetable builder with conflict detection advertised
14. Announcements
15. Notification centre
16. WhatsApp reminders
17. Contacts directory
18. ID card builder
19. Leave requests
20. Role-based dashboards
21. Mobile PWA
22. Reports and analytics
23. Security and multi-tenancy
24. Bilingual support (Urdu described as upcoming)

These are marketing claims in the recording. The recording does not demonstrate the internal screens or execution of these modules.

## Typography and module hover follow-up

Rechecked the module cards at 14, 16, and 18 seconds against the live reference. The reference uses Inter (400–800), 14px/600 module titles, 12px descriptions, and 20px Lucide icons with a 2px stroke in 40px pastel tiles. The icon tile rotates -6 degrees and scales to 1.1 on hover with a 300ms transition; the card receives a tinted border and shadow without lifting.

EasySchool now hosts Inter locally with its SIL Open Font License, uses the corresponding module icons and pastel accents, and adapts the hover border/shadow to the green brand. Reduced-motion preferences disable the icon transform. Touch layouts do not depend on hover to reveal content.

## Reference pricing observed — not approved EasySchool commercial terms

| Plan | Monthly | Yearly | Capacity |
| --- | --- | --- | --- |
| Trial | Free for 30 days | — | 50 students / 10 teachers |
| Starter | PKR 1,500 | PKR 15,000 | 200 students / 20 teachers |
| Standard | PKR 3,000 | PKR 30,000 | 500 students / 50 teachers |
| Premium | PKR 7,000 | PKR 70,000 | 1,500 students / 150 teachers |
| Enterprise | Custom | Custom | Unlimited advertised |

Higher tiers advertise backups, SMS, priority WhatsApp support, white-label branding and API access. Do not offer these as implemented EasySchool services until their implementation and commercial terms are confirmed. Do not reuse reference customer identities, endorsements or metrics as EasySchool evidence.

## Gap against the local EasySchool draft

- Already present: principal page sections, 24 module descriptions, six roles, five draft plans, FAQ controls, green theme and faint hero grid.
- Missing: real registration route, selected-plan handoff, billing selector, school/admin fields, logo upload and validated submission.
- Current CTA buttons open placeholder dialogs; they need actual signup, login and contact destinations.
- Module grid currently uses three desktop columns; the recording uses four.
- Annual pricing lines, richer line icons, city tags, card-hover styling and dashboard decorative behaviour need closer matching.
- Existing project is static HTML/CSS/JavaScript. No signup backend or database is connected.

## Implementation direction

Keep the publicity frontend in `easy-school` and migrate it to Next.js with TypeScript and the existing green design tokens. Use reusable React components, Tailwind styling and accessible UI primitives. Keep school data and identity owned by the existing DIA ERP backend rather than creating a competing account database. Use its existing PostgreSQL/Prisma architecture when implementing registration.

Implement in order: (1) Next.js migration and visual parity, (2) registration and plan-selection UI, (3) server-side validation and ERP onboarding integration, (4) login and contact connections, (5) individually audited ERP feature gaps. Real email, payments, WhatsApp and hosted subdomains require their actual service configuration.

Read-only code inspection found an explicit onboarding lock in `dia-school-ERP/app/actions/platform-schools.ts`, described as waiting for remaining finance queries to be tenant-scoped. Resolve and verify tenant isolation before enabling real school creation. Do not bypass that guard to make registration appear successful.

All development remains local. This analysis makes no application or production-data changes.

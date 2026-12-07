"use client";

import { useMemo } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import {
  BellIcon,
  BillCheckIcon,
  BillListIcon,
  CalendarMarkIcon,
  CardIcon,
  CaseRoundIcon,
  ChartSquareIcon,
  ChatRoundDotsIcon,
  ClipboardCheckIcon,
  DiplomaIcon,
  DocumentTextIcon,
  MegaphoneIcon,
  PhoneCallingRoundedIcon,
  PlaneIcon,
  QrCodeIcon,
  ShieldCheckIcon,
  SmartphoneIcon,
  TagPriceIcon,
  TranslationIcon,
  UserHeartRoundedIcon,
  UserIdIcon,
  UsersGroupRoundedIcon,
  WalletMoneyIcon,
  Widget3Icon,
} from "@/components/icons";
import type { Feature } from "@/lib/catalogue";

const moduleIcons: Record<string, typeof UsersGroupRoundedIcon> = {
  "Student Management": UsersGroupRoundedIcon,
  "Staff & Teachers": CaseRoundIcon,
  "Guardian / Parent Records": UserHeartRoundedIcon,
  "QR Attendance Scanner": QrCodeIcon,
  "Manual Attendance": ClipboardCheckIcon,
  "Fee Structures": TagPriceIcon,
  "Auto Invoice Generation": BillListIcon,
  "Online Fee Payment": CardIcon,
  "Payment Verification": BillCheckIcon,
  "Salary Payments": WalletMoneyIcon,
  "Exams & Marks": DocumentTextIcon,
  "Report Cards (PDF)": DiplomaIcon,
  "Timetable Builder": CalendarMarkIcon,
  "Announcements": MegaphoneIcon,
  "Notifications Center": BellIcon,
  "WhatsApp Reminders": ChatRoundDotsIcon,
  "Contacts Directory": PhoneCallingRoundedIcon,
  "ID Card Builder": UserIdIcon,
  "Leave Requests": PlaneIcon,
  "Role-based Dashboards": Widget3Icon,
  "Mobile PWA": SmartphoneIcon,
  "Reports & Analytics": ChartSquareIcon,
  "Secure & Multi-tenant": ShieldCheckIcon,
  "Bilingual Ready": TranslationIcon,
};

type Category =
  | "Student & staff"
  | "Attendance & classes"
  | "Fees & payroll"
  | "Exams & reports"
  | "Communication"
  | "Platform";

const categoryByTitle: Record<string, Category> = {
  "Student Management": "Student & staff",
  "Staff & Teachers": "Student & staff",
  "Guardian / Parent Records": "Student & staff",
  "ID Card Builder": "Student & staff",
  "QR Attendance Scanner": "Attendance & classes",
  "Manual Attendance": "Attendance & classes",
  "Timetable Builder": "Attendance & classes",
  "Leave Requests": "Attendance & classes",
  "Fee Structures": "Fees & payroll",
  "Auto Invoice Generation": "Fees & payroll",
  "Online Fee Payment": "Fees & payroll",
  "Payment Verification": "Fees & payroll",
  "Salary Payments": "Fees & payroll",
  "Exams & Marks": "Exams & reports",
  "Report Cards (PDF)": "Exams & reports",
  "Reports & Analytics": "Exams & reports",
  "Role-based Dashboards": "Exams & reports",
  "Announcements": "Communication",
  "Notifications Center": "Communication",
  "WhatsApp Reminders": "Communication",
  "Contacts Directory": "Communication",
  "Mobile PWA": "Platform",
  "Secure & Multi-tenant": "Platform",
  "Bilingual Ready": "Platform",
};

const toneByCategory: Record<Category, string> = {
  "Student & staff": "forest",
  "Attendance & classes": "teal",
  "Fees & payroll": "clay",
  "Exams & reports": "ochre",
  "Communication": "sky",
  "Platform": "slate",
};

export function ModuleCatalogue({ items }: { items: Feature[] }) {
  const modules = useMemo(
    () =>
      items.map((item) => ({
        item,
        Icon: moduleIcons[item[1]] ?? Widget3Icon,
        category: categoryByTitle[item[1]] ?? ("Platform" as const),
      })),
    [items],
  );

  function handleCardPointerMove(event: ReactPointerEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }

  return (
    <div className="module-catalogue">
      <div className="module-grid">
        {modules.map(({ item, Icon, category }, index) => {
          const [, title, description, planned] = item;
          const tone = toneByCategory[category];
          return (
            <article
              key={title}
              className={`module-card tone-${tone} reveal`}
              style={{ ["--reveal-delay" as string]: `${(index % 4) * 70}ms` }}
              onPointerMove={handleCardPointerMove}
            >
              <span className="icon-tile">
                <Icon size={21} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="module-foot">
                <span className="module-cat">{category}</span>
                {planned && <span className="planned-pill">Planned</span>}
              </div>
            </article>
          );
        })}
      </div>
      <p className="module-note reveal">
        Modules marked Planned need implementation or integration confirmation
        before release.
      </p>
    </div>
  );
}
